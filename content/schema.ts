// Admin page forms: which fields can be edited, with labels and help texts.
import { type Section, img, text, area, url, email, strings, list, at } from '@/cms/types'

const td = [text('title', 'Title'), area('desc', 'Description')]
const cta = (p: string) => at(p, [text('title', 'Call to action: first words'), text('highlight', 'Call to action: highlighted words'), area('text', 'Call to action: text')])

export const ITEM_TEMPLATES: Record<string, unknown> = {
  'home.stats': { value: '', label: '' },
  'home.testimonials': { text: '', name: '', role: '' },
  'home.partners': '',
}

export const SECTIONS: Section[] = [
  {
    id: 'site', label: 'Company & contact', page: '/contact',
    intro: 'Company name, phone, email, address and social links. They appear in the menu, footer and contact page.',
    fields: [
      text('site.name', 'Company name'),
      text('site.legalName', 'Legal name', 'Used in the copyright line.'),
      text('site.logoMark', 'Logo: text in the square', 'e.g. 72'),
      text('site.logoName', 'Logo: name'),
      text('site.logoSub', 'Logo: line under the name'),
      email('site.email', 'Email', 'Shown on the site. Form messages are also sent here when email is set up.'),
      text('site.phone', 'Phone'),
      text('site.whatsapp', 'WhatsApp number (optional)', 'With country code, e.g. +237650000000. Adds a WhatsApp button.'),
      text('site.address', 'Address'),
      text('site.addressNote', 'Line under the address'),
      text('site.hours', 'Opening hours'),
      text('site.mapQuery', 'Map location', 'Address or place name to show on the map of the contact page. Leave empty to hide the map.'),
      area('site.footerText', 'Footer description'),
      text('site.footerBadge', 'Footer badge (optional)', 'e.g. a real certification number. Leave empty to hide.'),
      text('site.ctaLabel', 'Main button text'),
      url('site.social.facebook', 'Facebook link', 'Full address starting with https://. Leave empty to hide.'),
      url('site.social.linkedin', 'LinkedIn link'),
      url('site.social.instagram', 'Instagram link'),
      url('site.social.youtube', 'YouTube link'),
      text('site.seoTitle', 'Title in Google'),
      area('site.seoDescription', 'Description in Google'),
      url('site.url', 'Website address'),
    ],
  },
  {
    id: 'home', label: 'Home page', page: '/',
    fields: [
      list('home.slides', 'Banner slides', 'slide', [text('eyebrow', 'Small line'), text('title', 'Title, first line'), text('titleStrong', 'Title, bold line'), area('lead', 'Text'), img('bg', 'Background photo', 'Wide photo, at least 1920 px.'), img('card', 'Small photo on the right')], { titleKey: 'titleStrong' }),
      text('home.slideButton', 'Button on the small photo'),
      list('home.stats', 'Figures strip', 'figure', [text('value', 'Figure', 'e.g. 35+'), text('label', 'Label', 'e.g. Projects completed')], { titleKey: 'label', hint: 'Only real, verifiable figures. Hidden while empty.' }),
      text('home.servicesTag', 'Services: small line'), text('home.servicesTitle', 'Services: title'), area('home.servicesText', 'Services: text'),
      list('home.services', 'Services (photo cards)', 'service', [img('image', 'Photo'), text('name', 'Name'), text('desc', 'Short description')], { titleKey: 'name' }),
      ...at('home.about', [img('image', 'About: photo'), text('badgeValue', 'About: badge big text'), text('badgeLabel', 'About: badge small text'), text('tag', 'About: small line'), text('title', 'About: title'), area('text', 'About: text'), strings('features', 'About: check list', 'point')]),
      text('home.projectsTag', 'Projects: small line'), text('home.projectsTitle', 'Projects: title', 'The projects themselves are in the "Projects" tab; the first five appear here.'),
      text('home.processTag', 'Process: small line'), text('home.processTitle', 'Process: title'),
      list('home.process', 'Process steps', 'step', td),
      text('home.whyTag', '"Why us": small line'), text('home.whyTitle', '"Why us": title'),
      list('home.why', '"Why us" points', 'point', td),
      text('home.testimonialsTitle', 'Testimonials: title'),
      list('home.testimonials', 'Client testimonials', 'testimonial', [area('text', 'Quote'), text('name', 'Name'), text('role', 'Role and company')], { titleKey: 'name', hint: 'Only real quotes, with the client’s permission. Hidden while empty.' }),
      text('home.partnersTitle', 'Partners: title'),
      strings('home.partners', 'Partners', 'partner', 'Only organisations you have really worked with. Hidden while empty.'),
      ...cta('home.cta'),
    ],
  },
  {
    id: 'projects', label: 'Projects', page: '/portfolio',
    intro: 'Your projects, shown on the Portfolio page (with filters by category) and the first five on the home page.',
    fields: [
      list('projects', 'Projects', 'project', [img('image', 'Photo'), text('category', 'Category', 'e.g. Road, Building, Bridge, Infrastructure. Filters are made from these.'), text('name', 'Project name'), area('desc', 'Short description (optional)')], { titleKey: 'name' }),
      img('portfolio.headerImage', 'Portfolio page: top photo'),
      text('portfolio.tag', 'Portfolio page: small line'), text('portfolio.title', 'Portfolio page: title'), area('portfolio.text', 'Portfolio page: text'),
      ...cta('portfolio.cta'),
    ],
  },
  {
    id: 'about', label: 'About page', page: '/about',
    fields: [
      img('about.headerImage', 'Top photo'),
      text('about.storyTag', 'Story: small line'), text('about.storyTitle', 'Story: title'),
      strings('about.story', 'Story: paragraphs', 'paragraph'),
      text('about.whyTag', '"Why us": small line'), text('about.whyTitle', '"Why us": title'), area('about.whyText', '"Why us": text'),
      strings('about.whyPoints', '"Why us": check list', 'point'),
      list('about.grid', 'Photo grid', 'photo', [img('image', 'Photo'), text('tag', 'Small label'), text('title', 'Title')]),
      text('about.valuesTag', 'Values: small line'), text('about.valuesTitle', 'Values: title'),
      img('about.missionImage', 'Mission photo'), area('about.mission', 'Our mission'),
      list('about.values', 'Core values', 'value', td),
      ...cta('about.cta'),
    ],
  },
  {
    id: 'services', label: 'Services page', page: '/services',
    fields: [
      img('services.headerImage', 'Top photo'),
      text('services.introTag', 'Intro: small line'), text('services.introTitle', 'Intro: title'), area('services.introText', 'Intro: text'),
      list('services.trades', 'Trades grid', 'trade', [text('label', 'Name'), text('icon', 'Icon', 'Name of a Tabler icon, e.g. ti-bolt, ti-hammer, ti-droplet (see tabler.io/icons).')], { titleKey: 'label' }),
      list('services.details', 'Main services (with photo)', 'service', [text('label', 'Small label'), text('title', 'Title'), img('image', 'Photo'), area('desc', 'Description'), strings('points', 'Key points', 'point')]),
      text('services.whyTag', '"Why us": small line'), text('services.whyTitle', '"Why us": title'), area('services.whyText', '"Why us": text'), img('services.whyImage', '"Why us": photo'),
      ...cta('services.cta'),
    ],
  },
  {
    id: 'contact', label: 'Contact page', page: '/contact',
    intro: 'The address, phone and email are in "Company & contact".',
    fields: [
      img('contact.headerImage', 'Top photo'),
      text('contact.tag', 'Small line'), text('contact.title', 'Title'), area('contact.text', 'Text'),
      text('contact.emailNote', 'Line under the email'),
      strings('contact.projectTypes', 'Project types in the form', 'project type'),
      area('contact.success', 'Message shown after sending'),
    ],
  },
]
