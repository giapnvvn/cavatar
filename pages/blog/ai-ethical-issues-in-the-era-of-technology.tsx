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
              <Title order={2}>I. Introduction</Title>
              <Text>In the developing world of technology, Artificial Intelligence (AI) has emerged as a revolutionary force, transforming various industries, from healthcare to finance and beyond. While AI has the potential to bring about unprecedented advancements, it also raises significant ethical concerns. In this article, we will go deeper into the ethical issues surrounding AI and discuss how technology like <Anchor href="https://cavatar.io/">Cavatar</Anchor>, an AI art generator with high security, can help address some of these concerns.</Text>
              <Title order={2}>II. Understanding AI Ethical Issues</Title>
              <Title w={'100%'} order={4}>1. Bias and Fairness</Title>
              <Text>AI systems are often trained on historical data, which may contain biases. As a result, AI algorithms can foster or even emphasize societal biases, leading to unfair outcomes in areas like hiring, lending, and criminal justice. This issue, often referred to as algorithmic bias, poses a significant ethical challenge. To mitigate this, it is crucial to implement fairness-aware machine learning techniques that actively identify and rectify biases in AI systems.
                Addressing bias requires a multi-faceted approach, including diverse and representative training data, continuous monitoring, and auditing of algorithms, and the incorporation of fairness constraints during model development. It's also essential to involve developer teams with a focus on ethics in AI development.</Text>
              <Text>Addressing bias requires a multi-faceted approach, including diverse and representative training data, continuous monitoring, and auditing of algorithms, and the incorporation of fairness constraints during model development. It's also essential to involve developer teams with a focus on ethics in AI development.</Text>
              <Title order={4}>2. Privacy Concerns
              </Title>
              <Text>AI applications, particularly in surveillance and data analysis, raise significant privacy concerns. Unauthorized data collection and invasion of personal information can threaten individuals' rights and autonomy. This is particularly concerning in the age of big data, where vast amounts of personal information are collected and analyzed.
              </Text>
              <Text>To address privacy concerns, regulations such as the European Union's General Data Protection Regulation (GDPR) have been put in place to ensure that individuals have control over their data. Additionally, organizations developing AI technologies must prioritize data protection and implement advanced security measures.
              </Text>

              <Title order={4}>
                3. Accountability and Responsibility
              </Title>
              <Text>As AI systems become more autonomous, questions about accountability and responsibility arise. Who is responsible when an AI makes a harmful decision? Establishing clear lines of responsibility and accountability is a critical challenge in the field of AI ethics.
              </Text>
              <Text>Legal frameworks that assign accountability to developers, operators, and users of AI systems are essential. These frameworks should also encourage responsible AI development, including thorough testing and validation, and establish consequences for unethical use of AI technology.
              </Text>

              <Title>
                4. Transparency and Explainability
              </Title>
              <Text> Many AI models, like deep neural networks, are often considered "black boxes" because it's challenging to understand their decision-making processes. Ensuring transparency and explainability in AI systems is vital to building trust and making AI accountable.
              </Text>
              <Text>
                To address this issue, researchers are actively working on developing techniques to make AI models more interpretable. This includes creating models that provide explanations for their decisions and developing tools that visualize the inner workings of AI algorithms. Explainability is not only crucial for users and stakeholders but also for regulatory bodies and auditors who need to evaluate AI systems for compliance with ethical standards.
              </Text>

              <Title order={4}>
                5. Job Displacement
              </Title>

              <Text>Automation driven by AI technologies can lead to job displacement for many workers. Ethical considerations include retraining and providing economic support for affected individuals, helping them transition to new roles or industries. The ethical obligation to those who may lose their jobs due to AI-driven automation is a critical aspect of AI ethics.
              </Text>
              <Text>Governments, businesses, and educational institutions should collaborate to create retraining programs and provide opportunities for workers to acquire new skills. Initiatives that focus on upskilling and reskilling can help mitigate the negative impacts of AI on the workforce.</Text>

              <Text>Nguyen Van Khanh, the founder of Antory, a project harnessing AI for comic creation, has praised Loopsie for its exceptional qualities. While there are existing applications that convert photos into drawings, Loopsie's prowess in generating top-tier visuals has made it stand out among its competitors.
              </Text>

              <Title order={4}>
                6. Autonomous Weapons
              </Title>
              <Text>The development of autonomous weapons powered by AI raises serious ethical concerns related to the potential for misuse and loss of human control over lethal weaponry. The deployment of such weapons could lead to unpredictable consequences and violations of international laws and norms.
              </Text>

              <Text>To address this issue, international agreements and regulations are needed. Organizations and governments must work together to establish guidelines that ensure human oversight and control over autonomous weapon systems, promoting safety and ethical use of AI in military applications.
              </Text>

              <Title order={2}>
                III. Addressing AI Ethical Issues with <Anchor href="https://cavatar.io/">Cavatar</Anchor>
              </Title>
              <Text>Now, let's explore how <Anchor href="https://cavatar.io/">Cavatar</Anchor>, an AI art generator developed by Coming with high security, helps address AI ethical issues:
              </Text>

              <Text>1. Fairness: <Anchor href="https://cavatar.io/">Cavatar</Anchor>'s AI algorithms are designed to be fair and unbiased. The platform actively promotes inclusive and diverse art creation by ensuring that its algorithms do not discriminate against any particular group or style. This commitment to fairness aligns with the ethical imperative of reducing bias in AI applications.
              </Text>
              <Text>2. Privacy: The platform follows privacy practices, ensuring user data is protected and not misused. <Anchor href="https://cavatar.io/">Cavatar</Anchor> prioritizes the security of user information, employing encryption, access controls, and data anonymization techniques to safeguard personal data. This approach is in line with ethical principles that prioritize user privacy and data protection.
              </Text>
              <Text>
                3. Transparency: <Anchor href="https://cavatar.io/">Cavatar</Anchor> provides insights into its AI art generation process. Users can gain a clear understanding of how the platform creates art using AI algorithms. This transparency is crucial in building trust with users, as it allows them to verify the ethical use of AI technology. Users can be confident that the generated art is the result of a fair and transparent process.
              </Text>

              <Title order={2}>
                IIV. Conclusion
              </Title>

              <Text>As AI continues to shape the future of technology, addressing AI ethical issues is paramount. It's essential to strike a balance between innovation and ethical considerations to ensure that AI benefits society as a whole. Platforms like <Anchor href="https://cavatar.io/">Cavatar</Anchor>, with their commitment to ethical AI art generation and high security standards, serve as examples of how technology can be part of the solution to these challenges. Embracing responsible AI development is the key to navigating the new age of technology with ethics at the forefront. By addressing bias, prioritizing privacy, establishing accountability, ensuring transparency, mitigating job displacement, and regulating autonomous weapons, we can harness the power of AI for the betterment of humanity.
              </Text>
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
