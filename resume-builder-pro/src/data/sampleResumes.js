export const SAMPLE_PRESETS = [
  {
    id: 'swe',
    label: 'Software Engineer',
    shortLabel: 'Full-Stack SWE',
    role: 'Senior Full-Stack Engineer',
    data: {
      personal: {
        fullName: 'Aarav Mehta',
        role: 'Senior Full-Stack Engineer',
        email: 'aarav.mehta@example.com',
        phone: '+91 98201 44520',
        location: 'Bengaluru, India',
        website: 'aaravmehta.dev',
        linkedin: 'linkedin.com/in/aaravmehta',
        photo: '',
      },
      targetTechnology: 'Full Stack Developer',
      summary:
        'Results-driven Full-Stack Engineer with 6+ years building high-throughput React, Node.js, and cloud-native SaaS platforms. Led architecture migrations serving 1.4M monthly users, cutting API latency by 48% and accelerating release velocity by 2.6×.',
      experience: [
        {
          id: 'exp-swe-1',
          role: 'Senior Software Engineer',
          company: 'Meridian Cloud Systems',
          start: 'Mar 2023',
          end: 'Present',
          description:
            '• Architected a multi-tenant analytics dashboard using React 18, TypeScript, and PostgreSQL, serving 1.4M+ MAU at 99.98% uptime.\n• Reduced p95 API latency by 48% through Redis read-through caching, query indexing, and edge compression.\n• Mentored 5 engineers and introduced automated Playwright E2E gates that cut production regressions by 62%.',
        },
        {
          id: 'exp-swe-2',
          role: 'Software Engineer',
          company: 'Razorfin Technologies',
          start: 'Jul 2020',
          end: 'Feb 2023',
          description:
            '• Built real-time payment reconciliation microservices in Node.js and Kafka processing $18M+ monthly volume.\n• Designed a reusable React component library adopted across 4 product squads, cutting UI dev time by 35%.\n• Automated Docker/Kubernetes CI/CD pipelines via GitHub Actions, lowering deploy time from 42 to 6 minutes.',
        },
      ],
      education: [
        {
          id: 'edu-swe-1',
          school: 'National Institute of Technology, Surathkal',
          degree: 'B.Tech in Computer Science & Engineering · CGPA 8.9/10',
          year: '2020',
        },
      ],
      skills: [
        'TypeScript', 'React', 'Node.js', 'Next.js', 'PostgreSQL', 'MongoDB',
        'Redis', 'Docker', 'AWS', 'GraphQL', 'CI/CD', 'System Design',
      ],
      projects: [
        {
          id: 'prj-swe-1',
          name: 'PulseMetrics — Open-Source APM',
          link: 'github.com/aarav/pulsemetrics',
          description:
            'Lightweight OpenTelemetry collector and live React dashboard tracking 120K+ spans/min with 1.8k GitHub stars.',
        },
        {
          id: 'prj-swe-2',
          name: 'SyncDocs Collaborative Editor',
          link: 'syncdocs.app',
          description:
            'CRDT-powered real-time Markdown editor built with Yjs, WebSockets, and Vite supporting offline conflict-free sync.',
        },
      ],
      certifications: [
        { id: 'cert-swe-1', name: 'AWS Certified Solutions Architect – Associate', year: '2024' },
        { id: 'cert-swe-2', name: 'Meta Advanced React Specialization', year: '2022' },
      ],
      languages: [
        { id: 'lng-swe-1', name: 'English', level: 'Fluent' },
        { id: 'lng-swe-2', name: 'Hindi', level: 'Native' },
      ],
    },
  },
  {
    id: 'pm',
    label: 'Product Manager',
    shortLabel: 'Product Lead',
    role: 'Senior Product Manager',
    data: {
      personal: {
        fullName: 'Maya Kapoor',
        role: 'Senior Product Manager',
        email: 'maya.kapoor@example.com',
        phone: '+1 (415) 555-0192',
        location: 'San Francisco, CA',
        website: 'mayakapoor.co',
        linkedin: 'linkedin.com/in/mayakapoor',
        photo: '',
      },
      targetTechnology: 'Product Manager',
      summary:
        'Customer-obsessed Product Manager with 7+ years driving 0-to-1 B2B SaaS launches and PLG growth loops. Delivered $14M+ net-new ARR across fintech and workflow automation products through rapid experimentation, sharp prioritization, and cross-functional leadership.',
      experience: [
        {
          id: 'exp-pm-1',
          role: 'Senior Product Manager — Growth & Monetization',
          company: 'Northstar Workspace',
          start: 'Jan 2022',
          end: 'Present',
          description:
            '• Spearheaded self-serve team billing and usage-based pricing, increasing Free-to-Paid conversion from 2.4% to 5.1% (+$6.8M ARR).\n• Partnered with Design & Engineering to ship AI workflow templates used by 42,000+ workspaces within 90 days.\n• Established quarterly OKR cadence and funnel telemetry in Amplitude across 3 product squads (24 engineers).',
        },
        {
          id: 'exp-pm-2',
          role: 'Product Manager',
          company: 'Kestrel Pay',
          start: 'Jun 2019',
          end: 'Dec 2021',
          description:
            '• Launched automated invoice approvals for SMBs, reaching 11,000 active businesses and $7.2M annual revenue.\n• Conducted 85+ customer discovery interviews to redesign onboarding, reducing time-to-value by 54%.',
        },
      ],
      education: [
        {
          id: 'edu-pm-1',
          school: 'University of California, Berkeley',
          degree: 'B.A. in Economics & Cognitive Science',
          year: '2018',
        },
      ],
      skills: [
        'Product Strategy', 'Roadmapping', 'PLG Growth', 'A/B Testing', 'SQL',
        'Amplitude', 'User Research', 'Pricing Strategy', 'Agile / Scrum', 'Stakeholder Alignment',
      ],
      projects: [
        {
          id: 'prj-pm-1',
          name: 'SaaS Metrics Benchmark Playbook',
          link: 'mayakapoor.co/playbook',
          description:
            'Open guide analyzing retention, NRR, and activation benchmarks from 60+ B2B SaaS teams (18K+ readers).',
        },
      ],
      certifications: [
        { id: 'cert-pm-1', name: 'Reforge Product Strategy & Growth', year: '2023' },
      ],
      languages: [
        { id: 'lng-pm-1', name: 'English', level: 'Native' },
        { id: 'lng-pm-2', name: 'Spanish', level: 'Conversational' },
      ],
    },
  },
  {
    id: 'designer',
    label: 'Product Designer',
    shortLabel: 'UI/UX Lead',
    role: 'Lead Product Designer',
    data: {
      personal: {
        fullName: 'Zara Siddiqui',
        role: 'Lead Product Designer',
        email: 'zara.siddiqui@example.com',
        phone: '+44 7700 900412',
        location: 'London, UK',
        website: 'zarasiddiqui.design',
        linkedin: 'linkedin.com/in/zarasiddiqui',
        photo: '',
      },
      targetTechnology: 'UI/UX Designer',
      summary:
        'Multidisciplinary Product Designer specializing in scalable design systems, tactile mobile experiences, and data-rich B2B interfaces. Partnered with product leaders to lift task completion rates by 38% and unify design-to-code workflows across 90+ screens.',
      experience: [
        {
          id: 'exp-des-1',
          role: 'Lead Product Designer',
          company: 'Atelier Digital',
          start: 'Apr 2022',
          end: 'Present',
          description:
            '• Built and governed a multi-brand Figma design system (140+ tokenized components) reducing handoff cycles by 45%.\n• Redesigned mobile checkout experience using moderated usability tests, boosting completion rate by 27%.\n• Facilitated design sprints with engineering and PM leads, mentoring 3 mid-level product designers.',
        },
        {
          id: 'exp-des-2',
          role: 'Senior UI/UX Designer',
          company: 'Monolith Studio',
          start: 'Sep 2019',
          end: 'Mar 2022',
          description:
            '• Delivered end-to-end UX/UI for 6 SaaS and fintech clients achieving an average 4.8★ App Store rating.\n• Created interactive prototypes in Figma and Framer to validate product hypotheses before development.',
        },
      ],
      education: [
        {
          id: 'edu-des-1',
          school: 'University of the Arts London',
          degree: 'B.A. (Hons) Graphic & Interaction Design',
          year: '2019',
        },
      ],
      skills: [
        'Figma', 'Design Systems', 'Prototyping', 'Interaction Design', 'User Research',
        'Usability Testing', 'Typography', 'Accessibility (WCAG)', 'Framer', 'HTML/CSS',
      ],
      projects: [
        {
          id: 'prj-des-1',
          name: 'Looma UI Token Kit',
          link: 'figma.com/@zarasiddiqui',
          description:
            'Open-source accessible Figma & CSS variable starter kit duplicated by 6,400+ designers worldwide.',
        },
      ],
      certifications: [
        { id: 'cert-des-1', name: 'NN/g UX Master Certification', year: '2023' },
      ],
      languages: [
        { id: 'lng-des-1', name: 'English', level: 'Native' },
        { id: 'lng-des-2', name: 'Urdu', level: 'Fluent' },
      ],
    },
  },
  {
    id: 'executive',
    label: 'VP / Executive',
    shortLabel: 'Executive',
    role: 'VP of Operations & Strategy',
    data: {
      personal: {
        fullName: 'Daniel Mercer',
        role: 'VP of Operations & Strategy',
        email: 'daniel.mercer@example.com',
        phone: '+1 (212) 555-0148',
        location: 'New York, NY',
        website: 'danielmercer.io',
        linkedin: 'linkedin.com/in/danielmercer',
        photo: '',
      },
      targetTechnology: 'Operations Manager',
      summary:
        'Strategic executive with 12+ years scaling global enterprise operations, P&L ownership ($85M+), and post-merger integration. Known for turning operational bottlenecks into resilient, high-margin growth engines across North America, EMEA, and APAC.',
      experience: [
        {
          id: 'exp-ex-1',
          role: 'VP of Operations & Strategy',
          company: 'Vanguard Logistics Group',
          start: 'Feb 2021',
          end: 'Present',
          description:
            '• Directed global operations across 14 regional hubs (420+ employees) and an $85M annual operating budget.\n• Expanded EBITDA margin from 14.2% to 21.8% through automated demand forecasting and vendor renegotiation.\n• Led operational integration of two acquisitions ($34M combined deal value) 6 weeks ahead of schedule.',
        },
        {
          id: 'exp-ex-2',
          role: 'Director of Business Operations',
          company: 'Helios Enterprise Corp',
          start: 'May 2016',
          end: 'Jan 2021',
          description:
            '• Scaled revenue operations from $18M to $64M ARR while trimming customer onboarding cycle time by 41%.\n• Presented quarterly board decks covering unit economics, hiring forecasts, and market-entry scenarios.',
        },
      ],
      education: [
        {
          id: 'edu-ex-1',
          school: 'Wharton School, University of Pennsylvania',
          degree: 'MBA — Operations & Corporate Strategy',
          year: '2016',
        },
      ],
      skills: [
        'P&L Ownership', 'Corporate Strategy', 'M&A Integration', 'Board Reporting',
        'Supply Chain', 'EBITDA Optimization', 'Change Management', 'Global Operations',
      ],
      projects: [],
      certifications: [
        { id: 'cert-ex-1', name: 'Lean Six Sigma Black Belt', year: '2020' },
      ],
      languages: [
        { id: 'lng-ex-1', name: 'English', level: 'Native' },
        { id: 'lng-ex-2', name: 'French', level: 'Professional' },
      ],
    },
  },
  {
    id: 'fresher',
    label: 'Fresh Graduate',
    shortLabel: 'Graduate',
    role: 'Junior Software Developer',
    data: {
      personal: {
        fullName: 'Faiz Zaidi',
        role: 'MERN Stack Developer',
        email: 'hello@faizzaidi.dev',
        phone: '+91 98100 12345',
        location: 'New Delhi, India',
        website: 'github.com/faizzaidi123',
        linkedin: 'linkedin.com/in/faizzaidi',
        photo: '',
      },
      targetTechnology: 'Full Stack Developer',
      summary:
        'Motivated Computer Science graduate skilled in building responsive, full-stack web applications with React, Node.js, Express, and MongoDB. Passionate about clean UI architecture, accessible design, and shipping production apps with measurable user impact.',
      experience: [
        {
          id: 'exp-fr-1',
          role: 'Web Development Intern',
          company: 'BrightPixel Labs',
          start: 'May 2025',
          end: 'Nov 2025',
          description:
            '• Built 12+ responsive React & Tailwind CSS modules, improving mobile Lighthouse performance from 68 to 94.\n• Integrated REST APIs with Express.js and MongoDB for user authentication, dashboard filters, and CSV export.\n• Collaborated with 4 developers via Git pull requests and agile sprint reviews.',
        },
      ],
      education: [
        {
          id: 'edu-fr-1',
          school: 'Jamia Hamdard University',
          degree: 'B.Tech in Computer Science & Engineering · 8.6 CGPA',
          year: '2026',
        },
      ],
      skills: [
        'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'HTML5',
        'CSS3', 'Bootstrap', 'Tailwind CSS', 'REST APIs', 'Git & GitHub', 'SQL',
      ],
      projects: [
        {
          id: 'prj-fr-1',
          name: 'WorkSphere Multi-Tenant CRM',
          link: 'github.com/faizzaidi123/worksphere-crm',
          description:
            'Enterprise CRM SaaS featuring Kanban sales pipeline, RBAC auth, Socket.IO notifications, and analytics charts.',
        },
        {
          id: 'prj-fr-2',
          name: 'Resume Studio Pro',
          link: 'resume-builder-one-zeta-20.vercel.app',
          description:
            'Free ATS-friendly resume studio with 24 live-scaled A4 templates, real-time scoring, and instant PDF export.',
        },
      ],
      certifications: [
        { id: 'cert-fr-1', name: 'Full-Stack MERN Development Certification', year: '2025' },
      ],
      languages: [
        { id: 'lng-fr-1', name: 'English', level: 'Fluent' },
        { id: 'lng-fr-2', name: 'Hindi / Urdu', level: 'Native' },
      ],
    },
  },
]

export function getSamplePreset(id) {
  const found = SAMPLE_PRESETS.find((p) => p.id === id) || SAMPLE_PRESETS[0]
  return JSON.parse(JSON.stringify(found.data))
}
