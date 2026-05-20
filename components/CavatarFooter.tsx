import { createStyles, Text, Container, ActionIcon, Group, rem, Image, Space } from '@mantine/core';
import Link from 'next/link';
import { BrandDiscord, BrandTelegram, BrandFacebook, BrandInstagram, BrandTwitter } from 'tabler-icons-react';
// import { MantineLogo } from '@mantine/ds';

const useStyles = createStyles((theme) => ({
  footer: {
    marginTop: rem(120),
    paddingTop: `calc(${theme.spacing.xl} * 2)`,
    paddingBottom: `calc(${theme.spacing.xl} * 2)`,
    backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[0],
    borderTop: `${rem(1)} solid ${
      theme.colorScheme === 'dark' ? theme.colors.dark[5] : theme.colors.gray[2]
    }`,
  },

  logo: {
    maxWidth: rem(300),
    display: 'flex',
    flexDirection: 'row',
    gap: "15px",
    alignItems: 'center',
    [theme.fn.smallerThan('sm')]: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    },
  },

  description: {
    marginTop: rem(5),

    [theme.fn.smallerThan('sm')]: {
      marginTop: theme.spacing.xs,
      textAlign: 'center',
    },
  },

  inner: {
    display: 'flex',
    justifyContent: 'space-between',

    [theme.fn.smallerThan('sm')]: {
      flexDirection: 'column',
      alignItems: 'center',
    },
  },

  groups: {
    display: 'flex',
    flexWrap: 'wrap',

    [theme.fn.smallerThan('sm')]: {
      display: 'none',
    },
  },

  wrapper: {
    width: rem(160),
  },

  link: {
    display: 'block',
    color: theme.colorScheme === 'dark' ? theme.colors.dark[1] : theme.colors.gray[6],
    fontSize: theme.fontSizes.sm,
    paddingTop: rem(3),
    paddingBottom: rem(3),

    '&:hover': {
      textDecoration: 'underline',
    },
  },

  title: {
    fontSize: theme.fontSizes.lg,
    fontWeight: 700,
    fontFamily: `Greycliff CF, ${theme.fontFamily}`,
    marginBottom: `calc(${theme.spacing.xs} / 2)`,
    color: theme.colorScheme === 'dark' ? theme.white : theme.black,
  },

  afterFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
    borderTop: `${rem(1)} solid ${
      theme.colorScheme === 'dark' ? theme.colors.dark[4] : theme.colors.gray[2]
    }`,

    [theme.fn.smallerThan('sm')]: {
      flexDirection: 'column',
    },
  },

  social: {
    [theme.fn.smallerThan('sm')]: {
      marginTop: theme.spacing.xs,
    },
  },
}));

interface FooterLinksProps {
  data: {
    title: string;
    links: { label: string; link: string }[];
  }[];
}

function CavatarFooter() {
  const { classes } = useStyles();
  const data = [{
    "title": "About",
    "links": [
      { "label": "Features", "link": "about" },
      { "label": "Pricing", "link": "about" },
      { "label": "Tutorials", "link": "tutorials" },
      { "label": "Blog", "link": "blog" },
      { "label": "Contact", "link": "contact" },
      { "label": "Refer & Earn", "link": "referral" },
    ]
  },
  {
    "title": "Legal",
    "links": [
      { "label": "Term & Condition", "link": "term" },
      { "label": "Privacy Policy", "link": "privacy" },
    ]
  },
  {
    "title": "Products",
    "links": [
      { "label": "AI Avatar maker", "link": "#" },
      { "label": "NFT AI Avatar", "link": "nft" },
    ]
  },
  ];

  const groups = data.map((group) => {
    const links = group.links.map((link, index) => (
      <Text<'a'>
        key={index}
        className={classes.link}
        component="a"
        href={link.link}
        // onClick={(event) => event.preventDefault()}
      >
        {link.label}
      </Text>
    ));

    return (
      <div className={classes.wrapper} key={group.title}>
        <Text className={classes.title}>{group.title}</Text>
        {links}
      </div>
    );
  });

  return (
    <footer className={classes.footer}>
      <Container className={classes.inner}>
        <div className={classes.logo}>
          <Link  href="/">
            <Image height={80} width="auto" src="/cavatar_256_256.png"/>
          </Link>
          <Space h="md"></Space>
          <Text size="xs" color="dimmed" className={classes.description}>
            Cavatar is a Web3 AI avatar generator that creates unique and personalized avatars for users. Your avatars are secure and saved on the blockchain
          </Text>
        </div>
        <div className={classes.groups}>{groups}</div>
      </Container>
      <Container className={classes.afterFooter}>
        <Text color="dimmed" size="sm">
          © 2023 cavatar.io. All rights reserved.
        </Text>

        <Group spacing={0} className={classes.social} position="right" noWrap>
          <ActionIcon component="a" href="https://discord.gg/H5MJtZHKvD" size="lg">
            <BrandDiscord size="1.05rem" />
          </ActionIcon>
          <ActionIcon component="a" href="https://www.facebook.com/CavatarOfficial" size="lg">
            <BrandFacebook size="1.05rem" />
          </ActionIcon>
          <ActionIcon component="a" href="https://www.instagram.com/cavatar_official/" size="lg">
            <BrandInstagram size="1.05rem" />
          </ActionIcon>
          <ActionIcon component="a" href="https://twitter.com/CavatarOfficial" size="lg">
            <BrandTwitter size="1.05rem" />
          </ActionIcon>
          <ActionIcon component="a" href="https://t.me/CavatarGlobal" size="lg">
            <BrandTelegram size="1.05rem" />
          </ActionIcon>
        </Group>
      </Container>
    </footer>
  );
}

export default CavatarFooter;