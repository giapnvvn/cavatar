import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import data from '../data/data.json';
import CavatarFooter from '@/components/CavatarFooter';
import Head from "next/head";
import HeadMeta from '@/components/HeadMeta';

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

  hiddenMobile : {
	[theme.fn.smallerThan('md')] : {
		display: 'none',
	}
  }

}));

export default function About() {
  	const { classes } = useStyles();

	const gridDemo = data.prompts.slice(12,23).map((prompt)=>(
		prompt.image ? (
		<Grid.Col span={6} xs={6} sm={4} md={12/6}>
			<Card padding="md">
				<Image radius='50%'
					src={prompt.image}
				/>
			</Card>
		</Grid.Col>
		) : null
	));

	return (
		<>
			<CavatarHeaderMega/>
			
			<main className={styles.main}>
				<Container mt={90} size="lg">
					<Group position='center' mb="md">
						<Title ta="center" className={classes.title}>
							Cavatar - Online AI Avatar Generator
						</Title>
						<Text ta="center">Whether you need a realistic representation <br></br> or want to explore cosmic, senior, anime, <br></br> or wedding-themed styles, Cavatar has the versatility to meet your needs
						</Text>
					</Group>
					<Group w="100%" mt="xl" position="center"><Button component='a' href="models" size='md' radius="md">Create your AI Avatar now</Button></Group>
					<Group position='center' mt={60}>
						<Title w="100%" ta="center" className={classes.title}>
							04 easy steps to create AI avatar
						</Title>
						<Image w={500} src="/about-cavatar.jpeg" withPlaceholder={true}></Image>
					</Group>
				</Container>

				<Container mt={60} size="lg">
					<Grid>
						{gridDemo}
						<Grid.Col span={6} xs={6} sm={4} md={12/6}>
							<Card padding="md"  w="90%" h="90%" bg="blue.4" radius='50%' ml="5%" mt="5%">
								<Button w="100%" h="100%" radius="50%" component='a' href="showcases" c='white' bg="blue.4" fz={{base: 22, md: 28}}>More <br></br> styles</Button>
							</Card>
						</Grid.Col>
					</Grid>
				</Container>


				<Container mt={90} size="lg">
					<Group position='center' mb="md">
						<Title w="100%" ta="center" className={classes.title}>
							We offer the best package <br></br> for your AI avatars
						</Title>
					</Group>

					<Flex mt="xl" gap="xl" direction={{base:'column', md: 'row'}} justify="center" align={{base: 'center', md:'inherit'}}>
						<Stack w={{base: "80%", md: "30%"}} align='center' sx={{border: '2px solid rgba(163, 163, 163, 0.51)', borderRadius: '18px', padding: '10px 5px'}}>
							<Title ta="center" order={4} >Reasonable price</Title>
							<Text ta="center" fw={300}>Cavatar offers competitive pricing without compromising on image's quality.</Text>
						</Stack>
						<Stack w= {{base: "80%", md: "30%"}} align='center' sx={{border: '2px solid rgba(163, 163, 163, 0.51)', borderRadius: '18px', padding: '10px 5px'}}>
							<Title ta="center" order={4} >Stunning avatars</Title>
							<Text ta="center" fw={300}>Our advanced AI technology ensures high-quality AI avatars that are realistic and visually appealing.</Text>
						</Stack>
						<Stack w={{base: "80%", md: "30%"}} align='center' sx={{border: '2px solid rgba(163, 163, 163, 0.51)', borderRadius: '18px', padding: '10px 5px'}}>
							<Title ta="center" order={4} >Fast Speed</Title>
							<Text ta="center" fw={300}> Experience fast and efficient avatar generation, saving you time and effort.</Text>
						</Stack>
					</Flex>

					<Flex mt={60} justify="center" direction={{base: 'column', md : 'row'}}>
						<Stack w={{base: '100%', md : '47%'}} bg="gray.1" align='center' justify='center' p={30}>
							<Title>Personalized Avatars for Social Platforms</Title>
							<Text fw={300}>With Cavatar, users can create a variety of personalized avatars perfectly suited for their presence on social platforms. </Text>
							<Text fw={300}>By generating AI avatars based on their unique facial characteristics and texture descriptions, users can stand out with eye-catching profile pictures. </Text>
							<Text fw={300}>Whether it's on Facebook, Twitter, Instagram, or any other social network, Cavatar's output helps users leave an impression on their audience and support their influence.</Text>
							<Button component='a' href='models' size="md" radius="md" fz="xl" mt="xl">Create your avatar now</Button>
						</Stack>
						<Stack w={{base: '100%', md : '53%'}} >
							<Image className={classes.hiddenMobile} src="/about-feature1.jpeg"></Image>
						</Stack>
					</Flex>

					<Flex mt={30} justify="center" direction={{base: 'column', md : 'row'}}>
						<Stack w={{base: '100%', md : '53%'}}>
							<Image className={classes.hiddenMobile} src="/about-feature2.jpeg"></Image>
						</Stack>
						<Stack w={{base: '100%', md : '47%'}} bg="gray.1" align='center' justify='center' p={30}>
							<Title>Building Brand Identity</Title>
							<Text  fw={300}>For businesses and individuals alike, branding is crucial for establishing recognition and trust. Cavatar's AI avatars can be the ideal solution to emphasize brand's identity. </Text>
							<Text  fw={300}>Companies may use these avatars as the face of their brand, ensuring consistent and recognizable representation across various marketing channels.</Text>
							<Text  fw={300}> With Cavatar's accurate and customizable avatar generation, individuals can also strengthen their personal brand, reinforcing their message and values effectively.</Text>
							<Button component='a' href='models' size="md" radius="md" fz="xl" mt="xl">Upload your image</Button>
						</Stack>
					</Flex>

					<Flex mt={30} justify="center" direction={{base: 'column', md : 'row'}}>
						<Stack w={{base: '100%', md : '47%'}} bg="gray.1" align='center' justify='center' p={30}>
							<Title>Empowering Commercial Applications</Title>
							<Text  fw={300}>Cavatar's AI image generation goes beyond personal use and branding, offering immense potential for commercial applications. </Text>
							<Text  fw={300}>Companies can leverage these AI avatars for promotional materials, advertisements, and merchandise, creating a connection with their target audience. </Text>
							<Text  fw={300}>Cavatar brings a world of possibilities for individuals, businesses, and content creators to explore the fields of AI-driven visual representation.</Text>
							<Button component='a' href='models' size="md" radius="md" fz="xl" mt="xl">Try now</Button>
						</Stack>
						<Stack w={{base: '100%', md : '53%'}}>
							<Image className={classes.hiddenMobile} src="/about-feature3.jpeg"></Image>
						</Stack>
					</Flex>
					
				</Container>


				<Container mt={60}>
					<Group position='center' mb="md">
						<Title ta="center" className={classes.title}>
						Create your unique AI Avatar <br></br> within <Text span c="bright-pink" inherit>10 minutes</Text> now!
						</Title>
					</Group>
					<Group>
						<Flex wrap="wrap" justify="center" gap={50} mt="xl">
							<Button component='a' href="models" w={250} size="md" radius="md"><Text fz="lg">Create your AI Avatar</Text></Button>
							<Button component='a' href="tutorials" w={250} size="md" radius="md"><Text fz="lg">Tutorials</Text></Button>
						</Flex>
					</Group>

				</Container>		

			</main>
			<CavatarFooter/>
		</>
	)
}
