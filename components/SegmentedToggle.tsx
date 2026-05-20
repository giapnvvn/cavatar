import { useMantineColorScheme, SegmentedControl, Group, Center, Box, MediaQuery } from '@mantine/core';
import { Sun, Moon } from 'tabler-icons-react';

export default function SegmentedToggle() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();

  return (
    <Group position="center" my="xl">
      <SegmentedControl
        value={colorScheme}
        onChange={(value: 'light' | 'dark') => toggleColorScheme(value)}
        data={[
          {
            value: 'light',
            label: (
              <Center>
                <Sun size="1rem" />
                <MediaQuery smallerThan="md" styles={{'display':'none'}}>
                  <Box ml={10}>Light</Box>
                </MediaQuery>
              </Center>
            ),
          },
          {
            value: 'dark',
            label: (
              <Center>
                <Moon size="1rem" />
                <MediaQuery smallerThan="md" styles={{'display':'none'}}>
                  <Box ml={10}>Dark</Box>
                </MediaQuery>
              </Center>
            ),
          },
        ]}
      />
    </Group>
  );
}