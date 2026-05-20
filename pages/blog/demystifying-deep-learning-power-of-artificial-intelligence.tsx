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
              <Text>In today's rapidly evolving technological landscape, three terms have taken center stage: Artificial Intelligence (AI), Machine Learning, and Deep Learning. These cutting-edge innovations have permeated various industries, from healthcare to finance and everything in between. However, for many, distinguishing between these terms can be quite a challenge. This article aims to shed light on the fascinating realm of Deep Learning and its role in the world of AI.</Text>
              <Title order={4}>What the Experts Say</Title>
              <Text>Before diving into the depths of Deep Learning, let's glean insights from renowned tech influencers and industry experts:</Text>
              <Blockquote cite="– Elon Musk, Technology Entrepreneur, and Investor">
                AI doesn't have to be evil to destroy humanity – if AI has a goal and humanity just happens to be in the way, it will destroy humanity as a matter of course without even thinking about it, no hard feelings."
              </Blockquote>
              <Blockquote cite="– Mark Cuban, American entrepreneur, and television personality">
                Artificial Intelligence, deep learning, machine learning — whatever you’re doing if you don’t understand it — learn it. Because otherwise, you’re going to be a dinosaur within 3 years.
              </Blockquote>
              <Blockquote cite="– Geoffrey Hinton, Father of Deep Learning">
              In deep learning, the algorithms we use now are versions of the algorithms we were developing in the 1980s, the 1990s. People were very optimistic about them, but it turns out they didn’t work too well.
              </Blockquote>
              <Text>With these insights, it's evident that Deep Learning is a game-changer, but what exactly is it?</Text>
              <Title w="100%" ta="left" order={4}>What is Deep Learning?</Title>
              <Text>Deep Learning is a subset of Machine Learning, and it's designed to mimic the structure and functionality of the human brain. It excels in handling massive datasets, both structured and unstructured. At the heart of Deep Learning lies artificial neural networks, which enable machines to make intelligent decisions.</Text>
              <Text>The primary difference between Deep Learning and traditional Machine Learning is how data is presented. While Machine Learning often requires structured data, Deep Learning thrives on multiple layers of artificial neural networks. These networks consist of an input layer, a hidden layer to discover hidden features, and an output layer that provides the expected outcome.</Text>
              <Text>To illustrate, consider a neural network trained on extensive unlabeled data of eye retinas to determine the presence of diabetic retinopathy.</Text>
              <Title w="100%" ta="left" order={4}>How Does Deep Learning Work?</Title>
              <Text>The functioning of Deep Learning involves several key steps:</Text>
              <List>
                <List.Item>Calculate the weighted sums: Input data undergoes a calculation of weighted sums.</List.Item>
                <List.Item>Activation function: The weighted sum is passed through an activation function, which decides whether the neuron should fire.</List.Item>
                <List.Item>Output layer: The output layer provides the predicted output.</List.Item>
                <List.Item>Comparison and backpropagation: The model compares its output with the actual result. Through the backpropagation method, the network adjusts its parameters to enhance performance, guided by a cost function that minimizes error.</List.Item>
              </List>
              <Title w="100%" ta="left" order={4}>Types of Deep Neural Networks</Title>
              <Text>Deep Learning isn't a one-size-fits-all concept; it encompasses various neural network architectures, each suited to specific tasks. Here are some notable types:</Text>
              <List>
                <List.Item>Convolutional Neural Network (CNN): Ideal for image analysis, CNNs are adept at recognizing patterns in visual data.</List.Item>
                <List.Item>Recurrent Neural Network (RNN): RNNs excel in modeling sequential data, making them invaluable for tasks involving time series or natural language processing.</List.Item>
                <List.Item>Generative Adversarial Network (GAN): GANs employ two neural networks to generate synthetic data that closely resembles real data, making them indispensable in creating realistic imagery and other data types.</List.Item>
                <List.Item>Deep Belief Network (DBN): DBNs are generative models with interconnected latent variables. They find applications in various fields, including speech recognition and anomaly detection.</List.Item>
              </List>
              <Title w="100%" ta="left" order={4}>Deep Learning Applications</Title>
              <Text> The practical applications of Deep Learning are vast and ever-expanding. Some notable use cases include:</Text>
              <List>
                <List.Item>Cancer Tumor Detection: Deep Learning models can analyze medical images to identify cancerous tumors with remarkable accuracy.</List.Item>
                <List.Item>Captionbot for Image Captioning: Deep Learning models can provide detailed descriptions for images, benefiting visually impaired individuals and enhancing content accessibility.</List.Item>
                <List.Item>Music Generation: Deep Learning can create original music compositions, opening up new horizons for the music industry.</List.Item>
                <List.Item>Image Coloring: It can automatically add colors to black and white images, bringing old photos to life.</List.Item>
                <List.Item>Object Detection: Deep Learning powers advanced object recognition and tracking systems, vital for autonomous vehicles and security applications.</List.Item>
              </List>

              <Title w="100%" ta="left" order={4}>Cavatar - An AI Art Generator</Title>
              <Text>As we conclude this exploration of Deep Learning, it's worth mentioning <Anchor href="https://cavatar.io/">Cavatar</Anchor>. As an AI Art Generator developed by <Anchor href="https://coming.io/">Coming</Anchor>, <Anchor href="https://cavatar.io/">Cavatar</Anchor> leverages deep learning as one of its core technologies. This innovative tool uses the power of artificial neural networks to create mesmerizing and captivating artworks, showcasing the profound impact of Deep Learning in the realm of art and creativity.</Text>
              <Text>In a world where technology continues to redefine the boundaries of what's possible, Deep Learning stands at the forefront, driving innovation and transformation across countless domains. As Mark Cuban wisely advises, embracing these technologies is essential to stay relevant in a rapidly evolving landscape. So, don't be a dinosaur; embrace the world of Deep Learning and the possibilities it holds for the future. </Text>
              <Text>Follow our blog <Anchor href="https://cavatar.io/">Cavatar</Anchor> for future information about AI and other enhanced technologies.</Text>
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
