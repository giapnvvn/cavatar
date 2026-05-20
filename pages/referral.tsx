import { createStyles, Badge, rem, Card, Stack, Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme, em } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega'
import CavatarFooter from '@/components/CavatarFooter';
import { userLoggedIn, getGmailUsername } from "../util";
import axios from "axios";
import { useEffect, useState } from "react";
import { useMediaQuery } from '@mantine/hooks';

const useStyles = createStyles((theme) => ({
  header: {
    paddingLeft: theme.spacing.md,
    paddingRight: theme.spacing.md,
  },

  inner: {
    height: rem(56),
    display: 'flex'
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
    fontSize: rem(40),
    lineHeight: 1.2,
    fontWeight: 700,

    [theme.fn.smallerThan('xs')]: {
      fontSize: rem(28),
    },
  }
}));

export default function Referral() {
  const [loading, setLoading] = useState(true);
  const { classes } = useStyles();
  const theme = useMantineTheme();
  const [refLink, setRefLink] = useState('');
  const isMobile = useMediaQuery(`(max-width: ${em(750)})`);

  const getReferralLink = (email: string) => {
    setLoading(true);
    axios
      .post("api/api.php",
        {
          act: "reflink",
          email: email
        }
      )
      .then(
        function (response) {
          console.log("reflink response", response);
          setRefLink(response.data.data);
          setLoading(false);
        }
      ).catch(function (error) {
        setRefLink("");
        console.log('error', error);
      });
  }

  useEffect(() => {
    if (userLoggedIn() && getGmailUsername()) {
      getReferralLink(getGmailUsername());
    } else {
      setLoading(false);
    }
  }, [])

  return (
    <>
      <CavatarHeaderMega />
      <main className={styles.main}>
        <Container mt={90}>
          <Flex direction={{ base: 'column', sm: 'row' }}>
            <Stack w={{ base: "100%", sm: "60%" }} align='right' justify='center' className="gradient padding-20">
              <Title c="white" ta="center" className={classes.title}>
                Refer Cavatar.io to new friends, and earn 30% comission
              </Title>
              <Text c="white" ta="center">For each new user on Cavatar.io you referred, you can earn 30% of all-time-credits that user spends</Text>
              <Group position='center'><Badge c="dark">{loading ? <Loader /> : <>{refLink ? <>Your referral link: {refLink}</> : <>Sign up for <a href="https://cavatario.trackdesk.com" target="_blank">Cavatar.io Referral Campaign</a></>}</>}</Badge></Group>
            </Stack>
            <Stack w={{ base: "100%", sm: "40%" }}><Image src="/referral-sample.jpg"></Image></Stack>
          </Flex>
          <Group mt={45} mb={45} position='center'>
            <h2>Here is how you can earn with our Referral Campaign</h2>
            <Text w="90%" className='referralIntro'>
              <ul>
                <li>{loading ? <Loader /> : <>{refLink ? <>Your unique referral link: <a href={refLink}>{refLink}</a></> : <>Sign up for <a href="https://cavatario.trackdesk.com" target="_blank">Cavatar.io Referral Campaign</a></>}</>}</li>
                <li>Copy the link and send it to your friends</li>
                <li>If he/she registers a new account on Cavatar.io, each time he/she credits, you earn <strong>30% of the first 3 payments</strong></li>
                <li>Visitors must convert within 60 days after visiting Cavatar.io in order to be attributed to the affiliate</li>
                <li>It is required to <strong>signup and login using Email</strong> and have a Stripe account of the same email to receive payout</li>
                <li>Track your earning on <a href="https://cavatario.trackdesk.com/reports/conversion" target={"_blank"}>trackdesk.com</a></li>
              </ul>

            </Text>
            <h3 style={{ marginTop: '20px' }}>Start earning now!</h3>
            {/* <p>
              <Image src="/referral-report.png" alt="Cavatar.io referral campaign report" />
            </p> */}
            {!isMobile ? (
              <Stack>
                <Image src="/referral-report1.png" alt="Cavatar.io referral campaign report 1" />
                <Image src="/referral-report2.png" alt="Cavatar.io referral campaign report 2" />
                <Image src="/referral-report3.png" alt="Cavatar.io referral campaign report 3" />
              </Stack>
            ) : (
              <Stack>
                <Image src="/referral-report-mobile1.png" alt="Cavatar.io referral campaign report 1" />
                <Image src="/referral-report-mobile2.png" alt="Cavatar.io referral campaign report 2" />
                <Image src="/referral-report-mobile3.png" alt="Cavatar.io referral campaign report 3" />
              </Stack>
            )}

          </Group>
        </Container>
      </main>
      <CavatarFooter />
    </>
  )
}
