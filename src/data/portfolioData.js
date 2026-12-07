function calculateAge(year, month, day) {
  const today = new Date();
  let age = today.getFullYear() - year;
  const monthDiff = today.getMonth() + 1 - month;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
    age -= 1;
  }
  return age;
}

export const profile = {
  name: 'Unnikrishnannair R',
  roleTitle: 'UI/UX Designer & Web Developer.',
  tagline: 'Versatile Web Designer Specializing in Wireframing & User Engagement | HTML, CSS, AngularJS Pro',
  typedItems: ['UI/UX Designer', 'Web Designer', 'HTML & CSS Pro', 'AngularJS Pro'],
  profileImg: `${import.meta.env.BASE_URL}assets/img/ProdileLikedinpic.jpg`,
  heroBgImg: `${import.meta.env.BASE_URL}assets/img/BG-IMG (2).jpg`,
  aboutImg: `${import.meta.env.BASE_URL}assets/img/BG-IMG (1).jpg`,
  resumePdfUrl: `${import.meta.env.BASE_URL}assets/files/Unnikrishnan_Resume.pdf`,
  socialLinks: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/unnikrishnandeveloper/', icon: 'bi bi-linkedin', className: 'twitter' },
    { name: 'Phone: +91 8157013741', url: 'tel:+918157013741', icon: 'bi bi-telephone-fill', className: 'phone' },
    { name: 'Email: unnikrishnannair7374@gmail.com', url: 'mailto:unnikrishnannair7374@gmail.com', icon: 'bi bi-envelope-fill', className: 'email' },
  ],
  aboutParagraphs: [
    'Hello! I’m Unnikrishnan Nair, a web designer fueled by creativity and the promise of technology. With a backdrop of serene Attingal, my journey in web design started on the premise of solving problems and creating engaging digital experiences. My stint with Nyeste Venture Technologies as a Junior Software Design Engineer laid the groundwork for my expertise in web technologies like HTML, CSS, Bootstrap, and more.',
    "At Adisys, I elevated my craft, contributing to projects that demanded not just coding skills, but a keen eye for design and user interaction. Vitality in technology drives me, and my toolbox is ever-expanding, from Adobe suites to Visual Studio and beyond. When I'm not coding, you might find me in my garden or by the fish pond, finding inspiration in nature. Let’s dive into the digital world together and create something amazing",
  ],
  personalDetailsLeft: [
    { label: 'Birthday', value: '28 Dec 1996' },
    { label: 'Phone', value: '+91 8157013741' },
    { label: 'City', value: 'Thiruvananthapuram, Kerala, India' },
  ],
  personalDetailsRight: [
    { label: 'Age', value: String(calculateAge(1996, 12, 28)) },
    { label: 'Degree', value: 'BS Computer' },
    { label: 'Email', value: 'unnikrishnannair7374@gmail.com' },
  ],
};

export const skills = {
  description:
    'Overall, a skilled UI/UX developer combines technical proficiency with a deep understanding of user needs and design principles to create interfaces that are not only visually appealing but also intuitive and functional',
  leftColumn: [
    { name: 'HTML', value: 100 },
    { name: 'CSS', value: 100 },
    { name: 'JavaScript', value: 85 },
    { name: 'jQuery', value: 70 },
    { name: 'Bootstrap 5', value: 100 },
  ],
  rightColumn: [
    { name: 'Tailwind CSS', value: 90 },
    { name: 'AngularJS', value: 60 },
    { name: 'Figma / Adobe XD', value: 90 },
    { name: 'Photoshop', value: 90 },
  ],
};

export const resume = {
  summary: {
    name: 'Unnikrishnannair R',
    bio: 'Creative and detail-oriented Web Designer with 7+ years of experience in crafting visually appealing and user-friendly websites. Proficient in HTML, CSS, JavaScript, and various design tools such as Adobe Creative Suite and Figma. Adept at translating client requirements into stunning, responsive, and accessible web designs. Strong collaborative skills with a track record of delivering projects on time and within budget. Committed to staying updated with the latest design trends and technologies to provide innovative solutions that enhance user experience.',
    location: 'Attingal, Thiruvananthapuram, Kerala, India',
    phone: '+91 8157013741',
    email: 'unnikrishnannair7374@gmail.com',
  },
  education: [
    {
      title: 'Graduation - BSC Computer science',
      period: '07/2019 - 04/2022',
      institution: 'University of Kerala Kariavattom Campus Thiruvananthapuram',
      cgpa: 'CGPA : 7.2',
    },
    {
      title: 'Diploma - Computer Technology',
      period: '07/2016 - 04/2018',
      institution: 'University of Kerala Kariavattom Campus Thiruvananthapuram',
      cgpa: 'CGPA : 7.5',
    },
  ],
  experience: [
    {
      title: 'Software Design Engineer',
      period: '2020 - Present',
      company: 'Adisys, Technopark, Trivandrum, India',
      companyUrl: 'https://www.adisysindia.com/',
      responsibilities: [
        'Lead in the design, development, and implementation of the web designing, layout, and production communication materials',
        'Delegate tasks to the 10 members of the design team and provide counsel on all aspects of the project.',
        'Supervise the assessment of all graphic materials in order to ensure quality and accuracy of the design',
        'Oversee the efficient use of production project budgets',
      ],
    },
    {
      title: 'Junior Software Design Engineer',
      period: '2018 - 2020',
      company: 'Nyeste Venture Technologies, Kowdiar, Trivandrum, India',
      companyUrl: 'https://nyesteventuretech.com/',
      responsibilities: [
        'Developed numerous marketing programs (logos, web sites, banners, presentations, and advertisements).',
        'Managed up to 5 projects or tasks at a given time while under pressure',
        'Recommended and consulted with clients on the most appropriate web design',
      ],
    },
  ],
};

export const portfolioItems = [
  {
    id: 'hrhub-360-app',
    category: 'Web application',
    title: 'HRHUB 360',
    thumbnail: `${import.meta.env.BASE_URL}assets/img/portfolio/prlf-1.png`,
    images: [
      `${import.meta.env.BASE_URL}assets/img/portfolio/prlf-1.png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/prlf-2.jpg`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/prlf-1.png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/prlf-2.jpg`,
    ],
    client: 'US Company',
    date: '2026',
    projectUrl: 'https://hrhub360.com/',
    heading: 'HR HUB 360 — React Web Application',
    summary:
      'HR HUB 360 simplifies Human Capital Management platform enable office digitalization for any small, medium and large size organizations. We offer powerful rich features in an affordable subscription model. One of the great perplexities in the ever-changing world of software is to select the right mix to suit your organization’s needs.',
    roleTitle: 'Role',
    roles: [
      { label: 'UI/UX & React Front-End Lead', text: 'Lead in the design, React component architecture, layout, and production communication materials.' },
      { label: 'Team Leadership', text: 'Delegate tasks to the 10 members of the design team and provide counsel on all aspects of the project.' },
      { label: 'Quality Assurance', text: 'Supervise the assessment of all UI and graphic materials in order to ensure quality and accuracy of the design.' },
      { label: 'Product Integration', text: 'Integration with SendGrid within our product and creating email templates for HRHUB.' },
      { label: 'Budget Oversight', text: 'Oversee the efficient use of production project budgets.' },
    ],
    stackTitle: 'Technology Stack',
    stack: [
      { label: 'React', text: 'Component-driven front-end architecture and interactive state management.' },
      { label: 'HTML5 & CSS3', text: 'Semantic markup and modern responsive styling.' },
      { label: 'JavaScript', text: 'Dynamic client-side logic and data handling.' },
      { label: 'Bootstrap', text: 'Responsive grid system and UI components.' },
      { label: 'ASP.NET Core', text: 'Backend APIs and secure HR data processing.' },
      { label: 'SQL Server', text: 'Enterprise storage for payroll, leave, and employee records.' },
      { label: 'Azure Cloud Hosting', text: 'Scalable and secure cloud infrastructure.' },
    ],
  },
  {
    id: 'adisys-india',
    category: 'Web site',
    title: 'Adisys R&D India Pvt Ltd',
    thumbnail: `${import.meta.env.BASE_URL}assets/img/portfolio/prlf-3.png`,
    images: [
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys India/img (1).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys India/img (3).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys India/img (2).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys India/img (4).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys India/img (5).png`,
    ],
    client: 'US Company',
    date: '01 Jan, 2023',
    projectUrl: 'https://adisysindia.com/index.html',
    heading: 'Adisys R&D India Pvt Ltd',
    summary:
      'Adisys R&D India Pvt Ltd is a technology-driven company specializing in research & development, product engineering, and comprehensive IT services. With operations across Bengaluru and Thiruvananthapuram, along with presence in the USA (Portland & Bellevue), we deliver innovative, high-impact solutions tailored to modern enterprise needs.',
    roleTitle: 'Role',
    roleIntro:
      'I designed and implemented the official website for Adisys R&D India Pvt Ltd (adisysindia.com), a global R&D and IT services company with operations in India and the USA.',
    roles: [
      { label: 'UI/UX Designer', text: "Designed the website layout, color scheme, typography, and overall visual identity to align with the company's brand." },
      { label: 'Front-End Developer', text: 'Implemented responsive layouts using HTML, CSS, and JavaScript for cross-device compatibility.' },
      { label: 'Information Architect', text: 'Structured content for Services, Solutions, Products, and Careers into clear and intuitive navigation.' },
      { label: 'Content Integrator', text: 'Added and formatted service descriptions, product details, and company information for easy readability.' },
      { label: 'Accessibility & Performance Optimizer', text: 'Ensured fast loading, browser compatibility, and user-friendly accessibility.' },
      { label: 'Branding Coordinator', text: "Maintained consistent look & feel across all pages to reflect Adisys's global presence." },
    ],
    stackTitle: 'Technology Stack',
    stack: [
      { label: 'HTML5', text: 'Structured the content with semantic markup for clarity and SEO.' },
      { label: 'CSS3', text: 'Styled the layouts and ensured responsiveness across devices.' },
      { label: 'JavaScript', text: 'Added interactivity and smooth client-side functionality.' },
      { label: 'Bootstrap', text: 'Used for grid system and quick responsive UI components.' },
      { label: 'ASP.NET Core', text: 'Backend framework for server-side logic and data handling.' },
      { label: 'SQL Server', text: 'Database to store company data and dynamic content.' },
      { label: 'Azure Cloud Hosting', text: 'Deployed and hosted the website with scalability and security.' },
    ],
  },
  {
    id: 'adisys-corporation',
    category: 'Web site',
    title: 'Adisys Corporation',
    thumbnail: `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys/mainPic.png`,
    images: [
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys/img (4).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys/img (2).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys/img (1).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys/img (3).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/Adisys/img (5).png`,
    ],
    client: 'US Company',
    date: '01 Jan, 2022',
    projectUrl: 'https://adisys.com/index.html',
    heading: 'Adisys Corporation — Website Design & Development',
    summary:
      'I designed and implemented the corporate website for Adisys Corporation (adisys.com), a global technology solutions company specializing in AI, Cloud, Microsoft full-stack, RPA, and IT services.',
    roleTitle: 'Role',
    roles: [
      { label: 'UI/UX Designer', text: "Designed a modern, professional interface aligned with Adisys' brand identity." },
      { label: 'Front-End Developer', text: 'Implemented responsive layouts for seamless performance across desktop, tablet, and mobile.' },
      { label: 'Information Architect', text: 'Structured core sections such as Services, Technologies, Solutions, Careers, and Contact for intuitive navigation.' },
      { label: 'Content Integrator', text: 'Added and organized company information, service offerings, and global presence details into engaging layouts.' },
      { label: 'Branding Coordinator', text: 'Maintained consistency in fonts, colors, and visuals across all pages to strengthen corporate identity.' },
      { label: 'Performance & Accessibility Optimizer', text: 'Ensured fast loading times, user-friendly accessibility, and smooth browsing experience.' },
    ],
    stackTitle: 'Technology Stack',
    stack: [
      { label: 'HTML5', text: 'Built the content structure and layouts for corporate sections.' },
      { label: 'CSS3', text: 'Designed styling, branding consistency, and responsive UI.' },
      { label: 'JavaScript', text: 'Enabled dynamic elements and user interactions.' },
      { label: 'Bootstrap', text: 'Accelerated development with responsive design patterns.' },
      { label: '.NET Framework / ASP.NET Core', text: 'Managed backend services, APIs, and integrations.' },
      { label: 'SQL Server', text: 'Supported data management for services, careers, and solutions.' },
      { label: 'Azure Cloud Hosting', text: 'Hosted the site securely with global accessibility.' },
    ],
  },
  {
    id: 'hrhub-360-website',
    category: 'Web site',
    title: 'HRHUB 360',
    thumbnail: `${import.meta.env.BASE_URL}assets/img/portfolio/HRHUB360-Website/img (1).png`,
    images: [
      `${import.meta.env.BASE_URL}assets/img/portfolio/HRHUB360-Website/img (1).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/HRHUB360-Website/img (2).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/HRHUB360-Website/img (3).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/HRHUB360-Website/img (4).png`,
      `${import.meta.env.BASE_URL}assets/img/portfolio/HRHUB360-Website/img (5).png`,
    ],
    client: 'US Company',
    date: '01 March, 2021',
    projectUrl: 'https://hrhub360.com/index.html',
    heading: 'HR HUB 360 — Website Design & Development',
    summary:
      'My role included UI/UX design, front-end implementation, content structuring, branding, and performance optimization to deliver a responsive, user-friendly, and professional website that clearly communicates the product’s value.',
    roleTitle: 'Role',
    roles: [
      { label: 'UI/UX Designer', text: 'Crafted the design layout, color scheme, and visual identity to reflect HR HUB 360’s modern, professional human capital management product.' },
      { label: 'Front-End Developer', text: 'Developed responsive front-end code ensuring the site works smoothly on desktops, tablets, and mobile devices.' },
      { label: 'Information Architect', text: 'Organized navigation and content into clear sections like Features, Pricing, Capabilities (Payroll, TimeCard, PTO, Document Center, etc.), About, Contact, and Support.' },
      { label: 'Content Integrator', text: 'Populated the website with feature descriptions, pricing plans, client testimonials, team info, FAQ, and contact details.' },
      { label: 'Branding Coordinator', text: 'Maintained consistent visual style (fonts, imagery, color palette) and brand tone throughout all pages.' },
      { label: 'Performance & Accessibility Optimizer', text: 'Ensured fast load times, intuitive user experience, feature-rich sections, and accessible content structure.' },
    ],
    stackTitle: 'Technology Stack',
    stack: [
      { label: 'HTML5', text: 'Built the structure for feature pages and product sections.' },
      { label: 'CSS3 (Bootstrap 3)', text: 'Styled with modern utility classes for a clean, scalable design.' },
      { label: 'JavaScript', text: 'Powered dynamic functionality and form interactions.' },
      { label: 'AngularJS', text: 'Handled client-side logic and data binding for product features.' },
      { label: 'ASP.NET Core', text: 'Managed backend logic and secure HR data processing.' },
      { label: 'SQL Server', text: 'Stored HR data such as payroll, leave management, and employee records.' },
      { label: 'Azure Cloud Hosting', text: 'Provided secure, reliable, and scalable hosting infrastructure.' },
    ],
  },
  {
    id: 'asap-constructions',
    category: 'Web site',
    title: 'ASAP Constructions',
    thumbnail: `${import.meta.env.BASE_URL}assets/img/portfolio/ASAPConst.png`,
    images: [`${import.meta.env.BASE_URL}assets/img/portfolio/ASAPConst.png`],
    client: 'US Company',
    date: '2023',
    projectUrl: 'https://asapconstructions.com/',
    heading: 'ASAP Constructions — Website Design & Development',
    summary:
      'Designed and built the corporate website for ASAP Constructions, a Washington-based construction, remodeling, and property development firm serving residential and commercial clients.',
    roleTitle: 'Role',
    roles: [
      { label: 'UI/UX Designer', text: 'Created a clean, trustworthy layout showcasing remodeling, ground-up construction, and tenant improvement services.' },
      { label: 'Front-End Developer', text: 'Implemented responsive pages with HTML5, CSS3, Bootstrap, and JavaScript for seamless desktop and mobile browsing.' },
      { label: 'Information Architect', text: 'Structured service categories, project highlights, leadership, and contact workflows for clear client navigation.' },
    ],
    stackTitle: 'Technology Stack',
    stack: [
      { label: 'HTML5', text: 'Semantic markup for service pages and SEO.' },
      { label: 'CSS3', text: 'Custom responsive styling and layout polish.' },
      { label: 'Bootstrap', text: 'Responsive grid system and UI components.' },
      { label: 'JavaScript', text: 'Interactive navigation and form behavior.' },
    ],
  },
  {
    id: 'asap-properties',
    category: 'Web site',
    title: 'ASAP Properties',
    thumbnail: `${import.meta.env.BASE_URL}assets/img/portfolio/ASAPProper.png`,
    images: [`${import.meta.env.BASE_URL}assets/img/portfolio/ASAPProper.png`],
    client: 'US Company',
    date: '2023',
    projectUrl: 'https://www.asapproperties.net/',
    heading: 'ASAP Properties — Website Design & Development',
    summary:
      'Designed and developed the web presence for ASAP Properties in Bellevue, Washington, streamlining residential, commercial, and multifamily property management with owner and tenant portals.',
    roleTitle: 'Role',
    roles: [
      { label: 'UI/UX Designer', text: 'Designed an approachable, modern real-estate interface focused on property owners, tenants, and vendors.' },
      { label: 'Front-End Developer', text: 'Built responsive layouts and interactive sections for property services, portal access, and financial calculators.' },
      { label: 'Branding Coordinator', text: 'Maintained consistent typography, color hierarchy, and visual clarity across all service pages.' },
    ],
    stackTitle: 'Technology Stack',
    stack: [
      { label: 'HTML5', text: 'Structured property management and portal pages.' },
      { label: 'CSS3', text: 'Styled responsive cards, forms, and navigation.' },
      { label: 'Bootstrap', text: 'Mobile-first grid and UI components.' },
      { label: 'JavaScript', text: 'Interactive calculators and client-side behavior.' },
    ],
  },
  {
    id: 'invoicehub-360',
    category: 'Web site',
    title: 'Invoice HUB 360',
    thumbnail: `${import.meta.env.BASE_URL}assets/img/portfolio/invoiceHub.png`,
    images: [`${import.meta.env.BASE_URL}assets/img/portfolio/invoiceHub.png`],
    client: 'US Company',
    date: '2026',
    projectUrl: 'https://invoicehub360.com/',
    heading: 'Invoice HUB 360 — React Website Design & Development',
    summary:
      'Designed and built the React-based product website for Invoice HUB 360, a cloud-based invoicing, billing, and expense management platform for businesses, freelancers, and agencies.',
    roleTitle: 'Role',
    roles: [
      { label: 'UI/UX Designer', text: 'Designed a modern, conversion-focused layout highlighting invoicing, OCR automation, tax calculations, and payment tracking.' },
      { label: 'React Front-End Developer', text: 'Built reusable React components, responsive sections, interactive UI states, and cross-device compatibility.' },
      { label: 'Branding & Content Integrator', text: 'Aligned visual hierarchy, feature showcases, and pricing sections with the OfficeHub product suite.' },
    ],
    stackTitle: 'Technology Stack',
    stack: [
      { label: 'React', text: 'Component-based architecture and interactive front-end state management.' },
      { label: 'HTML5', text: 'Semantic structure for product features, pricing, and landing sections.' },
      { label: 'CSS3', text: 'Modern responsive styling, cards, and visual polish.' },
      { label: 'Bootstrap', text: 'Responsive grid system and layout components.' },
      { label: 'JavaScript', text: 'Dynamic UI logic and smooth client-side behavior.' },
    ],
  },
  {
    id: 'invoicehub-360-app',
    category: 'Web application',
    title: 'InvoiceHUB 360',
    thumbnail: `${import.meta.env.BASE_URL}assets/img/portfolio/invoicewebapplication.png`,
    images: [`${import.meta.env.BASE_URL}assets/img/portfolio/invoicewebapplication.png`],
    client: 'US Company',
    date: '2026',
    projectUrl: 'https://invoicehub360.com/',
    heading: 'InvoiceHUB 360 — React Web Application',
    summary:
      'Built the React web application for InvoiceHUB 360, a cloud-based invoicing, billing, estimates, vendor management, and expense tracking platform with OCR automation and Stripe payments.',
    roleTitle: 'Role',
    roles: [
      { label: 'UI/UX Designer', text: 'Designed intuitive dashboards, invoice workflows, estimates, vendor screens, and Light/Dark theme UI.' },
      { label: 'React Front-End Developer', text: 'Built reusable React components, state-driven forms, tables, and responsive layouts across all modules.' },
      { label: 'Product & Integration Support', text: 'Collaborated on Stripe payment flows, OCR document handling, and role-based access views.' },
    ],
    stackTitle: 'Technology Stack',
    stack: [
      { label: 'React', text: 'Component-based front-end architecture and interactive state management.' },
      { label: 'HTML5 & CSS3', text: 'Semantic structure and modern Light/Dark theme styling.' },
      { label: 'JavaScript', text: 'Client-side business logic, calculations, and validations.' },
      { label: 'Bootstrap', text: 'Responsive grid system and UI components.' },
      { label: 'ASP.NET Core', text: 'Backend APIs for invoicing, billing, and tax calculations.' },
      { label: 'SQL Server', text: 'Relational database for invoices, vendors, and audit logs.' },
    ],
  },
];

export const services = [
  {
    icon: 'bi bi-binoculars',
    title: 'User Research',
    description:
      'Conducting research to understand the target users, their needs, behaviors, and pain points. This includes user interviews, surveys, and usability testing',
    delay: 100,
  },
  {
    icon: 'bi bi-easel',
    title: 'Wireframing',
    description:
      'Creating low-fidelity wireframes that outline the structure and layout of the interface. This helps in planning the user flow and information architecture',
    delay: 200,
  },
  {
    icon: 'bi bi-pencil-square',
    title: 'Prototyping',
    description:
      'Developing interactive prototypes that simulate the functionality of the final product. Prototypes can be used for user testing and feedback before development begins',
    delay: 300,
  },
  {
    icon: 'bi bi-palette',
    title: 'Visual Design',
    description:
      'Designing the visual aesthetics of the interface, including color schemes, typography, iconography, and overall style. This ensures a visually appealing and consistent user interface',
    delay: 400,
  },
  {
    icon: 'bi bi-eye',
    title: 'Interaction Design',
    description:
      'Defining how users interact with the interface elements and ensuring usability. This involves designing intuitive navigation, buttons, forms, and other interactive elements',
    delay: 500,
  },
  {
    icon: 'bi bi-people-fill',
    title: 'Usability Testing',
    description:
      'Conducting usability testing sessions to gather feedback from users on the usability and effectiveness of the interface. This helps identify areas for improvement',
    delay: 600,
  },
  {
    icon: 'bi bi-card-checklist',
    title: 'Accessibility Design',
    description:
      'Ensuring the interface is accessible to users with disabilities by following accessibility guidelines and best practices',
    delay: 600,
  },
  {
    icon: 'bi bi-phone',
    title: 'Responsive Design',
    description:
      'Designing interfaces that work seamlessly across different devices and screen sizes, ensuring a consistent user experience',
    delay: 600,
  },
  {
    icon: 'bi bi-grid',
    title: 'Collaboration',
    description:
      'Working closely with developers, product managers, and stakeholders to ensure design concepts are feasible and aligned with project goals',
    delay: 600,
  },
];

export const contactInfo = {
  address: 'Pooram, Velloorkonam kizhuvilam PO Attingal, TVM',
  phone: '+91 8157013741',
  email: 'unnikrishnannair7374@gmail.com',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.026364763124!2d76.81649837572228!3d8.689042394216367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05ea03c05c1bb5%3A0x4839cd5af3bddc89!2sVelloorkonam%20Rd%2C%20Attingal%2C%20Kerala%20695101!5e0!3m2!1sen!2sin!4v1720721050636!5m2!1sen!2sin',
};
