import { Button, Center, List, Text, Flex, Title, Space, Container, ThemeIcon, Stack, RingProgress, Code, Card, MediaQuery } from "@mantine/core";
import { notifications } from '@mantine/notifications';
import CavatarFooter from "@/components/CavatarFooter";
import CavatarHeader from "@/components/CavatarHeader";
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import { useEffect, useState, useRef } from "react";
import { Refresh, Send } from "tabler-icons-react";
import axios from "axios";
import { TableScrollArea } from "@/components/TableWithStickyHeading";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useAccount } from 'wagmi';
import { Web3Button } from "@web3modal/react";
import { userLoggedIn, getUserToken, getDiscordUsername, getGmailUsername } from "../util";
import { sha256, sha224 } from 'js-sha256';
import { useRouter } from "next/router";
import { getCookie, setCookie } from 'cookies-next';

export default function addCredit() {
	const account = useAccount(); 
	const paypal = useRef();
	axios.defaults.baseURL = process.env.NEXT_PUBLIC_BACKEND_PATH;
  	axios.defaults.headers.common['Authorization'] = getUserToken();
	
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);
	const paypalOptions = {
		clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENTID ? process.env.NEXT_PUBLIC_PAYPAL_CLIENTID : '',
		currency: "USD",
		intent: "capture",
	};

	useEffect(() => {
		if(userLoggedIn()){
			//get balance before adding credit
			sync();
			get_transactions_history();
		} else {
			router.push('/login');
		}
		
	},[]);

	const fb_capi_add_credit = () => {
		const now = (Date.now() - 0.5 * 24 * 60 * 60 * 1000) / 1000;
        const gmtDate = new Date(now).toUTCString();
        const eventTimestamp = new Date(gmtDate).getTime();
		axios.post(
			`https://graph.facebook.com/v18.0/${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}/events?access_token=${process.env.NEXT_PUBLIC_FACEBOOK_ACCESS_TOKEN}`,
			{
				"data": [
					{
					   "event_name": "Add Credit",
					   "event_time": eventTimestamp,
					   "event_id": "c_add_credit",
					   "event_source_url": "https:\/\/cavatar.io",
					   "user_data": {
						  "em": sha256(account.address ? account.address.toString() : (getDiscordUsername() ? getDiscordUsername() : getGmailUsername())),
					   }
					}
				 ],
			}
		)
	}

	const get_transactions_history = () => {
		axios
		.post(
			"api/api.php",
			{
				act: "get_transactions_history",
			},
		)
		.then(function(response) {
			if (response.data.code == '200') {
				setData(response.data.data);
			}
		})
		.catch(function(error) {
			console.error(error);
		});
	}

	const router = useRouter();

	const sync = () => {
		setLoading(true);
		axios
		.post(
			"api/api.php",
			{
				act: "sync_balance",
			}
		)
		.then(
			function(response: any) {
				if (response.data.code != 400) {
					const oldBalance = localStorage.getItem('balance') != null ? parseInt(localStorage.getItem('balance')!) : 0;
					const newBalance = response.data.data.cavatar_balance;

					if (newBalance > oldBalance) {
						// The balance has changed, send fb_acpi
						fb_capi_add_credit();
					}
					localStorage.setItem('balance', newBalance);
					get_transactions_history();
				} else {
					alert(response.data.message);
				}
				setLoading(false);
			}
		).catch(function(error) {
			console.log(error);
		});
	}

	const showNotification = (title: any, message: any) => {
		notifications.show({
			id: 'notification',
			withCloseButton: false,
			autoClose: true,
			title:  title,
			message: message,
			icon: <RingProgress size={60} thickness={5} sections={[ { value: 100, color: 'cyan' }, ]} />,
			loading: false,
		  });
	}

	const paypalBox = () => {
		return <PayPalScriptProvider options={paypalOptions}><PayPalButtons createOrder={(data, actions) => {
			
			const trakdesk_cid = getCookie('trakdesk_cid') ? JSON.parse(getCookie('trakdesk_cid') as string).cid : null;

			return actions.order.create({
				
				purchase_units: [
					{
						reference_id: account.address ? account.address.toString() : (getDiscordUsername() ? getDiscordUsername() : getGmailUsername()),
						amount: {
							value: "5",
						},
						custom_id: account.address ? account.address.toString() : (getDiscordUsername() ? getDiscordUsername() : getGmailUsername()),
					},
				]
			});
		}} onApprove={function(data, actions: any){
			return actions.order.capture().then(function (res : any) {
				showNotification('Payment received', 'Please wait a few seconds and sync the balance again.');
			});
		}}/></PayPalScriptProvider>;
	}

	return (
		<>
			<CavatarHeaderMega/>
			

			<Container>
			
				<Flex mt={60} direction="column">
					<>
						<Title mb="xl" order={4}>In order to add credit, please follow the steps:</Title>
						
						<h2 style={{margin: '0 0 20px 0'}}>Credit via Paypal ($5 USD ~ 5000 CREDIT)</h2>
						<Center>
							<Card id="paypalBox" padding="xl" shadow="xl" radius="md">
									{paypalBox()}
							</Card>
						</Center>
						{
							(account && account.address) && 
							<>
								<h2 style={{margin: '20px 0 10px 0'}}>OR via Binance Smart Chain wallet</h2>
								<Card  style={{margin: '0 0 20px 0', width:'100%'}} padding="xl" shadow="xl" radius="md">
									<List
										spacing="md"
										size="md"
										icon={
											<ThemeIcon color="teal" size={24} radius="xl">
												<Send size="1rem" />
											</ThemeIcon>
										}
										>
										<List.Item>Send <b>{process.env.NEXT_PUBLIC_BACKEND_PATH == 'https://testnet.cavatar.io/' ? 'RGOLD' : 'BUSD'}</b> to the wallet address: <Code color="blue">{process.env.NEXT_PUBLIC_CAVATAR_RECEIVER}</Code></List.Item>
										<List.Item
											icon={
											<ThemeIcon color="blue" size={24} radius="xl">
												<Refresh size="1rem" />
											</ThemeIcon>
											}
										>
											After sending successfully, please click the Sync button below.
										</List.Item>
									</List>									
								</Card>


								<Center><Button onClick={() => sync()} rightIcon={<Refresh style={{"width":"23px","paddingLeft":"3px"}}/>} loading={loading} loaderPosition="right">Sync</Button></Center>
								<Space h="lg"></Space>
							</>
						}

						<Card>
							<Stack mt={30} mb={45}>
								<Text fz="sm" c="blue">* 01 {process.env.NEXT_PUBLIC_BACKEND_PATH == 'https://testnet.cavatar.io/' ? 'RGOLD' : 'BUSD/USD'} = 1000 CAVATAR CREDIT (not include transfer fee)</Text>
								<Text fz="sm" c="blue">* AI Model training fee: 1500 CAVATAR CREDIT / photo album of 1 person</Text>
								<Text fz="sm" c="blue">* AI Avatar generate fee: 80 CAVATAR CREDIT / prompt</Text>
							</Stack>
						</Card>
						<Title order={4}>Transactions history</Title>
						<TableScrollArea data={data}></TableScrollArea>
					</>
				</Flex>

			</Container>
						
			<CavatarFooter/>
		</>
	);
}