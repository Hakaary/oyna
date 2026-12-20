// to add a project: put its logo in static/langs and screenshot in static/projects (webp),
// then add an entry here. info is the line shown under the name, focus crops the screenshot
// and logoScale (optional) resizes the logo.
export const projects = [
	{
		name: 'Manga Reader',
		info: 'Java · Desktop app',
		url: 'https://github.com/Hakaary/manga-reader',
		lang: '/langs/java.svg',
		logoScale: 1.2,
		screenshot: '/projects/manga-reader.webp',
		focus: '50% 35%'
	},
	{
		name: 'Manga Web Scrapper',
		info: 'Rust · CLI tool',
		url: 'https://github.com/Hakaary/rust-manga-scrapper',
		lang: '/langs/rust.webp',
		logoScale: 1.1,
		screenshot: '/projects/manga-web-scrapper.webp',
		focus: '30% 50%'
	},
	{
		name: 'Snake on CLI',
		info: 'Python · CLI game',
		url: 'https://github.com/Hakaary/python-snake',
		lang: '/langs/python.webp',
		screenshot: '/projects/python-snake.webp',
		focus: '50% 57%'
	},
	{
		name: 'Portfolio page',
		info: 'Svelte · Website',
		url: 'https://github.com/Hakaary/oyna',
		lang: '/langs/javascript.webp',
		screenshot: '/projects/portfolio.webp',
		focus: '60% 50%'
	}
];
