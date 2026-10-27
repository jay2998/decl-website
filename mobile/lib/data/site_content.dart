/// The DECL catalogue, transcribed from the website content.
///
/// This is the single place the app's copy lives. The source of truth is the
/// Next.js site in `../../frontend/pages/`; if you change wording there, change
/// it here too.
library;

import 'models.dart';

/// The sixteen engineering and construction disciplines DECL offers.
///
/// Same set and same order as the website's services accordion: Project
/// Management leads because every other discipline is delivered through it.
const List<Service> kServices = <Service>[
  Service(
    icon: IconKey.projectManagement,
    title: 'Project Management',
    featured: true,
    blurb:
        'Every discipline below is delivered through this one function. '
        'Planning, cost, risk, quality and site coordination are run as a '
        'single schedule by one accountable team, so nothing is lost between '
        'the engineers who design the work and the teams who build it.',
    items: <String>[
      'Project Planning & Scheduling',
      'Budgeting, Cost Control & Value Engineering',
      'Risk Management & Mitigation',
      'Quality Assurance & Quality Control (QA/QC)',
      'Stakeholder & Vendor Management',
    ],
  ),
  Service(
    icon: IconKey.geotechnical,
    title: 'Geotechnical Engineering',
    items: <String>[
      'Soil and Site Investigation',
      'Geotechnical Investigation',
      'Earth Retaining Structures',
      'Deep Foundations',
      'Landslide Analysis & Mitigation',
    ],
  ),
  Service(
    icon: IconKey.structural,
    title: 'Structural Engineering',
    items: <String>[
      'Structural Analysis & Design',
      'High-Rise & Industrial Building Design',
      'Seismic & Earthquake Engineering',
      'Structural Retrofitting & Rehabilitation',
      'Bridge & Infrastructure Design',
    ],
  ),
  Service(
    icon: IconKey.mechanical,
    title: 'Mechanical Engineering',
    items: <String>[
      'HVAC System Design & Maintenance',
      'Plumbing & Piping Systems',
      'Industrial Machinery & Equipment Installation',
      'Fire Fighting & Protection Systems',
      'Energy Efficiency & Audit',
    ],
  ),
  Service(
    icon: IconKey.electrical,
    title: 'Electrical Engineering',
    items: <String>[
      'Power Generation & Distribution Systems',
      'Building Electrical & Lighting Design',
      'High/Low Voltage System Planning',
      'Renewable Energy & Solar Integration',
      'Industrial Automation & Control Systems',
    ],
  ),
  Service(
    icon: IconKey.chemical,
    title: 'Chemical Engineering',
    items: <String>[
      'Process Design & Optimization',
      'Chemical Plant Layout & Engineering',
      'Safety & Risk Assessment (HAZOP)',
      'Material Balance & Flowsheet Calculations',
      'Industrial Effluent Treatment Support',
    ],
  ),
  Service(
    icon: IconKey.agricultural,
    title: 'Agricultural Engineering',
    items: <String>[
      'Irrigation & Drainage System Design',
      'Farm Machinery & Equipment Selection',
      'Precision Farming & Crop Monitoring Systems',
      'Post-Harvest Handling & Storage Facility Design',
      'Soil Conservation Engineering',
    ],
  ),
  Service(
    icon: IconKey.water,
    title: 'Water Resources Engineering',
    items: <String>[
      'Watershed Management & Hydrology',
      'Flood Risk Assessment & Drainage Design',
      'Dam, Reservoir & Canal Engineering',
      'Water Quality & Stormwater Management',
      'Groundwater Exploration & Modeling',
    ],
  ),
  Service(
    icon: IconKey.environmental,
    title: 'Environmental Engineering',
    items: <String>[
      'Environmental Impact Assessment (EIA)',
      'Waste Management Systems (Solid & Liquid)',
      'Air Quality Monitoring & Pollution Control',
      'Wastewater Treatment Plant Design',
      'Sustainability & Green Building Audits',
    ],
  ),
  Service(
    icon: IconKey.architectural,
    title: 'Architectural Design & Engineering',
    items: <String>[
      'Conceptual Architectural Design',
      '2D Layouts & 3D Rendering Visualization',
      'Building Information Modeling (BIM)',
      'Master Planning & Urban Design',
      'Code Compliance & Permitting Documentation',
    ],
  ),
  Service(
    icon: IconKey.engineeringManagement,
    title: 'Engineering Management',
    items: <String>[
      'Resource Allocation & Team Leadership',
      'Technical Standards Compliance',
      'Process Optimization & Workflow Strategy',
      'Contract & Feasibility Assessment',
      'Technology Integration & System Oversight',
    ],
  ),
  Service(
    icon: IconKey.constructionManagement,
    title: 'Construction Management',
    items: <String>[
      'Site Supervision & Safety Management',
      'Subcontractor Coordination',
      'Procurement & Supply Chain Management',
      'Timeline Tracking & Milestones',
      'Commissioning & Handover Operations',
    ],
  ),
  Service(
    icon: IconKey.materials,
    title: 'Building & Construction Material Supply',
    items: <String>[
      'Sourcing High-Grade Structural Materials',
      'Quality Control Testing & Certification',
      'Logistics & Bulk Material Delivery',
      'Concrete, Steel & Aggregates Procurement',
      'Sustainable & Eco-Friendly Material Sourcing',
    ],
  ),
  Service(
    icon: IconKey.horticulture,
    title: 'Horticulture Services',
    items: <String>[
      'Commercial & Residential Landscape Design',
      'Turf, Garden & Nursery Management',
      'Soil Conditioning & Plant Nutrition',
      'Automatic Irrigation System Installation',
      'Urban Greening & Environmental Aesthetics',
    ],
  ),
  Service(
    icon: IconKey.landDevelopment,
    title: 'Area & Land Development',
    items: <String>[
      'Site Feasibility & Land Surveying',
      'Earthworks, Grading & Site Preparation',
      'Roads, Pavements & Drainage Networks',
      'Utility Infrastructure Planning',
      'Commercial & Residential Layout Masterplans',
    ],
  ),
  Service(
    icon: IconKey.tools,
    title: 'Engineering Tools & Mechanics',
    items: <String>[
      'Equipment Calibration & Testing Services',
      'Heavy Machinery Maintenance & Repair',
      'Tooling & Mechanical Component Sourcing',
      'On-Site Technical Machinery Support',
      'Fleet & Equipment Management',
    ],
  ),
];

/// Registrations and accreditations.
const List<Certification> kCertifications = <Certification>[
  Certification(
    name: 'Pakistan Engineering Council',
    description: 'PEC Registered - Category C-4',
  ),
  Certification(
    name: 'Securities & Exchange Commission',
    description: 'SECP Registered - Private Limited',
  ),
  Certification(
    name: 'Federal Board of Revenue',
    description: 'FBR Registered - NTN / Sales Tax',
  ),
];

/// The mission and vision statements, plus the commitment that sits beside
/// them on the website's Mission & Values section.
const List<Pillar> kPillars = <Pillar>[
  Pillar(
    title: 'Our Mission',
    description:
        'To deliver engineering and construction excellence that transforms '
        'communities - combining technical expertise with unwavering '
        'commitment to safety, quality, and client satisfaction.',
    icon: IconKey.target,
  ),
  Pillar(
    title: 'Our Vision',
    description:
        "To be Pakistan's most trusted engineering and construction partner - "
        'setting the standard for infrastructure development, innovation, and '
        'sustainable practices across the region.',
    icon: IconKey.vision,
  ),
  Pillar(
    title: 'Our Commitment',
    description:
        'Uncompromising quality, transparent communication, and a safety-first '
        'culture - ensuring every project is delivered on time, on budget, and '
        'to the highest international standards.',
    icon: IconKey.partnership,
  ),
];

/// The "Why Choose Us" key features from the website's about page.
const List<Pillar> kFeatures = <Pillar>[
  Pillar(
    title: 'Safety First Culture',
    description:
        'Internationally recognized safety protocols and a zero-incident '
        'approach on every project site.',
    icon: IconKey.shield,
  ),
  Pillar(
    title: 'On-Time Delivery',
    description:
        'Proven project management systems ensuring timely completion without '
        'compromising quality or safety.',
    icon: IconKey.clock,
  ),
  Pillar(
    title: 'Sustainable Practices',
    description:
        'Eco-conscious designs integrating renewable energy and green '
        'materials into every framework.',
    icon: IconKey.leaf,
  ),
  Pillar(
    title: 'Cost Efficiency',
    description:
        'Value engineering and structured financing to deliver premium '
        'results within budget constraints.',
    icon: IconKey.value,
  ),
];

/// The company story, from the About page.
const String kAboutIntro =
    'Headquartered in Wapda Town, Lahore, '
    'Developex Engineering & Construction (Private) Limited delivers turnkey '
    'construction, infrastructure development, and professional facility '
    'management across Pakistan. DECL bridges heavy civil engineering with '
    'modern project execution, rigorous safety, and complete client '
    'satisfaction.';

const String kAboutHistory =
    'Founded in 2020 on a commitment to quality and innovation, we have grown '
    'into a trusted partner for government agencies, private developers, and '
    'industrial clients. Our team of experienced engineers, project managers, '
    'and skilled workforce brings world-class standards to every project we '
    'undertake - with the agility and client focus of a modern firm.';
