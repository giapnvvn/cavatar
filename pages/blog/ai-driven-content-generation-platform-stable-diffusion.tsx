import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme, AspectRatio, Pagination, Box, Anchor, List } from '@mantine/core';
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
              <Text>In the ever-evolving context of artificial intelligence, where innovation constantly reshapes the boundaries of what's possible, Stable Diffusion stands as a true leader, spreading in a new era of creative expression through its impressive generative AI capabilities. Introduced  to the world in 2022, Stable Diffusion has become an important part for changing the creative process, offering not just a tool but a transformative platform that empowers users to turn their imaginative ideas into vivid, photorealistic images, captivating videos, and dynamic animations. This article will analyze the multifaceted dimensions of Stable Diffusion, research its profound significance, intricate working mechanisms, important components, and the number of applications that make it an indispensable asset in the era of AI-driven content generation.</Text>
              <Title order={4}>Stable Diffusion Introduced:</Title>
              <Text>At the key of Stable Diffusion lies a fusion of cutting-edge technologies, seamlessly cooperation between diffusion technology and latent space manipulation. Unlike its predecessors, this innovative model goes far away from the conventional pixel space, opting for a reduced-definition latent space that serves as the canvas for its creative prowess. This strategy not only results in the production of stunningly realistic images but also significantly reduces the processing demands, rendering Stable Diffusion accessible to a broad spectrum of users armed with nothing more than consumer-grade graphics cards and creative inspiration.</Text>
              <Title order={4}>Key Features and Accessibility:</Title>
              <Text>Beyond its technological marvels, Stable Diffusion distinguishes itself through its user-centric design and accessibility. A testament to its commitment to inclusivity, the model boasts a user-friendly interface that defies the steep learning curves typically associated with advanced AI applications. This creative tool is further promoted by an active and engaged community, contributing to a repository of extensive documentation and tutorials. Moreover, Stable Diffusion's availability under a permissive license marks a departure from the restrictive norms of its predecessors, fostering a collaborative environment where knowledge flows freely, and innovation knows no bounds.</Text>
              <Text>Some key features of Stable Diffusion are listed below: </Text>
              <List>
                <List.Item>Convert text to image: Stable Diffusion can generate image based on texture descriptions (prompt)</List.Item>
                <List.Item>Convert image to image: Generate images based on input images through the use of image prompts and accompanying text. A common scenario involves utilizing a sketch alongside a relevant prompt.</List.Item>
                <List.Item>Design graphics, artwork, and logos: Craft a range of styles for graphics, artwork, and logos by employing a series of prompts. While logo creation can be guided with sketches, the final output cannot be predetermined.</List.Item>
                <List.Item>Modify and improve visual content: Utilize Stable Diffusion to edit and enhance photographs. With the AI Editor, upload an image and employ the eraser brush to cover the desired editing area. Subsequently, modify or recreate the image by establishing prompts that outline the desired objectives. This process can involve editing vintage photos, removing objects, altering subject features, and incorporating new elements into the images.</List.Item>
              </List>

              <Title w="100%" ta="left" order={4}>Understanding the Inner Workings:</Title>
              <Text>To truly appreciate the prowess of Stable Diffusion, one must delve into its inner workings, rooted in the principles of a diffusion model. Utilizing Gaussian noise, the model encodes images and employs a noise predictor coupled with a reverse diffusion process to meticulously recreate them. What sets Stable Diffusion apart is its ingenious use of a compressed latent space, significantly smaller than the conventional pixel space. This reduction in dimensionality not only enhances computational efficiency but also preserves the quality of the generated images, making it a standout in the competitive landscape of AI-driven content creation.</Text>
              <Title w="100%" ta="left" order={4}>Architectural Components: </Title>
              <Text>The architectural components of Stable Diffusion are orchestrated through a number of components, including a variational autoencoder, forward and reverse diffusion processes, a noise predictor, and text conditioning. The variational autoencoder serves as the leader, deftly compressing and decompressing images, while the forward diffusion introduces progressive noise. The reverse diffusion then  reconstructs the original image. The noise predictor, a U-Net model, works in the role of expertly denoising images, while text conditioning introduces an element of user-guided creativity through textual prompts, elevating the model beyond a mere tool to a collaborative partner in the creative process.</Text>

              <Title w="100%" ta="left" order={4}>Versatility in Applications: </Title>
              <Text>Stable Diffusion is a versatile and dynamic tool with a wide range of creative uses. It excels in everyday tasks like turning text into images and more complex activities such as creating images from other images, graphic artwork, and photo editing. Whether you're retouching photos or working on intricate graphic designs, Stable Diffusion is an all-encompassing solution for creative projects. Its adaptability goes beyond still images, making it valuable in video creation as well. With Stable Diffusion, you can add an innovative touch to videos, turning ordinary clips into compelling visual stories.</Text>

              <Title w="100%" ta="left" order={4}>Conclusion: </Title>
              <Text>In the vast world of generative AI, Stable Diffusion shines as a guiding player, paving the way for a future where creative expression has limitless possibilities. With its innovative use of diffusion technology and a user-friendly interface, it not only transforms individual creative workflows but also propels the overall progress of AI-driven creativity. Whether you're an artist pushing the boundaries of expression, a designer exploring new visual frontiers, or just someone intrigued by the endless potential of AI, Stable Diffusion is a powerful and innovative platform ready to turn your creative visions into reality in ways you might not have imagined before. </Text>
              <Text>If you're intrigued by AI content creation on the Stable Diffusion platform, explore <Anchor href="https://cavatar.io/">Cavatar</Anchor>—an AI Art Generator developed by <Anchor href="https://coming.io/">Coming</Anchor>. It harnesses Stable Diffusion's AI algorithm platform to craft stunning works of art.</Text>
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
