import { Card, Text, Group, Image, Button, Grid } from '@mantine/core';
import { getPromptCategories } from "../util";
import { Heart, ChevronDown } from "tabler-icons-react";
import React, { useEffect, useState } from 'react';
import dataCategories from './../data/categories.json';

export default function PromptsGrid(props: any) {
  const promptsByCat = getPromptCategories();

  useEffect(() => {
    const onScroll = () => {
        var initPos = 0;
        var elem = document.getElementById('promptsGrid');
        if(elem){
            var rect = elem.getBoundingClientRect();
            var win = elem.ownerDocument.defaultView;
            initPos = rect.top + (win ? win.pageYOffset : 0);
        }
        
        var elem = document.getElementById('floatingHeadings');
        if(elem){
            if(window.pageYOffset > initPos){
                elem.style.top = Math.abs(window.pageYOffset - initPos) + 'px';
            } else {
                elem.style.top = '0px';
            }
        }
        
        checkCurrentSectionViewport(initPos);
    }

    const checkCurrentSectionViewport = (initPos: number) => {
        var currentIndex = 0;
        Object.keys(promptsByCat).forEach((key, index) => {
            var elem = document.getElementById('section-' + index);
            if(elem){
                var head = document.getElementById('heading-' + index);
                if(head){
                    if(window.pageYOffset > initPos + elem.offsetTop - 200){
                        currentIndex = index;
                    }
                }                
            }
        })

        Object.keys(promptsByCat).forEach((key, index) => {
            var head = document.getElementById('heading-' + index);
            if(head){
                if(currentIndex == index){
                    head.classList.add('current');
                } else {
                    head.classList.remove('current');
                }
            }   
        })
    }

    // clean up code
    window.removeEventListener('scroll', onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
}, []);

  const PromptElement = (index: number, key: string) => {
    return (
        <>
        <h4 id={'section-' + index} className='sectionHeading'><span>{key}</span> <ChevronDown/></h4>
        <h5 className='sectionSubHeading'><span className='tag tag-prompt'>{promptsByCat[key].length} prompts</span></h5>
        <Grid>
            {promptsByCat[key].map((prompt:any) => 
        (
        <Grid.Col span={6} xs={6} md={3}>
            <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Card.Section className='card'>
                    <span className='tag tag-use'>{prompt.run ? prompt.run : 1} run</span>
                    <Image src={prompt.image} />
                </Card.Section>
    
                <Group position="apart" mt="md" mb="xs">
                    <Text weight={500} lineClamp={1}>{prompt.name}</Text>
                </Group>
    
                <Text size="sm" color="dimmed" lineClamp={3}>
                    {prompt.prompt}
                </Text>
    
                <Button onClick={() => {props.tryPrompt(prompt.prompt)}} variant="light" color="blue" fullWidth mt="md" radius="md">
                    Try this
                </Button>
            </Card>
        </Grid.Col>))}
        </Grid>
        </>
    );
  }

    var html:any = [];
    Object.keys(promptsByCat).forEach((key, index) => {
        html.push(PromptElement(index, key));
    })

    var headings:any = [];
    Object.keys(promptsByCat).forEach((key, index) => {
        const catName = dataCategories.categories.find((item) => item.cat == key)?.name;
        headings.push(<li id={'heading-' + index}><span><a href={"#section-" + index}>{catName}</a></span><Heart /></li>);
    })

    return <div id='promptsGrid'>
    <div id='floatingHeadings'>
        <ul>
            {headings}            
        </ul>
    </div>
    {html}
    </div>;
}