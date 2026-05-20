import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme, AspectRatio, Pagination, Box } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega'
import CavatarFooter from '@/components/CavatarFooter';
import { ArrowAutofitRight, ArrowNarrowRight, ChevronsRight } from 'tabler-icons-react';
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
            <Text mb="xl" size="md" c="dimmed"><Text component='span' c="dark"><Link href="/">Home</Link> <ChevronsRight size={10}/> </Text> Privacy Policy</Text>
            <Title mb="md" ta="left" className={classes.title}>
            Privacy Policy
            </Title>
            <Text fs="italic" c="dimmed">Last updated: 23rd August 2023</Text>

            <Group mt="xl">
              <Text>Welcome to Cavatar.io. We respect your privacy and are committed to protecting your personal information. This Privacy Policy outlines our practices concerning the collection, use, and disclosure of your personal data. By using our website or application, you consent to the terms of this policy.</Text>
              <Title order={4} w="100%">1. Definition</Title>
              <Text><strong>1.1.</strong> “Cavatar” refers to the legal entity that develops and provides Cavatar products and service, hereinafter referred to as “Cavatar”, “we”, “us” or “our”.</Text>
              <Text><strong>1.2.</strong> “Personal Information” refers to all kinds of information recorded by electronic or other means that can identify the identity of a specific individual or reflect the activities of a specific individual independently or in combination with other information.</Text>
              <Text><strong>1.3.</strong> “Non-Personal Information” refers to the processed anonymous user information that cannot identify specific individuals and cannot be recovered, such as data that does not allow direct association with any specific individual.</Text>
              <Text><strong>1.4.</strong> “Cookie” refers to small data file that is stored on your device. Most Internet browsers automatically accept cookies. We use information collected from cookies to improve users' experience and the overall quality of our service.</Text>
              <Text><strong>1.5.</strong> “Clear GIFs” (also known as “Web Beacons”) are used in combination with Cookies to help service operators understand how visitors interact with their service. A Clear GIF is typically a transparent graphic image that is placed on a site. The use of a Clear GIF allows the service provider to measure the actions of the visitor such as opening a page that contains the Clear GIF.</Text>
              <Text><strong>1.6.</strong> “Face Data” collectively refers to (1) “input”: the original photos, selfies and a specified gender that you submit to Service for purpose of creating AI Avatars; and (2) “outcome”: the avatars created through AI technology based on your face likeness. Face Data is a specific category of Personal Information.</Text>

              <Title order={4} w="100%">2. Our Policy on Non-Personal Information</Title>
              <Text>We may collect Non-Personal Information. Non-personal data is collected, used, transferred, disclosed and stored for a number of purposes. These purposes include the use of cookies and other technologies that give us a better understanding of our users' needs.</Text>
              <Text><strong>2.1.</strong> Cookies</Text>
              <Group ml="md">
                <Text><strong>2.1.1.</strong> We generally use Cookies for the following purposes: 1) to allow registered users to stay logged in to the service after they close their browser window; 2) to store users' preferences for Service functionality; 3) to track Service usage so we can improve our service & better understand how people are using it; and 4) to better understand the interests of our customers and our Service visitors.</Text>
                <Text><strong>2.1.2.</strong> Some Cookies are necessary for certain uses of the Service, and without such Cookies, we would not be able to provide many features that you need to use the Service properly. These Cookies, for example, allow us to operate our Service, so you may access it as you have requested and let us recognize that you have created an account and have logged into that account to access Service content. They also include Cookies that enable us to remember your previous actions within the same browsing session and secure our services.</Text>
                <Text><strong>2.1.3.</strong> We also use functional Cookies and/or Cookies from third parties for analysis and marketing purposes. Functional Cookies enable certain parts of the service to work properly and your User preferences to remain known. Analysis Cookies, among other things, collect information on how visitors use our Service, the content and products that users view most frequently, and the effectiveness of our third-party advertising. Advertising Cookies assist in delivering ads to relevant audiences and having our ads appear at the top of search results. Cookies are either “session” Cookies which are deleted when you end your browser session, or “persistent,” which remain until their deletion by you (discussed below) or the party who served the cookie.</Text>
                <Text><strong>2.1.4.</strong> You can generally activate or later deactivate the use of Cookies through a functionality built into your web browser. In addition, certain third-party advertising networks, including Google, permit users to opt out of or customize preferences associated with your internet browsing.</Text>
                <Text><strong>2.1.5.</strong> We may link the information collected by Cookies with other information we collect from you pursuant to this Privacy Policy and use the combined information as set forth herein.</Text>
                <Text><strong>2.1.6.</strong> You may configure your browser or device to block cookies, including cookies associated with our Service. However, you also understand that our Service may not function correctly with Cookies disabled.</Text>
              </Group>

              <Text><strong>2.2.</strong> Clear GIFs</Text>
              <Text>We may use third-party advertising companies to serve ads when you visit our service. These companies may use Non-Personal Information about your visits to our Service and to other websites in order to provide advertisements about goods and services of interest to you. These companies may employ Clear GIFs in addition to Cookies to measure advertising effectiveness. Any information that these third parties collect via Clear GIFs is generally not personally identifiable (unless, for example, you provide personally identifiable information to them through an ad or e-mail message). We encourage you to read these businesses’ privacy policy if you should have any concerns about how they will care for your personal information. If you would like more information about this practice and to know your choices about not having this information used by these companies, see the Network Advertising Initiative’s consumer website.</Text>
              
              <Text><strong>2.3.</strong> Device Information or System Information</Text>
              <Group ml="md">
              <Text><strong>2.3.1.</strong> If you visit our Service through website or mobile application, we shall receive and record the device related information you use (such as device type, operating system and its version, device settings, device identifier, time zone and language, software version number, browser unique identifier) according to specific permissions you grant in the software installation and use.</Text>
              <Text><strong>2.3.2.</strong> The purposes of the Device Information or System Information includes: 1) identifying the user’s using habits; 2) automatically matching user’s system language; 3) decision on service adaptation to some older devices or systems; 4) helping developers locate the errors in the software; and 5) improving the Service of website such as access speed etc.</Text>
              <Text><strong>2.3.4.</strong> We may save information about your registration or log in Cavatar. We may automatically record certain information about how you use our Service (we refer to this information as “Log Data”). Log Data may include information such as a user’s Internet Protocol (IP) address, date and time of login/logout. We use this information to administer and provide access to the Service. Such information will be guaranteed to be under control of Cavatar. We shall protect such Log Data through both technical and administrative means to prevent the risk of loss, improper use, unauthorized access, disclosure or changes. </Text>
              </Group>

              <Title w="100%" order={4}>3. Our Policy on Personal Information (General)</Title>
              <Text><strong>3.1.</strong> Collection</Text>
              <Text>When you use certain Cavatar Service, we may require you to provide Personal Information. Personal Information may be collected in a number of ways. Typically, we may prompt you to provide Personal Information that is necessary for a certain Service to be performed.</Text>
              <Text><strong>3.2.</strong> Storage</Text>
              <Text>As permitted by applicable laws, your Personal Information is encrypted and securely stored in the place where Cavatar is located.</Text>
              <Text><strong>3.3.</strong> Use</Text>
                <Group ml="md">
                <Text><strong>3.3.1.</strong> If you use Cavatar as a platform to sell or buy a license of copyright protected works or to participate in any artwork competition, we may require your personal information in order to identify you as the source of the artistic work, in compliance with applicable laws.</Text>
                <Text><strong>3.3.2.</strong> If you require us to contact you through a specific means of communication, you need to provide, for example, your account identifier, name, address/zip code, telephone number or email, according to the means of communication that you have specified.</Text>
                <Text><strong>3.3.3.</strong> If you agree to participate in our market research activities in order to provide better Service for you and other users in the future, you may need to provide some additional information (such as your gender, age, nature of your organization, etc.) that is necessary for the market research.</Text>
                <Text><strong>3.3.4.</strong> When you use our customer support service, we collect your correspondence in order to build up a public knowledge base, which will be available to all users of the Service. Your correspondence will most likely not be used verbatim, but paraphrased in FAQ format.</Text>
                <Text><strong>3.3.5.</strong> Should any other Service require your Personal Information, Cavatar will use it with your prior consent.</Text>
                </Group>
              <Text w="100%"><strong>3.4.</strong> Transfer</Text>
              <Text>In general, Cavatar will not transfer your Personal Information to any third party. Notwithstanding, as far as permitted by applicable laws, such information, as a whole, may be inherited, transferred, or taken over by Cavatar’s legal succession in a merger, acquisition, or sale of the company and/or its assets, as well as in the event of insolvency, bankruptcy or receivership.</Text>
              <Text><strong>3.5.</strong> Deletion</Text>
                <Group ml="md">
                <Text><strong>3.5.1.</strong> You are entitled to request us to delete your Personal Information, except for the following circumstances: 1) your account has been identified to commit illegal activities; 2) there are completed or ongoing transactions of copyright licensing in your account; 3) your account has outstanding debts or unresolved disputes; 4) Cavatar is requested to keep your Personal Information according to relevant laws and regulations or the requirements of judicial or administrative authorities.</Text>
              <Text><strong>3.5.2.</strong> You can delete your personal information by contacting hello@cavatar.io. You understand that we shall delete your personal information within the period regulated by applicable laws after verifying your identity.</Text>
                </Group>
              <Text><strong>3.6.</strong> Disclosure</Text>
                <Group ml="md">
                <Text><strong>3.6.1.</strong> You should understand and agree that we may disclose your Personal Information to law enforcement authorities in the event of assistance to prevent, detect or investigate criminal activity.</Text>
                <Text><strong>3.6.2.</strong> When provided with notification of copyright infringement, we may reveal registration information of the seller to the licensee, copyright owner, judicial or administrative authorities.</Text>
                <Text><strong>3.6.3.</strong> If you participate in an artwork competition or your entry is shortlisted/granted prize, Cavatar and/or the competition sponsor may publish your name/username and some other limited information such as your city of residence, according to competition rules.</Text>         
                </Group>
              <Title w="100%" order={4}>4. Our Policy on Face Data</Title>
              <Text><strong>4.1.</strong> Collection</Text>
              <Text>The only case that we collect Face Data is when you use AI Avatar features. Service uses a neural network model say “Stable Diffusion” to generate AI Avatars based on your input. To implement this functionality, you will be asked to upload 8 to 15 photos or selfies to Service and select a desired gender of the avatar to be created.</Text>
              <Text w="100%"><strong>4.2.</strong> Storage, Retention and Deletion</Text>
                <Group ml="md">
              <Text><strong>4.2.1.</strong> Your input will be temporarily stored on our servers (provided by Amazon Web Services located in the USA) and will be permanently deleted from our servers once the avatars are successfully generated.</Text>
              <Text><strong>4.2.2.</strong> Your outcome (avatar) will be stored on our servers (provided by Amazon Web Services located in the USA) so that they remain accessible to you in the service at any time until you decide to delete it. Generally, the retention time of your outcome equals to the terms of your account existence. You can delete your outcome by yourself in the service at any time or just send us an email (at hello@cavatar.io) to request assistance in deletion.</Text>
                </Group>
              <Text w="100%"><strong>4.3.</strong> Use, Transfer and Share</Text>
              <Text>- We only use your Face Data to provide AI Avatar features to you in the service. </Text>
              <Text>- We DO NOT use your Face Data to train any other AI products. </Text>
              <Text>- We DO NOT use your Face Data to identify any individual user or for any marketing purpose.  </Text>
              <Text>- We DO NOT use your Face Data to build a user profile, or otherwise attempt, facilitate, or encourage any third party to do so. </Text>
              <Text>- We DO NOT transfer, share, sell, or provide your Face Data to advertising platforms, analytics providers, data brokers, information resellers or other such parties.</Text>

              <Title order={4} w="100%">5. Compliance with Laws in Other Jurisdictions</Title>
              <Text>If you are residing in other countries/jurisdictions, we will make our best effort for you to exercise your rights pursuant to your local data privacy legislation, so far as it’s not in conflict with applicable laws of the People’s Republic of China. Send us an email a hello@cavatar.io requesting to exercise your rights.</Text>

              <Title order={4} w="100%">6. Enforcement</Title>
              <Text>We regularly review our own compliance with our Privacy Policy. If you submit a formal written complaint, we will contact you and try our best to resolve the issue.</Text>

              <Title order={4} w="100%">7. Changes</Title>
              <Text>Our Privacy Policy may change occasionally. We will not reduce your rights under this Privacy Policy without providing explicit, advanced notice. We will post any privacy policy changes on this page and, in the event of significant changes, we will provide a more prominent notice (such as an email notification). We will also archive prior versions of this Privacy Policy for your review.</Text>

              <Title w="100%" order={4}>8. Contact</Title>
              <Text>If you have any questions about this Privacy Policy, please send us an email at hello@cavatar.io</Text>

            </Group>
				</Container>
			</main>
			<CavatarFooter/>
		</>
	)
}
