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

export default function Blog2() {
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
              <Text>
                In a digital landscape dominated by visual content and virtual interactions, the emergence of AI avatars has heralded a revolutionary trend that is transforming the way we perceive and present ourselves online. These hyper-realistic, AI-generated representations are redefining the concept of personal branding, social media engagement, and creative expression. Let's dive into the captivating world of AI avatars and explore how this trend is shaping the future of our digital identities.              </Text>
              <Text>AI avatar generators are tools powered by artificial intelligence that enable users to craft avatars that closely mirror their own facial features. At Picsart, our cutting-edge AI Avatar Maker leverages the capabilities of AI to meticulously analyze your facial characteristics and produce distinctive avatars, each rendered in a variety of artistic styles. The process is as straightforward as uploading a few images of yourself and specifying your preferences; it's that effortless!</Text>
              <Title order={4}>The Rise of AI Avatars</Title>
              <Text>Gone are the days of conventional profile pictures and stock images. AI avatars have taken center stage, offering a unique way to showcase individuality. These avatars are not mere caricatures; they are intricately crafted portraits that analyze your facial features, hairstyle, and other distinct attributes to create an avatar that resembles you down to the smallest detail. With the power of artificial intelligence, technology has transcended the boundaries of creativity, enabling the generation of avatars in various styles from realistic to artistic.</Text>
              <Title order={4}>A Personal Branding Renaissance</Title>
              <Text>For influencers, entrepreneurs, and professionals, personal branding is paramount. AI avatars provide a novel opportunity to curate an image that aligns seamlessly with one's personal brand. By using these avatars across different online platforms, individuals can create a consistent and memorable visual identity. This goes beyond a single profile picture – it's about crafting a distinctive digital persona that resonates with your audience and leaves a lasting impression.</Text>
              <Stack my="md" w="100%" align='center'><Image maw={500} src="../blog-images/warior.jpeg"></Image></Stack>
              <Title w="100%" ta="left" order={4}>Social Media Reinvented</Title>
              <Text>Social media, a realm often driven by visual appeal, has found a new dimension with AI avatars. These avatars inject a fresh dose of creativity into users' profiles, sparking curiosity and engagement. Users are now empowered to experiment with diverse avatars that mirror their mood, aspirations, or even fictional alter egos. From playful cartoons to elegant sketches, the AI avatar trend fuels self-expression in an unprecedented way.</Text>
              <Title w="100%" ta="left" order={4}>The Creative Playground</Title>
              <Text>AI avatars have turned the creation process into an enjoyable and user-friendly experience. With a simple upload of a few photos and a sprinkle of preferences, anyone can become an artist of their digital representation. This democratization of creativity allows individuals of all skill levels to craft unique avatars that resonate with their imagination.</Text>
              <Title w="100%" ta="left" order={4}>The Road Ahead</Title>
              <Text>As technology advances and AI algorithms become more sophisticated, the future of AI avatars looks promising. We can expect even greater realism, expanded customization options, and integration into virtual and augmented reality realms. The AI avatar trend is not just a passing fad; it's a dynamic movement that's reshaping our digital world.</Text>
              <Text>In conclusion, AI avatars are more than just images – they are a reflection of our evolving relationship with technology, creativity, and identity. From personal branding to social media engagement, these avatars offer a window into the possibilities of merging AI with self-expression. As we embrace this trend, we embark on a journey to discover the limitless potential of AI in shaping our digital narratives. So, why wait? Dive into the AI avatar trend and unleash your digital alter ego today.</Text>
              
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
