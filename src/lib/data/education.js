// order doesn't matter: the page sorts by end year, newest first,
// and the big faded number on each band is that study's end year
// degree: the kind of study (BSc, Higher Vocational Training, MSc...), title: what it was about
// notes: what you got out of it, kind is a single word (Grade, Honours, Award, Thesis...)
export const studies = [
	{
		start: 2017,
		end: 2022,
		degree: 'BSc',
		title: 'Computer Engineering',
		institution: 'UNED',
		location: 'Madrid',
		notes: [
			{ kind: 'Honours', text: 'Matrícula de Honor in Distributed Systems' },
			{ kind: 'Thesis', text: 'Final degree project graded 10/10' }
		]
	},
	{
		start: 2015,
		end: 2017,
		degree: 'Higher Vocational Training',
		title: 'Industrial Automation and Robotics',
		institution: 'IES Zapatón',
		location: 'Torrelavega',
		notes: [
			{ kind: 'Grade', text: '9.38/10 average' },
			{ kind: 'Award', text: '1st place, Cantabria Skills 2016' },
			{ kind: 'Award', text: '4th place, Spain Skills 2017' },
			{ kind: 'Award', text: '1st place, 9th Siemens Prototype Contest' },
			{ kind: 'Honours', text: 'Extraordinary Vocational Training Award 2018' }
		]
	}
];

// { year, title, issuer, url }, url is optional; the section stays hidden while this is empty
export const courses = [];

// certificate is optional: { title, year }
export const languages = [
	{ name: 'Spanish', level: 'Native' },
	{ name: 'English', level: 'C1', certificate: { title: 'Aptis, British Council', year: 2017 } }
];
