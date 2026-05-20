import Head from "next/head"
import Link from "next/link"
import { Header,Title, Text, Group, Button, Image,  createStyles, rem, Center, MediaQuery } from "@mantine/core"
import Account from "@/components/Account"
import { Send } from "tabler-icons-react";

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

  link: {
      display: 'block',
      lineHeight: 1,
      padding: `${rem(8)} ${rem(12)}`,
      borderRadius: theme.radius.sm,
      textDecoration: 'none',
      color: theme.colorScheme === 'dark' ? theme.colors.dark[0] : theme.colors.gray[7],
      fontSize: theme.fontSizes.xl,
      fontWeight: 500,

      '&:hover': {
        backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[0],
      },
    },


  search: {
    [theme.fn.smallerThan('xs')]: {
      display: 'none',
    },

  },


}));

export default function CavatarHeader(props : any) {

    const { classes } = useStyles();

    return (
        <>

            <Header height={"auto"} p={20} className={classes.header} mb={20}>
                <div className={classes.inner} style={{"justifyContent":"space-between", "alignItems":"center"}}>
                <Group sx={{
                }}>
                    <Link  href="/">
                    <Image width="auto" height={50} src="/cavatar_256_256.png"/>
                    </Link>
                    <MediaQuery smallerThan="md" styles={{'display':'none'}}>
                      <Title order={2}>Cavatar</Title>
                    </MediaQuery>

                </Group>
                <MediaQuery smallerThan="lg" styles={{'display':'none'}}>
                  <Group position="center" sx={{flex:2}}>
                    <Group
                      sx={(theme) => ({
                        paddingTop: 10,
                        paddingBottom: 10,
                        paddingLeft:50,
                        paddingRight:30,
                        borderRadius:15,
                        backgroundImage: theme.fn.gradient({from:'#228be6', to:'#88c8ff',deg:14}),
                      })}
                    >
                      <Center style={{margin:'0 0 0 40px'}}><Send color="white"></Send><Text ml={10} color="white" weight={500}> Join our community</Text></Center>
                      <Button ml={30} color="gray.0" variant="outline" component="a" href="https://t.me/CavatarGlobal">Join Now</Button>
                    </Group>
                  </Group>
                </MediaQuery>

                <Group sx= {{
                }} ml={30}>
                  <Account loginCallback = {props?.loginCallback} />
                </Group>
                </div>
            </Header>
        </>
    )
}
