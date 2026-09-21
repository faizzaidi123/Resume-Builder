// Drives the "no typing" skills picker: pick a role/technology, get relevant skills as chips.

export const ROLE_SKILLS = {
  'Frontend Developer': ['JavaScript', 'TypeScript', 'React', 'Vue.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Webpack', 'Responsive Design', 'REST APIs', 'Git'],
  'Backend Developer': ['Node.js', 'Python', 'Java', 'REST APIs', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Docker', 'Microservices', 'Redis', 'AWS', 'Git'],
  'Full Stack Developer': ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Docker', 'AWS', 'Git', 'CI/CD'],
  'Mobile Developer': ['Swift', 'Kotlin', 'React Native', 'Flutter', 'Firebase', 'REST APIs', 'iOS', 'Android', 'Xcode', 'Android Studio', 'Git'],
  'Data Scientist': ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'SQL', 'Data Visualization', 'Statistics', 'Machine Learning', 'Jupyter'],
  'Data Analyst': ['SQL', 'Excel', 'Power BI', 'Tableau', 'Python', 'Data Visualization', 'Statistics', 'A/B Testing', 'Google Analytics', 'ETL'],
  'DevOps Engineer': ['Docker', 'Kubernetes', 'AWS', 'Azure', 'CI/CD', 'Terraform', 'Ansible', 'Linux', 'Jenkins', 'Monitoring', 'Bash Scripting'],
  'UI/UX Designer': ['Figma', 'Adobe XD', 'Sketch', 'Wireframing', 'Prototyping', 'User Research', 'Design Systems', 'Usability Testing', 'Interaction Design'],
  'Graphic Designer': ['Adobe Photoshop', 'Adobe Illustrator', 'InDesign', 'Typography', 'Branding', 'Color Theory', 'Layout Design', 'Canva'],
  'Product Manager': ['Roadmapping', 'Agile', 'Scrum', 'Stakeholder Management', 'User Stories', 'Market Research', 'A/B Testing', 'JIRA', 'Prioritization'],
  'Project Manager': ['Agile', 'Scrum', 'Kanban', 'Risk Management', 'Budgeting', 'Stakeholder Communication', 'MS Project', 'JIRA', 'Team Leadership'],
  'Digital Marketing': ['SEO', 'SEM', 'Google Analytics', 'Content Marketing', 'Social Media Marketing', 'Email Marketing', 'PPC', 'Copywriting', 'HubSpot'],
  'Sales Executive': ['Lead Generation', 'CRM (Salesforce)', 'Negotiation', 'Client Relationship Management', 'Cold Calling', 'Pipeline Management', 'Upselling'],
  'HR Manager': ['Recruitment', 'Onboarding', 'Employee Relations', 'Performance Management', 'HRIS', 'Payroll', 'Labor Law Compliance', 'Conflict Resolution'],
  'Accountant': ['QuickBooks', 'Excel', 'Financial Reporting', 'Tax Preparation', 'Bookkeeping', 'Accounts Payable', 'Accounts Receivable', 'GAAP', 'Auditing'],
  'Business Analyst': ['Requirements Gathering', 'SQL', 'Process Mapping', 'Data Analysis', 'Stakeholder Management', 'JIRA', 'Excel', 'Agile'],
  'QA Engineer': ['Manual Testing', 'Automated Testing', 'Selenium', 'Test Case Design', 'JIRA', 'API Testing', 'Regression Testing', 'Cypress'],
  'Cybersecurity Analyst': ['Network Security', 'SIEM', 'Penetration Testing', 'Risk Assessment', 'Incident Response', 'Firewalls', 'Vulnerability Management'],
  'Content Writer': ['Copywriting', 'SEO Writing', 'Editing', 'Content Strategy', 'WordPress', 'Research', 'Storytelling', 'Proofreading'],
  'Teacher / Educator': ['Curriculum Design', 'Classroom Management', 'Lesson Planning', 'Student Assessment', 'Communication', 'Google Classroom'],
  'Nurse / Healthcare': ['Patient Care', 'Clinical Documentation', 'Vital Signs Monitoring', 'EMR Systems', 'Medication Administration', 'Triage'],
  'Mechanical Engineer': ['AutoCAD', 'SolidWorks', 'CAD Design', 'GD&T', 'Thermodynamics', 'Manufacturing Processes', 'Quality Control'],
  'Civil Engineer': ['AutoCAD', 'Structural Analysis', 'Project Estimation', 'Site Supervision', 'Building Codes', 'Revit'],
  'Customer Support': ['Customer Service', 'Zendesk', 'CRM Software', 'Conflict Resolution', 'Communication', 'Ticketing Systems'],
  'Operations Manager': ['Process Improvement', 'Supply Chain Management', 'Inventory Management', 'Team Leadership', 'Budgeting', 'Vendor Management'],
}

export const ROLE_LIST = Object.keys(ROLE_SKILLS)

export function suggestedSkillsFor(role) {
  return ROLE_SKILLS[role] || []
}
