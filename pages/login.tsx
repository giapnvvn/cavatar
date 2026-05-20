import { Web3Button } from "@web3modal/react";
import { Title, createStyles, rem, Button, Grid, Container, Text, Card, Center, Stack } from "@mantine/core";
import CavatarFooter from "@/components/CavatarFooter";
import CavatarHeaderMega from "@/components/CavatarHeaderMega";
import { useEffect, useState } from "react";
import { useAccount, useConnect } from "wagmi";
import { useRouter } from 'next/router';
import axios from "axios";
import { setCookie } from 'cookies-next';
import { userLoggedIn, doLogoutDiscord, doLogoutGmail } from '@/util';
import Head from "next/head";
import HeadMeta from "@/components/HeadMeta";

const useStyles = createStyles((theme) => ({
	title: {
	  color: theme.colorScheme === 'dark' ? theme.white : theme.black,
	  fontFamily: `Greycliff CF, ${theme.fontFamily}`,
	  fontSize: rem(44),
	  lineHeight: 1.2,
	  fontWeight: 900,
	
	  [theme.fn.smallerThan('xs')]: {
		fontSize: rem(28),
	  },
	}
	}));

export default function login() {
	const { classes, cx } = useStyles();
	const router = useRouter();
	const account = useAccount();
	const {connect, connectors, isLoading, pendingConnector} = useConnect();
	const [discordToken, setDiscordToken] = useState('');
	const [discordLoginLink, setDiscordLoginLink] = useState('');
	const [gmailLoginLink, setGmailLoginLink] = useState('');
	const [discord, setDiscord] = useState('');
	const [gmail, setGmail] = useState('');
	
	useEffect(() => {
		var discordToken = localStorage.getItem("discord");
		if(!discordToken){
			require('crypto').randomBytes(48, function(err: any, buffer: any) {
				var token = buffer.toString('hex');
				setDiscordToken(token);
				localStorage.setItem("discord", token);
				validateDiscord(token);
			  });
		} else {
			setDiscordToken(discordToken);
			validateDiscord(discordToken);
		}

		var gmailRefreshToken = localStorage.getItem("gmail");
		validateGmail(gmailRefreshToken ? gmailRefreshToken : '');
	}, []);

	const validateGmail = (token: string) => {
		// get login state
		axios
		.post(
			process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
			{
				act: "gmail_login",
				token
			}
		).then(async function(response){
			var isLogin = response.data.data.isLogin;
			if(!isLogin){
				doLogoutGmail();
				
				var loginURL = response.data.data.loginURL;
				setGmailLoginLink(loginURL);
			} else {
				setGmail(response.data.data.gmail_username);
			}
		}).catch(function(error) {
			console.log(error);
		});
	}

	const validateDiscord = (token: string) => {
		// get login state
		axios
		.post(
			process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
			{
				act: "discord_login",
				token
			}
		).then(async function(response){
			var isLogin = response.data.data.isLogin;
			if(!isLogin){
				var loginURL = response.data.data.loginURL;
				setDiscordLoginLink(loginURL);
			} else {
				setCookie('discordUsername', response.data.data.discord_username, { maxAge: 60 * 60 * 24 * 30 });
				setDiscord(response.data.data.discord_username);
			}
		}).catch(function(error) {
			console.log(error);
		});
	}

	const logoutDiscord = () => {
		setDiscordToken('');
		setDiscord('');
		doLogoutDiscord();
		location.href = '/';
	}

	const logoutGmail = () => {
		setGmail('');
		doLogoutGmail();
		location.href = '/';
	}

	console.log(gmail, gmailLoginLink);

	return (
		<>
			<CavatarHeaderMega loginCallback={()=>{location.href="/models"}}/>
			

			<Container my="md">
				<Grid>
					<Grid.Col xs={12} style={{height:'200px'}}>
					</Grid.Col>
				</Grid>
				{ !userLoggedIn() && 
				<Grid>
					<Grid.Col xs={12}>
								<Title w="100%" ta="center" mb="xl" className={classes.title}>
									Login with
								</Title>
					</Grid.Col>
					<Grid.Col xs={4}>
								<Card style={{margin: '0 auto', textAlign: 'center'}}>
									<Web3Button avatar="hide" icon="hide" label="Crypto Wallet" />
								</Card>
					</Grid.Col>
					<Grid.Col xs={4}>
						{
							!(account && account.address) && 
							
						<Card style={{margin: '0 auto', textAlign: 'center'}}>
							<a href={discordLoginLink} className="btn">
								<img width={'150px'} src="btnDiscord.png"/>	</a>
						</Card>
						}
					</Grid.Col>
					<Grid.Col xs={4}>
						{
							!gmail && gmailLoginLink &&
						<Card style={{margin: '0 auto', textAlign: 'center'}}>
							<a href={gmailLoginLink} className="btn">
								<img width={'140px'} src="btnGmail.png"/>	</a>
						</Card>
						}
					</Grid.Col>
				</Grid>
				}
				{
					discord &&
					<Grid>
						<Grid.Col xs={12}>
							<Card style={{margin: '0 auto', textAlign: 'center'}}>
								<Text>You are logged in via Discord {discord}. <Button radius="lg" size="md" variant={"outline"} component='a' href="#" onClick={logoutDiscord}>Logout?</Button></Text>
							</Card>
						</Grid.Col>
					</Grid>
				}

				{
					gmail &&
					<Grid>
						<Grid.Col xs={12}>
							<Card style={{margin: '0 auto', textAlign: 'center'}}>
								<Text>You are logged in via Gmail {gmail}. <Button radius="lg" size="md" variant={"outline"} component='a' href="#" onClick={logoutGmail}>Logout?</Button></Text>
							</Card>
						</Grid.Col>
					</Grid>
				}

				{
					(userLoggedIn() && account && account.address) &&
					<Grid>
						<Grid.Col xs={12}>
						<Card style={{margin: '0 0 40px 0', textAlign: 'center'}}>
							<Button onClick={() => {location.href='/models'}} radius="lg" size="lg">
								Generating Models now
							</Button>
							<Text style={{margin: '20px 0 0 0'}}>You are logged in via Wallet: {account.address}</Text>
						</Card>
						</Grid.Col>
					</Grid>
				}			
			</Container>
				<Center mt="10vh" style={{"minHeight":"50vh"}}>
					<Stack align="flex-start" justify="flex-start" spacing="xs">
						
						
					</Stack>
				</Center>
			<CavatarFooter/>
		</>
	);
}