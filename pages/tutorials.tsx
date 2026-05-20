import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme, AspectRatio } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega'
import CavatarFooter from '@/components/CavatarFooter';
import { FaqWithBg } from '@/components/Accordion';
import data from '../data/data.json'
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

  stepNum : {
    fontSize: rem(40),
    fontWeight: 900,
    borderRadius : '50%',
    display:'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 45,
  }

}));

export default function Tutorials() {
  	const { classes } = useStyles();

	return (
		<>
			<CavatarHeaderMega/>
      

			<main className={styles.main}>
				<Container mt={90}>
            <Title ta="center" className={classes.title}>
              Follow these simple steps in order to <br></br> generate your AI Avatars
            </Title>
            <AspectRatio mt={60} ratio={16 / 9} maw='100%' mx="auto">
              <iframe width="100%" height="auto" src="https://www.youtube.com/embed/A4goRpBMENU?si=sMpCpOXQf2T6g-_2"></iframe>
            </AspectRatio>
            <Stack mt="xl" align='left'>
              <Flex mt="md" align="center">
                <Text w="80px" h="80px" ta="center" span className={classes.stepNum} fw={900} bg="blue.4" c="white" p="sm">01</Text>
                <Text fz="lg"> Sign up your account (by Gmail/ Discord/ Crypto Wallet) then log in</Text>
              </Flex>

              <Flex mt="md" align="flex-start">
                <Text w="80px" h="80px" ta="center" span className={classes.stepNum} fw={900} bg="blue.4" c="white" p="sm">02</Text>
                <Text fz="lg"> Upload 7 - 10 selfie/portrait photos of you and name it. Please note that requirement for input photos: <br></br>
                                      * The photos should show your facial detail clearly <br></br>
                                      * Do not wear mask, sunglasses, hat in your photos <br></br>
                                      * The photos should not include any other people (in order to not confuse the AI during training session) <br></br>
                </Text>
              </Flex>

              <Image src="/tutorials.jpeg"></Image>

              <Flex mt="md" align="center">
                <Text w="80px" h="80px" ta="center" span className={classes.stepNum} fw={900} bg="blue.4" c="white" p="sm">03</Text>
                <Text fz="lg"> The AI will be training within 10 minutes</Text>
              </Flex>

              <Flex mt="md" align="center">
                <Text w="80px" h="80px" ta="center" span className={classes.stepNum} fw={900} bg="blue.4" c="white" p="sm">04</Text>
                <Text fz="lg"> Using prompts in order to create your AI Avatars. Each prompts will give you 04 different avatars</Text>
              </Flex>
            </Stack>
				</Container>

				<Container mt={60}>
					<Group position='center' mb="md">
						<Title ta="center" className={classes.title}>
						Create your unique AI Avatar <br></br> within <Text span c="bright-pink" inherit>10 minutes</Text> now!
						</Title>
					</Group>
					<Group position='center' mt="xl">
						<Button component='a' href="models" fz="xl" radius="md"><Text fz="xl">Create your AI Avatar</Text></Button>
					</Group>
				</Container>		

        <Container id="more-faqs" mt={60} w="100%" size="lg">
            <FaqWithBg faqs={data.faqs}/>
        </Container>

			</main>
			<CavatarFooter/>
		</>
	)
}
