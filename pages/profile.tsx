import { createStyles, Modal,Avatar,Center,Paper,Badge, Header, Autocomplete, Group, Burger, rem,Card,AspectRatio,SimpleGrid,Text,Grid,Overlay,Button,Input,Stack,Title,Tabs } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Masonry } from 'react-plock';
import Link from 'next/link'
import styles from '@/styles/Home.module.css'
import CavatarHeader from '@/components/CavatarHeader';
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import CavatarFooter from '@/components/CavatarFooter';
import { DragnDropForm } from '@/components/DragnDropImages';
import { useAccount } from 'wagmi';

const mockdata = [
	{
		title: 'User 001',
		image:
		'https://i.pinimg.com/564x/76/d6/90/76d690f2c434747c76bc7dc79af17701.jpg',
		date: 'August 18, 2022',
		status: 'processing'
	},
  	{
		title: 'User 002',
		image:
		'https://i.pinimg.com/564x/5b/48/32/5b48322ee941deaeb73043a9729d17b7.jpg',
		date: 'August 18, 2022',
		status: 'ready'
	},
	{
		title: 'User 003',
		image:
	  	'https://i.pinimg.com/474x/68/6d/da/686ddafb154d4eac9a65cec89d8af329.jpg',
		date: 'August 18, 2022',
		status: 'ready'
	},
	{
		title: 'User 001',
		image:
		'https://i.pinimg.com/564x/76/d6/90/76d690f2c434747c76bc7dc79af17701.jpg',
		date: 'August 18, 2022',
		status: 'ready'
	},
	  {
		title: 'User 002',
		image:
		'https://i.pinimg.com/564x/5b/48/32/5b48322ee941deaeb73043a9729d17b7.jpg',
		date: 'August 18, 2022',
		status: 'ready'
	},
	{
		title: 'User 003',
		image:
		  'https://i.pinimg.com/474x/68/6d/da/686ddafb154d4eac9a65cec89d8af329.jpg',
		date: 'August 18, 2022',
	}
  
];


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
  
  return (
	<>
		<CavatarHeaderMega/>
		<main  className={styles.main}>
			<Stack align="center" justify="flex-start" spacing="xs">
			<Avatar radius="xl" size="xl" />
			<Title order={3} size="h1">
			{account.address ? account.address : ''}
			</Title>
			
			</Stack>
			
		</main>
		<CavatarFooter />
	</>
  )
}
