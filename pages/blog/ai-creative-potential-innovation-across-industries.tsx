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
              <Text>Artificial intelligence (AI) has evolved into a powerful innovation, impacting various industries in new ways. One of the most interesting sides of AI is its ability to enhance human creativity. In this article, we'll draw the world of AI's creative potential and how it is redefining innovation across industries, from art and design to technology and beyond.</Text>
              <Title order={4}>The Renaissance of Art and AI</Title>
              <Text>In the realm of art, AI has proved itself to be a muse for many creators. Whether it's generating abstract digital art, composing classical music, or even producing stunning masterpieces, AI is revolutionizing artistic work generating processes.</Text>
              <Text>AI-generated art involves machine learning algorithms that analyze vast amounts of data, art history, and artistic styles. Artists and designers can now collaborate with AI, using it to generate new ideas, styles, and even entire pieces of art. This partnership between humans and machines has resulted in a renaissance of art, where traditional and digital artists are pushing the boundaries of creativity.</Text>
              <Text>Among others, <Anchor href="https://cavatar.io/">Cavatar</Anchor>, an AI art generated tool developed by <Anchor href="https://coming.io/">Coming</Anchor>, can be considered as one of most interesting AI Art generated tools to create unique artwork with unskippable strengths such as: more than 100 art styles, affordable prices, high security,...</Text>

              <Title order={4}>The Symphony of AI-Generated Music</Title>
              <Text>Music is often considered one of the most expressive forms of human creativity. With AI's creative potential, it has now gone into the world of music composition. AI systems can analyze existing compositions, identify patterns, and create original music compositions based on a specific style or mood.</Text>
              <Text>In a groundbreaking collaboration between humans and AI, we see composers and musicians experimenting with AI-generated music to craft melodies that are both familiar and innovative. This fusion of human emotion and AI precision has given birth to a new era of musical experimentation.</Text>
              <Text>Some AI music creation apps like Mubert, Soundful, Aiva, Beatbot, and Beatoven are the most outstanding examples. These innovative tools leverage artificial intelligence to compose, generate, and remix music, offering musicians and enthusiasts unique ways to create and explore new sounds, styles, and compositions.</Text>
              
              <Title w="100%" ta="left" order={4}>The Literary Merits of AI's creative potential</Title>
              <Text>When it comes to literature, AI has demonstrated its prowess in generating written content. AI-powered systems such as ChatGPT or NotionAI can help authors with writer's block by suggesting creative ideas, generating storylines, and even assisting in the editing process. This enables writers to explore uncharted territories and experiment with genres they may not have considered before.</Text>
              <Text>In particular, Chat GPT is a trained artificial intelligence language model which is developed by OpenAI, based on the GPT-3.5, with the ability to generate text and answer questions with high accuracy and logic. Chat GPT can make conservation with humans naturally, giving opinions and solutions to different problems.</Text>
              <Text>Additionally, AI can create personalized content, such as marketing copy, email responses, and news articles, based on individual preferences. This level of customization enhances the reader's experience and opens doors to creative content delivery methods.</Text>

              <Title w="100%" ta="left" order={4}>The Future of Filmmaking</Title>
              <Text>AI's creative potential is also playing a significant role in the world of film and entertainment. Film production is a labor-intensive and costly process, and AI is assisting in optimizing it. AI algorithms can analyze scripts to predict a film's potential success and audience reception. Moreover, AI-powered software can assist in creating stunning visual effects, thus reducing production costs and increasing efficiency.</Text>
              <Text>In the post-production phase, AI systems can automate the editing process, making it faster and more cost-effective. This enables filmmakers to concentrate on creative aspects of storytelling, enhancing the overall quality of the final product.</Text>

              <Title w="100%" ta="left" order={4}>AI in the World of Technology</Title>
              <Text>The influence of AI extends far beyond the creative arts. In technology, AI is revolutionizing the way we innovate and create. For instance, AI-driven algorithms are used in drug discovery, where they can analyze vast datasets to identify potential new drugs or treatments more rapidly than human researchers alone.</Text>
              <Text>In the field of robotics, AI's creative potential is advancing the design and functionality of robots, making them more adaptable and capable of handling complex tasks. This is particularly evident in industries like healthcare, where AI-assisted robotic surgery improves precision and patient outcomes.</Text>

              <Title w="100%" ta="left" order={4}>AI's creative potential and Role in Fashion and Retail</Title>
              <Text>AI is also making waves in the world of fashion and retail. It helps fashion designers create unique clothing designs and predict trends by analyzing vast amounts of data, including social media, weather, and fashion history. This enhances the creativity of designers by providing them with valuable insights into what consumers are looking for.</Text>
              <Text>Moreover, in retail, AI is transforming the shopping experience by personalizing recommendations and optimizing supply chain management. This not only makes shopping more convenient but also showcases the creative potential of AI in tailoring products and services to individual needs.</Text>

              <Title w="100%" ta="left" order={4}>Ethical Considerations and Challenges related to AI's creative potential</Title>
              <Text>As AI continues to redefine innovation across various industries, it's important to address ethical considerations and challenges. The question of authorship, for example, becomes relevant when AI generates art, music, or paragraphs. Who should be credited for the creative output – the AI system or the human user who programmed it?</Text>
              <Text>Privacy concerns also arise as AI systems collect and analyze vast amounts of data to personalize content and recommendations. Striking a balance between creative potential and data security is a challenge that must be addressed as AI becomes more deeply integrated into our lives.</Text>

              <Title w="100%" ta="left" order={4}>Conclusion</Title>
              <Text>AI's creativity potential is a testament to the limitless possibilities of human-machine collaboration. It is not replacing human creativity but rather enhancing it, pushing the boundaries of what we can achieve in various fields. From art and design to technology and entertainment, AI is redefining innovation across industries and opening up new horizons for creativity and human potential.</Text>
              <Text>As we navigate the evolving landscape of AI, it is essential to recognize the ethical and privacy considerations that come with these advancements. By striking the right balance, we can fully harness the transformative power of AI to create a more innovative and creative future for all. The journey of AI's creativity potential has only just begun, and its impact on human ingenuity will continue to be a source of fascination and inspiration.</Text>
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
