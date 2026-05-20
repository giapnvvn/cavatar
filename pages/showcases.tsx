import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button } from '@mantine/core';
import { Masonry } from 'react-plock';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import axios from "axios";
import CavatarFooter from '@/components/CavatarFooter';
import data from '../data/data.json';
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

interface IModel {
	prompt: string;
	image: string;
	wallet: string
}

export default function Showcases() {
  	const { classes } = useStyles();
	const models = data.showcases;
	return (
		<>
			<CavatarHeaderMega/>
			

			<main className={styles.main}>
				<Container mt={90} size="xl">
					<Group position='center' mb="md">
						<Title ta="center" className={classes.title}>
						AI Avatars from global users with hundred <br></br>
							unique prompts that surprize you!
						</Title>
						<Text w="100%" ta="center">Curious to see the magic of Cavatar come to life? Look no further! 💡</Text>
						<Text w="100%" ta="center">Discover a gallery of incredible AI avatars created by our global users using their own creative prompts.</Text>
						<Text w="100%" ta="center">From realistic to cosmic, senior to anime, the possibilities are endless! 🚀</Text>
					</Group>
					<Group mt="xl" mb={60} position="center"><Button component='a' href="models" size='md' radius="md">Create your avatar now</Button></Group>
				</Container>
				<Stack align="flex-start" justify="flex-start" spacing="xs">

					{!models &&
						<Loader />
					}

					{models &&
					<Stack  align="flex-start" justify="flex-start" spacing="xs">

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
			<CavatarFooter/>

		</>
	)
}
