import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				boutique: {
					50: '#faf8f6',
					100: '#f0ece8',
					200: '#e0d8d0',
					300: '#c8bbb0',
					400: '#a89888',
					500: '#8c7c6c',
					600: '#6d5f52',
					700: '#5a4e44',
					800: '#4e433b',
					900: '#453c36',
					950: '#251f1b'
				}
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
				display: ['Playfair Display', 'serif']
			}
		}
	},
	plugins: []
} satisfies Config;
