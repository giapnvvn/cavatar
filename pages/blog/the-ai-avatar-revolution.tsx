import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme, AspectRatio, Pagination, Box } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega'
import CavatarFooter from '@/components/CavatarFooter';
import data from '../../data/data.json';
import { useEffect, useState } from 'react';
import { ArrowAutofitRight, ArrowNarrowRight, ChevronsRight } from 'tabler-icons-react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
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
    fontSize: rem(36),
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

const gridPosts = data.blog.reverse().map((item) => (
  <Grid.Col span={6} xs={6} sm={3} md={12/3} >
    <Card>
      <Box component="a" href={item.slug}>
        <AspectRatio ratio={16/9}>
          <Image fit='fill' radius="sm"
            src={item.image}
          />
        </AspectRatio>
      </Box>
      <Group position="left" mt="xs">
        <Text component='a' href={item.slug} ta="left" fz="md" fw={500} lineClamp={2}>{item.title}</Text>
        <Text mt={-5} fz="sm" c="gray.6">{item.release_date}</Text>
      </Group>
    </Card>
  </Grid.Col>
))

export default function Blog3() {
  const { classes } = useStyles();
  const [activePage, setPage] = useState(1);
  const [blogSlug, setBlogSlug] = useState('');
  const router = useRouter();
  useEffect(() => {
    if (router.isReady) {
      const slug = router.pathname.split('/').slice(-1)[0];
      setBlogSlug(slug);
    }
  }, [router.isReady]);

  const blogData = data.blog.find(blog => blog.slug === blogSlug);

	return (
		<>
			<CavatarHeaderMega/>
      

			<main className={styles.main}>
				<Container mt={90}>
            <Text mb="xl" size="md" c="dimmed"><Text component='span' c="dark"><Link href="/blog">Blog</Link> <ChevronsRight size={10}/> </Text> {blogData?.title}</Text>
            <Title mb="md" ta="left" order={2} className={classes.title}>
              {blogData?.title}
            </Title>
            <Text fw="600" c="gray.6">{blogData?.release_date}</Text>
            <Image my="xl" src={blogData?.image}></Image>

            <Group>
              <Text>In the ever-evolving landscape of digital communication, AI avatars have emerged as a dynamic trend that is redefining the way we interact, express ourselves, and engage with the online world. These AI-generated digital representations are not only pushing the boundaries of creativity but are also offering innovative solutions to various aspects of our online lives. In this blog, we'll take a deep dive into the fascinating world of AI avatars and explore how they are reshaping our online experiences.</Text>
              <Title order={4}>The AI Avatar Phenomenon</Title>
              <Text>AI avatars, short for Artificial Intelligence avatars, are digital representations of individuals created using advanced machine learning algorithms. These algorithms analyze photographs or other visual data to generate hyper-realistic avatars that closely resemble the original person. The level of detail and realism in these avatars is nothing short of astonishing, and it's this fidelity that makes them so captivating.</Text>
              <Title order={4}>Personalization and Identity</Title>
              <Text>One of the most significant impacts of AI avatars is on personalization and identity in the digital realm. Traditionally, our online identities were shaped by profile pictures or text bios. However, AI avatars offer a novel way to present oneself online. Users can now curate avatars that reflect not just their physical appearance but also their personality, style, and even fantasies. This level of personalization enhances the online experience and makes digital interactions feel more genuine and engaging.</Text>
              <Title w="100%" ta="left" order={4}>A Creative Playground</Title>
              <Text>AI avatars have opened up a creative playground for users of all backgrounds. You don't need to be an artist to craft a unique and eye-catching avatar. With a few clicks and some preferences, you can create avatars that range from realistic digital portraits to imaginative, fantastical beings. This democratization of creativity empowers individuals to experiment, express themselves, and explore new facets of their identity in the digital space.</Text>
              <Title w="100%" ta="left" order={4}>The Evolution of Social Media</Title>
              <Text>Social media, being highly visual, has seen a remarkable transformation due to the AI avatar trend. Profiles featuring AI avatars tend to stand out, inviting more interaction and engagement. Moreover, users can choose different avatars for various contexts, allowing them to express different aspects of their personality or interests. It's a game-changer for influencers, content creators, and anyone seeking to make a lasting impression in the crowded social media landscape.</Text>
              <Title w="100%" ta="left" order={4}>Beyond Entertainment: Practical Applications</Title>
              <Text>While AI avatars are undoubtedly fun and visually striking, they also have practical applications. In customer service, for example, AI avatars can be used as virtual assistants to enhance user experience and provide personalized assistance. They can also assist in accessibility by offering sign language interpretation for deaf users. The possibilities are endless, and as AI technology continues to advance, we can expect even more innovative applications.</Text>
              <Title w="100%" ta="left" order={4}>The Future of AI Avatars</Title>
              <Text>As AI technology progresses, we can anticipate even more exciting developments in the world of AI avatars. Improved realism, enhanced customization options, and integration into virtual and augmented reality environments are just the tip of the iceberg. The AI avatar trend is here to stay, and it's poised to become an integral part of our digital lives.</Text><Text>
              In conclusion, AI avatars are more than just digital representations; they represent a shift in how we connect, express ourselves, and interact online. Whether you're using them for personal branding, creative expression, or practical applications, AI avatars are redefining the digital landscape one pixel at a time. As we continue to embrace this trend, we're embarking on an exciting journey into the future of digital identity and engagement.</Text>
              
            </Group>
            <Group position='center' mb="md" mt={60}>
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
