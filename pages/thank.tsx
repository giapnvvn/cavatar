import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Center } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega';
import CavatarFooter from '@/components/CavatarFooter';
import { ConversionSale } from '@/components/TrackDeskScripts';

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
    fontSize: rem(40),
    lineHeight: 1.2,
    fontWeight: 700,
  
    [theme.fn.smallerThan('xs')]: {
      fontSize: rem(28),
    },
  },

  hiddenMobile : {
	[theme.fn.smallerThan('md')] : {
		display: 'none',
	}
  }

}));

export default function Thank() {
  	const { classes } = useStyles();

	return (
		<>
			<CavatarHeaderMega/>
			<ConversionSale/>
			<Center mih={'100vh'}><h1 className={classes.title}>Thank you for your purchase!</h1></Center>
			<CavatarFooter/>
		</>
	)
}
