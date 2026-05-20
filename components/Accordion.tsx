import {
    createStyles,
    Title,
    Container,
    Accordion,
    ThemeIcon,
    MantineProvider,
    getStylesRef,
    rem,
  } from '@mantine/core';

import { Plus } from 'tabler-icons-react';
  
  const useStyles = createStyles((theme) => ({
    wrapper: {
      paddingTop: `calc(${theme.spacing.xl} * 2)`,
      backgroundImage: `radial-gradient(${theme.colors[theme.primaryColor][6]} 0%, ${
        theme.colors[theme.primaryColor][4]
      } 100%)`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'top left',
      position: 'relative',
      color: theme.black,
      width: '100%',
      padding: '10%',
    },
  
    title: {
      color: theme.white,
      fontFamily: `Greycliff CF, ${theme.fontFamily}`,
      marginBottom: `calc(${theme.spacing.xl} * 1.5)`,
      fontSize: rem(40),
      lineHeight: 1.2,
      fontWeight: 700,
    },
  
    item: {
      width: "100%",
      backgroundColor: theme.white,
      borderBottom: 0,
      borderRadius: theme.radius.md,
      boxShadow: theme.shadows.lg,
      overflow: 'hidden',
    },
  
    control: {
      fontSize: theme.fontSizes.lg,
      padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
      color: theme.black,
  
      '&:hover': {
        backgroundColor: 'transparent',
      },
    },
  
    content: {
      paddingLeft: theme.spacing.xl,
      lineHeight: 1.6,
      color: theme.black,
    },
  
    icon: {
      ref: getStylesRef('icon'),
      marginLeft: theme.spacing.md,
    },
  
    gradient: {
      backgroundImage: `radial-gradient(${theme.colors[theme.primaryColor][6]} 0%, ${
        theme.colors[theme.primaryColor][5]
      } 100%)`,
    },
  
    itemOpened: {
      [`& .${getStylesRef('icon')}`]: {
        transform: 'rotate(45deg)',
      },
    },
  
    button: {
      display: 'block',
      marginTop: theme.spacing.md,
  
      [theme.fn.smallerThan('sm')]: {
        display: 'block',
        width: '100%',
      },
    },
  }));

  interface FAQsProps {
    faqs: { q: string; a: string;}[];
  }
    
    export function FaqWithBg({faqs}: FAQsProps ) {
    const { classes } = useStyles();
    const accordionItem = faqs.map((item, index)=>(
      <Accordion.Item className={classes.item} value={index.toString()}>
        <Accordion.Control>{item.q}</Accordion.Control>
        <Accordion.Panel>{item.a}</Accordion.Panel>
      </Accordion.Item>
    ));
    return (
      <MantineProvider inherit theme={{ colorScheme: 'light' }}>
        <div className={classes.wrapper}>
            <Title align="center" className={classes.title}>
                Frequently Asked Questions
            </Title>
  
            <Accordion
              chevronPosition="right"
              defaultValue="0"
              chevronSize={50}
              variant="separated"
              disableChevronRotation
              chevron={
                <ThemeIcon radius="xl" className={classes.gradient} size={32}>
                  <Plus size="1rem"/>
                </ThemeIcon>
              }
            >
              {accordionItem}
            </Accordion>
        </div>
      </MantineProvider>
    );
  }
