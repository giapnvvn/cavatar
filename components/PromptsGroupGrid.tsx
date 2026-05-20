import { Card, Text, Group, Image, Button, Grid } from '@mantine/core';
import { getPromptCategories } from "../util";
import { Heart, ChevronDown } from "tabler-icons-react";
import React from 'react';
import data from './../data/categories.json';

export default function PromptsGroupGrid() {
  const promptsByCat = getPromptCategories();

  const PromptElement = (key: string, cat: any) => {
      var prompt = cat[0];
      var totalRun = 0;
      cat.map((c: any) => {
        totalRun += c.run ? c.run : 1;
      });

      var catName = key;
      for(var i = 0; i < data.categories.length; i++){
          if(data.categories[i].cat == key){
              catName = data.categories[i].name;
              totalRun = data.categories[i].run;
              break;
          }
      }

    return <Grid.Col span={6} xs={6} md={3}>
        <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Card.Section className='card'>
                <span className='tag tag-prompt'>{cat.length} prompts</span>
                <span className='tag tag-use'>{totalRun} run</span>
                <a href={"/" + key}>
                    <Image src={prompt.image} />
                </a>
            </Card.Section>

            <Group position="apart" mt="md" mb="xs">
                <Text weight={500} lineClamp={1}>{catName}</Text>
            </Group>

            <Text size="sm" color="dimmed" lineClamp={3}>
                {prompt.prompt}
            </Text>
        </Card>
    </Grid.Col>
  }

  const PromptGroup = (index: number, key: string) => {
    return (
        <>
        {PromptElement(key, promptsByCat[key])}
        </>
    );
  }

    var html:any = [];
    Object.keys(promptsByCat).forEach((key, index) => {
        html.push(PromptGroup(index, key));
    })

    return (<Grid id='promptsGroupGrid'>
                {html}
            </Grid>);
}