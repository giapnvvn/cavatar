import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme, AspectRatio, Pagination, Box } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega'
import CavatarFooter from '@/components/CavatarFooter';

import {ChevronsRight } from 'tabler-icons-react';
import Link from 'next/link';
import Head from "next/head";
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


export default function Blog3() {
  const { classes } = useStyles();

	return (
		<>
			<CavatarHeaderMega/>
      

			<main className={styles.main}>
				<Container mt={90}>
            <Text mb="xl" size="md" c="dimmed"><Text component='span' c="dark"><Link href="/">Home</Link> <ChevronsRight size={10}/> </Text> Term and conditions</Text>
            <Title mb="md" ta="left" className={classes.title}>
            Terms and conditions
            </Title>

            <Group>
              <Text>Please carefully read and understand the following terms and conditions before using the Cavatar AI Avatar Creation Service. By accessing or using our service, you agree to comply with and be bound by these terms and conditions.</Text>
              <Title order={4} w="100%">1. Acceptance of Terms</Title>
              <Text ml="md">a. By accessing or using Cavatar's website or services, you acknowledge that you have read, understood, and agreed to these terms and conditions.</Text>
              <Text ml="md">b. If you do not agree to these terms and conditions, please refrain from using our services.</Text>

              <Title order={4} w="100%">2. Service Description</Title>
              <Text ml="md">a. Cavatar offers AI-powered avatar creation services that utilize advanced technology and AI algorithms to generate personalized avatars.</Text>
              <Text ml="md">b. Our service may include the option to mint avatars into NFTs for trading.</Text>

              <Title order={4} w="100%">3. User Eligibility</Title>
              <Text ml="md">a. To use Cavatar's services, you must be of legal age in your jurisdiction or have obtained parental or legal guardian consent.</Text>
              <Text ml="md">b. You are responsible for providing accurate and current information during registration.</Text>

              <Title order={4} w="100%">4. User Content</Title>
              <Text ml="md">a. Users are solely responsible for the images and content they provide to Cavatar.</Text>
              <Text ml="md">b. You agree not to upload or use any content that violates intellectual property rights, privacy, or is unlawful or offensive.</Text>

              <Title order={4} w="100%">5. Privacy Policy</Title>
              <Text ml="md">a. Cavatar respects your privacy. Please refer to our Privacy Policy for information on how we collect, use, and protect your data.</Text>

              <Title order={4} w="100%">6. Intellectual Property</Title>
              <Text ml="md">a. All intellectual property rights related to Cavatar's services, including but not limited to the software, algorithms, and trademarks, are owned by Cavatar.</Text>
              <Text ml="md">b. Users may not reproduce, modify, distribute, or create derivative works based on our services without our prior written consent.</Text>

              <Title order={4} w="100%">7. Limitation of Liability</Title>
              <Text ml="md">a. Cavatar is not liable for any direct, indirect, or consequential damages arising from the use of our services.</Text>
              <Text ml="md">b. We do not guarantee the accuracy, availability, or performance of our services.</Text>

              <Title order={4} w="100%">8. Indemnification</Title>
              <Text ml="md">a. You agree to indemnify and hold Cavatar, its employees, and affiliates harmless from any claims or liabilities arising from your use of our services or violation of these terms and conditions.</Text>

              <Title order={4} w="100%">9. Changes to Terms</Title>
              <Text ml="md">a. Cavatar reserves the right to modify or update these terms and conditions at any time.</Text>
              <Text ml="md">b. Continued use of our services after modifications constitutes acceptance of the revised terms.</Text>

              <Title order={4} w="100%">10. Termination</Title>
              <Text ml="md">a. Cavatar may terminate or suspend your access to our services at our discretion, with or without notice, if you violate these terms and conditions.</Text>
              <Text ml="md">b. You agree not to upload or use any content that violates intellectual property rights, privacy, or is unlawful or offensive.</Text>

              <Title order={4} w="100%">11. Contact Information</Title>
              <Text ml="md">a. For any questions or concerns regarding these terms and conditions, please contact us at hello@cavatar.io.<br></br>By using Cavatar's services, you acknowledge that you have read and understood these terms and conditions and agree to be bound by them. If you do not agree with any part of these terms, please do not use our services.</Text>

            </Group>
				</Container>
			</main>
			<CavatarFooter/>
		</>
	)
}
