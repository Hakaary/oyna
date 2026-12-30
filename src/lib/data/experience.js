// newest first, shown left to right (top to bottom on small screens)
// summary: one line · highlights: 2-3 results, numbers help · stack: technologies and skills by group, one column each
export const experience = [
	{
		period: '2022 - Present',
		title: 'Managed Services Engineer',
		organisation: 'NTT Ltd.',
		location: 'A Coruña',
		summary: 'Network automation for Inditex, building and running Python microservices.',
		highlights: [
			'Built an app that provisions servers automatically',
			'Automated firmware upgrades across network device families',
			'Built a search portal for networks across the internal inventory tools'
		],
		stack: [
			{ group: 'Languages', items: ['Python', 'JavaScript'] },
			{ group: 'Frameworks', items: ['FastAPI', 'React'] },
			{
				group: 'Platform',
				items: ['Docker', 'OpenShift', 'CI/CD', 'GitHub Actions', 'Azure', 'Zabbix']
			},
			{
				group: 'Network',
				items: [
					'Cisco ACI',
					'Cisco Catalyst',
					'Cisco Nexus',
					'Cisco Meraki',
					'HPE Aruba',
					'Infoblox'
				]
			}
		]
	},
	{
		period: '2019 - 2022',
		title: 'Freelance Software Developer',
		organisation: 'Dayer Automation',
		location: 'Torrelavega',
		summary: 'Automation and traceability software for industry.',
		highlights: [
			'Ran the whole business on my own, from the first client meeting to the final invoice',
			'Quality control on production lines with Keras',
			'Web apps to run industrial machinery remotely',
			'Installed and programmed an automatic mill for a foundry'
		],
		stack: [
			{ group: 'Languages', items: ['Python', 'JavaScript'] },
			{ group: 'Computer vision', items: ['OpenCV', 'Keras'] },
			{
				group: 'Business',
				items: ['Client management', 'Project management', 'Quotes and budgets', 'Invoicing']
			}
		]
	},
	{
		period: '2017',
		title: 'PLC Programmer',
		organisation: 'Serna Automation',
		location: 'Torrelavega',
		summary: 'PLC and HMI programming for industrial plants.',
		highlights: [
			'Delivered a complete automatic foundry ladle project',
			'Designed and built electrical cabinets'
		],
		stack: [
			{ group: 'Automation', items: ['Siemens S7-1200/1500', 'HMI'] },
			{ group: 'Network', items: ['Industrial networks'] }
		]
	}
];
