// order doesn't matter: the page sorts by end year, newest first,
// and the big faded number on each band is that study's end year
// degree: the kind of study (BSc, Higher VET, MSc...), title: what it was about
// notes: what you got out of it, kind is a single word (Grade, Honours, Award, Thesis...)
export const studies = [
	{
		start: 2017,
		end: 2022,
		degree: 'BSc',
		title: 'Computer Engineering',
		institution: 'UNED',
		location: 'Madrid',
		notes: []
	},
	{
		start: 2015,
		end: 2017,
		degree: 'Higher VET',
		title: 'Industrial Automation and Robotics',
		institution: 'IES Zapatón',
		location: 'Torrelavega',
		notes: []
	}
];

export const courses = [
	{ year: 2024, title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
	{ year: 2023, title: 'Rust Fundamentals', issuer: 'Coursera' }
];

// certificate is optional: { title, year }
export const languages = [
	{ name: 'Spanish', level: 'Native' },
	{ name: 'English', level: 'C1', certificate: { title: 'Aptis, British Council', year: 2017 } }
];
