import { createStyles, Box, Stack, Paper, Container, Title, Image, Avatar, Group, Space, rem, Flex, Grid, SimpleGrid, Text, Button, MediaQuery, useMantineTheme, LoadingOverlay, Card, AspectRatio, Center, Overlay } from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import { getCookie, hasCookie, setCookie } from 'cookies-next';
import styles from '@/styles/Home.module.css'
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import CavatarFooter from '@/components/CavatarFooter';
import { TypeAnimation } from 'react-type-animation';
import {BrandYoutube, Plus} from "tabler-icons-react";
import { useAccount } from 'wagmi';
import axios from "axios";
import data from './../data/data.json';
import { userLoggedIn, getUserToken, getDiscordUsername, getGmailUsername } from "../util";
import { sha256 } from 'js-sha256';
import { FaqWithBg } from '@/components/Accordion';
import PromptsGroupGrid from '@/components/PromptsGroupGrid';

const elements = [
  { id: 1, feauture: 'Price per 100 images', cavatar: '1$', lensa: '2$', dawn: '3$' },
  { id: 2, feauture: 'Blockchain support', cavatar: 'Yes', lensa: 'No', dawn: 'No' },
  { id: 3, feauture: 'Image quality', cavatar: 'High', lensa: 'Medium', dawn: 'Medium' },
  { id: 4, feauture: 'Training speed', cavatar: '8 minutes', lensa: '20 minutes', dawn: '15 minutes' },
  { id: 5, feauture: 'Price per 100 images', cavatar: '1$', lensa: '2$', dawn: '3$' },
];

const useStyles = createStyles((theme) => ({
  header: {
    paddingLeft: theme.spacing.md,
    paddingRight: theme.spacing.md,
  },

  inner: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingTop: `calc(${theme.spacing.xl} * 2)`,
    paddingBottom: `calc(${theme.spacing.xl} * 3)`,
    gap:`calc(${theme.spacing.xl} * 2)`,
    [theme.fn.smallerThan('md')]: {
      maxWidth:'100%',
      flexDirection:'column-reverse',
    },
  },

  inner2: {
    [theme.fn.smallerThan('md')]: {
      maxWidth:'100%',
      flexDirection: 'column',
    }
  },

  innerImage: {
    [theme.fn.smallerThan('md')]: {
      width:'100%',
    },
  },

  content: {
    maxWidth: rem(480),
    marginRight: `calc(${theme.spacing.xl} * 3)`,
  
    [theme.fn.smallerThan('md')]: {
      maxWidth: '100%',
      marginRight: 0,
    },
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
  
  card: {
  transition: 'transform 150ms ease, box-shadow 150ms ease',
  
  '&:hover': {
      transform: 'scale(1.01)',
      boxShadow: theme.shadows.md,
    },
  },
  
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    height: "100%",
    width: "100%",
    opacity: 0,
    background: "#000000",
    '&:hover': {
      opacity:.4,     
      "transition-duration": "0.5s"
    },
  },
  
  itemimage: {
    position: "relative",
    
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
  
  sectiontitle: {
    fontSize: rem(34),
    fontWeight: 900,
  
    [theme.fn.smallerThan('sm')]: {
      fontSize: rem(24),
    },
  },
  
  description: {
    maxWidth: 600,
    margin: 'auto',
    paddingBottom: `calc(${theme.spacing.xl} * 2)`,
  
    '&::after': {
      content: '""',
      display: 'block',
      backgroundColor: theme.fn.primaryColor(),
      width: rem(45),
      height: rem(2),
      marginTop: theme.spacing.sm,
      marginLeft: 'auto',
      marginRight: 'auto',
    },
  },

  
  image: {
    flex: 1,
  },
  
  highlight: {
    position: 'relative',
    backgroundColor: theme.fn.variant({ variant: 'light', color: theme.primaryColor }).background,
    borderRadius: theme.radius.sm,
    padding: `${rem(4)} ${rem(12)}`,
  },

  

  link: {
    display: 'block',
    lineHeight: 1,
    padding: `${rem(8)} ${rem(12)}`,
    borderRadius: theme.radius.sm,
    textDecoration: 'none',
    color: theme.colorScheme === 'dark' ? theme.colors.dark[0] : theme.colors.gray[7],
    fontSize: theme.fontSizes.sm,
    fontWeight: 500,

    '&:hover': {
      backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[0],
    },
  },
}));

export default function Home() {
  var waitTime = 3000;
  const { classes, cx } = useStyles();
  const [imgSrc, setImgSrc] = useState('/demodata/output_scifi_1.jpg');
  const contestModalAppeared = hasCookie('contest-modal-appeared') ? getCookie('contest-modal-appeared') : false ;
  const [contestOpened, { open, close }] = useDisclosure(!contestModalAppeared, {
    onClose : () => {
      setCookie('contest-modal-appeared', true, { maxAge: 60 * 60 * 6 });
    }
  });
  const isMobile = useMediaQuery("(max-width: 50em)");
  const theme = useMantineTheme();
  
  const rows = elements.map((element) => (
    <tr key={element.id}>
      <td>{element.feauture}</td>
      <td>{element.cavatar}</td>
      <td>{element.lensa}</td>
      <td>{element.dawn}</td>
    </tr>
  ));

  const [loadingVisible, setLoadingVisible] = useState(false);
  const {address, isConnected} = useAccount();

  axios.defaults.baseURL = process.env.NEXT_PUBLIC_BACKEND_PATH;
  axios.defaults.headers.common['Authorization'] = getUserToken();

  const fb_capi_view_home = () => {

    const now = (Date.now() - 0.5 * 24 * 60 * 60 * 1000) / 1000;
    const gmtDate = new Date(now).toUTCString();
    const eventTimestamp = new Date(gmtDate).getTime();
    axios.post(
      `https://graph.facebook.com/v18.0/${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}/events?access_token=${process.env.NEXT_PUBLIC_FACEBOOK_ACCESS_TOKEN}`,
      {
        "data": [
          {
             "event_name": "View home",
             "event_time":eventTimestamp,
             "event_id": "c_view_home",
             "event_source_url": "https:\/\/cavatar.io",
             "user_data": {
						  "em": sha256(address ? address.toString() : (getDiscordUsername() ? getDiscordUsername() : getGmailUsername())),
					   }
          }
         ],
      }
    )
  }

  const fb_capi_register = () => {
    const now = (Date.now() - 0.5 * 24 * 60 * 60 * 1000) / 1000;
        const gmtDate = new Date(now).toUTCString();
        const eventTimestamp = new Date(gmtDate).getTime();
		axios.post(
			`https://graph.facebook.com/v18.0/${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}/events?access_token=${process.env.NEXT_PUBLIC_FACEBOOK_ACCESS_TOKEN}`,
			{
				"data": [
					{
					   "event_name": "Register",
					   "event_time": eventTimestamp, 
					   "event_id": "c_register",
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
    if (router.isReady && router.query.type === 'register') {
      fb_capi_register();
    }
  }, [router.isReady]);

  const gridPrompts = data.prompts.slice(0, 50).map((prompt) => (
    prompt.image ? (
    <Grid.Col span={4} sm={3} md={12/5}>
      <Card padding={5}>
        <AspectRatio ratio={512 / 768}>
          <Image radius="lg"
            src={prompt.image}
          />
         </AspectRatio>
        <Group position="center" mt="xs" className='promptName'>
          <Text ta="center" weight={400} lineClamp={1}>{prompt.name}</Text>
        </Group>
      </Card>
    </Grid.Col>
    ) : null
  ));

  const gridPromptsMobile = data.prompts.slice(0,15).map((prompt)=>(
    prompt.image ? (
      <Grid.Col span={4} sm={3} md={12/5}>
        <Card padding={5}>
          <AspectRatio ratio={512 / 768}>
            <Image radius="lg"
              src={prompt.image}
            />
           </AspectRatio>
          <Group position="center" mt="xs" className='promptName'>
            <Text ta="center" weight={400} lineClamp={1}>{prompt.name}</Text>
          </Group>
        </Card>
      </Grid.Col>
      ) : null
  ));

  const gridPosts = data.blog.reverse().slice(0, 3).map((item) => (
    <Grid.Col span={6} xs={6} sm={3} md={12/3} >
      <Card>
        <Box component="a" href={'blog/' + item.slug}>
          <AspectRatio ratio={16/9}>
            <Image fit='fill' radius="sm"
              src={item.image}
            />
          </AspectRatio>
        </Box>
        <Group position="left" mt="xs">
          <Text component='a' href={'blog/' + item.slug} ta="left" fz="md" fw={500} lineClamp={2}>{item.title}</Text>
          <Text mt={-10} ta="left" c="dimmed" lineClamp={3}>{item.excerpt}</Text>
        </Group>
      </Card>
    </Grid.Col>
  ))

  const faqs = data.faqs.slice(0,4).map((faq) => (
      <Stack w={{base: '100%', md:"45%"}}>
        <Title fw={550} order={4}>{faq.q}</Title>
        <Text c="gray.7">{faq.a}</Text>
      </Stack>
  ))

  var ua = navigator.userAgent || navigator.vendor;
  function isFacebookApp() {
    return (ua.indexOf("FBAN") > -1) || (ua.indexOf("FBAV") > -1);
  }

  useEffect(() => {
    if (isConnected && !userLoggedIn()) {
      setLoadingVisible(true);
    }
    if (userLoggedIn()){
      fb_capi_view_home();
    }
  },[isConnected]);

  if(isFacebookApp() && !window.location.href.match('redirect_fb')){
    return (<>
    <p style={{textAlign: "center", padding:'15px'}}><a href="#" onClick={()=>{window.open('https://cavatar.io', '_system', 'location=yes');}} target="_blank">Open Cavatar.io in your default browser to experience the platform</a></p>
    <p style={{textAlign: "center", margin: "15px 0"}}><img src="/in-app-link-1.png" width="80%" /></p>
    <p style={{textAlign: "center", margin: "15px 0"}}><img src="/in-app-link-2.png" width="80%" /></p>
    </>);
  }

  const options = {
    damping: 0.07,
  };

  
  return (
    <>
      <CavatarHeaderMega/>
      
      <main className={styles.main}>
        {/* <Modal opened={contestOpened} onClose={close} centered size={isMobile ? "100%" : "55%"} padding="0"
        withCloseButton = {isMobile}
        overlayProps={{
          color: theme.colorScheme === 'dark' ? theme.colors.dark[9] : theme.colors.gray[2],
          opacity: 0.5,
          blur: 3,
        }}
        transitionProps={{ transition: 'fade', duration: 600, timingFunction: 'linear' }}
        >
          <Link href="https://cavatar.substack.com/p/cavatar-ai-avatar-contest-total-prize" target='_target'><Image src="/avatar-contest.png"></Image></Link>
        </Modal> */}
        <div className={classes.inner}>
              <Paper shadow="xl" radius="md" p="xl">
                <MediaQuery smallerThan='md' styles={{'width':'100% !important'}}>
                  <Image className={classes.innerImage} height={768} src={imgSrc} withPlaceholder/>    
                </MediaQuery>
              </Paper>
              <Paper shadow="xl" radius="md" p="xl">
                <Flex h="100%" direction='column' justify='space-between'>
                  <Stack spacing="sm">
                    <Title mb="lg" className={classes.title}>
                      Create your <span className={classes.highlight}>UNIQUE</span> Avatar
                    </Title>
                    <Title mb="sm" order={4}>Step 1: Sign up and log in your account</Title>
                    <Title mb="sm" order={4}>Step 2: Upload your selfie photos:</Title>
                    <SimpleGrid cols={4}>
                      <Avatar radius="md" size="xl" src="/demodata/input_sample_01.jpg" />
                      <Avatar radius="md" size="xl" src="/demodata/input_sample_02.jpg" />
                      <Avatar radius="md" size="xl" src="/demodata/input_sample_03.jpg" />
                      <Avatar radius="md" size="xl" src="/demodata/input_sample_04.jpg" />
                      <Avatar radius="md" size="xl" src="/demodata/input_sample_05.jpg" />
                      <Avatar radius="md" size="xl" src="/demodata/input_sample_06.jpg" />
                      <Flex gap="xs" justify="center" align="center" direction="column" wrap="wrap-reverse">
                        <Plus color={'gray'}/>
                        <Title  color={'gray'} order={6}>Add more</Title>
                      </Flex>
                    </SimpleGrid>          
                    <Title style={{marginTop:15}} order={4}>Step 3: Type your prompt that fit your imagination: </Title>
                    <Box maw='100%'
                      sx={(theme) => ({
                        backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[0],
                        padding: theme.spacing.md,
                        borderRadius: theme.radius.md,
                        cursor: 'pointer',
                        height: 230,
                        maxWidth: '100%',
                        '&:hover': {
                          backgroundColor:
                            theme.colorScheme === 'dark' ? theme.colors.dark[5] : theme.colors.gray[1],
                        },
                      })}
                    >
                      <TypeAnimation
                      
                        //style={{ fontSize: '1.2em', display: 'inline-block' }}
                        sequence={[
                          'My portrait in post apocalypse style', // Types 'One'
                          100, // Waits 1s
                          () => {
                          setImgSrc('/demodata/output_futuritic_1.jpg');
                          },
                          waitTime,
                          'Oil painting and circle background', // Types 'One'
                          100, // Waits 1s
                          () => {
                          setImgSrc('/demodata/output_oilpainting_1.jpg');
                          },
                          waitTime,
                          'Oil painting with curly hair and blue sky', // Types 'One'
                          100, // Waits 1s
                          () => {
                          setImgSrc('/demodata/output_watercolor_1.jpg');
                          },
                          waitTime,
                          'half body of me in sci-fi environment', // Types 'One'
                          100, // Waits 1s
                          () => {
                          setImgSrc('/demodata/output_scifi_3.jpg');
                          },
                          waitTime,
                          'My portrait in victoria old art style', // Types 'One'
                          100, // Waits 1s
                          () => {
                          setImgSrc('/demodata/output_victorian_2.jpg');
                          },
                          waitTime,
                          'My portrait in victoria old art style but the body not direct to the camera', // Types 'One'
                          100, // Waits 1s
                          () => {
                          setImgSrc('/demodata/output_victorian_1.jpg');
                          },
                          waitTime,
                          'My portrait in victoria old art style but the body not direct to the camera', // Types 'One'
                          100, // Waits 1s
                          () => {
                          setImgSrc('/demodata/output_victorian_1.jpg');
                          },
                          waitTime,
                          'Futureristic avatar of myself', // Types 'One'
                          100, // Waits 1s
                          () => {
                          setImgSrc('/demodata/output_scifi_2.jpg');
                          },
                          waitTime,
                      
                          
                        ]}
                        wrapper="span"
                        cursor={true}
                        repeat={Infinity}
                        
                      />
                    </Box>
                  </Stack>
                  <Flex mt="md" mb="xl" direction={{base : 'column', 'md' : 'row'}} align='center' justify='center' gap="lg">
                    {
                    userLoggedIn() 
                    ? 
                      <Button w={{base: '100%', md : '50%'}} component='a' href="models" radius="lg" size="lg">
                        Create your avatar now
                      </Button>
                    :
                    <Stack w={{base: '100%', md : '50%'}} pos="relative">
                      <LoadingOverlay visible={loadingVisible} overlayBlur={5}/>
                      {/* <Center mt={10}><Web3Button avatar="hide" icon="hide" label="Connect Crypto Wallet" /></Center> */}
                      <Button component='a' href="models" radius="lg" size="lg">
                        Login
                      </Button>
                    </Stack>
                        
                    }
                      <Button w={{base: '100%', md : '50%'}} variant='light' radius="lg" size="lg" component='a' href="https://youtu.be/A4goRpBMENU"><BrandYoutube/><Space w={5} /> Watch a demo</Button>
                  </Flex>
                </Flex>
              </Paper>
        </div>

        <Container className='sectionDemo'>
          <Group position='center' mb="md">
              <Title ta="center" className={classes.title}>
                Generate AI Avatars from <Text span c="bright-pink" inherit>100+</Text> pre-defined unique prompts
              </Title>
              <Text ta="center">
                Turn your selfie photos into personalized profile pictures.
              </Text>
              <Text ta="center" mt={-15}>
                Use one of our 100+ pre-defined prompts or craft them yourself with your own selection of styles
              </Text>
            </Group>
            
            <Group position='center' mt="xl">
              <Button component="a" href="/models" radius="md" size="md">
                  Create your avatar now
              </Button>
            </Group>
        </Container>

        <Group mt="xl" position='center' className='homeGridAvatars gradientAfter'>
          <Grid pos={'relative'} gutter="xs">
            {isMobile ? gridPromptsMobile : gridPrompts}
            {/* <Overlay
            mt={-100}
            gradient="linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 300px)"
            opacity={1}
          /> */}
          </Grid>
          
        </Group>

        <Container mt={60} id='sectionPayAsYouGo'>
            <Group position='center' mb="md">
              <Title ta="center" className={classes.title}>
                Pay-as-you-go! No subscription needed
              </Title>
            </Group>
            <Flex
              mt={60}
              mih={50}
              gap="md"
              justify="center"
              align="center"
              direction="row"
              wrap="wrap"
            >
              <Text ta="center">You pay per each avatar created. Unlike other services, you don't need to pay for things you don't use . If you are satisfied, you pay more. If you are not, just stop generating. Fair enough? Each avatar costs you <Text span c="bright-pink">20 credits ~ $0.02</Text>. Compared to a professional photoshoot service, which often costs you $150-$200 hourly, isn't it a great financial decision to make?</Text>
            </Flex>
            <Group position='center' mb="md">
              <Flex wrap="wrap" justify="center" gap={50} mt="xl">
                <Button component='a' href="models" w={250} size="md" radius="md"><Text fz="lg">Try now</Text></Button>
                <Button component='a' href="tutorials" w={250} size="md" radius="md"><Text fz="lg">Tutorials</Text></Button>
              </Flex>
            </Group>
        </Container>

        <Container size="lg">
            <Title mt={60} mb={0} w="100%" ta="center" className={classes.title}>
                04 easy steps to create AI avatar
            </Title>
            <Text sx={{opacity:0, visibility:'hidden'}} ta="center">04 easy steps to create AI avatar, 04 easy steps to create AI avatar, 04 easy steps to create AI avatar, 04 easy steps to create AI avatar, 04 easy steps to create AI avatar</Text>
            <Flex direction={{'base' : 'column','lg' : 'row'}}>
              <Center sx={{flex: 1}}>
                <Image src="/about-cavatar.jpeg" withPlaceholder={true}></Image>
              </Center>
              <Center sx={{flex: 1}}>
                <AspectRatio mt={60} ratio={16 / 9} w='100%' mx="auto">
                  <iframe width="100%" height="auto" src="https://www.youtube.com/embed/A4goRpBMENU?si=sMpCpOXQf2T6g-_2"></iframe>
                </AspectRatio>
              </Center>
            </Flex>
        </Container>
        
        <Container size="lg" mt={60}>
          <Group position='center' mb="md">
            <Title ta="center" className={classes.title}>
              Get started from 10+ prompt packs
            </Title>
          </Group>
          <Text ta="center">We have spent a lot of hours to craft the prompts, so you can re-use them quickly</Text>
          <Text ta="center">Choose from one of our pre-defined prompts in each category below to get started</Text>
          <Space h={45}/>
          <PromptsGroupGrid />
        </Container>

        <Container id="more-faqs" mt={60} w="100%" size="lg">
            <FaqWithBg faqs={data.faqs}/>
        </Container>

        <Container mt={60}>
          <Group position='center' mb="md">
              <Title ta="center" className={classes.title}>
                <Text span c="violet.4" inherit>100.000+</Text> AI Avatars are made by Cavatar <br></br> which satisfied <Text span c="bright-pink" inherit>5000+</Text> happy users!
              </Title>
            </Group>
            <Flex
              mt={60}
              mih={50}
              gap="md"
              justify="center"
              align="center"
              direction="row"
              wrap="wrap"
            >
              <Stack w="48%"><Image src="/review-images/review1.png"/></Stack>
              <Stack w="35%"><Image src="/review-images/review2.png"/></Stack>
            </Flex>
        </Container>
      
        <Container size="xl">
          <Flex
              mih={50}
              mt="xl"
              gap="md"
              justify="center"
              align="center"
              direction="row"
              wrap="wrap"
            >
              <Stack w="30%"><Image src="/review-images/review3.png"/></Stack>
              <Stack w="30%"><Image src="/review-images/review4.png"/></Stack>
              <Stack w="30%"><Image src="/review-images/review5.png"/></Stack>
          </Flex>
                     
          <Group position='center' mt="xl">
              <Button component="a" href="reviews" radius="md" size="md">
                  Read more reviews
              </Button>
          </Group>
        </Container>

        <Container size="lg" mt={60}>
            <Group position='center' mb="md">
              <Title ta="center" className={classes.title}>
                AI Avatar Related Posts
              </Title>
            </Group>
            <Grid>
              {gridPosts}
            </Grid>
        </Container>

      </main>
      
      <CavatarFooter/>
      
    </>
  )
}
