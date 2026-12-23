// ---------------------------------------------------------------------------
// Default content of the site. Everything here can be changed from the admin
// page (/admin); saved changes are stored in DATA_DIR/content.json and take
// priority. Anything never edited keeps the value below.
// ---------------------------------------------------------------------------
import type { Img } from '@/cms/types'
import { IMG } from '@/lib/images'

const im = (src: string, alt = '', pos = 'center'): Img => ({ src, pos, alt })
type TD = { title: string; desc: string }

export const DEFAULT_CONTENT = {
  site: {
    name: '72dev-BTP',
    legalName: '72dev-BTP SARL',
    logoMark: '72',
    logoName: '72dev-btp',
    logoSub: 'Construction & Engineering',
    footerText: 'Construction, infrastructure and engineering services across Cameroon and West Africa. Building since 2021.',
    email: 'info@72dev-btp.com',
    phone: '+237 650 000 000',
    whatsapp: '',
    address: 'Yaoundé, Cameroon',
    addressNote: 'West & Central Africa operations',
    hours: 'Mon — Sat, 8am to 6pm',
    mapQuery: 'Yaoundé, Cameroon',
    footerBadge: '',
    ctaLabel: 'Get a Quote',
    url: 'https://72dev-btp.com',
    seoTitle: '72dev-BTP | Construction & Engineering — Cameroon',
    seoDescription: 'Construction, infrastructure and engineering services across Cameroon and West Africa. Turnkey delivery of roads, bridges, buildings and public works since 2021.',
    social: { facebook: '', linkedin: '', instagram: '', youtube: '' },
  },

  home: {
    slides: [
      { bg: im(IMG.slide1Bg), card: im(IMG.slide1Card, 'Construction site'), eyebrow: 'Construction since 2021', title: 'We Build', titleStrong: 'What Others Dream', lead: 'We handle each project with the same level of excellence and dedication — construction across Cameroon and West Africa.' },
      { bg: im(IMG.slide2Bg), card: im(IMG.slide2Card, 'Road works'), eyebrow: 'Infrastructure Specialists', title: 'Building Africa', titleStrong: 'One Project at a Time', lead: 'Durable roads, bridges and civil works engineered for Africa’s terrain — connecting communities and boosting trade.' },
      { bg: im(IMG.slide3Bg), card: im(IMG.slide3Card, 'Finished building'), eyebrow: 'Turnkey Delivery', title: 'From Design', titleStrong: 'to Handover', lead: 'Turnkey delivery from concept to completion, on time and on budget, with quality checked at every stage.' },
    ],
    slideButton: 'Request Our Brochure',
    stats: [] as { value: string; label: string }[],
    servicesTag: 'What We Build',
    servicesTitle: 'Our Core Services',
    servicesText: 'Construction solutions across every sector in Cameroon and West Africa.',
    services: [
      { image: im(IMG.building, 'Building construction'), name: 'Building Construction', desc: 'Residential and commercial buildings' },
      { image: im(IMG.road, 'Road construction'), name: 'Road Construction', desc: 'Durable roads and civil works' },
      { image: im(IMG.bridge, 'Bridge construction'), name: 'Bridge Construction', desc: 'Spanning rivers and valleys' },
      { image: im(IMG.infra, 'Infrastructure works'), name: 'Infrastructure', desc: 'Water, power and public works' },
      { image: im(IMG.designQuality, 'Architectural design'), name: 'Design Quality', desc: 'Functional, striking architecture' },
      { image: im(IMG.site, 'Construction site'), name: 'Turnkey Delivery', desc: 'From concept to full handover' },
    ],
    about: {
      image: im(IMG.site, '72dev-BTP team at work'),
      badgeValue: '2021',
      badgeLabel: 'Building in Cameroon since',
      tag: 'Who We Are',
      title: 'Architects of Progress in Africa.',
      text: 'Founded in 2021, 72dev-BTP has grown from a small team of passionate engineers into a construction company for buildings, public works and infrastructure — delivering turnkey projects that connect people, boost trade and promote sustainability.',
      features: ['Clear quotes and regular progress reports', 'On-time and on-budget delivery', 'Local teams and suppliers', 'Eco-friendly, turnkey approach'],
    },
    projectsTag: 'Our Work',
    projectsTitle: 'Featured Projects',
    processTag: 'How We Work',
    processTitle: 'From Concept to Completion',
    process: [
      { title: 'Consultation', desc: 'Free site visit and needs assessment' },
      { title: 'Design', desc: 'Architectural plans and engineering' },
      { title: 'Build', desc: 'Precision construction on schedule' },
      { title: 'Handover', desc: 'Final inspection and warranty' },
    ] as TD[],
    whyTag: 'Why Choose Us',
    whyTitle: 'Built Different. Built Better.',
    why: [
      { title: 'Turnkey Delivery', desc: 'Complete projects from design to handover, on time and on budget — nothing left to chance.' },
      { title: 'Eco-Friendly', desc: 'Sustainable builds using green materials to protect Africa’s environment for generations.' },
      { title: 'High-End Materials', desc: 'Durable materials chosen for harsh African climates.' },
      { title: 'Engineering Know-How', desc: 'Engineers and site managers who plan carefully and check quality at every stage.' },
    ] as TD[],
    testimonialsTitle: 'What Our Clients Say',
    testimonials: [] as { text: string; name: string; role: string }[],
    partnersTitle: 'Our Partners',
    partners: [] as string[],
    cta: { title: 'Ready to Build', highlight: 'Your Vision?', text: 'Free site consultation and a detailed quote from our team. No obligation whatsoever.' },
  },

  projects: [
    { image: im(IMG.building, 'Commercial building'), category: 'Building', name: 'Commercial Buildings', desc: '' },
    { image: im(IMG.road, 'Highway'), category: 'Road', name: 'Highways and Roads', desc: '' },
    { image: im(IMG.bridge, 'Bridge'), category: 'Bridge', name: 'Bridges and Crossings', desc: '' },
    { image: im(IMG.highrise, 'Urban development'), category: 'Building', name: 'Urban Development', desc: '' },
    { image: im(IMG.villa, 'Residential villa'), category: 'Building', name: 'Residential Villas', desc: '' },
    { image: im(IMG.cityscape, 'City'), category: 'Infrastructure', name: 'Public Works', desc: '' },
    { image: im(IMG.infra, 'Infrastructure'), category: 'Infrastructure', name: 'Water and Power Networks', desc: '' },
    { image: im(IMG.roadwork, 'Rural road'), category: 'Road', name: 'Rural Road Networks', desc: '' },
  ],

  about: {
    headerImage: im(IMG.site),
    storyTag: 'Our Story',
    storyTitle: 'Architects of Progress in Africa',
    story: [
      'At 72dev-BTP, we are more than a construction company. Founded in 2021 with a vision to tackle the continent’s infrastructure challenges, we have grown from a small team of passionate engineers into a company working on buildings, public works and infrastructure, specialising in projects that connect people, boost trade and promote sustainability.',
      'From our base in Cameroon, we deliver turnkey projects for public and private clients.',
    ],
    whyTag: 'Why 72dev-BTP',
    whyTitle: 'Building Excellence Across Africa',
    whyText: '72dev-BTP brings engineering know-how and careful site management to every project, in road, bridge and building construction.',
    whyPoints: ['Experience across African markets', 'Commitment to sustainability and local job creation', 'Transparent pricing and reporting', 'Road, bridge and building construction under one roof'],
    grid: [
      { image: im(IMG.designQuality), tag: 'Solutions', title: 'Turnkey Delivery' },
      { image: im(IMG.site), tag: 'Concept', title: 'Quality Design' },
      { image: im(IMG.road), tag: 'Production', title: 'High-End Materials' },
      { image: im(IMG.cityscape), tag: 'Concept', title: 'High Comfort' },
    ],
    valuesTag: 'What Drives Us',
    valuesTitle: 'Mission & Values',
    missionImage: im(IMG.infra, '72dev-BTP mission'),
    mission: 'To provide quality construction services that drive Africa’s sustainable development, using durable materials and sound engineering on every project.',
    values: [
      { title: 'Innovation', desc: 'Modern methods for efficient, eco-friendly builds.' },
      { title: 'Sustainability', desc: 'Green practices that minimise environmental impact.' },
      { title: 'Community Focus', desc: 'Local hiring and partnerships that empower African communities.' },
      { title: 'Integrity', desc: 'Transparent processes on every single project.' },
      { title: 'Excellence', desc: 'High standards of quality and safety on every site.' },
    ] as TD[],
    cta: { title: 'Speak to an', highlight: 'Expert', text: 'Our team is ready to assist with your construction project.' },
  },

  services: {
    headerImage: im(IMG.road),
    introTag: 'Full-Service',
    introTitle: 'Every Detail of Your Project, Handled',
    introText: '72dev-BTP combines international standards with local expertise. We specialise in turnkey delivery — every service handled from initial consultation to final handover.',
    trades: [
      { label: 'Project Design', icon: 'ti-bulb' },
      { label: 'Development', icon: 'ti-building-skyscraper' },
      { label: 'Contractor Services', icon: 'ti-clipboard-list' },
      { label: 'Interior Painting', icon: 'ti-paint' },
      { label: 'Electrical', icon: 'ti-bolt' },
      { label: 'Plumbing', icon: 'ti-droplet' },
      { label: 'Carpentry', icon: 'ti-tool' },
      { label: 'Flooring', icon: 'ti-layout-grid' },
      { label: 'Renovations', icon: 'ti-hammer' },
    ],
    details: [
      { label: 'Design', title: 'Road Construction', image: im(IMG.road, 'Road construction'), desc: 'We build and maintain durable roads that connect communities and boost trade across Africa. From highways to rural paths, our projects use weather-resistant materials.', points: ['Enhanced mobility for businesses and residents', 'Sustainable techniques that minimise erosion', 'Turnkey service including surveying, paving and signage'] },
      { label: 'Engineering', title: 'Bridge Construction', image: im(IMG.bridge, 'Bridge construction'), desc: 'Safe, efficient bridges that span rivers, valleys and urban divides, built to last.', points: ['Improved trade routes and emergency access', 'Eco-friendly designs that blend with landscapes', 'Designed to safety and load-bearing standards'] },
      { label: 'Production', title: 'Building Construction', image: im(IMG.building, 'Building construction'), desc: 'From residential homes to commercial complexes, we construct modern buildings with a focus on quality, comfort and sustainability.', points: ['Finishes that withstand heat and humidity', 'Energy-efficient features that reduce long-term costs', 'Turnkey management for hassle-free completion'] },
      { label: 'Delivery', title: 'Infrastructure Development', image: im(IMG.infra, 'Infrastructure'), desc: 'Comprehensive services for large-scale infrastructure like water systems, power grids and public works — from feasibility to implementation.', points: ['Scalable solutions for government and private sectors', 'Local sourcing to support African economies', 'Documented processes for reliability and compliance'] },
    ],
    whyTag: 'The 72dev Difference',
    whyTitle: 'Why Choose Our Services?',
    whyText: 'With 72dev-BTP, you are not just getting construction services — you are investing in Africa’s future. Our eco-friendly approach and commitment to quality ensure projects that deliver real, lasting value.',
    whyImage: im(IMG.infra, 'Infrastructure works'),
    cta: { title: 'Ready to', highlight: 'Get Started?', text: 'Fill out our form for a personalised service plan built around your project.' },
  },

  portfolio: {
    headerImage: im(IMG.site),
    tag: 'Selected Work',
    title: 'Projects Across Africa',
    text: 'Highways, bridges, buildings and large-scale infrastructure engineered for Africa’s terrain and climate.',
    cta: { title: 'Have a', highlight: 'Project in Mind?', text: 'Let our team bring your vision to life, on time and on budget.' },
  },

  contact: {
    headerImage: im(IMG.infra),
    tag: 'Get in Touch',
    title: 'Let’s Build Together',
    text: 'Reach out for a free consultation. Our team replies within 24 hours to help plan your construction project.',
    emailNote: 'We reply within 24 hours',
    projectTypes: ['Road Construction', 'Bridge Construction', 'Building Construction', 'Infrastructure Development', 'Renovation'],
    success: 'Message sent! We will be in touch within 24 hours.',
  },
}

export type Content = typeof DEFAULT_CONTENT
