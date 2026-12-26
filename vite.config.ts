import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		sveltekit({
			// Version 8 is the last one that supports Cloudflare Pages, where this site is deployed
			adapter: adapter()
		})
	],

	build: {
		// Same browsers as with Vite 6. Vite 8's default breaks the layout in browsers from before 2023
		target: ['edge88', 'firefox78', 'chrome87', 'safari14']
	},

	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
