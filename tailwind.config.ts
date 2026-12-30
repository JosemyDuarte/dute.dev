import typography from '@tailwindcss/typography';
import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],

	theme: {
		extend: {
			colors: {
				brand: {
					primary: '#0834c4',
					'primary-dark': '#00008b',
					accent: '#22c55e'
				},
				surface: {
					light: '#ffffff',
					dark: '#0d1117'
				}
			},
			// Fluid sizes for the three roles above body text. Each grows with the
			// viewport between a mobile minimum (390px) and a desktop maximum (1440px).
			fontSize: {
				// h1: 40px → 72px
				display: [
					'clamp(2.5rem, 1.5rem + 4vw, 4.5rem)',
					{ lineHeight: '1.1', letterSpacing: '-0.02em' }
				],
				// h2 section titles: 30px → 48px
				title: [
					'clamp(1.875rem, 1.25rem + 2.5vw, 3rem)',
					{ lineHeight: '1.15', letterSpacing: '-0.015em' }
				],
				// Intro paragraph under the h1: 20px → 24px
				lead: ['clamp(1.25rem, 1.125rem + 0.5vw, 1.5rem)', { lineHeight: '1.5' }]
			},
			fontFamily: {
				heading: ["'Poppins'", 'sans-serif'],
				body: ["'Open Sans'", 'sans-serif']
			},
			animation: {
				'fade-in': 'fadeIn 300ms ease-in forwards',
				'slide-up': 'slideUp 0.5s ease-out',
				'scale-in': 'scaleIn 0.3s ease-out'
			},
			keyframes: {
				fadeIn: {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' }
				},
				slideUp: {
					'0%': { transform: 'translateY(20px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' }
				},
				scaleIn: {
					'0%': { transform: 'scale(0.9)', opacity: '0' },
					'100%': { transform: 'scale(1)', opacity: '1' }
				}
			}
		}
	},

	plugins: [typography]
} satisfies Config;
