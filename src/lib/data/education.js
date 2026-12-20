// newest first
// notes: what you got out of it, kind is a single word (Grade, Honours, Award, Thesis...)
export const studies = [
	{
		period: '2020 - 2024',
		title: 'BSc Computer Engineering',
		institution: 'University of Valladolid',
		location: 'Valladolid',
		notes: [
			{ kind: 'Thesis', text: 'Final degree project graded 10/10' },
			{ kind: 'Honours', text: 'Distinction in Operating Systems' }
		]
	},
	{
		period: '2018 - 2020',
		title: 'Higher VET in Multiplatform App Development',
		institution: 'IES Example',
		location: 'Valladolid',
		notes: [
			{ kind: 'Grade', text: '9.1 average' },
			{ kind: 'Award', text: '1st place, national programming contest 2019' },
			{ kind: 'Award', text: '2nd place, national skills contest 2020' }
		]
	}
];

export const courses = [
	{ year: 2024, title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
	{ year: 2023, title: 'Rust Fundamentals', issuer: 'Coursera' },
	{ year: 2022, title: 'Cambridge C1 Advanced', issuer: 'Cambridge English' }
];
