import type { BigNumberish } from "@ethersproject/bignumber";
import { formatUnits } from "@ethersproject/units";
import { getCookie, setCookie } from 'cookies-next';
import data from './data/data.json';

export function shortenHex(hex: string, length = 4) {
  return `${hex.substring(0, length + 2)}…${hex.substring(
    hex.length - length
  )}`;
}

const ETHERSCAN_PREFIXES = {
  "1": "",
  "3": "ropsten.",
  "4": "rinkeby.",
  "5": "goerli.",
  "42": "kovan.",
};

export function formatEtherscanLink(
  type: "Account" | "Transaction",
  data: [number, string]
) {
  switch (type) {
    case "Account": {
      const [chainId, address] = data;
      return `https://${ETHERSCAN_PREFIXES["1"]}etherscan.io/address/${address}`;
    }
    case "Transaction": {
      const [chainId, hash] = data;
      return `https://${ETHERSCAN_PREFIXES["1"]}etherscan.io/tx/${hash}`;
    }
  }
}

export const parseBalance = (
  value: BigNumberish,
  decimals = 18,
  decimalsToDisplay = 3
) => parseFloat(formatUnits(value, decimals)).toFixed(decimalsToDisplay);

export function userLoggedIn() {
  // wallet login
  var session = localStorage.getItem("session");
  
  if(!session || session == ""){
    // discord login
    var discord = getCookie('discordUsername');
    if(discord){
      // console.log("discord login");
      return true;
    }

    var gmail = getCookie('gmailUsername');
    
    if(gmail){
      // console.log("gmail login");
      return true;
    }

    return false;
  } else {
    // validate with server
    // ...
    // console.log("wallet login");
    return true;
  }
}

/**
 * 
 * @returns string either wallet session or discord token
 */
export function getUserToken() {
  var token = ((typeof window !== 'undefined') ? 
    ( ( typeof localStorage.getItem("session") !== 'undefined' && localStorage.getItem("session")) ? 
    ('Bearer ' + localStorage.getItem("session")) : 
      ( ( typeof localStorage.getItem("discord") !== 'undefined' && localStorage.getItem("discord") && getDiscordUsername() != '' ) ? 
        ('Bearer ' + localStorage.getItem("discord") ) : ( ( typeof localStorage.getItem("gmail") !== 'undefined' && localStorage.getItem("gmail") ) ? 
        ('Bearer ' + localStorage.getItem("gmail") ) : '')) ) : '' );
  
  return token;
}

export function getDiscordUsername(){
  var d = getCookie('discordUsername');
  return d ? d.toString() : ''; 
}

export function getGmailUsername(){
  var d = getCookie('gmailUsername');
  return d ? d.toString() : ''; 
}

export function doLogoutDiscord() {
  localStorage.removeItem('discord');
  setCookie('discordUsername', '');
}

export function doLogoutGmail(){
  localStorage.removeItem('gmail');
  setCookie('gmailUsername', '');
}

export function getPromptCategories(){
  var categories:any = [];
  data.prompts.map((prom) => {
    var cat = prom.cat ? prom.cat : "other";
    if(!categories[cat]){
      categories[cat] = [prom];
    } else {
      categories[cat].push(prom);
    }
  });

  return categories;
}