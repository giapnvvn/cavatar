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

export default function Blog1() {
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
                You've likely encountered them making a significant impact on the internet: those eye-catching, incredibly realistic avatars that bear an uncanny resemblance to someone's actual selfies. With the growing prominence of AI avatar creators, a multitude of creative individuals, social media enthusiasts, and influencers are enhancing their online presence with these visually striking AI-generated avatars. The reasons behind this trend are readily apparent.
              </Text>
              <Text>AI avatar generators are tools powered by artificial intelligence that enable users to craft avatars that closely mirror their own facial features. At Picsart, our cutting-edge AI Avatar Maker leverages the capabilities of AI to meticulously analyze your facial characteristics and produce distinctive avatars, each rendered in a variety of artistic styles. The process is as straightforward as uploading a few images of yourself and specifying your preferences; it's that effortless!</Text>
              <Text>But what precisely are AI avatars, and how can they elevate your profile pictures, social media posts, and branding endeavors? This comprehensive guide will provide you with all the essential information you need to join the AI avatar trend, from the avatar creation process to their effective utilization.</Text>
              <Title w="100%" ta="center" order={4}>What are AI-generated avatars?</Title>
              <Text>In simple terms, AI avatars are computer-generated portraits crafted by artificial intelligence. These portraits are created by machine learning algorithms that take your photograph and dissect it into various elements for analysis. This analysis includes factors such as the size and shape of your face, your distinctive facial features, your hairstyle, and other attributes present in the photo. Subsequently, artificial intelligence uses this information to build a database of these characteristics, which it then utilizes to generate unique AI avatars that closely resemble you.</Text>
              <Stack my="md" w="100%" align='center'><Image maw={500} src="../blog-images/pinky-hair.jpeg"></Image></Stack>
              <Text>The accuracy of these AI-generated avatars improves with the number of photos you provide to the AI avatar maker. Over time, as more images are processed, machine learning algorithms accumulate additional data, enhancing their ability to produce increasingly lifelike results.</Text>
              <Title w="100%" ta="center" order={3}>What are AI avatars used for?</Title>
              <Title order={4}>Give your social media profile a makeover!</Title>
              <Text>Are you in need of a fresh profile picture? Fed up with dull, ordinary portraits? Look no further. With the magic of AI, it's now simpler than ever to dazzle your followers with cutting-edge profile images.</Text>
              <Text>Here's how it works: just upload your favorite selfies, specify your preferences, and handpick the finest AI-generated avatars to adorn your social media profile. If you're inclined to upload a new profile picture featuring your best friend or significant other, you can even select your preferred photos of both of you to craft lively couple avatars. Whether your aim is a striking cartoon-style design or a hyper-realistic digital portrait, AI avatars can promptly breathe life into any social media profile.</Text>
              <Stack my="md" w="100%" align='center'><Image maw={500} src="../blog-images/kimono.png"></Image></Stack>
              <Title order={4}>Elevate your personal brand!</Title>
              <Text>In a world inundated with marketing promotions, news updates, and friend posts, finding innovative ways to stand out is crucial. To capture the attention of your followers, you require content that truly grabs their gaze—and this is where AI avatars come to the rescue. </Text>
              <Text>Whether you're a social media influencer, a YouTuber, or a freelance designer, you can bolster your online presence swiftly with AI-generated avatars. Instead of commencing with a blank canvas, the process is simplified: upload a few selfies, select your preferred avatar, and add the final touches effortlessly using our user-friendly photo editor. In just a matter of minutes, you can give your personal brand the boost it deserves.</Text>
              <Title order={4}>Distinguish Yourself with Distinctive Marketing Assets!</Title>
              <Text>In your quest for innovative methods to expand your business, AI avatars can be the catalyst that elevates your marketing efforts. Rather than sharing mundane selfies like the masses, capture your audience's attention by presenting them with exceptional AI-generated avatars. Whether you opt for anime-style sketches or timeless black-and-white images, you have the freedom to select the ideal complement for your distinct brand image and aesthetic.</Text>
              <Stack my="md" w="100%" align='center'><Image maw={500} src="../blog-images/vr.png"></Image></Stack>
              <Title order={4}>Discover Your Digital Persona with Cavatar</Title>
              <Text>Whether you're in search of innovative branding concepts or striving to keep pace with the ever-evolving trends in social media, the AI Avatar Maker provides all the tools necessary to push the boundaries of your creativity.</Text>
              <Text>The most exciting aspect? You don't need to be a seasoned editor. Just a few simple taps can bring your creative vision to fruition, whether you're envisioning playful character concepts or crafting meaningful profile pictures with your nearest and dearest. Experience the magic of the AI Avatar Maker today and breathe life into your imagination.</Text>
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

