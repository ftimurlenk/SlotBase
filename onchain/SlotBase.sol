// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v5.0/contracts/access/Ownable.sol";
import {ERC1155} from "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v5.0/contracts/token/ERC1155/ERC1155.sol";
import {ReentrancyGuard} from "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v5.0/contracts/utils/ReentrancyGuard.sol";
import {RewardVault} from "./RewardVault.sol";

/**
 * SlotBase v0 — Onchain MVP with RewardVault
 * - Daily check-in gates spins (5/day)
 * - Local midnight reset via tzOffset seconds
 * - On 3-match: calls RewardVault.distribute(winId, user) and optionally mints ERC1155 coupon
 */
contract SlotBase is ERC1155, Ownable, ReentrancyGuard {
    uint8 public constant HAT  = 1;
    uint8 public constant DOG  = 2;
    uint8 public constant FROG = 3;
    uint8 public constant GEM  = 4;

    event CheckedIn(address indexed user, uint64 dayIndex);
    event Spun(address indexed user, uint64 dayIndex, uint8 a, uint8 b, uint8 c, uint8 winId);

    struct DayState { bool checkedIn; uint8 spinsUsed; }

    mapping(address => mapping(uint64 => DayState)) public day;
    int32 public tzOffset = 0; // seconds
    RewardVault public rewardVault;

    constructor(string memory _uri) ERC1155(_uri) Ownable(msg.sender) {}
    function setRewardVault(address vault) external onlyOwner { rewardVault = RewardVault(vault); }
    function setTimezoneOffsetSeconds(int32 secondsOffset) external onlyOwner { require(secondsOffset>=-43200 && secondsOffset<=50400, "bad offset"); tzOffset=secondsOffset; }

    function currentDayIndex() public view returns (uint64) {
        int256 shifted = int256(uint256(block.timestamp)) + int256(int32(tzOffset));
        if (shifted < 0) shifted = 0;
        return uint64(uint256(uint256(int256(shifted)) / 1 days));
    }

    function spinsLeft(address user) public view returns (uint8) {
        DayState memory s = day[user][currentDayIndex()];
        if (!s.checkedIn) return 0;
        return s.spinsUsed >= 5 ? 0 : uint8(5 - s.spinsUsed);
    }

    function getState(address user) external view returns (bool checkedIn, uint8 used, uint8 left, uint64 dayIndex) {
        uint64 d = currentDayIndex();
        DayState memory s = day[user][d];
        return (s.checkedIn, s.spinsUsed, spinsLeft(user), d);
    }

    function checkIn() external { uint64 d=currentDayIndex(); DayState storage s=day[msg.sender][d]; require(!s.checkedIn, "already checked-in"); s.checkedIn=true; s.spinsUsed=0; emit CheckedIn(msg.sender,d); }

    function spin() external nonReentrant returns (uint8 a,uint8 b,uint8 c,uint8 winId) {
        uint64 d=currentDayIndex(); DayState storage s=day[msg.sender][d];
        require(s.checkedIn, "check-in required"); require(s.spinsUsed<5, "no spins left"); s.spinsUsed+=1;
        bytes32 rand = keccak256(abi.encode(block.prevrandao, msg.sender, s.spinsUsed, d));
        a = uint8(uint256(rand) % 4) + 1;
        b = uint8(uint256(keccak256(abi.encode(rand, 1))) % 4) + 1;
        c = uint8(uint256(keccak256(abi.encode(rand, 2))) % 4) + 1;
        winId = 0;
        if (a==b && b==c) {
            if (address(rewardVault) != address(0)) { rewardVault.distribute(a, msg.sender); }
            _mint(msg.sender, a, 1, "");
            winId = a;
        }
        emit Spun(msg.sender, d, a, b, c, winId);
        return (a,b,c,winId);
    }
}