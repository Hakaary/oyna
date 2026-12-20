import LinkedInIcon from '$lib/Labels/icons/LinkedInIcon.svelte';
import MailIcon from '$lib/Labels/icons/MailIcon.svelte';
import GitHubIcon from '$lib/Labels/icons/GitHubIcon.svelte';

// to add a channel: make an icon in $lib/Labels/icons and add an entry here
export const contactLinks = [
	{
		label: 'LinkedIn',
		link: 'https://www.linkedin.com/in/luis-reyero-fernandez/',
		Icon: LinkedInIcon
	},
	{ label: 'Mail', link: 'mailto:luisreyero@hotmail.com', Icon: MailIcon },
	{ label: 'GitHub', link: 'https://github.com/Hakaary/', Icon: GitHubIcon }
];

// the CV button only shows if this file exists in static/
export const cvPath = '/cv/Luis_Reyero_CV.pdf';
