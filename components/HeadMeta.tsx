import Head from 'next/head';
import { useRouter } from 'next/router'
import React, { useEffect } from 'react';
import data from '../data/data.json';

const defaultImage = 'https://cavatar.io/cavatar_sharing_image.png';

function HeadMeta() {

  const { pathname } = useRouter();
  
  let title = 'Cavatar - Create your UNIQUE avatar' || undefined;
  let description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
  let image = '';
  switch (pathname) {

    case '/': 
      title = 'Cavatar - Create your UNIQUE avatar';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage;
      break;
    case '/about':
      title = 'Cavatar - About';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage;
      break;
    case '/contact':
      title = 'Cavatar - Contact';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage;
      break;
    case '/faq':
      title = 'Cavatar - FAQ';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage;
      break;
    case '/models':
      title = 'Cavatar - Models';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage;
      break;
    case '/privacy':
      title = 'Cavatar - Privacy';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage;
      break;
    case '/profile':
      title = 'Cavatar - Profile';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage;
      break;
    case '/term':
      title = 'Cavatar - Terms of Service';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage;
      break; 
    case '/tutorials':
      title = 'Cavatar - Tutorial';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage;
      break;
    case 'my-avatar' : 
      title = 'Cavatar - My Avatar';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage; 
      break;
    
    case '/add_credit' : 
      title = 'Cavatar - Add Credit';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage; 
      break;

    case '/reviews' : 
      title = 'Cavatar - Reviews';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage; 
      break;

    case '/blog' : 
      title = 'Cavatar - Blog';
      description = 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
      image = defaultImage; 
      break;

    default :  
      if (pathname.includes('/blog/')) {
        const blogSlug = pathname.replace('/blog/', '');
        const blogData = data.blog.find(blog => blog.slug === blogSlug);

        title = blogData?.title || 'Cavatar - Blog';
        description = blogData?.excerpt || 'a Web3 AI avatar generator that creates unique and personalized avatars for users.';
        image = blogData?.image ? 'https://cavatar.io' + blogData.image : defaultImage;
      }
      break;

  }
  return (
    <Head>
      <title>{title || 'Cavatar - Create your UNIQUE avatar'}</title>
      <meta name="title" content={title || 'Cavatar - Create your UNIQUE avatar'} key="title" />
      <meta name="description" content={description || 'a Web3 AI avatar generator that creates unique and personalized avatars for users.'} key="description" />
      <meta property="og:type" content='website' key="type" />
      <meta property="og:url" content='https://cavatar.io/' key="url" />
      <meta property="og:title" content={title || 'Cavatar - Create your UNIQUE avatar'} key="og:title" />
      <meta property="og:description" content={description || 'a Web3 AI avatar generator that creates unique and personalized avatars for users.'} key="og:description" />
      <meta property="og:image" content={image} key="og:image" />
      <meta property="twitter:card" content="summary_large_image" key="twitter:card" />
      <meta property="twitter:url" content='https://cavatar.io/' key="twitter:url" />
      <meta property="twitter:title" content={title || 'Cavatar - Create your UNIQUE avatar'} key="twitter:title" />
      <meta property="twitter:description" content={description || 'a Web3 AI avatar generator that creates unique and personalized avatars for users.'} key="twitter:description" />
      <meta property="twitter:image" content={image} key="twitter:image" />
    </Head>
  );
}

export default HeadMeta;
