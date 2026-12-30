import HomeIcon from '$lib/Navbar/icons/HomeIcon.svelte';
import ExperienceIcon from '$lib/Navbar/icons/ExperienceIcon.svelte';
import EducationIcon from '$lib/Navbar/icons/EducationIcon.svelte';
import ProjectsIcon from '$lib/Navbar/icons/ProjectsIcon.svelte';
import ContactIcon from '$lib/Navbar/icons/ContactIcon.svelte';

// navbar order; page transitions slide according to it
export const links = [
	{ href: '/home', label: 'HOME', icon: HomeIcon },
	{ href: '/experience', label: 'EXPERIENCE', icon: ExperienceIcon },
	{ href: '/education', label: 'EDUCATION', icon: EducationIcon },
	{ href: '/projects', label: 'PROJECTS', icon: ProjectsIcon },
	{ href: '/contact', label: 'CONTACT', icon: ContactIcon }
];
