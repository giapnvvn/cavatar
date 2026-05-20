import { createStyles, rem, Card, Stack,Title, Loader, Text, Container, Group, Button, Flex, Image, Grid, Accordion, useMantineTheme, AspectRatio } from '@mantine/core';
import styles from '@/styles/Home.module.css'
import CavatarHeaderMega from '@/components/CavatarHeaderMega'
import CavatarFooter from '@/components/CavatarFooter';
import Head from "next/head";
import HeadMeta from '@/components/HeadMeta';

export default function Contact() {

	return (
		<>
			<CavatarHeaderMega/>

				<Container mt={90}>
            <iframe
              title="Form Name"
              src="contact-form.html"
              style={{
                  width: '100%',
                  height: '1000px',
                  border: 'none',
              }}
            />
				</Container>
			<CavatarFooter/>
		</>
	)
}
