import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme, AspectRatio, Pagination, Box, Anchor } from '@mantine/core';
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

const gridPosts = data.blog.map((item) => (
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
              <Text>Nowadays, the art world has experienced a significant transformation thanks to the emergence of AI art generators. These innovative tools are redefining the creative process and offering artists new ways for self-expression. In this article, we'll go into the  world of AI art generators, focusing on three outstanding platforms: LensaAI, Loopsie, and Cavatar. Whether you're an artist looking for inspiration or a tech enthusiast who is attracted by the combination of AI and art, this article will provide you valuable insights into the future of artistic creation.</Text>
              <Title order={4}>I. LensaAI: Takes your photos to the next level</Title>
              <Text> LensaAI is a game-changer in the world of AI art generators. This remarkable platform harnesses the power of artificial intelligence to transform ordinary photos into extraordinary AI powered artworks. Using advanced algorithms, LensaAI enhances, stylizes, and reimagines images, opening up endless possibilities for artists and creators.</Text>
              <Text>This platform's real-world applications are vast, ranging from improving your personal images to enhancing marketing materials and branding. By simplifying complex artistic processes, LensaAI empowers artists to unlock their creative potential effortlessly.</Text>
              <Title order={4}>II. Loopsie: Make Artificial Intelligence Art Generator accessible to everyone</Title>
              <Text>Loopsie, introduced in 2018 by an Italy-based company, has emerged as a cutting-edge AI art generator that has tapped into the interest of users worldwide. Initially designed to transform static photos into captivating motion pictures and videos, Loopsie recently expanded its features list to include a photo retouching feature, exclusively available on iOS devices. This innovation has set it apart in the realm of photo-to-art applications.</Text>
              <Text>The key to Loopsie's success comes from its deep learning model, known as Stable Diffusion, which has the remarkable ability to craft high-quality art from ordinary photos. This capability, combined with its intuitive user interface, has gained significant attention and admiration within the creative community.</Text>
              <Text>Nguyen Van Khanh, the founder of Antory, a project harnessing AI for comic creation, has praised Loopsie for its exceptional qualities. While there are existing applications that convert photos into drawings, Loopsie's prowess in generating top-tier visuals has made it stand out among its competitors. </Text>
              <Text>Loopsie offers a variety of subscription plans to users interested in continuing their experience after the initial three-day free trial. These plans include a weekly option priced at VND 69,000 (approximately $2.9) and an annual plan costing VND 1.35 million. While some may consider these prices to be high for an entertainment app, it's worth noting that Loopsie's appeal extends beyond casual users.</Text>
              <Title w="100%" ta="left" order={4}>III. Cavatar: Creating your UNIQUE avatar.</Title>
              <Text>Cavatar is revolutionizing the world of avatar creation with its cutting-edge AI technology, powered by the deep learning model. This online AI Avatar Generator brings a world of creative possibilities, whether you're in search of a lifelike representation or wish to explore styles ranging from cosmic and senior to anime and wedding-themed avatars.</Text>
              <Text>Creating your AI avatar with Cavatar is simple, requiring just four simple steps. First, sign up and log in to your account. Then, upload your photos as learning materials for our AI. Cavatar's AI will skillfully process your input, learning from it to create avatars that reflect your unique style. Finally, the exciting part begins: you can start generating AI avatars by using your favorite prompts.</Text>
              <Text>Cavatar is committed to providing the best package for your AI avatar needs. Despite its exceptional quality and advanced AI technology, this platform offers competitive pricing that ensures affordability for users without compromising on the quality of the generated images.</Text>
              <Text>One of Cavatar's standout features is its ability to produce stunning avatars. Thanks to its utilization of Stable Diffusion, an advanced deep learning model, the avatars created by Cavatar are characterized by their realism and visual appeal. Moreover, Cavatar prides itself on delivering a fast and efficient avatar generation process, saving you valuable time and effort. With its high-speed capabilities, you can bring your creative visions to life, whether it's for personal use, professional branding, or artistic expression.</Text>
              <Text>In summary, Cavatar is outstanding in the world of AI art generation, offering versatility, affordability, stunning quality, and efficiency. Whether you're an individual looking for a unique online avatar or a creative professional seeking to enhance your projects, Cavatar's AI Avatar Generator, driven by Stable Diffusion, is your solution.</Text>
              <Title w="100%" ta="left" order={4}>IV. The Impact of AI Art Generators </Title>
              <Text>AI art generators are reshaping the art world, transcending traditional boundaries and democratizing the creative process. They inspire collaboration, experimentation, and innovation, fostering a more inclusive and dynamic art landscape.</Text>
              <Text>One of the most significant contributions of AI art generators is their ability to democratize art creation. By simplifying complex techniques and algorithms, these platforms make art accessible to a broader audience, regardless of their artistic background. This democratization fosters diversity in art, as creators from various disciplines and walks of life can now participate in the creative process.</Text>
              <Text>AI art generators encourage collaboration between artists and technology. They offer a bridge between traditional artistry and the digital age, enabling artists to harness the power of algorithms and automation to augment their creative vision. This collaboration leads to the emergence of unique avatars, hybrid forms of art that push the boundaries of what's possible.</Text>
              <Text>However, it's essential to acknowledge the ethical considerations and challenges associated with AI art generation. Questions regarding authorship, copyright, and the role of the artist in the creative process are just a few of the complex issues that need careful consideration as AI continues to evolve in the art world.</Text>
              <Title w="100%" ta="left" order={4}>V. Conclusion: Embracing the AI Art Revolution </Title>
              <Text> In conclusion, AI art generators like LensaAI, Loopsie, and Cavatar are at the forefront of a creative revolution, offering exciting possibilities for artistic expression and innovation, especially <Anchor href="https://cavatar.io/">Cavatar</Anchor>. Whether you're an aspiring artist seeking fresh inspiration, a marketer looking to engage audiences in novel ways, or simply someone curious about the fusion of technology and art, you can follow articles and roadmap on the <Anchor href="https://cavatar.io/blog">Cavatar’s blog</Anchor>. Let us have a chance to give advice and help you get the most advanced experiences in this new wave.</Text>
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
