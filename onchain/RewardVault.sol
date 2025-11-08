// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Ownable} from "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v5.0/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v5.0/contracts/utils/ReentrancyGuard.sol";
import {IERC20} from "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v5.0/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/release-v5.0/contracts/token/ERC20/utils/SafeERC20.sol";

contract RewardVault is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;
    address public slot;
    mapping(uint256 => IERC20) public tokenForId;
    mapping(uint256 => uint256) public amountForId;

    event SlotUpdated(address indexed slot);
    event RewardMappingUpdated(uint256 indexed winId, address indexed token, uint256 amount);
    event RewardSent(uint256 indexed winId, address indexed to, uint256 amount);

    constructor(address _owner) Ownable(_owner) {}

    function setSlot(address _slot) external onlyOwner { slot = _slot; emit SlotUpdated(_slot); }
    function setReward(uint256 winId, IERC20 token, uint256 amount) external onlyOwner { tokenForId[winId] = token; amountForId[winId] = amount; emit RewardMappingUpdated(winId, address(token), amount); }
    function distribute(uint256 winId, address to) external nonReentrant {
        require(msg.sender == slot, "Only slot");
        IERC20 t = tokenForId[winId]; uint256 amt = amountForId[winId];
        require(address(t)!=address(0) && amt>0, "Reward not set");
        t.safeTransfer(to, amt); emit RewardSent(winId, to, amt);
    }
}