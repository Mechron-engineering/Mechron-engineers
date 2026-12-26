export interface ServiceItem {
  id: string;
  division:
    | "Mechanical & Piping"
    | "Oil & Gas & Fabrication"
    | "Design, CAD & BIM"
    | "HVAC, BMS & Commissioning";
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface IndustrySector {
  id: string;
  name: string;
  category: "Industrial & Energy" | "Built Environment";
  summary: string;
  engineeringFocus: string[];
  image: string;
  imageAlt: string;
}

export const contactPlaceholders = {
  email: "info@mechronengineers.com",
  phone: "+91 98914 46181",
  phoneHref: "tel:+919891446181",
  address: "Office Address Placeholder — City, Country",
  hours: "Monday – Friday, 08:30 – 17:30",
};

export const capabilityPillarsStrip = [
  {
    title: "Mechanical & Piping",
    subtitle: "System design, layouts & routing",
  },
  {
    title: "Oil & Gas & Fabrication",
    subtitle: "Industrial works & site execution",
  },
  {
    title: "Engineering Design & BIM",
    subtitle: "2D drafting, MEP BIM & Scan-to-BIM",
  },
  {
    title: "HVAC & BMS Commissioning",
    subtitle: "Loads, controls & T&C support",
  },
];

export const serviceCategoriesOverview = [
  {
    id: "mechanical-engineering",
    title: "Mechanical Engineering",
    description:
      "Mechanical system design, equipment engineering, layout development, technical drawings, and installation support.",
    image: "/images/service-mechanical.webp",
    imageAlt: "Industrial mechanical pump and hydraulic assembly",
    href: "/services#mechanical-engineering",
    colSpan: "md:col-span-8",
    rowSpan: "md:row-span-1",
  },
  {
    id: "oil-gas-engineering",
    title: "Oil & Gas Engineering",
    description:
      "Oil & gas engineering design, piping coordination, fabrication engineering, and industrial site execution support.",
    image: "/images/service-oil-gas.webp",
    imageAlt: "Petroleum refinery process towers and industrial pipework",
    href: "/services#oil-gas-engineering",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-2",
  },
  {
    id: "fabrication-industrial",
    title: "Fabrication & Industrial Works",
    description:
      "Mechanical fabrication, structural and equipment assemblies, fabrication drawing support, and site installation coordination.",
    image: "/images/service-fabrication.webp",
    imageAlt: "Industrial steel welding and mechanical fabrication works",
    href: "/services#fabrication-industrial",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
  },
  {
    id: "engineering-design-drafting",
    title: "Engineering Design & 2D Drafting",
    description:
      "Engineering calculations, equipment layouts, shop drawings, working drawings, as-built packages, and drawing revisions.",
    image: "/images/service-design.webp",
    imageAlt: "Engineer developing CAD layouts and technical calculations",
    href: "/services#engineering-design",
    colSpan: "md:col-span-4",
    rowSpan: "md:row-span-1",
  },
  {
    id: "bim-scan-to-bim",
    title: "BIM Design & Scan-to-BIM",
    description:
      "Mechanical and MEP BIM coordination alongside point-cloud existing-condition and as-built digital modelling.",
    image: "/images/service-bim.webp",
    imageAlt: "3D Building Information Modelling and laser scanning coordination",
    href: "/services#bim-design",
    colSpan: "md:col-span-6",
    rowSpan: "md:row-span-1",
  },
  {
    id: "hvac-piping-bms",
    title: "HVAC, Piping & BMS Commissioning",
    description:
      "Load calculations, ventilation, smoke extraction, piping routing, BMS controls integration, and testing & commissioning support.",
    image: "/images/service-hvac.webp",
    imageAlt: "Industrial chiller plant and HVAC mechanical equipment",
    href: "/services#hvac-building-services",
    colSpan: "md:col-span-6",
    rowSpan: "md:row-span-1",
  },
];

export const allServices: ServiceItem[] = [
  {
    id: "mechanical-engineering",
    division: "Mechanical & Piping",
    title: "Mechanical Engineering",
    shortTitle: "Mechanical Engineering",
    summary:
      "Comprehensive mechanical engineering works from concept layouts and equipment sizing through technical documentation and installation support.",
    description:
      "We deliver practical mechanical engineering solutions tailored to industrial facilities, process plants, and building infrastructure. Our team bridges design intent with constructability so equipment layouts, technical drawings, and installation requirements align cleanly on site.",
    deliverables: [
      "Mechanical engineering works",
      "Mechanical system design",
      "Mechanical layouts",
      "Equipment-related engineering",
      "Technical drawings",
      "Mechanical installation support",
      "Engineering documentation",
    ],
    image: "/images/service-mechanical.webp",
    imageAlt: "Industrial mechanical pump and hydraulic assembly",
  },
  {
    id: "oil-gas-engineering",
    division: "Oil & Gas & Fabrication",
    title: "Oil & Gas Engineering",
    shortTitle: "Oil & Gas Engineering",
    summary:
      "Targeted engineering design, piping coordination, fabrication support, and field execution assistance for oil & gas and energy operations.",
    description:
      "Mechron Engineers supports upstream, midstream, and downstream industrial requirements with disciplined mechanical and piping engineering. We provide coordinated documentation, fabrication-ready packages, and responsive site execution support.",
    deliverables: [
      "Oil & gas engineering design",
      "Mechanical engineering support",
      "Piping design and coordination",
      "Industrial project support",
      "Fabrication-related engineering",
      "Technical documentation",
      "Site execution support",
    ],
    image: "/images/service-oil-gas.webp",
    imageAlt: "Petroleum refinery towers and process piping",
  },
  {
    id: "fabrication-industrial",
    division: "Oil & Gas & Fabrication",
    title: "Fabrication & Industrial Works",
    shortTitle: "Fabrication & Industrial",
    summary:
      "Practical mechanical fabrication, shop drawing support, assembly coordination, and industrial site works.",
    description:
      "We connect fabrication detailing with on-site mechanical assembly and installation. By coordinating fabrication drawings, tolerances, and sequence planning early, we help reduce rework and maintain schedule reliability across industrial works.",
    deliverables: [
      "Fabrication services",
      "Mechanical fabrication",
      "Industrial fabrication-related works",
      "Fabrication drawing support",
      "Mechanical assemblies",
      "Installation coordination",
      "Project-related industrial works",
    ],
    image: "/images/service-fabrication.webp",
    imageAlt: "Industrial metal welding and fabrication workshop",
  },
  {
    id: "engineering-design",
    division: "Design, CAD & BIM",
    title: "Engineering Design",
    shortTitle: "Engineering Design",
    summary:
      "Structured mechanical design development, engineering calculations, equipment layouts, and multidisciplinary technical coordination.",
    description:
      "Our engineering design workflow establishes clear calculation bases, coordinated equipment arrangements, and complete technical packages ready for procurement, fabrication, or construction review.",
    deliverables: [
      "Mechanical design",
      "Engineering calculations",
      "Technical layouts",
      "Equipment layouts",
      "Design development",
      "Engineering documentation",
      "Technical coordination",
    ],
    image: "/images/service-design.webp",
    imageAlt: "Engineer working on mechanical design and CAD monitors",
  },
  {
    id: "bim-design",
    division: "Design, CAD & BIM",
    title: "BIM Design",
    shortTitle: "BIM Design",
    summary:
      "Coordinated Mechanical and MEP Building Information Modelling for clash-free installation and structured asset documentation.",
    description:
      "We develop coordinated 3D BIM models for mechanical and building service systems, enabling spatial verification, multidisciplinary clash resolution, and accurate quantity and drawing extraction prior to site mobilization.",
    deliverables: [
      "Building Information Modelling",
      "Mechanical BIM",
      "MEP BIM",
      "Model development",
      "Model coordination",
      "BIM documentation",
    ],
    image: "/images/service-bim.webp",
    imageAlt: "3D Building Information Modelling coordination",
  },
  {
    id: "scan-to-bim",
    division: "Design, CAD & BIM",
    title: "Scan-to-BIM",
    shortTitle: "Scan-to-BIM",
    summary:
      "Point-cloud-based existing-condition and as-built BIM modelling for brownfield industrial facilities, plant upgrades, and renovations.",
    description:
      "When reliable documentation of an existing facility is unavailable, we convert laser scan point-cloud datasets into structured as-built BIM models—giving project teams an accurate digital baseline for tie-ins, retrofits, and spatial coordination.",
    deliverables: [
      "Existing-condition modelling",
      "Point-cloud-based modelling",
      "As-built BIM modelling",
      "Digital model development",
      "Model coordination",
    ],
    image: "/images/service-scan-bim.webp",
    imageAlt: "3D laser scanner capturing existing facility geometry",
  },
  {
    id: "2d-drafting",
    division: "Design, CAD & BIM",
    title: "2D Drafting",
    shortTitle: "2D Drafting",
    summary:
      "Detailed mechanical, HVAC, and piping drafting from shop and working drawings through redline revisions and final as-built records.",
    description:
      "Clear, accurate 2D technical drawings remain essential on every site. We produce disciplined shop drawings, working layouts, sections, details, and as-built drawing sets that contractors and fabrication teams can execute directly.",
    deliverables: [
      "2D engineering drawings",
      "Mechanical drafting",
      "HVAC layouts",
      "Piping layouts",
      "Shop drawings",
      "Working drawings",
      "As-built drawings",
      "Technical drawing revisions",
    ],
    image: "/images/service-drafting.webp",
    imageAlt: "Technical engineering blueprint with scale ruler",
  },
  {
    id: "hvac-building-services",
    division: "HVAC, BMS & Commissioning",
    title: "HVAC & Building Services",
    shortTitle: "HVAC & Building Services",
    summary:
      "Load calculations, ventilation, smoke extraction, pressurisation, ducting, and chilled/condenser piping design and drafting.",
    description:
      "We engineer dependable thermal, air-distribution, and life-safety ventilation systems for commercial, healthcare, hospitality, residential, and industrial facilities—integrating calculation rigour with coordinated duct and piping layouts.",
    deliverables: [
      "Heating and cooling load calculations",
      "Ventilation",
      "Pressurisation",
      "Smoke extraction",
      "Ducting layouts",
      "HVAC piping layouts",
      "HVAC design and drafting",
      "Technical coordination",
    ],
    image: "/images/service-hvac.webp",
    imageAlt: "Commercial and industrial chiller and HVAC installation",
  },
  {
    id: "piping-engineering",
    division: "Mechanical & Piping",
    title: "Piping Engineering",
    shortTitle: "Piping Engineering",
    summary:
      "Process and utility piping layouts, routing, technical drawings, mechanical support coordination, and testing assistance.",
    description:
      "From plant utility headers to industrial process lines, our piping engineering services cover routing optimization, support coordination, isometric and layout drafting, installation oversight, and pre-commissioning checks.",
    deliverables: [
      "Piping layouts",
      "Piping routing",
      "Technical drawings",
      "Mechanical piping support",
      "Installation coordination",
      "Testing and commissioning support",
    ],
    image: "/images/service-piping.webp",
    imageAlt: "Industrial piping network and process valves",
  },
  {
    id: "bms-commissioning",
    division: "HVAC, BMS & Commissioning",
    title: "BMS & Commissioning",
    shortTitle: "BMS & Commissioning",
    summary:
      "Building Management Systems integration coordination, HVAC controls documentation, equipment monitoring specs, and commissioning support.",
    description:
      "Modern mechanical plant rooms rely on coordinated controls to operate safely and efficiently. We bridge mechanical equipment schedules, BMS point lists, control sequences, and site testing & commissioning support.",
    deliverables: [
      "Building Management Systems",
      "HVAC controls coordination",
      "BMS documentation",
      "Equipment monitoring requirements",
      "System integration coordination",
      "Testing and commissioning support",
    ],
    image: "/images/service-bms.webp",
    imageAlt: "Industrial control room and system monitoring consoles",
  },
];

export const industriesServed: IndustrySector[] = [
  {
    id: "oil-gas",
    name: "Oil & Gas",
    category: "Industrial & Energy",
    summary:
      "Mechanical engineering, piping routing, fabrication drawing support, and field execution coordination for energy facilities.",
    engineeringFocus: [
      "Piping layouts & tie-in coordination",
      "Mechanical equipment & skid support",
      "Fabrication & as-built documentation",
    ],
    image: "/images/industry-oil-gas.webp",
    imageAlt: "Oil and gas processing plant infrastructure",
  },
  {
    id: "petrochemical",
    name: "Petrochemical",
    category: "Industrial & Energy",
    summary:
      "Process piping coordination, Scan-to-BIM brownfield modelling, and mechanical engineering support for plant upgrades.",
    engineeringFocus: [
      "Point-cloud Scan-to-BIM for existing units",
      "Process & utility piping drafting",
      "Fabrication & installation packages",
    ],
    image: "/images/industry-petrochemical.webp",
    imageAlt: "Petrochemical plant towers and process piping",
  },
  {
    id: "industrial-manufacturing",
    name: "Industrial Manufacturing",
    category: "Industrial & Energy",
    summary:
      "Plant mechanical layouts, utility piping, ventilation, fabrication works, and equipment installation coordination.",
    engineeringFocus: [
      "Process utility & compressed air piping",
      "Industrial ventilation & exhaust systems",
      "Custom steel & mechanical assemblies",
    ],
    image: "/images/industry-manufacturing.webp",
    imageAlt: "Industrial manufacturing facility and machinery floor",
  },
  {
    id: "infrastructure",
    name: "Infrastructure",
    category: "Industrial & Energy",
    summary:
      "Mechanical works, pumping and utility systems, BIM coordination, and technical drafting for civil and utility infrastructure.",
    engineeringFocus: [
      "MEP & utility BIM coordination",
      "Mechanical plant & pump station layouts",
      "Working & as-built drawing deliverables",
    ],
    image: "/images/industry-infrastructure.webp",
    imageAlt: "Large-scale civil bridge and transport infrastructure",
  },
  {
    id: "commercial-buildings",
    name: "Commercial Buildings",
    category: "Built Environment",
    summary:
      "HVAC design, thermal load calculations, MEP BIM, smoke extraction, and BMS controls coordination for office and mixed-use assets.",
    engineeringFocus: [
      "Chilled water & air-side HVAC engineering",
      "Staircase pressurisation & smoke control",
      "BMS point scheduling & commissioning support",
    ],
    image: "/images/industry-commercial.webp",
    imageAlt: "Modern commercial office building facade",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    category: "Built Environment",
    summary:
      "Precision ventilation, pressure-regime coordination, HVAC piping, and clash-free MEP BIM for clinical and hospital buildings.",
    engineeringFocus: [
      "Ventilation & room pressurisation layouts",
      "High-reliability HVAC & plant coordination",
      "Detailed shop drawings & commissioning checks",
    ],
    image: "/images/industry-healthcare.webp",
    imageAlt: "Contemporary hospital and healthcare facility exterior",
  },
  {
    id: "hospitality",
    name: "Hospitality",
    category: "Built Environment",
    summary:
      "Energy-conscious HVAC systems, domestic/plant piping, acoustic-conscious duct routing, and BMS integration for hotels and resorts.",
    engineeringFocus: [
      "Cooling load & fresh air system sizing",
      "Plant room BIM & service routing",
      "Controls integration & testing support",
    ],
    image: "/images/industry-hospitality.webp",
    imageAlt: "Modern hotel and hospitality architecture",
  },
  {
    id: "residential-developments",
    name: "Residential Developments",
    category: "Built Environment",
    summary:
      "Standardized MEP BIM, 2D working and shop drawings, ventilation layouts, and building services coordination for multi-unit housing.",
    engineeringFocus: [
      "HVAC & ventilation apartment layouts",
      "Riser & basement car-park ventilation",
      "Construction & as-built drawing sets",
    ],
    image: "/images/industry-residential.webp",
    imageAlt: "Modern multi-storey residential apartment development",
  },
];

export const whyMechronPoints = [
  {
    number: "01",
    title: "Technical Engineering Approach",
    description:
      "Every deliverable begins with sound engineering fundamentals—verifying calculations, equipment parameters, and code alignment before drafting or fabrication begins.",
  },
  {
    number: "02",
    title: "Mechanical & Multidisciplinary Capabilities",
    description:
      "From core mechanical and piping works to HVAC, BIM, Scan-to-BIM, and BMS coordination, multiple interrelated disciplines are handled under one cohesive workflow.",
  },
  {
    number: "03",
    title: "Design & Execution Coordination",
    description:
      "We bridge the common gap between design drawings and site construction, ensuring shop drawings, fabrication details, and installation sequencing stay aligned.",
  },
  {
    number: "04",
    title: "Flexible Project Support",
    description:
      "Whether engaged for targeted 2D drafting packages, dedicated BIM modelling, engineering design development, or site execution support, our scope adapts to project needs.",
  },
  {
    number: "05",
    title: "Practical Problem-Solving",
    description:
      "Our engineering decisions are grounded in field constructability, spatial constraints, maintenance access, and realistic installation methods rather than purely theoretical models.",
  },
  {
    number: "06",
    title: "Technical Documentation",
    description:
      "We maintain clean revision control across calculation sheets, equipment schedules, shop drawings, BIM deliverables, BMS documentation, and final as-built records.",
  },
  {
    number: "07",
    title: "Project-Specific Resource Planning",
    description:
      "Engineering, drafting, and coordination resources are structured around each project's specific deliverables, technical complexity, and milestone schedule.",
  },
];

export const portfolioFrameworkScopes = [
  {
    sector: "Oil & Gas & Industrial Piping",
    title: "Process & Utility Piping Engineering Package",
    scopeSummary:
      "Structured framework covering piping routing, isometric & layout drafting, support engineering, fabrication drawing release, and site installation support.",
    deliverables: [
      "Piping Layouts & Isometrics",
      "Fabrication Drawing Support",
      "As-Built Documentation",
    ],
  },
  {
    sector: "Industrial & Brownfield Scan-to-BIM",
    title: "Existing-Condition Laser Scan to MEP BIM Model",
    scopeSummary:
      "Structured delivery model for converting site point-cloud scans into coordinated 3D mechanical and piping BIM models for plant upgrades and tie-ins.",
    deliverables: [
      "Point-Cloud Processing",
      "As-Built Mechanical BIM",
      "Clash Coordination Report",
    ],
  },
  {
    sector: "Building Services & HVAC",
    title: "HVAC Design, Shop Drawings & BMS Coordination",
    scopeSummary:
      "End-to-end building services engineering workflow spanning cooling load calculations, ducting & chilled water layouts, BMS integration, and commissioning support.",
    deliverables: [
      "Load & Ventilation Calculations",
      "2D Shop & Working Drawings",
      "BMS & Commissioning Support",
    ],
  },
];

export const engineeringFaqs = [
  {
    question: "What core engineering services does Mechron Engineers provide?",
    answer:
      "Mechron Engineers provides Mechanical Engineering, Oil & Gas Engineering, Fabrication & Industrial Works, Engineering Design, BIM Design, Scan-to-BIM, 2D Drafting, HVAC & Building Services, Piping Engineering, and BMS & Commissioning support across industrial and built-environment projects.",
  },
  {
    question:
      "Does Mechron Engineers deliver both MEP BIM Design and Scan-to-BIM modelling?",
    answer:
      "Yes. Mechron Engineers develops coordinated 3D Mechanical and MEP BIM models for clash resolution and documentation, alongside Scan-to-BIM services that convert laser scan point-cloud data into accurate existing-condition and as-built digital models.",
  },
  {
    question:
      "What 2D CAD drafting and technical drawing packages do you prepare?",
    answer:
      "Our 2D drafting scope covers mechanical drafting, HVAC ducting and piping layouts, process and utility piping drawings, fabrication drawing support, shop drawings, working drawings, as-built drawings, and ongoing technical drawing revisions.",
  },
  {
    question:
      "How does Mechron Engineers support HVAC, Building Services, and BMS Commissioning?",
    answer:
      "We carry out heating and cooling load calculations, ventilation, staircase and zone pressurisation, smoke extraction layouts, ducting and HVAC piping design, Building Management Systems (BMS) controls and equipment monitoring coordination, and testing & commissioning support.",
  },
  {
    question:
      "How does Mechron Engineers support Oil & Gas, Piping, and Fabrication projects?",
    answer:
      "For oil & gas and industrial facilities, we provide mechanical engineering support, piping routing and layout drawings, mechanical piping support coordination, fabrication drawing support, mechanical assembly coordination, technical documentation, and site execution support.",
  },
  {
    question: "Which industries and sectors does Mechron Engineers serve?",
    answer:
      "Mechron Engineers serves Oil & Gas, Petrochemical, Industrial Manufacturing, Infrastructure, Commercial Buildings, Healthcare, Hospitality, and Residential Developments.",
  },
  {
    question: "How can clients contact Mechron Engineers for a project enquiry?",
    answer:
      "You can reach Mechron Engineers directly by phone at +91 98914 46181, by email at info@mechronengineers.com, or by submitting project requirements, location details, and optional drawings or BOQ references via the Contact Us page.",
  },
];

export const teamPriorExperience = [
  {
    domain: "Oil & Gas & Petrochemical Facilities",
    roleContext: "Individual Team Prior Experience",
    summary:
      "Mechanical and piping engineers on our team bring prior career experience supporting industrial piping layouts, equipment installation coordination, and technical documentation in oil, gas, and process environments.",
    typicalTasks: [
      "Piping routing and tie-in drawing preparation",
      "Mechanical equipment layout and support detailing",
      "Site inspection and as-built redline updates",
    ],
  },
  {
    domain: "Industrial Fabrication & Mechanical Assemblies",
    roleContext: "Individual Team Prior Experience",
    summary:
      "Practical workshop and site coordination background covering structural/mechanical fabrication detailing, material take-offs, and field assembly alignment.",
    typicalTasks: [
      "Shop fabrication drawings and assembly sequences",
      "Dimensional verification and fit-up coordination",
      "Mechanical installation and contractor interface",
    ],
  },
  {
    domain: "MEP BIM, Scan-to-BIM & 2D CAD Documentation",
    roleContext: "Individual Team Prior Experience",
    summary:
      "Hands-on digital engineering background delivering coordinated Revit MEP models, point-cloud-to-BIM conversions, and multi-revision CAD packages.",
    typicalTasks: [
      "Point-cloud to BIM existing-condition modelling",
      "Multidisciplinary MEP clash detection and resolution",
      "Working, shop, and as-built drawing production",
    ],
  },
  {
    domain: "HVAC, Building Services & BMS Commissioning",
    roleContext: "Individual Team Prior Experience",
    summary:
      "Prior building-services experience across commercial, healthcare, hospitality, and residential developments covering thermal loads, smoke extraction, and controls integration.",
    typicalTasks: [
      "Heating, cooling, and ventilation load calculations",
      "Pressurisation and smoke extraction system layouts",
      "BMS point coordination and testing & commissioning support",
    ],
  },
];
