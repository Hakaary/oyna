import { existsSync } from 'node:fs';
import { cvPath } from '$lib/data/contact.js';

export const prerender = true;

export function load() {
	return { hasCv: existsSync(`static${cvPath}`) };
}
