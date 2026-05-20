import { useEffect, useState } from "react";
import { shortenHex, userLoggedIn, getUserToken, getDiscordUsername,getGmailUsername, doLogoutDiscord, doLogoutGmail } from "../util";
import { useAccount, useDisconnect } from 'wagmi'
import Link from 'next/link';
import { Text, Button, Group, ActionIcon, Drawer, Flex, Space, Modal, Box, useMantineTheme, MediaQuery, LoadingOverlay, NavLink, Divider, Center } from "@mantine/core";
import {Wallet, ChevronDown, UserCircle, Refresh, Logout, Tex, Photo, PigMoney, BrandGooglePhotos} from "tabler-icons-react";
import { getAccount, signMessage } from '@wagmi/core';
import axios from "axios";
import { NumericFormat } from 'react-number-format';
import { getCookie, setCookie } from 'cookies-next';
import { useRouter } from 'next/router';
import { useMediaQuery } from '@mantine/hooks';
import { sha256, sha224 } from 'js-sha256';

const Account = (props: any) => {
  axios.defaults.baseURL = process.env.NEXT_PUBLIC_BACKEND_PATH;
  axios.defaults.headers.common['Authorization'] = getUserToken();

  const theme = useMantineTheme();
  const [opened, setOpened] = useState(false);
  const [visible, setVisible] = useState(false);
  const account = getAccount();
  const [balance,setBalance] = useState('0');
  const [loading,setLoading] = useState(false);
  const [discordConnected, setDiscordConnected] = useState(false);
  const [gmailConnected, setGmailConnected] = useState(false);
  const gmail = useRouter()?.query?.gmail ?? "";
  const token = useRouter()?.query?.token ?? "";
  const [popupContent, setPopupContent] = useState('');
  const isMobile = useMediaQuery("(max-width: 50em)");

  useEffect(() => {
    //api to update trackdesk_cid for user, used to track user conversion
    if (userLoggedIn()) {
      const username = account.address ? account.address.toString() : (getDiscordUsername() ? getDiscordUsername() : getGmailUsername());
      const trackdesk_cid = getCookie('trakdesk_cid') ? JSON.parse(getCookie('trakdesk_cid') as string).cid : '';
      
      if (username && trackdesk_cid) {
        axios.post(
          process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
          {
            act: "validateusr",
            trackdesk_cid : trackdesk_cid,
          }
        ).then(function(response){
            console.log(response);
          }
        ).catch(function(error) {
            console.log(error);
        });
      }
    }
  }, []);

  useEffect(() => {

    if (account.isConnected && userLoggedIn()) {
      // wallet login
      get_profile();
      console.log("wallt logged in");
      // mark as wallet logged in
      if (props?.loginCallback) {
        console.log('login callback');
        props.loginCallback(true)
      }
    } else {
      disconnect();
      localStorage.removeItem('session');
      //logout();
    }

    var discordToken = localStorage.getItem("discord");

		if(!discordToken){
			require('crypto').randomBytes(48, function(err: any, buffer: any) {
				var token = buffer.toString('hex');

				localStorage.setItem("discord", token);
				validateDiscord(token);
			  });
		} else {
			validateDiscord(discordToken);
		}

    if(gmail && token){
      validateGmail(gmail.toString(), token.toString());
    } else {
      const gmail = getCookie('gmailUsername');
      const token = localStorage.getItem("gmail");
      if(gmail && token){
        validateGmail(gmail.toString(), token.toString());
      }
    }
  }, [gmail, token, userLoggedIn()]);

  const validateGmail = async (gmail: string, token: string) => {
    // get login state
		axios
		.post(
			process.env.NEXT_PUBLIC_BACKEND_PATH + 'api/api.php',
			{
				act: "gmail_login",
        gmail,
				token
			}
		).then(async function(response){
      try{
        var isLogin = response.data.data.isLogin;
        if(isLogin){
          setGmailConnected(response.data.data.gmail_username);
          setCookie('gmailUsername', response.data.data.gmail_username, { maxAge: 60 * 60 * 24 * 30 });
          localStorage.setItem('gmail', response.data.data.token);
          checkGlobalMessage(response.data.data);
        } else {
          doLogoutGmail();
        }
      } catch(err){
        console.log(err);
        doLogoutGmail();
      }

		}).catch(function(error) {
			console.log(error);
		});
  }

  useEffect(()=>{
    if (opened) {
      get_profile();
      setVisible(false);
    }
  },[opened])

  const { address, isConnected } = useAccount({
    onConnect({ address, connector, isReconnected }) {
      if (address){
        login(address);
      }
    },
    onDisconnect(){
      logout()
    }
  });

  const { disconnect } = useDisconnect();

  const logoutAll = () => {
    if(isConnected){
      disconnect();
    }

    // server logout
    logout();
    doLogoutDiscord();
    doLogoutGmail();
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
				//var loginURL = response.data.data.loginURL;
			} else {
				setDiscordConnected(response.data.data.discord_username);
        setCookie('discordUsername', response.data.data.discord_username, { maxAge: 60 * 60 * 24 * 30 });
        checkGlobalMessage(response.data.data);
			}
		}).catch(function(error) {
			console.log(error);
		});
	}

  const fb_capi_register = () => {
    const now = (Date.now() - 0.5 * 24 * 60 * 60 * 1000) / 1000;
        const gmtDate = new Date(now).toUTCString();
        const eventTimestamp = new Date(gmtDate).getTime();
		axios.post(
			`https://graph.facebook.com/v18.0/${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}/events?access_token=${process.env.NEXT_PUBLIC_FACEBOOK_ACCESS_TOKEN}`,
			{
				"data": [
					{
					   "event_name": "Register",
					   "event_time": eventTimestamp,
					   "event_id": "c_register",
					   "event_source_url": "https:\/\/cavatar.io",
					   "user_data": {
						  "em": sha256(account.address ? account.address.toString() : (getDiscordUsername() ? getDiscordUsername() : getGmailUsername())),
					   }
					}
				 ],
			}
		)
	}

  const handleAuthenticate = async (message:string, nonce: string, publicAddress:any, signature:any ) => {
    console.log('handle authenticate');
      axios
        .post(
          "api/api.php",
          {
            act: "auth",
            message: message,
            nonce: nonce,
            address: publicAddress,
            signature: signature,
          },
        )
        .then(function(response) {
          console.log('handle authenticat OK', response.data);
          if (response.data.code == '200') {
            localStorage.setItem('session',response.data.data.nonce);
            localStorage.setItem('balance',response.data.data.cavatar_balance);
            setBalance(response.data.data.cavatar_balance);
            checkGlobalMessage(response.data.data);
            fb_capi_register();
            if (props?.loginCallback) {
              props.loginCallback(true)
            }
          }
        })
        .catch(function(error) {
          console.error(error);
        });
  }

  const login = async (publicAddress: string) => {
    //console.log(":is connected", account.isConnected);
    console.log("login");
    if (!account.isConnected || !userLoggedIn()) {
      axios.post(
        "api/api.php",
        {
          act: "login",
          address: publicAddress
        }
      )
      .then(async function(response) {
        if (response.data.code == '200') {
          let message = response.data.data.message;
          let nonce = response.data.data.nonce;
          const signature = await signMessage({message: message});
            if (signature) {
              handleAuthenticate(message,nonce, publicAddress, signature);
          }
        }
        else {
          console.log("Error: " + response.data);
        }
      })
      .catch(function(error) {
        console.error(error);
      });
    }
  }

  const logout = async () => {
    localStorage.removeItem('session');
    setVisible(true);
    axios.post(
      "api/api.php",
      {
        act: "logout",
      },
    )
    .then(function(response) {
      if (response.data.code == '200') {
        setOpened(false);
        location.href="/";
      }
    })
    .catch(function(error) {
      console.error(error);
    });
  }

  const get_profile = () => {
    axios
      .post(
        "api/api.php",
          {
              act: "get_profile",
          }
      )
      .then(
          function(response){
            if(response.data.code != 400){
              var balance = response.data ? response.data.data.cavatar_balance : 0;
              localStorage.setItem('balance', balance);
              setBalance(balance);
            } else {
              alert(response.data.message);
            }
          }
      ).catch(function(error) {
        console.log(error);
      });
  }

  const checkGlobalMessage = (response:any) => {
    if(typeof response.marketing_campaign_01 !== 'undefined' && response.marketing_campaign_01 == 1){
      setPopupContent('Congratulation! You have received 1580 CREDIT to generate your first avatar');
    }
  }

  useEffect(() => {
  }, [opened]);

  return (

    <>
      <Modal opened={popupContent == '' ? false : true} onClose={() => {setPopupContent('');}} centered size={isMobile ? "100%" : "30%"} padding="0"
        withCloseButton = {true}
        overlayProps={{
          color: theme.colorScheme === 'dark' ? theme.colors.dark[9] : theme.colors.gray[2],
          opacity: 0.5,
          blur: 3,
        }}
        transitionProps={{ transition: 'fade', duration: 600, timingFunction: 'linear' }}
        >
          <Text mt="xs" fz="sm" style={{padding: '50px 20px', textAlign:'center', fontSize: '24px'}}>{popupContent}</Text>
        </Modal>
      <Group spacing="xs">
        {(isConnected || discordConnected || gmailConnected)
          ?
            <Group id="loggedInGr">
              <ActionIcon onClick={()=>setOpened(true)} color="blue" size="xl" radius="xs" variant="transparent">
                <MediaQuery smallerThan="sm" styles={{'size':'1rem'}}>
                  <Wallet  size="2.125rem" />
                </MediaQuery>
              </ActionIcon>
            </Group>
          : <Group>
              <Button component='a' href="/login" bg="blue.5" fz="lg" radius="sm">Login</Button>
            </Group>
        }
      </Group>
      <Drawer position="right" opened={opened} onClose={() => setOpened(false)} title="" sx={{position:'absolute', zIndex:999}}>
        <LoadingOverlay visible={visible} overlayBlur={2} />
        <Flex align={'center'}>
          <Link id='profile_btn' href="/my-avatar">
            <UserCircle />{/* <Avatar src={null} alt="no image here" color="indigo" /> */}
          </Link>
          <Text ml="xl" c="dimmed" fz="sm">{account.address ? shortenHex(account.address ? account.address : '', 4) : (getDiscordUsername() ? getDiscordUsername() : getGmailUsername())}</Text>
        </Flex>
        <Space h="xl"></Space>
        <Box pt={15} pb={15} bg={'blue.0'} sx={{border:`1.5px solid ${theme.colors.blue[0]}`, borderRadius: "10px" }}>
          <Flex direction="column" justify="center" align="center">
            <Text mt="xs" c="dimmed" fz="sm">Total Balance</Text>
            <Space h="xs"/>
            <Group>
              <Text id="cavatar_balance" fw={500}><NumericFormat displayType="text" value={balance}  suffix=" CREDIT" thousandSeparator="," /></Text>
            </Group>
          </Flex>
        </Box>
        <Space h="xl"></Space>
        <Box w='100%'>
          <NavLink
            label="Create avatar"
            icon={<Photo size="1.4rem"/>}
            variant="subtle"
            component="a"
            href="/models"
          />
          <NavLink
            label="Add credit"
            icon={<PigMoney size="1.4rem" />}
            variant="subtle"
            component="a"
            href="/add_credit"
          />

          <NavLink
            label="Generated avatars"
            icon={<BrandGooglePhotos size="1.4rem" />}
            variant="subtle"
            component="a"
            href="/my-avatar"
          />

          <Divider mt={30} my="sm"/>
          <NavLink
            label="Logout"
            icon={<Logout size="1.4rem" />}
            variant="subtle"
            onClick={()=> logoutAll()}
          />
        </Box>
      </Drawer>
    </>
  );
};

export default Account;
