import HomeIcon from '$lib/Navbar/icons/HomeIcon.svelte';
import RoadMapIcon from '$lib/Navbar/icons/RoadmapIcon.svelte';
import EducationIcon from '$lib/Navbar/icons/EducationIcon.svelte';
import ProjectsIcon from '$lib/Navbar/icons/ProjectsIcon.svelte';
import ContactIcon from '$lib/Navbar/icons/ContactIcon.svelte';

// navbar order; page transitions slide according to it
export const links = [
	{ href: '/home', label: 'HOME', icon: HomeIcon },
	{ href: '/roadmap', label: 'ROADMAP', icon: RoadMapIcon },
	{ href: '/education', label: 'EDUCATION', icon: EducationIcon },
	{ href: '/projects', label: 'PROJECTS', icon: ProjectsIcon },
	{ href: '/contact', label: 'CONTACT', icon: ContactIcon }
];
