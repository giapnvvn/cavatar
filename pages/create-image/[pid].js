import {LoadingOverlay, Box, Container, Card, Text, Group, Title , Flex, Space, createStyles, Image, Textarea, Modal, Center, rem, SimpleGrid, Button, Stack, RingProgress, Loader, MediaQuery, Grid } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useDisclosure } from '@mantine/hooks';
import { useEffect, useState } from 'react';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import CavatarFooter from '@/components/CavatarFooter';
import HeadMeta from '@/components/HeadMeta';
import { useRouter } from 'next/router';
import axios from "axios";
import data from '../../data/data.json';
import PromptsGrid from '@/components/PromptsGrid';
import { ArrowLeft } from "tabler-icons-react";

import { sha256, sha224 } from 'js-sha256';
import { getDiscordUsername,getGmailUsername, getPromptCategories } from "../../util";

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

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export default function Home() {
  const { classes } = useStyles();

  const [opened, { open, close }] = useDisclosure(false);
  const [processing, setProcessing] = useState(false);
  const [percent, setPercent] = useState(0);
  const [output, setOutput] = useState(["", "", "", ""]);
  const [prompt, setPrompt] = useState();
  const [username, setUsername] = useState('');
  const router = useRouter();
  const [valid, setValid] = useState(false);
  const [model, setModel] = useState();
  const [currentImg, setCurrentImg] = useState('');
  const [pageLoad, setPageLoad] = useState(true);
  const promptsByCat = getPromptCategories();
  const account = useAccount();

  useEffect(()=>{
	// check for invalid PID
	const initData = async () => {
		const path = window.location.pathname;
		const pid = path.replace('/create-image/', '');
		await isValidPID(pid);
		};

	initData();
  }, []);

  async function isValidPID(pid){
	// query to server to check the validity
	axios
	   .post(
		process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
		{
			act: "get_model_info",
			pid
		}
	   )
	   .then(async function(response){
			const model = response.data.data;
			setModel(model);
			setValid(true);
			setPageLoad(false);
	   })
	   .catch(function(error) {
			setValid(false);
			setPageLoad(false);
			console.error(error);
	  	});
  }

  async function imageDetail(imageId){
	  setCurrentImg(output[imageId]);
	  if(currentImg == null || currentImg == '') return;
	  open();
  }

  const fb_capi_create_avatars = () => {
	const now = (Date.now() - 0.5 * 24 * 60 * 60 * 1000) / 1000;
	const gmtDate = new Date(now).toUTCString();
	const eventTimestmap = new Date(gmtDate).getTime();
	axios.post(
		`https://graph.facebook.com/v18.0/${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}/events?access_token=${process.env.NEXT_PUBLIC_FACEBOOK_ACCESS_TOKEN}`,
		{
			"data": [
				{
				   "event_name": "Create Avatars",
				   "event_time":eventTimestmap,
				   "event_id": "c_create_avatars",
				   "event_source_url": "https:\/\/cavatar.io",
				   "user_data": {
					  "em": sha256(account.address ? account.address.toString() : (getDiscordUsername() ? getDiscordUsername() : getGmailUsername())),
				   }
				}
			 ],
		}
	)
}

	const get_balance = async () => {
		axios
		.post(
			"api/api.php",
			{
				act: "sync_balance",
			}
		)
		.then(
			function(response){
				if(response.data.code != 400){
					localStorage.setItem('cavatar_balance', response.data.data.cavatar_balance)

				} else {
					console.log(response.data.message);
				}
				setLoading(false);
			}
		).catch(function(error) {
			console.log(error);
		});
	}

  async function createImage(inputPrompt, username){
	await get_balance();
	const cost = 80;
	const storedBalance = localStorage.getItem('cavatar_balance');
	const balance = storedBalance !== null ? parseInt(storedBalance) : 0;
	if (balance < cost) {
		alert('Please add more credit to create the model')
		return;
	}
	if (balance < cost) {
		alert('Please add more credit to generate avatars')
		return;
	}
	fb_capi_create_avatars();

	  notifications.show({
		id: 'create-image',
		withCloseButton: false,
		autoClose: false,
		title:  model.title,
		message: prompt,
		icon: <RingProgress size={60} thickness={5} sections={[ { value: 0, color: 'cyan' }, ]} />,
		loading: false,
	  });

	  if(processing) return;

	  setPercent(0);
	  setProcessing(true);

	  axios
	   .post(
		process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
		{
			act: "create",
			prompt: inputPrompt,
			username: username,
			pid: router.query.pid
		}
	   )
	   .then(async function(response){
			if (response.data.code == '200') {
				var sessionData = JSON.parse(response.data.data);
				var sessionId = sessionData.id;
				await checkProgress(sessionId, router.query.pid);
          	} else {
				alert(response.data.message);
			}
	   })
	   .catch(function(error) {
			console.error(error);
	  	});
  }

  async function checkProgress(sessionId, model = ''){

	var currentPercent = 0;

	axios
	.post(
		process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
		{
			act: "check_image_progress",
			session_id: sessionId,
		}
	).then(async function(response){

		currentPercent = parseInt(response.data.data.progress);
		setPercent(currentPercent);
		notifications.update({
			id: 'create-image',
			withCloseButton: false,
			autoClose: false,
			title: model.title,
			message: prompt,
			icon: <RingProgress
					size={60}
					thickness={5}
						sections={[
						{ value: currentPercent, color: 'cyan' },
						]}
			/>,
			});

		if(response.data.data && response.data.data.output != null && response.data.data.output != "" || currentPercent == 100){
			await sleep(500);
			var imageOutput = ['','','',''];
			for(var i = 0; i < 4; i++){

					if((i < response.data.data.output.length) && (response.data.data.output[i] != null)){
						imageOutput[i] = response.data.data.output[i];
					}
			}
			setOutput(imageOutput);
			notifications.clean();
			setProcessing(false);
			return;
		} else {
			console.log('No response', response.data);
			// check again
			await sleep(2000);
			checkProgress(sessionId, model);
		}
	})
  }

  const tryPrompt = (samplePrompt) => {
	setPrompt(samplePrompt);
	const promptBox = document.getElementById('prompt-box')
    promptBox?.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" });
  }

  const gridPrompts = () => {
	Object.keys(promptsByCat).forEach(key => {
		var html = promptsByCat[key].map((prompt) => {
			return (
			<Grid.Col span={6} xs={6} md={3}>
				<Card shadow="sm" padding="lg" radius="md" withBorder>
					<Card.Section>
						<Image src={prompt.image} />
					</Card.Section>
		
					<Group position="apart" mt="md" mb="xs">
						<Text weight={500} lineClamp={1}>{prompt.name}</Text>
					</Group>
		
					<Text size="sm" color="dimmed" lineClamp={3}>
						{prompt.prompt}
					</Text>
		
					<Button onClick={()=>{tryPrompt(prompt.prompt)}} variant="light" color="blue" fullWidth mt="md" radius="md">
						Try this prompt
					</Button>
				</Card>
			</Grid.Col>);});
		
		return html;
	})
  }

  return (
	<>

	  <CavatarHeaderMega/>
      

	  <Space h="xl"/>
	  <main className={styles.main}>

	  	<Container>
		  	<Space h="xl"/>
		  	<h1 className='gradientHeading' ><a href='/models'><ArrowLeft /></a>{model ? ' model: ' + model.title : ' '}</h1>
			<Flex  direction={{ base: 'column', sm: 'row' }} >
				<MediaQuery largerThan="md" styles={{ display: 'none', width:'fit-content', marginTop:'30px'}}>
					<SimpleGrid cols={2} spacing="xs" verticalSpacing="xs" style={{marginTop: '20px'}}>
						<Image onClick={() => imageDetail(0)} width="100%" src={output[0]} alt="With default placeholder" withPlaceholder placeholder={<Text align="center">Your Cavatar <br></br> will appear here</Text>}/>
						<Image onClick={() => imageDetail(1)} width="100%" src={output[1]} alt="With default placeholder" withPlaceholder placeholder={<Text align="center">Your Cavatar  <br></br> will appear here</Text>}/>
						<Image onClick={() => imageDetail(2)} width="100%" src={output[2]} alt="With default placeholder" withPlaceholder placeholder={<Text align="center">Your Cavatar  <br></br> will appear here</Text>}/>
						<Image onClick={() => imageDetail(3)} width="100%" src={output[3]} alt="With default placeholder" withPlaceholder placeholder={<Text align="center">Your Cavatar  <br></br> will appear here</Text>}/>
					</SimpleGrid>
				</MediaQuery>

				<MediaQuery smallerThan="md" styles={{ display: 'none',  width:'fit-content'}}>
					<SimpleGrid cols={2} spacing="xs" verticalSpacing="xs" style={{marginTop: '20px'}}>
						<Image sx={{cursor: 'pointer'}} onClick={() => imageDetail(0)} width={160} height={242} src={output[0]} alt="With default placeholder" withPlaceholder placeholder={<Text align="center">Your Cavatar  <br></br>  will appear here</Text>}/>
						<Image sx={{cursor: 'pointer'}} onClick={() => imageDetail(1)} width={160} height={242} src={output[1]} alt="With default placeholder" withPlaceholder placeholder={<Text align="center">Your Cavatar  <br></br>  will appear here</Text>}/>
						<Image sx={{cursor: 'pointer'}} onClick={() => imageDetail(2)} width={160} height={242} src={output[2]} alt="With default placeholder" withPlaceholder placeholder={<Text align="center">Your Cavatar  <br></br> will appear here</Text>}/>
						<Image sx={{cursor: 'pointer'}} onClick={() => imageDetail(3)} width={160} height={242} src={output[3]} alt="With default placeholder" withPlaceholder placeholder={<Text align="center">Your Cavatar  <br></br> will appear here</Text>}/>
					</SimpleGrid>
				</MediaQuery>

				<Box pos="relative" sx={{flex: 1}}>
					<LoadingOverlay visible={pageLoad && !valid} overlayBlur={0.5} />
					<Stack id="prompt-box" spacing="xs" w={{base: '100%', sm: '100%'}} p={{base: "sm"}} ml={{md: "lg"}} >
						<Textarea
						placeholder="Your imagination. For example: 'In anime style', 'In classic art style' ...etc..."
						label="How do you want to look like? Enter your custom prompt here, or use one of our example below"
						radius="lg"
						autosize
						value={prompt}
						onChange={(event) => setPrompt(event.currentTarget.value)}
						minRows={10}
						maxRows={12}
						/>

						<Button disabled = {!model} loading = {processing } onClick={() => createImage(prompt,username)} radius="md" size="lg">
							Generate Avatar (80 credits / 4 avatars)
						</Button>
					</Stack>
				</Box>
			</Flex>

			<Space h={45}/>
			<Title order={2}>Our Prompts suggestions</Title>
			<Text className='italic'>Try our selected prompts below to quickly generate the most beautiful version of you</Text>
			<Space h="xl" />
			
			<PromptsGrid tryPrompt={tryPrompt} />

		</Container>

		<Modal size="auto" opened={opened} onClose={close} title="Your avatar" centered>
			<MediaQuery smallerThan="md" styles={{"display":"none"}}>
				<Image width={512} height={768} src={currentImg} alt="With default placeholder" withPlaceholder />
			</MediaQuery>
			<MediaQuery largerThan="md" styles={{"display":"none"}}>
				<Image width={300} height={450} src={currentImg} alt="With default placeholder" withPlaceholder />
			</MediaQuery>
	  	</Modal>
	  </main>
	<CavatarFooter/>
	</>
  )
}
