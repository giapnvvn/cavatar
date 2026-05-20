import { Container, createStyles, Modal, Avatar, Badge,  Group, rem,Card, Text, Button, Stack, Title, Loader, Grid, Center, Flex } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Masonry } from 'react-plock';
import Link from 'next/link';
import styles from '@/styles/Home.module.css'
import CavatarHeader from '@/components/CavatarHeader';
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import CavatarFooter from '@/components/CavatarFooter';
import { DragnDropForm } from '@/components/DragnDropImages';
import { useState, useEffect } from 'react';
import { userLoggedIn, getUserToken } from '@/util';
import router from 'next/router';
import axios from "axios";
import { useAccount } from 'wagmi';
import { CirclePlus, Photo, Plus } from 'tabler-icons-react';
import { redirect } from 'next/navigation';
import { useRouter } from 'next/router';
import Head from "next/head";
import HeadMeta from '@/components/HeadMeta';

axios.defaults.baseURL = process.env.NEXT_PUBLIC_BACKEND_PATH;
axios.defaults.headers.common['Authorization'] = getUserToken();

interface IModel {
	title: string;
	image: string;
	date: string,
	status: string,
	pending_images : string,
	id: string,
	progress: number,
	tensors_url: string
}

const useStyles = createStyles((theme) => ({
	title: {
		color: theme.colorScheme === 'dark' ? theme.white : theme.black,
		fontFamily: `Greycliff CF, ${theme.fontFamily}`,
		fontSize: rem(40),
		lineHeight: 1.2,
		fontWeight: 700,
		[theme.fn.smallerThan('xs')]: {
		  fontSize: rem(28),
		},
	  },
}))

export default function Models() {
  	const [opened, setOpened] = useState(false);
	const [loading, setLoading] = useState(false);
  	const [models, setModels] = useState<IModel[]>();
  	const account = useAccount();
	const { classes, cx } = useStyles();

	const router = useRouter();

	const onUploadCompleted = () => {
		getModels();
		setOpened(false);
	}

	useEffect(() => {

		const fetchData = async () => {
			getModels();
		}

		if (!userLoggedIn()) {
			router.push('/login')
		} else {
			fetchData();
		}
  	}, [])

	if (!userLoggedIn()) {
		return (<></>);
	}

	async function sleep(ms: number) {
		return new Promise(resolve => setTimeout(resolve, ms));
	}

	async function getModels(){
		axios
		.post(
			process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
			{
				act: "my_models"
			}
		).then(async function(response){
			setModels(response.data.data);
		}).catch(function(error) {
			console.log(error);
		});
	}

	async function checkProgress(model_id: string){
		if(loading) return;
		var currentPercent = 0;
		await sleep(500);

		setLoading(true);
		axios
		.post(
			process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
			{
				act: "check_image_progress",
				model_id,
			}
		).then(async function(response){
			setLoading(false);
			currentPercent = parseInt(response.data.data.progress);
			var tensors_url = response.data.data.output ? response.data.data.output : '';
			var updatedModels:any = [];
			if(models){
				for(var i = 0; i < models?.length; i++){
					var item = models[i];

					if(item.id == model_id){
						item.progress = currentPercent;
						item.tensors_url = tensors_url;
					}

					if(item.progress == 100){
						item.status = 'ready';
					}

					updatedModels.push(item);
				}
			}

			setModels(updatedModels);
		}).catch(function(error) {
			setLoading(false);
			console.log(error);
		});
	  }

	  const gridModels = models?.map((item)=>(
		<Grid.Col span={6} xs={6} sm={3} md={12/3} >
			<Card h='100%' style={{margin:5, background: 'rgb(249 249 249)'}} padding="xl" shadow="xl" radius="md" >

				<Group mt="md" mb="xs">
					<Avatar size="xl" radius="lg" src={item.image}/>
					<Stack spacing="xs">
						<Text weight={500}>{item.title}</Text>
						<Badge color={(item.status == 'ready' && item.tensors_url != '') ? 'green' : 'yellow'} variant="light">
							{(item.status == 'ready' && item.tensors_url != '') ? 'Ready' : 'Training'}
						</Badge>
					</Stack>
				</Group>


				{(item.status != 'ready' || item.tensors_url == '') &&
				<><Button loading={loading} title='Click to update progress' variant="light" color="blue" mt="md" radius="md" onClick={()=>{checkProgress(item.id)}}>
					Current progress: {(item.progress == 100 && item.tensors_url == '') ? '99' : item.progress}%
					</Button>
				<Text size={12} c="dark.5" mt="sm">Click above button to check for current progress. It usually takes 5-10 minutes to complete</Text></>
				}

				{(item.status == 'ready' && item.tensors_url != '') &&
					<Stack>
						<Link  href={item.pending_images === '1' ? '/my-avatar?model=' + item.id : "/create-image/" + item.id}>
							<Button variant="light" color="blue" mt="md" radius="md">
								{item.pending_images === '1' ? 'Create 50 avatars' : 'Create avatar'}
							</Button>
						</Link>
						<Text size={12} c="dark.5" mt="sm">Click Create button to create your AI Avatars using your own prompts</Text>
					</Stack>
				}
			</Card>
		</Grid.Col>
	  ))

	return (
		<>
			<Modal size="lg" opened={opened} onClose={() => setOpened(false)} centered
				overlayProps={{
					color: 'dark',
					opacity: 0.55,
					blur: 3,
				}}
				>
				<Stack p={0} align="left" justify="flex-start" spacing="xs">
					<Center mt={0} mb="xl"><Title order={2}>Create a model</Title></Center>
					<DragnDropForm onUploadCompleted = {onUploadCompleted}/>
				</Stack>
			</Modal>
			<CavatarHeaderMega/>
			

				<Container mt={90} size="lg">
					{!models &&
						<Center><Loader/></Center>
					}

					{models &&
					<>
						<Stack align="center">
							<Center><Title order={1} className={classes.title} c="blue">Create AI Avatar</Title></Center>
							<Text ta="center" c="dimmed">Create AI Avatars with your own prompts - unleash your creativity, <br></br> or get a set of 50 AI avatars in 50 different styles with a lower price. Try it right now!</Text>
							<Center><Button onClick={()=>setOpened(true)} w={200} size="sm" fz="lg">Upload photos</Button></Center>
						</Stack>
						<Stack mt={90} align="flex-start" justify="flex-start" spacing="xs">
							<Flex w="100%" justify='space-between'><Title order={1}>My Models</Title><Button size="lg" leftIcon={<Photo/>} variant='outline' radius='xl' component='a' href="/my-avatar">My Avatars</Button></Flex>
							<Text fz="lg">Create and manage your models</Text>
							<Grid gutter={35}>
								<Grid.Col miw={300} mih={350} span={6} xs={6} sm={3} md={12/3} >
									<Card onClick={()=>setOpened(true)} h='100%' style={{cursor:'pointer', margin:5, background: 'rgb(231 231 231)'}} padding="xl" shadow="xl" radius="md" >
										<Stack w="100%" h='100%' justify='center' align='center'>
											<Plus size="90" color="gray" strokeWidth={2}/>
											<Title fz='xl' c="gray" fw={600}>Create new model</Title>
										</Stack>
									</Card>
								</Grid.Col>
								{gridModels}
							</Grid>
						</Stack>
					</>
					}
				</Container>
			<CavatarFooter/>
		</>
	)
}
