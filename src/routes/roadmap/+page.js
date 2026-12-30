import { redirect } from '@sveltejs/kit';

// old address of the experience page
export function load() {
	redirect(307, '/experience');
}
