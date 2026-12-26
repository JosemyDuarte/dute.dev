<script>
	import Hero from '../components/Hero.svelte';
	import { profilePage, toJsonLd } from '#lib/data/person.ts';
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- toJsonLd escapes the values -->
	{@html toJsonLd(profilePage)}
</svelte:head>

<div class="flex flex-col">
	<Hero />
</div>
