import {BANNER_IMAGES} from '../config/banners.ts';
import type {FaqEntry} from './types.ts';

export interface SolarBenefitItem {
  number: string;
  title: string;
  availability: 'Core Workflow' | 'Configurable / Custom Scope';
  summary: string;
  highlights: string[];
}

export interface SolarCustomCapabilityItem {
  number: string;
  title: string;
  detail: string;
}

export interface SolarSegmentItem {
  title: string;
  focus: string;
  detail: string;
}

export interface SolarWhyChooseItem {
  title: string;
  detail: string;
}

export interface SolarProcessStepItem {
  step: string;
  title: string;
  detail: string;
}

export const SOLAR_ERP_PAGE_HERO = {
  eyebrow: 'Solar ERP & Solar EPC Platform · Klyia Technology',
  h1: 'Complete Solar ERP Software for Solar EPC Businesses',
  subheading:
    'Manage your complete solar business from enquiry to installation, project execution, inventory, team management and payments — all in one integrated platform.',
  availabilityNote:
    'Explore the live demo portal to review core project, lead, and operational workflows. Additional modules, custom approval stages, and integrations are configured around your exact business scope.',
  image: BANNER_IMAGES.solarErpDashboard,
  imageAlt:
    'Klyia Solar ERP software dashboard showing solar EPC project tracking, inventory controls, and operational metrics',
  supportingImages: [
    {
      src: BANNER_IMAGES.solarRooftopInstallation,
      alt: 'Solar EPC installation team working on rooftop photovoltaic panels coordinated with Solar ERP',
      caption: 'Residential & Rooftop EPC Tracking',
    },
    {
      src: BANNER_IMAGES.solarCiInfrastructure,
      alt: 'Commercial and industrial solar power plant installation managed through project milestones',
      caption: 'Commercial & Industrial (C&I) Execution',
    },
    {
      src: BANNER_IMAGES.solarMonitoringMaintenance,
      alt: 'Solar engineer inspecting commercial inverters for preventive service and AMC tracking',
      caption: 'Post-Installation AMC & Service Logs',
    },
  ],
};

export const SOLAR_ERP_BENEFITS: SolarBenefitItem[] = [
  {
    number: '01',
    title: 'Centralized Business Management',
    availability: 'Core Workflow',
    summary:
      'Replace disconnected spreadsheets, chat threads, and manual registers with one shared workspace connecting sales enquiries, site execution, teams, and management oversight.',
    highlights: [
      'Single database record for every solar customer & project site',
      'Live status visibility without chasing multiple staff updates',
    ],
  },
  {
    number: '02',
    title: 'Lead & Customer Management',
    availability: 'Core Workflow',
    summary:
      'Capture residential and C&I solar enquiries, log electricity load details, schedule timely follow-ups, and track proposals cleanly through conversion.',
    highlights: [
      'Structured follow-up queues & lead ownership tracking',
      'Clear enquiry-to-project handover without lost customer notes',
    ],
  },
  {
    number: '03',
    title: 'Project Management',
    availability: 'Core Workflow',
    summary:
      'Track every kW installation stage—from initial site feasibility and documentation milestones to structure mounting, wiring, commissioning, and handover.',
    highlights: [
      'Stage-wise project milestones across active solar sites',
      'Spot stalled approvals or documentation gaps early',
    ],
  },
  {
    number: '04',
    title: 'Team & Employee Management',
    availability: 'Core Workflow',
    summary:
      'Coordinate sales executives, survey engineers, installation crews, and office coordinators with clear task assignments and role-scoped visibility.',
    highlights: [
      'Department-based access permissions per user role',
      'Accountability over assigned surveys, tasks & site checks',
    ],
  },
  {
    number: '05',
    title: 'Inventory Management',
    availability: 'Configurable / Custom Scope',
    summary:
      'Track warehouse stock balances across solar panels, inverters, batteries, mounting structures, and BOS consumables—configured around how your store operates.',
    highlights: [
      'Stock inward, project allocation & balance tracking',
      'Optional module/inverter serial-number logging per customer site',
    ],
  },
  {
    number: '06',
    title: 'Purchase & Vendor Management',
    availability: 'Configurable / Custom Scope',
    summary:
      'Coordinate supplier orders, material receipts against project requirements, and pending vendor commitments without over-ordering or shortages.',
    highlights: [
      'Vendor purchase records linked to project material demand',
      'Clear tracking of ordered, received & balance quantities',
    ],
  },
  {
    number: '07',
    title: 'Installation & Work Tracking',
    availability: 'Core Workflow',
    summary:
      'Give office managers clear visibility over on-site execution milestones, inspection notes, commissioning status, and post-handover service logs.',
    highlights: [
      'Structured installation milestone checklists per site',
      'Coordinated site completion & service handoff records',
    ],
  },
  {
    number: '08',
    title: 'Payment & Financial Tracking',
    availability: 'Configurable / Custom Scope',
    summary:
      'Monitor customer advance schedules, stage-based milestone receipts, project expenses, and pending receivables alongside your billing workflow.',
    highlights: [
      'Customer payment stage logs & pending balance overview',
      'Track project expenses & billing formats matched to your rules',
    ],
  },
  {
    number: '09',
    title: 'Reports & Business Insights',
    availability: 'Core Workflow',
    summary:
      'Review active pipelines, completed kW capacity, pending project stages, stock status, and collections through clean operational summaries.',
    highlights: [
      'Management-ready visibility into pipeline & project status',
      'Custom reporting layouts tailored during implementation',
    ],
  },
  {
    number: '10',
    title: 'Improved Efficiency',
    availability: 'Core Workflow',
    summary:
      'Eliminate duplicate manual data entry between sales, procurement, site teams, and accounts so your staff handles more projects with less friction.',
    highlights: [
      'Reduced operational errors & missed customer follow-ups',
      'Repeatable standardized processes ready for multi-city growth',
    ],
  },
];

export const SOLAR_ERP_CUSTOM_SERVICES: SolarCustomCapabilityItem[] = [
  {
    number: '01',
    title: 'Custom Dashboards & Reports',
    detail:
      'Owner KPI views, district-wise capacity summaries, pending DISCOM/subsidy trackers, and exportable operational reports built around the numbers you review daily.',
  },
  {
    number: '02',
    title: 'Custom Workflows & Project Stages',
    detail:
      'Configure residential PM Surya Ghar templates, commercial C&I multi-phase stages, and custom approval checkpoints matching your exact EPC SOP.',
  },
  {
    number: '03',
    title: 'Additional Fields & Screens',
    detail:
      'Add sanctioned load fields, roof type parameters, consumer numbers, bank/loan tracking tabs, or specialized site survey checklists seamlessly.',
  },
  {
    number: '04',
    title: 'Custom Quotation & Invoice Formats',
    detail:
      'Generate branded solar kW proposals, payback sheets, delivery challans, and GST tax invoices structured to match your company templates.',
  },
  {
    number: '05',
    title: 'Custom Business Rules & Calculations',
    detail:
      'Implement company-specific margin formulas, BOS estimation ratios, commission structures, and payment milestone percentage triggers.',
  },
  {
    number: '06',
    title: 'Custom Inventory & Warehouse Logic',
    detail:
      'Configure multi-godown transfers, project material kitting, panel/inverter serial number mapping, and minimum reorder triggers.',
  },
  {
    number: '07',
    title: 'Role-Based User Access & Permissions',
    detail:
      'Separate views and action rights across directors, sales reps, site surveyors, storekeepers, accountants, and field installers.',
  },
  {
    number: '08',
    title: 'Integration with Existing Systems',
    detail:
      'Connect cleanly with websites, official WhatsApp Business APIs, or existing accounting workflows where supported via standard APIs or exports.',
  },
  {
    number: '09',
    title: 'New Custom Modules Tailored to Business Needs',
    detail:
      'Build dedicated AMC & service ticketing, dealer/partner portals, or technician attendance workflows inside the same Solar ERP platform.',
  },
  {
    number: '10',
    title: 'Modifying or Enhancing Existing ERP Software',
    detail:
      'Already running an internal tool or existing ERP codebase? Our engineers can review feasibility and implement required UI, workflow, or reporting upgrades.',
  },
  {
    number: '11',
    title: 'Data Migration from Spreadsheets or Legacy Software',
    detail:
      'Assisted cleaning and import of customer records, active project trackers, SKU masters, and opening balances subject to source data compatibility and scope.',
  },
];

export const SOLAR_LEGACY_ERP_ASSESSMENT = {
  heading: 'Already using another Solar ERP?',
  summary:
    'Many growing Solar EPC companies come to us while struggling with rigid subscriptions, disconnected spreadsheets, or legacy software their team has outgrown. Klyia Technology can assess your existing workflows, evaluate whether modifying your current setup or migrating to a tailored Klyia Solar ERP makes better commercial sense, and plan a structured transition—subject to technical compatibility and agreed project scope.',
  points: [
    'Technical evaluation of existing exports, spreadsheets, or software workflows',
    'Clear recommendation on modifying existing tooling vs structured migration',
    'Preservation of active customer, project, and inventory history where feasible',
  ],
};

export const SOLAR_TARGET_SEGMENTS: SolarSegmentItem[] = [
  {
    title: 'Solar EPC Companies',
    focus: 'End-to-End Execution',
    detail: 'Coordinate sales pipelines, engineering surveys, procurement, installation milestones, and billing under unified control.',
  },
  {
    title: 'Rooftop Solar Installers',
    focus: 'High-Volume Site Coordination',
    detail: 'Keep residential and small-business rooftop jobs moving cleanly through survey, approvals, mounting, and net metering.',
  },
  {
    title: 'Commercial & Industrial (C&I) Solar Installers',
    focus: 'Multi-Phase Project Governance',
    detail: 'Manage larger BOQs, vendor schedules, milestone collections, and structured documentation across commercial plants.',
  },
  {
    title: 'Residential Solar Businesses',
    focus: 'Subsidy & Customer Transparency',
    detail: 'Track consumer applications, stage progress, customer communications, and post-installation service obligations cleanly.',
  },
  {
    title: 'Solar Distributors & Dealers',
    focus: 'Stock & Order Coordination',
    detail: 'Organize panel, inverter, battery, and BOS inventories, dealer orders, and dispatch records.',
  },
  {
    title: 'Solar Project Management Companies',
    focus: 'Multi-Site Visibility',
    detail: 'Monitor field teams, site status updates, vendor tasks, and project expenses across concurrent installations.',
  },
  {
    title: 'Growing Renewable Energy Businesses',
    focus: 'Scalable Operations',
    detail: 'Move off fragile spreadsheets onto structured ERP workflows designed to support multi-city or multi-branch expansion.',
  },
];

export const SOLAR_WHY_CHOOSE_KLYIA: SolarWhyChooseItem[] = [
  {
    title: 'Custom Workflow-Based Development',
    detail:
      'We shape the ERP around how your sales, survey, store, installation, and finance teams work on the ground—rather than forcing manual workarounds.',
  },
  {
    title: 'Solar ERP Implementation & Customization',
    detail:
      'Start with proven Solar EPC foundations and add custom fields, stages, reports, inventory rules, or branding tailored to your company.',
  },
  {
    title: 'Website + Solar ERP Integration',
    detail:
      'Connect your solar company website directly into your Solar ERP lead pipeline so enquiries, electricity bill details, and kW requests flow in automatically.',
  },
  {
    title: 'Ongoing Support & Future Enhancements',
    detail:
      'Structured onboarding, user training, maintenance, and roadmap enhancements delivered under transparent, agreed support plans.',
  },
  {
    title: 'Clean, Scalable Architecture',
    detail:
      'Built on modern web technologies with relational SQL data structures so you can expand users, warehouses, and branches reliably.',
  },
  {
    title: 'Single Partner for Web, ERP, Automation & SEO',
    detail:
      'Klyia Technology unites Solar EPC software, high-speed websites, Local SEO/GEO visibility, and official WhatsApp workflow automation under one team.',
  },
];

export const SOLAR_DEVELOPMENT_PROCESS: SolarProcessStepItem[] = [
  {
    step: '01',
    title: 'Business Requirement Discussion',
    detail:
      'Review your solar sales model (residential, C&I, or both), current spreadsheets or tools, team structure, and operational bottlenecks.',
  },
  {
    step: '02',
    title: 'Workflow & Module Planning',
    detail:
      'Define project stages, user roles, standard vs custom modules, reporting outputs, and data import or integration requirements clearly.',
  },
  {
    step: '03',
    title: 'ERP Configuration or Custom Development',
    detail:
      'Configure core Solar ERP workflows and engineer required customizations—custom screens, quotation templates, inventory rules, or API hooks.',
  },
  {
    step: '04',
    title: 'Testing & Review',
    detail:
      'Validate every stage, calculation, permission boundary, and report using your real sample projects and team feedback before launch.',
  },
  {
    step: '05',
    title: 'Deployment & User Training',
    detail:
      'Deploy the platform securely, import verified opening records if scoped, and walk your sales, field, and office staff through daily workflows.',
  },
  {
    step: '06',
    title: 'Support & Future Enhancements',
    detail:
      'Provide reliable post-launch technical assistance and roll out additional modules or workflow improvements as your business scales.',
  },
];

export const SOLAR_PRICING_FACTORS: string[] = [
  'Number of active team users & department role permissions',
  'Active monthly solar project volume & multi-branch requirements',
  'Core standard workflows vs specialized custom modules',
  'Workflow, quotation format, GST billing & report customizations',
  'Legacy data migration & third-party API / WhatsApp integrations',
  'Hosting setup & ongoing technical support plan preferences',
];

export const SOLAR_ERP_PAGE_FAQS: FaqEntry[] = [
  {
    question: 'What is Solar ERP Software?',
    answer:
      'Solar ERP software is an integrated business management platform built specifically for Solar EPC companies and installers to coordinate customer leads, site surveys, project stages, team tasks, material inventory, payments, and operational reporting from one centralized system.',
  },
  {
    question: 'Who needs a Solar ERP system?',
    answer:
      'Residential rooftop solar installers, commercial and industrial (C&I) Solar EPC firms, solar distributors, and growing renewable energy businesses that have outgrown scattered spreadsheets and manual follow-ups need a Solar ERP system to maintain clear visibility across projects.',
  },
  {
    question: 'Can Klyia Solar ERP be customized for our business workflow?',
    answer:
      'Yes. Beyond standard Solar ERP workflows, Klyia Technology can customize project stages, fields, quotation/invoice layouts, business calculations, inventory rules, reports, role permissions, and new modules around your exact commercial requirements.',
  },
  {
    question: 'Can I check a live demo before choosing Solar ERP?',
    answer:
      'Yes. You can explore the live demo portal at https://solar.klyiatechnology.com/login or contact our team to walk through workflows and discuss tailored customization options for your business.',
  },
  {
    question: 'Can you modify or customize existing Solar ERP software?',
    answer:
      'Yes—subject to technical review and access scope, Klyia Technology can evaluate existing software workflows or data exports to either implement enhancements or help transition cleanly to a customized Solar ERP setup.',
  },
  {
    question: 'Does Solar ERP support inventory and project tracking?',
    answer:
      'Yes. Project tracking covers core EPC milestones from enquiry and survey through installation and handover, while inventory management tracks solar modules, inverters, structures, and materials—with custom serial mapping and vendor PO workflows configured as scoped.',
  },
  {
    question: 'Can different team members have separate roles and permissions?',
    answer:
      'Yes. Role-based access controls allow you to separate screens, data visibility, and editing rights cleanly across management, sales executives, site engineers, storekeepers, installation teams, and accounts.',
  },
];
