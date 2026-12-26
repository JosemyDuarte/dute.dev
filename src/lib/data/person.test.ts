import { describe, it, expect } from 'vitest';
import { profilePage, toJsonLd } from './person';

const parse = (html: string) =>
	JSON.parse(html.replace('<script type="application/ld+json">', '').replace('</script>', ''));

describe('structured data', () => {
	it('should produce a script tag holding the same data', () => {
		expect(parse(toJsonLd(profilePage))).toEqual(profilePage);
	});

	it('should use the same person id as the blog', () => {
		expect(profilePage.mainEntity['@id']).toBe('https://blog.dute.dev/#author');
	});

	it('should not let a value close the script tag', () => {
		const data = { name: '</script><b>' };
		const html = toJsonLd(data);

		expect(html.match(/<\/script>/g)).toHaveLength(1);
		expect(parse(html)).toEqual(data);
	});
});
