import {    createStyles,    Header,    Group,    Text,    Divider,    Box,    Burger,    Drawer,    ScrollArea,    rem,    Image,    Container,    Flex,    Highlight,  } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Link from 'next/link';
import Account from './Account';
import { userLoggedIn } from "../util";
  
  const useStyles = createStyles((theme) => ({
    header : {borderBottom: 'none'},
    link: {
      display: 'flex',
      alignItems: 'center',
      height: '100%',
      paddingLeft: theme.spacing.sm,
      paddingRight: theme.spacing.sm,
      textDecoration: 'none',
      color: theme.colorScheme === 'dark' ? theme.white : theme.black,
      fontWeight: 550,
      fontSize: theme.fontSizes.md,
  
      [theme.fn.smallerThan('sm')]: {
        height: rem(42),
        display: 'flex',
        alignItems: 'center',
        width: '100%',
      },
  
      ...theme.fn.hover({
        backgroundColor: '#e3e3e3',
        borderRadius: '5px'
      }),
    },
  
    subLink: {
      width: '100%',
      padding: `${theme.spacing.xs} ${theme.spacing.md}`,
      borderRadius: theme.radius.md,
  
      ...theme.fn.hover({
        backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[7] : theme.colors.gray[0],
      }),
  
      '&:active': theme.activeStyles,
    },
  
    dropdownFooter: {
      backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[7] : theme.colors.gray[0],
      margin: `calc(${theme.spacing.md} * -1)`,
      marginTop: theme.spacing.sm,
      padding: `${theme.spacing.md} calc(${theme.spacing.md} * 2)`,
      paddingBottom: theme.spacing.xl,
    },
  
    hiddenMobile: {
      [theme.fn.smallerThan('sm')]: {
        display: 'none',
      },
    },

    hiddenTablet: {
      [theme.fn.smallerThan('md')]: {
        display: 'none',
      },
    },
  
    hiddenDesktop: {
      [theme.fn.largerThan('md')]: {
        display: 'none',
      },
    },
    
  }));
  
  export default function CavatarHeaderMega(props : any) {
    const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
    const [linksOpened, { toggle: toggleLinks }] = useDisclosure(false);
    const { classes, theme } = useStyles();
  
    return (
    <>
      <Container className={classes.hiddenTablet} fluid bg="gray.2">
        <Container size="xl" >
          <Flex align='center' justify='space-between' px="md" py="sm" wrap="wrap">
            <Text fz="sm" align='center'> 🔐 No personal information is saved. We respect your privacy</Text>
            <Text fz="sm" align='center'> ⭐️⭐️⭐️⭐️⭐️ Trusted by 5000+ users</Text>
            <Text fz="sm" align='center'> ✅  100.000+ AI avatar made</Text>
          </Flex>
        </Container>
      </Container>

      <Container size="xl">
      <Box pt="sm">
        <Header height={60} px="md" className={classes.header}>
          <Group position="apart" sx={{ height: '100%' }}>
            <Group sx={{
                }}>
                <Link  href="/">
                <Image width="auto" height={80} src="/cavatar_256_256.png"/>
                </Link>
                {/* <MediaQuery smallerThan="md" styles={{'display':'none'}}>
                    <Title order={2}>Cavatar</Title>
                </MediaQuery> */}
                <Group sx={{ height: '100%' }} spacing={0} ml="xl" className={classes.hiddenTablet}>
                    <Link href="/showcases" className={classes.link}>
                        Showcases
                    </Link>
                    <Link href="/reviews" className={classes.link}>
                        Reviews
                    </Link>
                    <Link href="/blog" className={classes.link}>
                        Blog
                    </Link>                    
                    <Link href="/nft" className={classes.link}>
                        NFT
                    </Link>
                    {
                      userLoggedIn() && <Link href="/my-avatar" className={classes.link}>
                      <Highlight
                        align="center"
                        highlight={['My Avatars']}
                        highlightStyles={(theme) => ({
                          backgroundImage: theme.fn.linearGradient(45, theme.colors.cyan[5], theme.colors.indigo[5]),
                          fontWeight: 700,
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        })}
                      >
                        My Avatars
                      </Highlight>
                    </Link>
                    }
                </Group>
            </Group>
  
            <Group className={classes.hiddenTablet}>
              <Account loginCallback = {props?.loginCallback} />
            </Group>
  
            <Burger opened={drawerOpened} onClick={toggleDrawer} className={classes.hiddenDesktop} />
          </Group>
        </Header>
  
        <Drawer
          opened={drawerOpened}
          onClose={closeDrawer}
          size="100%"
          padding="md"
          title="Menu"
          className={classes.hiddenDesktop}
          position='right'
          sx={{position:'absolute', zIndex:998}}
        >
          <ScrollArea h={`calc(100vh - ${rem(60)})`} mx="-md">
            <Divider my="sm" color={theme.colorScheme === 'dark' ? 'dark.5' : 'gray.1'} />
  
            <Link href="/showcases" className={classes.link}>
                Showcases
            </Link>
            <Link href="/reviews" className={classes.link}>
                Reviews
            </Link>
            <Link href="/blog" className={classes.link}>
                Blog
            </Link>
            <Link href="/tutorials" className={classes.link}>
                Tutorials
            </Link>
            <Link href="/nft" className={classes.link}>
                Nft
            </Link>

            <Link href="/my-avatar" className={classes.link}>
                <Highlight
                  align="center"
                  highlight={['My Avatars']}
                  highlightStyles={(theme) => ({
                    backgroundImage: theme.fn.linearGradient(45, theme.colors.cyan[5], theme.colors.indigo[5]),
                    fontWeight: 700,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  })}
                >
                  My Avatars
                </Highlight>
              </Link>

            <Divider my="sm" color={theme.colorScheme === 'dark' ? 'dark.5' : 'gray.1'} />
  
            <Group position="left" grow pb="xl" px="md">
              <Account loginCallback = {props?.loginCallback} />
            </Group>
          </ScrollArea>
        </Drawer>
      </Box>
    </Container>
    </>

    );
  }