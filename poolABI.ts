declare const poolABI: readonly [
	{
		readonly inputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "token",
				readonly type: "address"
			},
			{
				readonly internalType: "address",
				readonly name: "rewardToken",
				readonly type: "address"
			}
		],
		readonly stateMutability: "nonpayable",
		readonly type: "constructor"
	},
	{
		
		readonly inputs: readonly [
			{
				"indexed": true,
				readonly internalType: "address",
				readonly name: "previousOwner",
				readonly type: "address"
			},
			{
				"indexed": true,
				readonly internalType: "address",
				readonly name: "newOwner",
				readonly type: "address"
			}
		],
		readonly name: "OwnershipTransferred",
		readonly type: "event"
	},
	{
		
		readonly inputs: readonly [
			{
				"indexed": false,
				readonly internalType: "uint256",
				readonly name: "stakeIdx",
				readonly type: "uint256"
			},
			{
				"indexed": false,
				readonly internalType: "uint256",
				readonly name: "reward",
				readonly type: "uint256"
			}
		],
		readonly name: "Redeemed",
		readonly type: "event"
	},
	{
		
		readonly inputs: readonly [
			{
				"indexed": false,
				readonly internalType: "uint256",
				readonly name: "stakeIdx",
				readonly type: "uint256"
			},
			{
				"indexed": false,
				readonly internalType: "address",
				readonly name: "user",
				readonly type: "address"
			}
		],
		readonly name: "Staked",
		readonly type: "event"
	},
	{
		
		readonly inputs: readonly [
			{
				"indexed": false,
				readonly internalType: "uint256",
				readonly name: "stakeIdx",
				readonly type: "uint256"
			}
		],
		readonly name: "Withdrawed",
		readonly type: "event"
	},
	{
		readonly inputs: readonly [],
		readonly name: "Active",
		readonly outputs: readonly [
			{
				readonly internalType: "bool",
				readonly name: "",
				readonly type: "bool"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly name: "AllStakes",
		readonly outputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "user",
				readonly type: "address"
			},
			{
				readonly internalType: "uint256",
				readonly name: "amount",
				readonly type: "uint256"
			},
			{
				readonly internalType: "uint256",
				readonly name: "timestamp",
				readonly type: "uint256"
			},
			{
				readonly internalType: "bool",
				readonly name: "isWithdrawed",
				readonly type: "bool"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "GetMyReward",
		readonly outputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "user",
				readonly type: "address"
			}
		],
		readonly name: "GetReward",
		readonly outputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "",
				readonly type: "address"
			}
		],
		readonly name: "MyRedeem",
		readonly outputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "",
				readonly type: "address"
			}
		],
		readonly name: "MyStake",
		readonly outputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "RewardToken",
		readonly outputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "",
				readonly type: "address"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "StakeIndex",
		readonly outputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "StakeToken",
		readonly outputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "",
				readonly type: "address"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "StartTimestamp",
		readonly outputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "TotalStaking",
		readonly outputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "_maxPoolTokens",
		readonly outputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "_minimumToken",
		readonly outputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "",
				readonly type: "uint256"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "_stakePeriod",
		readonly outputs: readonly [
			{
				readonly internalType: "uint8",
				readonly name: "",
				readonly type: "uint8"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "cancelStakingPool",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "day",
				readonly type: "uint256"
			}
		],
		readonly name: "mockTimestamp",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "owner",
		readonly outputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "",
				readonly type: "address"
			}
		],
		readonly stateMutability: "view",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "redeem",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "user",
				readonly type: "address"
			}
		],
		readonly name: "redeemForUser",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "renounceOwnership",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "value",
				readonly type: "uint256"
			}
		],
		readonly name: "setMinimum",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "uint8",
				readonly name: "period",
				readonly type: "uint8"
			}
		],
		readonly name: "setPeriod",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "bool",
				readonly name: "isActive",
				readonly type: "bool"
			}
		],
		readonly name: "setPoolState",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "timestamp",
				readonly type: "uint256"
			}
		],
		readonly name: "setStartTimestamp",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "uint256",
				readonly name: "count",
				readonly type: "uint256"
			}
		],
		readonly name: "stake",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "newOwner",
				readonly type: "address"
			}
		],
		readonly name: "transferOwnership",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [],
		readonly name: "withdraw",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	},
	{
		readonly inputs: readonly [
			{
				readonly internalType: "address",
				readonly name: "user",
				readonly type: "address"
			}
		],
		readonly name: "withdrawForUser",
		readonly outputs: readonly [],
		readonly stateMutability: "nonpayable",
		readonly type: "function"
	}
];

export { poolABI };