<script lang="ts">
	import type { LayoutProps } from './$types';
	import '../app.css';
	import Header from '../components/Header.svelte';

	let { children }: LayoutProps = $props();
</script>

<a href="#main-content" class="skip-to-content">Skip to content</a>
<Header />
<main id="main-content" tabindex="-1">
	{@render children()}
</main>
