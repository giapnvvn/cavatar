import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Box, RingProgress, Center, Modal , Image, Flex, Chip, Skeleton, Spoiler} from '@mantine/core';
import { Masonry } from 'react-plock';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import axios from "axios";
import CavatarFooter from '@/components/CavatarFooter';
import data from '../data/data.json';
import { ArrowLeft, ChevronLeft, ChevronRight, Download, Filter, Share, X} from 'tabler-icons-react';
import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useDisclosure } from '@mantine/hooks';
import { useRouter } from 'next/router';
import { userLoggedIn, getUserToken, getDiscordUsername, getGmailUsername } from "../util";
import { sha256, sha224 } from 'js-sha256';
import HeadMeta from '@/components/HeadMeta';
import MasonryLayout from "react-fast-masonry";

const useStyles = createStyles((theme) => ({
  header: {
	paddingLeft: theme.spacing.md,
	paddingRight: theme.spacing.md,
  },

  inner: {
	height: rem(68),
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

}));

interface AvatarProps {
	_id : string,
	prompt: string;
	image: string;
	model_id: string;
}

interface AvatarWithIndexProps extends AvatarProps {
	index: number;
  }

interface ModelProps {
	id : string;
	title : string;
	image : string;
	status : string;
	date: string;
	created : string;
	progress: string;
	tensors_url :string;
}

interface AvatarProgress {
	[image_id: string]: number;
}

interface AvatarImage {
	[image_id: string]: string;
}

async function sleep(ms: number) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

export default function MyAvatars() {

	const fb_capi_view_my_avatar = () => {

		const now = (Date.now() - 0.5 * 24 * 60 * 60 * 1000) / 1000;
        const gmtDate = new Date(now).toUTCString();
        const eventTimestamp = new Date(gmtDate).getTime();
		axios.post(
		  `https://graph.facebook.com/v18.0/${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}/events?access_token=${process.env.NEXT_PUBLIC_FACEBOOK_ACCESS_TOKEN}`,
		  {
			"data": [
			  {
				 "event_name": "View My Avatars",
				 "event_time":eventTimestamp,
				 "event_id": "c_view_my_avatar",
				 "event_source_url": "https:\/\/cavatar.io",
				 "user_data": {
							  "em": sha256(getDiscordUsername() ? getDiscordUsername() : getGmailUsername()),
						   }
			  }
			 ],
		  }
		)
	  }

	const router = useRouter();

	useEffect(() => {

		if (!userLoggedIn()) {
			router.push('/login')
		} else {
			fb_capi_view_my_avatar();
		}
  	}, [])

	if (!userLoggedIn()) {
		return (<></>);
	}

	const { model } = router.query;
  	const { classes } = useStyles();
	const [loading, setLoading] = useState(true);
	const [loadingAvatars, setLoadingAvatars] = useState(true);
	const [opened, { open, close }] = useDisclosure(false);
	const [selectedModel, setSelectedModel] = useState('all');
	const [modalContent,setModalContent] = useState({index: -1, image: '', prompt:''})
	const [myAvatars, setMyAvatars] = useState<AvatarProps[]>();
	const [myModels, setMyModels] = useState<ModelProps[]>();
	const [updateAvatarsProgress, setUpdateAvatarsProgress] = useState<AvatarProgress>({});
	const [updateAvatarsImage, setUpdateAvatarsImage] = useState<AvatarImage>({});
	const [avatarsWithIndex, setAvatarsWithIndex] = useState<AvatarWithIndexProps[]>([]);
	const [filteredAvatarsWithIndex, setFilteredAvatarsWithIndex] = useState<AvatarWithIndexProps[]>([]);
	const [switchingModel, setSwitchingModel] = useState(false);
	const handleClickOnAvatar = (index: number) => {
		setModalContent(avatarsWithIndex[index]);
	  };
	
	  const handleChangeModel = (value: string) => {
		setSelectedModel(value);
	  };
	
	  async function updatePendingImage(image_id: string) {

		axios
		  .post(
			process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
			{
			  act: "update_pending_image",
			  image_id: image_id,
			}
		  )
		  .then(async function (response) {

			if (response.data.code == '200') {

				setUpdateAvatarsProgress((prev)=>({
					...prev,
					[image_id] : response.data.data.progress,
				}))

			if (response.data.data.progress !== 100) {
				await sleep(2000);
				updatePendingImage(image_id);
			  } else {
				setUpdateAvatarsImage((prev)=>({
					...prev,
					[image_id] : response.data.data.output[0],
				}))
				// Update myAvatars
				const updatedMyAvatars = myAvatars?.map(item => {
					if (item._id === image_id) {
					return { ...item, image: response.data.data.output[0] };
					} else {
					return item; 
					}
				});
				
				setMyAvatars(updatedMyAvatars);
  
				await sleep(500);
			  }
			} else {
			  alert(response.data.message);
			}
		  })
		  .catch(function (error) {
			console.error(error);
		  });

	  }
	
	  useEffect(() => {
		const fetchAvatar = async () => {
		  try {
			const response = await axios.post(
			  process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
			  {
				act: "my_avatar",
			  }
			);
			setMyAvatars(response.data.data);
		  } catch (error) {
			console.log(error);
		  };
		}
		fetchAvatar();
	
		const fetchModels = async () => {
		  try {
			const response = await axios.post(
			  process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
			  {
				act: "my_models",
			  }
			);
			setMyModels(response.data.data);
		  } catch (error) {
			console.log(error);
		  };
		}
		fetchModels();
	
	  }, []);
	
	  useEffect(() => {
		if (myAvatars) {
		  setLoading(false);
		  const avatarsWithIndex = myAvatars ? myAvatars.map((item, index)=>({ index, ... item})) : [];
		  setAvatarsWithIndex(avatarsWithIndex)
		  setLoadingAvatars(false);
		}
	  }, [myAvatars]);

	  useEffect(() => {
		if (!router.isReady) return;
		if (model && typeof model === 'string') {
		  	setSelectedModel(model);
		}
	  }, [router.isReady, model]);
	
	  useEffect(() => {
		if (selectedModel && myAvatars) {
		  	const pendingAvatars = myAvatars.filter((item: any) => item.image === 'pending' && item.model_id === selectedModel);
		  	fetchAndUpdatePendingAvatars(pendingAvatars);
			pendingAvatars.forEach(item => {
				if (!updateAvatarsProgress[item._id]) {
					updateAvatarsProgress[item._id] = 0
				}
			});

		}
	  }, [selectedModel, myAvatars]);

	  const fetchAndUpdatePendingAvatars = async (pendingAvatars: AvatarProps[]) => {

		if (pendingAvatars && pendingAvatars.length > 0) {
		  const item = pendingAvatars[0]; // Get the first pending avatar
		  updatePendingImage(item._id);
		  const updatedPendingAvatars = pendingAvatars.filter(avatar => avatar._id !== item._id);
		  fetchAndUpdatePendingAvatars(updatedPendingAvatars);
		} else {
		  return;
		}
	  };

	  useEffect(() => {
		setSwitchingModel(true);
		if (selectedModel !== 'all'){
			const filteredAvatarsWithIndex = avatarsWithIndex.filter((avatar)=>{
				return avatar.model_id === selectedModel;
			}) 
			setFilteredAvatarsWithIndex(filteredAvatarsWithIndex)
		} else {
			setFilteredAvatarsWithIndex(avatarsWithIndex)
		}
	  }, [selectedModel, avatarsWithIndex]);

	  console.log(updateAvatarsProgress)

	return (
		<>
			<CavatarHeaderMega/>
			

				<Container mt={90} size="lg">
					<Group position='apart' mb="md">
						<Link  href="/models"><ArrowLeft size='48' strokeWidth={2}/></Link>
						<Title mt={-40} w={'100%'} ta="center" c='blue' className={classes.title}>
							My Avatars
						</Title>
					</Group>
					{loading &&
						<Center><Loader /></Center>
					}
					{!loading &&
						<Stack  align="flex-start" justify="flex-start" spacing="md">
							<Modal size="lg" opened={opened} onClose={close} styles={{body: {paddingLeft: 0,paddingRight: 0}, header: {paddingTop: 10, paddingBottom:0}}}>
								<Flex>
									<Button mt={200} mx={0} px={5} h={100} data-disabled={modalContent.index < 1 ? 'true' : null} onClick={() => handleClickOnAvatar(modalContent.index - 1)} variant='subtle'><ChevronLeft size={48}/></Button>
									<Stack w="calc(100% - 200)">
										<Group spacing={0}>
											<Button px='xs' ml={-12} component='a' variant='subtle' href={modalContent.image} download=""><Download/></Button>
											<Button px='xs' variant='subtle'><Share/></Button>
										</Group>
										<Image src={modalContent.image}></Image>
										<Text c="dimmed">
											{modalContent.prompt}
										</Text>
									</Stack>
									<Button mt={200} mx={0} px={5} h={100} data-disabled={modalContent.index == avatarsWithIndex.length - 1 ? 'true' : null} onClick={() => handleClickOnAvatar(modalContent.index + 1)} variant='subtle'><ChevronRight size={48}/></Button>
								</Flex>
							</Modal>

							<Spoiler maxHeight={150} showLabel="More" hideLabel="Hide" className='spolier-models'>
								<Chip.Group multiple={false} value={selectedModel} onChange={handleChangeModel}>
									<Group mt={60} px="sm" position="center">
										<Center><Title mr='xl' order={3}>Model </Title></Center>
										<Chip variant="filled" value='all'>All</Chip>
										{myModels?.map((model)=>(
											<Chip variant="filled" value={model.id}>{model.title}</Chip>
										))}
									</Group>
								</Chip.Group>
							</Spoiler>
							
							<MasonryLayout
								outerClassName='myavatar-outer-masonry'								
								// This is a required prop this defines how wide your gutters and columns are (required) and optionally provides a way to  define your column-width (columnWidth) and container-queries (cq)
								sizes={[
									{ columns: 1, gutter: 20, columnWidth: "100%" },
									{ cq: 768, columns: 3, gutter: 20, columnWidth: 300 },
									{ cq: 1024, columns: 4, gutter: 20, columnWidth: 300 }
								]}
								items={filteredAvatarsWithIndex}
		
								// The columnWidth here comes from the sizes prop up above
								renderItem={({ columnWidth }, index: number, key: any) => (
									<div
									style={{
										width: columnWidth,
										height: 'fit-content',
									}}
									key={key}
									>
									<Card 
									sx={{cursor:'pointer'}}
									onClick={filteredAvatarsWithIndex[index].image === 'pending' ? undefined : () => { open(); handleClickOnAvatar(filteredAvatarsWithIndex[index].index); }}
									padding="xs"
									shadow="xl"
									radius="md">
									{filteredAvatarsWithIndex[index].image === 'pending' && updateAvatarsProgress[filteredAvatarsWithIndex[index]._id] !== 100 && (<Center mih={200} bg={'gray.2'} py="xl"><RingProgress
										sections={[{ value: updateAvatarsProgress[filteredAvatarsWithIndex[index]._id] ? updateAvatarsProgress[filteredAvatarsWithIndex[index]._id] : 0, color: 'blue' }]}
										size={80}
										thickness={6}
										label={
										<Text color="blue" weight={550} align="center" size="sm">
											{updateAvatarsProgress[filteredAvatarsWithIndex[index]._id] ? updateAvatarsProgress[filteredAvatarsWithIndex[index]._id] : 0} %
										</Text>
										}
									/></Center>)}
									{updateAvatarsImage[filteredAvatarsWithIndex[index]._id] ? (
										<img style={{ maxWidth: '100%' }} src={updateAvatarsImage[filteredAvatarsWithIndex[index]._id]} />
										) : (
											filteredAvatarsWithIndex[index].image !== 'pending' && (
											<img style={{ maxWidth: '100%' }} src={filteredAvatarsWithIndex[index].image} />
										)
									)}
									<Text size={12} style={{padding: '3px 0px', display: 'inline-block'}}>{loadingAvatars ? (<Skeleton height={90}/>) : filteredAvatarsWithIndex[index].prompt}</Text>
									</Card>
									</div>
								)}
								loadMore={()=>{}}
								awaitMore={true}
								pageSize={12}
								className="masonry"
							/>
						</Stack>
					}
				</Container>
			<CavatarFooter/>

		</>
	)
}
