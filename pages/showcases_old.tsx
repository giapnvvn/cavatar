import { createStyles, rem, Card, Stack,Title, Loader, Text } from '@mantine/core';
import { Masonry } from 'react-plock';
import styles from '@/styles/Home.module.css'
import CavatarHeader from '@/components/CavatarHeader';
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import { useState, useEffect } from 'react';
import { userLoggedIn } from '@/util';
import router from 'next/router';
import axios from "axios";
import { useAccount } from 'wagmi';
axios.defaults.baseURL = process.env.NEXT_PUBLIC_BACKEND_PATH;
axios.defaults.headers.common['Authorization'] = (typeof window !== 'undefined' && typeof localStorage.getItem("session") !== 'undefined' && localStorage.getItem("session") != '') ? 'Bearer ' + localStorage.getItem("session") : '';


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

interface IModel {
	prompt: string;
	image: string;
	wallet: string
}

export default function Showcases() {
  	const { classes } = useStyles();
  	const [opened, setOpened] = useState(false);
	const [loading, setLoading] = useState(false);
  	const [percent, setPercent] = useState(0);
  	const [output, setOutput] = useState(["", "", "", ""]);
  	const [models, setModels] = useState<IModel[]>();
  	const account = useAccount();

 	const onUploadCompleted = () => {
		getModels();
		setOpened(false);
  	}

	useEffect(() => {
		const fetchData = async () => {
			getModels();
		}

		fetchData();
  	}, [])

	async function getModels(){
		axios
		.post(
			process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
			{
				act: "showcases"
			}
		).then(async function(response){
			setModels(response.data.data);
		}).catch(function(error) {
			console.log(error);
		});
	}

	return (
		<>
			<CavatarHeaderMega/>
			<main  className={styles.main}>
				<Stack align="flex-start" justify="flex-start" spacing="xs">

					{!models &&
						<Loader />
					}

					{models &&
					<Stack  align="flex-start" justify="flex-start" spacing="xs">

						<Title order={1}>Showcases</Title>
						<Masonry
							items={models}
							config={{
							columns: [1, 2, 4],
							gap: [24, 12, 6],
							media: [640, 768, 1024],
							}}
							render={(item, idx) => (

							<Card  style={{width:300}} padding="xs" shadow="xl" radius="md">
								<img style={{maxWidth:'100%'}} src={item.image} />
								<Text size={12} style={{padding: '3px 0px', display: 'inline-block'}}>Prompt: {item.prompt}</Text>
							</Card>
							)}
						/>
					</Stack>

					}

				</Stack>

			</main>
		</>
	)
}
