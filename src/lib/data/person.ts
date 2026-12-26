import { EXTERNAL_LINKS } from '#lib/constants.ts';

const SITE_URL = 'https://dute.dev/';

/**
 * schema.org description of the site's author, for search engines and AI assistants.
 * Keep the job and employer the same as on https://blog.dute.dev/aboutme/.
 */
export const profilePage = {
	'@context': 'https://schema.org',
	'@type': 'ProfilePage',
	'@id': `${SITE_URL}#profile`,
	url: SITE_URL,
	name: 'Josemy Duarte - Software Engineer',
	inLanguage: 'en',
	mainEntity: {
		'@type': 'Person',
		// The blog's structured data uses this same id, which marks both as one person
		'@id': `${EXTERNAL_LINKS.blog}#author`,
		name: 'Josemy Duarte',
		url: SITE_URL,
		image: `${SITE_URL}assets/profile.png`,
		jobTitle: 'Software Engineer',
		worksFor: {
			'@type': 'Organization',
			name: 'Microsoft',
			url: 'https://www.microsoft.com/'
		},
		knowsAbout: [
			'Backend development',
			'Cloud computing',
			'Software architecture',
			'AdTech',
			'Go',
			'Java',
			'Kubernetes',
			'Docker',
			'Amazon Web Services',
			'Google Cloud Platform'
		],
		sameAs: [EXTERNAL_LINKS.github, EXTERNAL_LINKS.linkedin, `${EXTERNAL_LINKS.blog}aboutme/`]
	}
};

/**
 * Wraps data in a JSON-LD script tag. `<` is escaped so no value can close the tag early.
 */
export function toJsonLd(data: object): string {
	const json = JSON.stringify(data).replace(/</g, '\\u003c');
	return `<script type="application/ld+json">${json}</` + 'script>';
}
