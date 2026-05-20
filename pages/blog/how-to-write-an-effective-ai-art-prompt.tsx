import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme, AspectRatio, Pagination, Box, Anchor, Blockquote, List } from '@mantine/core';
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
              <Title order={4} w='100%'>I. Introduction</Title>
              <Text>In the ever-evolving world of digital art creation, Artificial Intelligence (AI) has undeniably emerged as a revolutionary force, reshaping the creative landscape with its innovative solutions. Among the many remarkable AI models, Stable Diffusion stands as a creative powerhouse that has, in more ways than one, redefined how artists and creators give life to their imaginative concepts. Central to the transformative capabilities of Stable Diffusion is the AI Art Prompt, an important part of the flow that holds the key to generating visually captivating and charming artwork. This article takes a deep dive into the world of AI Art Prompts, their fundamental role in the creative process, and how they empower Stable Diffusion to produce remarkable visual masterpieces.</Text>
              <Title order={4} w='100%'> II. What is AI Art Prompt?</Title>
              <Title order={5}>1. Stable Diffusion: A Text-to-image Deep Learning Model</Title>

              <Text>Stable Diffusion, a text-to-image deep learning model introduced in 2022, is grounded in diffusion techniques. Its main application is the generation of intricate images based on textual descriptions, although it can also be utilized for various tasks like inpainting, outpainting, and text-guided image-to-image transformations. This innovative model was collaboratively developed by researchers from the CompVis Group at Ludwig Maximilian University of Munich and Runway, with support from Stability AI for computing resources and non-profit organizations for training data.</Text>
              <Text>Stable Diffusion operates as a latent diffusion model within the realm of deep generative artificial neural networks. The model's code and associated model weights have been made publicly available, allowing it to run on most consumer hardware equipped with a relatively modest GPU (with at least 4 GB VRAM). This represents a notable shift from earlier text-to-image models like DALL-E and Midjourney, which were previously accessible only through cloud services.</Text>
              <Text>The development of Stable Diffusion received financial backing and direction from the startup company Stability AI, while the technical license for the model was released by the CompVis group at Ludwig Maximilian University of Munich. Key contributors to the model's development included Patrick Esser from Runway and Robin Rombach from CompVis, both of whom had played significant roles in the invention of the latent diffusion model architecture used by Stable Diffusion. Stability AI acknowledged the support of EleutherAI and LAION, a German nonprofit organization responsible for assembling the training dataset used for Stable Diffusion.</Text>
              <Text>In October 2022, Stability AI secured a funding round of US$101 million led by Lightspeed Venture Partners and Coatue Management.</Text>

              <Title order={5}>2. AI Art Prompt: Guiding the Creating AI Art Process</Title>
              
              <Text>The AI Art Prompt is the keystone of the Stable Diffusion system. It serves as the blueprint for the entire creative process, setting the stage for the fusion of human creativity and artificial intelligence. AI prompts are essentially sets of text-based instructions that are fed into the deep-learning model, with the sole purpose of producing a predetermined and specified output. These prompts, often laden with vivid details, hold the mantle of facilitating communication between the artist and the AI model, acting as the conduit through which the artist conveys their vision, image specifications, and style preferences. In essence, they serve as the language through which artists and AI models collaborate, ensuring that the final artwork mirrors the artist's vision in vivid detail.</Text>
              
              <Title w="100%" ta="left" order={4}>III. Why is AI Art Prompt Important?</Title>
              <Text>The importance of AI Art Prompts cannot be skipped. They are the guiding components that provide the AI model with a precise directive and a well-defined framework within which to operate. In the absence of these prompts, AI models would operate aimlessly, devoid of the guidance required to create art that closely aligns with the artist's vision. In essence, the AI Art prompt is the communication channel that bridges the realms of human creativity and artificial intelligence, guaranteeing that the artist's ideas and intentions are brought to life in exquisite detail in the final artwork.</Text>
              
              <Title w="100%" ta="left" order={4}>IV. Keyword Categories</Title>
              <Text>Creating an effective AI Art Prompt necessitates a comprehensive understanding of the various keyword categories that can be skillfully employed to guide the AI model. These categories encapsulate different facets of the artwork, providing artists with the tools needed to specify their vision in a detailed and nuanced manner.</Text>
              <List>
                <List.Item><strong>Subject</strong>: The subject of the artwork is the essence of what the artist desires to see. It is the heartbeat of the image. The artist must articulate the subject with crystal clarity, whether it's a serene landscape, a bustling cityscape, a fantastical creature, or any other element that forms the core of the artwork.</List.Item>
                <List.Item><strong>Medium</strong>: The choice of medium plays a monumental role in shaping the style and visual aesthetics of the artwork. The options for medium are extensive and varied, including illustration, oil painting, 3D rendering, photography, and more. The choice of medium is a critical decision, one that can dramatically influence the final visual outcome.</List.Item>
                <List.Item><strong>Style</strong>: The artistic style of the image defines the overall look and feel of the artwork. Styles can span a wide spectrum, from impressionist and surrealist to pop art and more. By explicitly specifying the desired style, artists can effectively guide the AI model in creating art that aligns with their unique artistic preferences.</List.Item>
                <List.Item><strong>Color</strong>: Controlling the overall color scheme of the image is achieved through the inclusion of color keywords within the prompt. These keywords have the power to influence the tone or the presence of specific colors in the artwork, allowing artists to infuse their chosen palette into the art.</List.Item>
                <List.Item><strong>Lighting</strong>: Lighting, be it natural or artificial, holds the key to creating captivating images. By integrating lighting keywords within the prompt, such as cinematic lighting, soft light, or dark lighting, artists can exert a significant impact on the mood, atmosphere, and visual appeal of the artwork. These cues set the tone and ambiance of the visual output.</List.Item>

              </List>

              <Title w="100%" ta="left" order={4}>V. Cavatar - A Powerful AI Art Generator</Title>
              <Text><Anchor href="https://cavatar.io/">Cavatar</Anchor>, developed by <Anchor href="https://coming.io/">Coming</Anchor>, emerges as an exceptional AI Art Generator that harnesses the capabilities of the Stable Diffusion model. This innovative tool stands as a beacon of creative inspiration, offering a library of more than 100 prompts, making it an invaluable resource for artists and creators seeking to explore the realm of AI art and embark on a journey of creative exploration.</Text>
              <Text>Cavatar's extensive prompts library is akin to a treasure trove of inspiration, a repository of ideas and references that can kickstart an artist's creative journey. Whether one is a seasoned artist looking to delve into the possibilities of AI or a budding creator eager to plunge into the world of digital art, Cavatar's prompt library is an invaluable resource, offering boundless creative potential.</Text>
              
              <Title w="100%" ta="left" order={4}>VI. Conclusion</Title>
              <Text>AI Art Prompts are the guiding components that unlock the full potential of AI models like Stable Diffusion in the creation of stunning and captivating visual artworks. By harnessing the power of prompts and comprehending the various keyword categories, artists can effectively communicate their vision, enabling the AI model to produce art that aligns seamlessly with their creative intentions. With tools such as Cavatar, replete with its vast library of AI Art prompts, the artist can have a chance to experience the world of AI art. </Text>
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
