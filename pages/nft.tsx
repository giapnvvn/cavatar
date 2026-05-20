import { createStyles, Badge, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega'
import CavatarFooter from '@/components/CavatarFooter';
import { Brackets, BracketsContain, CameraSelfie } from 'tabler-icons-react';
import { Braces } from 'tabler-icons-react';
import { DeviceLaptop } from 'tabler-icons-react';
import { CurrencyEuroOff } from 'tabler-icons-react';
import { BrandWindows } from 'tabler-icons-react';
import { ColorPickerOff } from 'tabler-icons-react';
import { ColorFilter } from 'tabler-icons-react';
import { Speedboat } from 'tabler-icons-react';
import { FilePower } from 'tabler-icons-react';
import { Photo } from 'tabler-icons-react';
import { Printer } from 'tabler-icons-react';
import { FaqWithBg } from '@/components/Accordion';
import data from './../data/data.json';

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
  
  gradient: {
    backgroundImage: `linear-gradient(${theme.colors[theme.primaryColor][6]} 0%, ${
      theme.colors[theme.primaryColor][2]
    } 100%)`,
  },

}));

const gridPosts = data.prompts.slice(0,4).map((prompt) => (
    <Grid.Col span={6} xs={6} sm={4} md={12/4}>
      <Card padding="md">
          <Image radius="sm"
            src={prompt.image}
          />
        <Group position="center" mt="xs">
          <Text fw="600" fz="lg" ta="center" weight={400} lineClamp={2}>{prompt.name}</Text>
        </Group>
      </Card>
    </Grid.Col>
  ))

export default function More() {
  	const { classes } = useStyles();
    const theme = useMantineTheme();

	return (
		<>
			<CavatarHeaderMega/>
			<main className={styles.main}>
				<Container mt={90}>
                    <Flex direction={{base: 'column', sm:'row'}}>
                        <Stack w={{base: "100%", sm: "60%"}} align='right' justify='center' className={classes.gradient}>
                            <Title c="white" ta="center" className={classes.title}>
                                NFT Creator - <br></br>Turn your AI Avatars <br></br> into extraordinary NFTs
                            </Title>
                            <Text c="white" ta="center">Easily mintin your unique AI avatars into amazing NFTs artworks.<br></br>Your data is secure on blockchain.</Text>
                            <Group position='center'><Badge c="dark">Available Soon</Badge></Group>
                        </Stack>
                        <Stack w={{base: "100%", sm: "40%"}}><Image src="/about-feature1.png"></Image></Stack>
                    </Flex>
                    <Group mt={45} mb={45} position='center'><Text w="90%" ta="center">By minting your AI avatar into an NFT, you gain ownership and provable authenticity over your digital creation. <br></br> This means you can buy, sell, or trade your NFT avatar on decentralized marketplaces, <br></br> and others can verify its originality and provenance on the blockchain.</Text></Group>
				</Container>

                <Container size="lg">
                    <Grid gutter="xl">
                        <Grid.Col span={6} sm={6} md={4}>
                            <Stack justify='left' spacing="xs">
                                <Braces size={40} color="gray"/>
                                <Title order={3}>Code-free</Title>
                                <Text fw={500} c="dimmed">No coding is required to make NFTs via our software. Set the Al algorithm's parameters with a few clicks.</Text>
                            </Stack>
                        </Grid.Col>
                        <Grid.Col span={6} sm={6} md={4}>
                            <Stack justify='left' spacing="xs">
                                <DeviceLaptop size={40} color="gray"/>
                                <Title order={3}>Cross-device</Title>
                                <Text fw={500} c="dimmed">Create, view, and manage your NFT artworks from your desktop, laptop, tablet, or smartphone.</Text>
                            </Stack>
                        </Grid.Col>
                        <Grid.Col span={6} sm={6} md={4}>
                            <Stack justify='left' spacing="xs">
                                <CurrencyEuroOff size={40} color="gray"/>
                                <Title order={3}>Free tier</Title>
                                <Text fw={500} c="dimmed">Unlimited free base Stable Diffusion generations. No watermarks on free or paid creations!</Text>
                            </Stack>
                        </Grid.Col>
                        <Grid.Col span={6} sm={6} md={4}>
                            <Stack justify='left' spacing="xs">
                                <BrandWindows size={40} color="gray"/>
                                <Title order={3}>Bulk create</Title>
                                <Text fw={500} c="dimmed">Create 100s of Al generated NFT artworks in minutes with "bulk create" mode.</Text>
                            </Stack>
                        </Grid.Col>
                        <Grid.Col span={6} sm={6} md={4}>
                            <Stack justify='left' spacing="xs">
                                <ColorFilter size={40} color="gray"/>
                                <Title order={3}>Unique creation tools</Title>
                                <Text fw={500} c="dimmed">Blend and mix multiple styles together to create something truly individual and spectacular.</Text>
                            </Stack>
                        </Grid.Col>
                        <Grid.Col span={6} sm={6} md={4}>
                            <Stack justify='left' spacing="xs">
                                <Speedboat size={40} color="gray"/>
                                <Title order={3}>Tools for power users</Title>
                                <Text fw={500} c="dimmed">Duplicate and tweak your NFT creations, re-use any input or style image, get notified when creations are ready.</Text>
                            </Stack>
                        </Grid.Col>
                    </Grid>
                </Container>

                <Container w="100%" size="lg" mt={60}>
                    <FaqWithBg faqs = {data.faqs}/>
                </Container>

			</main>
			<CavatarFooter/>
		</>
	)
}
