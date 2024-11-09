<script module>
    import { defineMeta } from '@storybook/addon-svelte-csf';
    import Header from './Header.svelte';
    import { fn } from '@storybook/test';
  
    // More on how to set up stories at: https://storybook.js.org/docs/writing-stories
    const { Story } = defineMeta({
      title: 'Example/Header',
      component: Header,
      tags: ['autodocs'],
      argTypes: {
        size: {
          control: { type: 'select' },
          options: ['small', 'medium', 'large'],
        },
      },
      args: {
        onClick: fn(),
      }
    });
  </script>
  
  <!-- More on writing stories with args: https://storybook.js.org/docs/writing-stories/args -->
  <Story name="Primary" args={{ primary: true, label: 'Header' }} />
  
  <Story name="Secondary" args={{ label: 'Header' }} />
  
  <Story name="Large" args={{ size: 'large', label: 'Header' }} />
  
  <Story name="Small" args={{ size: 'small', label: 'Header' }} />
  