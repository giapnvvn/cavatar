import { createStyles, Modal,NumberInput,Divider,Flex,Avatar,Center,Paper,Badge, Header, Autocomplete, Group, Burger, rem,Card,AspectRatio,SimpleGrid,Text,Grid,Overlay,Button,Input,Stack,Title,Tabs, } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Masonry } from 'react-plock';
import styles from '@/styles/Home.module.css'
import CavatarHeader from '@/components/CavatarHeader';
import CavatarFooter from '@/components/CavatarFooter';
import { erc20ABI, useAccount } from 'wagmi';
import { readContract, writeContract, ReadContractConfig, prepareWriteContract, WriteContractPreparedArgs } from '@wagmi/core';
import { BigNumber } from 'ethers';
import { useEffect, useState, useRef } from 'react';
import { Web3Button } from '@web3modal/react';
import { poolABI } from '../poolABI';
import { shortenHex } from '@/util';
import { stripZeros } from 'ethers/lib/utils';

const useStyles = createStyles((theme) => ({
  header: {
	paddingLeft: theme.spacing.md,
	paddingRight: theme.spacing.md,
  },

  inner: {
	height: rem(56),
	display: 'flex',
	//justifyContent: 'space-between',
	//alignItems: 'center',
  },

  links: {
	[theme.fn.smallerThan('md')]: {
	  display: 'none',
	},
  },

  search: {
	[theme.fn.smallerThan('xs')]: {
	  display: 'none',
	},
	
  },
  
  
}));

export default function Home() {
	
  const { classes } = useStyles();
  const [opened, { open, close }] = useDisclosure(false);
  const account = useAccount(); 
  const [loginStatus, setLoginStatus] = useState(false);
  const [stakeVisibility, setStakeVisibility] = useState(false);
  const [enableVisibility, setEnableVisibility] = useState(false);
  const [enableLoading, setEnableLoading] = useState(false);
  const [stakeLoading, setStakeLoading] = useState(false);
  const [claimLoading, setClaimLoading] = useState(false);
  const [claimVisibility, setClaimVisibility] = useState(true);
  const [claimDisabled, setClaimDisabled] = useState(true);
  const [totalStaked, setTotalStaked] = useState(0);
  const [myStaked, setMyStaked] = useState(0);
  const [myReward, setMyReward] = useState(0);
  const [myBalance, setMyBalance] = useState(0);
  const [stakeValue, setStakeValue] = useState<number | ''>(0);

  const getDecimalNumber = (bignumber: string) => {
	// temp code
	if(bignumber == '0') return '0';
	if(bignumber.length > 18){
		const val = bignumber.substring(0, bignumber.length - 18);
		//"500000000000000000";
		//"0000500000000000000000";
		return val;
	} else {
		const index = bignumber.indexOf("0");
		const val = "0." + bignumber.substring(0, index);

		return val;
	}
  }

  useEffect( () => {

		// declare the data fetching function
		const fetchData = async () => {
			await getInitValue();
		}
		
		if(account && account.address){
			// call the function
			fetchData()
			// make sure to catch any error
			.catch(console.error);
		}	
  }, []);

  const getInitValue = async () => {

	var data: any;

	data = await readContract(getReadTokenContractConfig(
		'allowance',
		[account.address, process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS ? `0x${process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS}` : '0x']
	));

	var allowance = parseInt(getDecimalNumber(data.toString()));

	if (allowance < 500000) {
		setStakeVisibility(false);
	} else {
		setEnableVisibility(false);
		setStakeVisibility(true);
	}

	data = await getTotalStaked();
	setTotalStaked(parseInt(getDecimalNumber(data.toString())));

	data = await getMyStaked();
	//data = "500000000000000000000000";
	setMyStaked(parseInt(data));

	if (parseInt(data) > 0) {
		// if has Staked
		setEnableVisibility(false);
	} else {
		// if not has Staked
		if(allowance < 500000){
			setEnableVisibility(true);
		} else {
			setEnableVisibility(false);
		}
	}

	data = await getMyReward();
	const reward = parseFloat(getDecimalNumber(data.toString()));
	setMyReward(reward);
	if (reward > 0) {
		setClaimDisabled(false);
	}

	data = await getBalance();
	setMyBalance(parseInt(getDecimalNumber(data.toString())));
	
  }

  const getReadContractConfig: any = (type: string, functionName: string, args: any) => {
	let config = 
		{address: type == 'token' ? (process.env.NEXT_PUBLIC_TOKEN_ADDRESS ? `0x${process.env.NEXT_PUBLIC_TOKEN_ADDRESS}` : '0x') : (process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS ? `0x${process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS}` : '0x'),
		abi: type == 'token' ? erc20ABI : poolABI,
		functionName,
		args}
	return config;
  }

  const getReadPoolContractConfig = (functionName: string, args: any) => {
	return getReadContractConfig('pool', functionName, args);
  }

  const getReadTokenContractConfig = (functionName: string, args: any) => {
	return getReadContractConfig('token', functionName, args);
  }

//Approve

  const approve = async () => {
	setEnableLoading(true);
	try {
		//const configApprove = await WriteContractPreparedArgs()
	
		const { hash } = await writeContract({
			address: process.env.NEXT_PUBLIC_TOKEN_ADDRESS ? `0x${process.env.NEXT_PUBLIC_TOKEN_ADDRESS}` : '0x',
			abi: erc20ABI,
			functionName: 'approve',
			args:[process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS ? `0x${process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS}` : '0x'  , BigNumber.from('1000000000000000000000000').toBigInt()],
			});

		if (hash) {
			await getInitValue();
			setStakeVisibility(true);
			setEnableLoading(false);
			setEnableVisibility(false);
		}
	} catch (error:any) {
		alert(error.message);
		console.log(error);
		setEnableLoading(false);
	}
	
  }

  //Stake

  const stake = async () => {
	setStakeLoading(true);
	try {
		//const configStake = await prepareWriteContract()
		const packageCount = stakeValue ? (stakeValue / 500000) : 0;
		const packageCountArg = BigNumber.from(packageCount.toString()).toBigInt();

		const { hash } = await writeContract({
			address: process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS ? `0x${process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS}` : '0x',
			abi: poolABI,
			functionName: 'stake',
			args:[packageCountArg]
		  });

		if (hash) {
			window.location.reload();
			setStakeLoading(false);
			setStakeVisibility(false);
		}
	}
	catch (error:any) {
		console.log(error);
		setStakeLoading(false);
		setStakeVisibility(true);
		if (error.message.indexOf('User rejected request') != -1) {
			alert('User rejected request');
		} else if (error.message.indexOf('transfer amount exceeds allowance') != -1) {
			alert('Transfer amount exceeds allowance. Please click "Enable" to approve for more CAVAT usage');
		} else if (error.message.indexOf('Pool is closed') !== -1) {
			alert('Pool is closed');
		} else if (error.message.indexOf('Pool is expired') !== -1) {
			alert('Pool is expired');
		} else if (error.message.indexOf('Insufficient funds') !== -1) {
			alert('Insufficient funds. You do not have enough CAVAT');
		} else if (error.message.indexOf('User rejected the request') !== -1){
			// do nothing
		} else {
			alert(error.message);
		}
	}
  }

  //Claim

  const claim = async () => {
	try {
		if (myReward > 0) {
			const { hash } = await writeContract({
				address: process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS ? `0x${process.env.NEXT_PUBLIC_POOL_CONTRACT_ADDRESS}` : '0x',
				abi: poolABI,
				functionName: 'redeem'
			  });
	
			if (hash) {
				await getInitValue();
				window.location.reload();
			}
		}
	}
	catch (error:any) {
		console.log(error);
		// alert(error.message);
		if (error.message.indexOf('No available reward') != -1) {
			alert('No available reward');
			setEnableVisibility(true)
		} else {
			alert(error.message);
		}
	}
  }

  const getTotalStaked = async () => {
	const config = getReadPoolContractConfig('TotalStaking', []);
	const data = await readContract(config);
	return data;
  }

  const getMyStaked = async()=>{
	const config = getReadPoolContractConfig('MyStake', [account.address]);
	var stakeIndex:any = await readContract(config);
	if(parseInt(stakeIndex) > 0){
		const config = getReadPoolContractConfig('AllStakes', [stakeIndex]);
		const data:any = await readContract(config);
		return data[3] ? 0 : getDecimalNumber(data[1].toString());
	}

	return 0;
  }

  const getMyReward = async () => {
	const config = getReadPoolContractConfig('GetReward', [account.address]);
	const data = await readContract(config);
	return data;
  }

  const getBalance = async () => {
	const config = getReadTokenContractConfig('balanceOf', [account.address]);
	const data = await readContract(config);
	return data;
	}

  return (
	<>
		<CavatarHeader loginCallback = {setLoginStatus} />

			<Modal opened={opened} onClose={close} title="Stake" centered>
			<Stack align="center" justify="flex-start" spacing="xl">
				<NumberInput
				onChange={setStakeValue}
				size = "xl"
				variant = "filled"
				min = {0}
				max = {10000000}
				decimalSeparator=","
				thousandsSeparator="."
				label="Confirm Stake CAVAT"
				defaultValue={0}
				precision={0}
				step={500000}
					formatter={(value) =>
					!Number.isNaN(parseFloat(value))
						? `CAVAT ${value}`.replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ',')
						: 'CAVAT '
					}
				/>
				<Button loading={stakeLoading} disabled={(stakeValue == 0) ? true : false}  onClick={()=>stake()} radius="md" size="md">Stake</Button>
			</Stack>
			</Modal>
			
			<main  className={styles.main}>
				<Stack align="center" justify="flex-start" spacing="xs">
				<Avatar radius="xl" size="xl" />
				<Title order={3} size="h1">
					{shortenHex(account.address ? account.address : '', 4)}
				</Title>
				<Paper shadow="xl" p="xl" className='poolbox'>
					<Title p="sm" order={2}>Stake CAVAT get BUSD</Title>
					<Divider my="sm" />
					
					<Flex
					p="sm"
					mih={50}
					gap="xl"				  
					justify="space-between"
					align="flex-start"
					direction="row"
					wrap="wrap"
					>
						<Stack spacing={0}>
						<Title order={4}>{ myStaked.toLocaleString() } CAVAT</Title>
						<Text c="dimmed">Staked</Text>
						</Stack>
						<Stack spacing={0}>
						<Title order={4}>{myBalance.toLocaleString()} CAVAT</Title>
						<Text c="dimmed">Balance</Text>
						</Stack>
						
						<Stack spacing={0}>
						<Title order={4}>{ totalStaked.toLocaleString() } CAVAT</Title>
						<Text c="dimmed">Total Staked</Text>
						</Stack>
					</Flex>
					<Divider my="sm" />
					<Flex
					mih={100}
					gap="md"
					justify="space-between"
					align="flex-start"
					direction="row"
					wrap="wrap"
					>
						<Stack spacing={0}>
						<Title order={4}>193.6%</Title>
						<Text c="dimmed">APY</Text>
						</Stack>
						<Stack spacing={0}>
						<Title order={4}>90 days</Title>
						<Text c="dimmed">Ends in</Text>
						</Stack>
						<Stack spacing={0}>
						<Title order={4}>50M CAVAT</Title>
						<Text c="dimmed">Pool volume</Text>
						</Stack>
						<Stack spacing={0}>
						<Title order={4}>{ myReward.toLocaleString() } BUSD</Title>
						<Text c="dimmed">Claimable</Text>
						</Stack>
										
					</Flex>

					{loginStatus ? (
							<Flex align="center" justify="center" gap="xl">
								{stakeVisibility ? (<Button onClick={open} radius="lg" size="md">Stake</Button>) : (<></>)}
								{enableVisibility ? (<Button loading={enableLoading} onClick={() => approve()} radius="lg" size="md">Enable</Button>) : (<></>)}
								{claimVisibility ? (<Button loading={claimLoading} disabled = {claimDisabled} onClick={()=>claim()} radius="lg" size="md">Claim BUSD</Button>) : (<></>)}
							</Flex>
						)
						: (
							<Center>
								<Web3Button avatar="hide" icon="hide" label="Connect Wallet" />
							</Center>
						)
					}

				</Paper>
				</Stack>
				
			</main>
		<CavatarFooter/>
	</>
  )
}
