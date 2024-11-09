import typography from '@tailwindcss/typography';
import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],

	theme: {
		extend: {
			fontFamily: {
				sans: ['Labrada', 'serif'], // Set Labrada as the default font for `sans`
			  },
			  colors: {
				primary: '#b19d60',
			  },
		},
	},

	plugins: [typography]
} satisfies Config;
