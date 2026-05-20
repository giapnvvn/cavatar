import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, AspectRatio, Box } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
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

}));

export default function Review() {
  	const { classes } = useStyles();

	return (
		<>
			<CavatarHeaderMega/>
			

			<main className={styles.main}>
				<Container mt={90} size="xl">
					<Group position='center' mb="md">
						<Title w="100%" ta="center" className={classes.title}>
							See what users talk about Cavatar 
						</Title>
						<Text ta="center">Join the ranks of satisfied users and experience the magic of Cavatar for yourself! <br></br>
							🌐🚀 Unleash your creativity and create your AI avatar today!
						</Text>
					</Group>
					<Group mt="xl" position="center"><Button component='a' href="models" size='md' radius="md">Create your avatar now</Button></Group>
				</Container>

				<Container w="100%" size="lg" mt={60}>
					<Grid gutter="md">
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review4.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review2.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review9.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review1.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review10.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review6.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review5.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review8.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review7.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review12.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review3.png"/>

							</Box>
						</Grid.Col>
						<Grid.Col span={12} xs={12} sm={2} md={12/2}>
							<Box component='a' href='#'>
								
									<Image src="review-images/review11.png"/>

							</Box>
						</Grid.Col>
					</Grid>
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
