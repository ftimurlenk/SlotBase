export const SLOTBASE_ABI = [
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_uri",
        "type": "string"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user",
        "type": "address"
      }
    ],
    "name": "getState",
    "outputs": [
      {
        "internalType": "bool",
        "name": "checkedIn",
        "type": "bool"
      },
      {
        "internalType": "uint8",
        "name": "used",
        "type": "uint8"
      },
      {
        "internalType": "uint8",
        "name": "left",
        "type": "uint8"
      },
      {
        "internalType": "uint64",
        "name": "dayIndex",
        "type": "uint64"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "checkIn",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "spin",
    "outputs": [
      {
        "internalType": "uint8",
        "name": "a",
        "type": "uint8"
      },
      {
        "internalType": "uint8",
        "name": "b",
        "type": "uint8"
      },
      {
        "internalType": "uint8",
        "name": "c",
        "type": "uint8"
      },
      {
        "internalType": "uint8",
        "name": "winId",
        "type": "uint8"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user",
        "type": "address"
      }
    ],
    "name": "spinsLeft",
    "outputs": [
      {
        "internalType": "uint8",
        "name": "",
        "type": "uint8"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "currentDayIndex",
    "outputs": [
      {
        "internalType": "uint64",
        "name": "",
        "type": "uint64"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
] as const;
