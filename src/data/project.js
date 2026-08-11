import abLaptop from '../project/Achivement Board/ab-laptop.png'
import abTablet from '../project/Achivement Board/ab-tablet.png'
import abMobile from '../project/Achivement Board/ab-mobile.png'
import abHover from '../project/Achivement Board/ab.png'
import abVideo from '../project/Achivement Board/ab-video.mp4'

import fdtLaptop from '../project/Food Tracker/fdt-laptop.png'
import fdtTablet from '../project/Food Tracker/fdt-tablet.png'
import fdtMobile from '../project/Food Tracker/fdt-mobile.png'
import ftHover from '../project/Food Tracker/ft.png'
import fdtVideo from '../project/Food Tracker/fb-video.mp4'

import misLaptop from '../project/MIS Calendar/mis-laptop.png'
import misTablet from '../project/MIS Calendar/mis-tablet.png'
import misMobile from '../project/MIS Calendar/mis-mobile.png'
import mcHover from '../project/MIS Calendar/mc.png'
import misVideo from '../project/MIS Calendar/mis-video.mp4'
import misVideoWebm from '../project/MIS Calendar/mis-video.webm'

import frmwrkLaptop from '../project/Framework/frmwrk-laptop.png'
import frmwrkTablet from '../project/Framework/frmwrk-tablet.png'
import frmwrkMobile from '../project/Framework/frmwrk-mobile.png'
import frameworkHover from '../project/Framework/framework.png'
import frmwrkVideo from '../project/Framework/frmwk.mp4'

import iwmsLaptop from '../project/IWMS 2.0/iwms-laptop.png'
import iwmsTablet from '../project/IWMS 2.0/iwms-tablet.png'
import iwmsMobile from '../project/IWMS 2.0/iwms-mobile.png'
import iwmsHover from '../project/IWMS 2.0/iwms2.0.png'
import iwmsVideo from '../project/IWMS 2.0/iwms.mp4'

import altLaptop from '../project/Altgage/Altgage-laptop.png'
import altTablet from '../project/Altgage/Altgage-tablet.png'
import altMobile from '../project/Altgage/Altgage-mobile.png'
import altHover from '../project/Altgage/Altgage.png'
import altVideo from '../project/Altgage/Altgage-v.webm'

import cinLaptop from '../project/cinemato/cinemato-laptop.png'
import cinTablet from '../project/cinemato/cinemato-tablet.png'
import cinMobile from '../project/cinemato/cinemato-mobile.png'
import cinHover from '../project/cinemato/cinemato.png'
import cinVideo from '../project/cinemato/cinemato-v.webm'

import jiangLaptop from '../project/Jiangnan/jiangnan-laptop.png'
import jiangTablet from '../project/Jiangnan/jiangnan-tablet.png'
import jiangMobile from '../project/Jiangnan/jiangnan-mobile.png'
import jiangHover from '../project/Jiangnan/jiangnan hotpot.png'
import jiangVideo from '../project/Jiangnan/jiangnan.webm'

import micLaptop from '../project/Micdropagency/mic-laptop.png'
import micTablet from '../project/Micdropagency/mic-tablet.png'
import micMobile from '../project/Micdropagency/mic-mobile.png'
import micHover from '../project/Micdropagency/micdropagency-i.png'
import micVideo from '../project/Micdropagency/micdropagency.webm'

import olmLaptop from '../project/olm/olm-laptop.png'
import olmTablet from '../project/olm/olm-tablet.png'
import olmMobile from '../project/olm/olm-mobile.png'
import olmHover from '../project/olm/olm.png'
import olmVideo from '../project/olm/olm.webm'

const graphicModules = import.meta.glob('../project/GraphicDesign/*.{jpg,jpeg,JPG,png,webp}', {
  eager: true,
  import: 'default',
})

function titleFromGraphicPath(path, index) {
  const file = path.split('/').pop().replace(/\.[^.]+$/, '')
  const cleaned = file
    .replace(/^FB_IMG_\d+/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (!cleaned) return `Artwork ${String(index + 1).padStart(2, '0')}`
  return cleaned.replace(/\b\w/g, (c) => c.toUpperCase())
}

export const GRAPHIC_DESIGNS = Object.entries(graphicModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], index) => ({
    id: `gd-${index + 1}`,
    title: titleFromGraphicPath(path, index),
    src,
  }))

export const PROJECTS = [
  {
    n: '01',
    slug: 'achievement-board',
    name: 'Achievement Board',
    loc: 'Philippines',
    type: 'Design & Development',
    team: 4,
    year: '2023',
    category: 'development',
    featured: true,
    c1: '#1C1A28',
    c2: '#0E0C18',
    client: 'Achievement Board',
    credits: ['Design: Dixon Carnacete', 'Development: Dixon Carnacete'],
    overview:
      "Achievement Board System is a platform designed to track and manage user achievements based on their responses to a predefined set of questions. It provides a simple and user-friendly interface that enables administrators to create and manage questions, assign point values to each question, and monitor users' progress and achievement status in real time.",
    liveUrl: null,
    hasCaseStudy: true,
    thumb: abHover,
    hoverTone: 'dark',
    hero: { type: 'video', src: abVideo, poster: abLaptop },
    screens: [
      { label: 'Desktop', device: 'laptop', src: abLaptop },
      { label: 'Tablet', device: 'tablet', src: abTablet },
      { label: 'Mobile', device: 'mobile', src: abMobile },
    ],
    achievements: [
      'Delivered a responsive admin dashboard across desktop, tablet, and mobile.',
      'Built gamified achievement flows with milestone tracking and live progress stats.',
      'Designed performance charts for brand results, pass rates, and team activity.',
    ],
  },
  {
    n: '02',
    slug: 'food-tracker',
    name: 'Food Tracker',
    loc: 'Philippines',
    type: 'Design & Development',
    team: 2,
    year: '2023',
    category: 'development',
    featured: true,
    c1: '#1A2820',
    c2: '#0C1812',
    client: 'Food Tracker',
    credits: ['Design: Dixon Carnacete', 'Development: Dixon Carnacete'],
    overview:
      'A daily food logging app focused on speed and clarity log meals in seconds, review macros at a glance, and browse history with a calm, distraction-free interface.',
    liveUrl: null,
    hasCaseStudy: true,
    thumb: ftHover,
    hoverTone: 'dark',
    hero: { type: 'video', src: fdtVideo, poster: fdtLaptop },
    screens: [
      { label: 'Desktop', device: 'laptop', src: fdtLaptop },
      { label: 'Tablet', device: 'tablet', src: fdtTablet },
      { label: 'Mobile', device: 'mobile', src: fdtMobile },
    ],
    achievements: [
      'Shipped a QR pantry scanning system with fast daily food logging.',
      'Built analytics for weekly scans, departments, and most-used items.',
      'Developed a dark, mobile-first interface optimized for quick on-the-go use.',
    ],
  },
  {
    n: '03',
    slug: 'mis-calendar',
    name: 'MIS Calendar',
    loc: 'Philippines',
    type: 'Design & Development',
    team: 4,
    year: '2023',
    category: 'development',
    featured: true,
    c1: '#141C28',
    c2: '#080E18',
    client: 'MIS Calendar',
    credits: ['Design: Dixon Carnacete', 'Development: Dixon Carnacete'],
    overview:
      'MIS Calendar 2.0 is a Maintenance Scheduling System that helps organizations plan, schedule, and track maintenance activities. It enables users to manage maintenance tasks, allocate resources efficiently, and monitor progress, improving operational efficiency while reducing equipment downtime.',
    liveUrl: null,
    hasCaseStudy: true,
    thumb: mcHover,
    hoverTone: 'light',
    hero: { type: 'video', src: misVideo, srcWebm: misVideoWebm, poster: misLaptop, noBg: true },
    screens: [
      { label: 'Desktop', device: 'laptop', src: misLaptop },
      { label: 'Tablet', device: 'tablet', src: misTablet },
      { label: 'Mobile', device: 'mobile', src: misMobile },
    ],
    achievements: [
      'Designed a modular calendar for events, maintenance, and team activities.',
      'Delivered responsive scheduling views for both desk and field use.',
    ],
  },
  {
    n: '04',
    slug: 'framework',
    name: 'Framework',
    loc: 'Philippines',
    type: 'Design & Development',
    team: 4,
    year: '2024',
    category: 'development',
    featured: true,
    c1: '#1E1A28',
    c2: '#100E18',
    client: 'Framework',
    credits: ['Design: Dixon Carnacete', 'Development: Dixon Carnacete'],
    overview:
      'Framework System is built as a modular architecture, with distinct components that work cohesively to manage account and group data. It acts as a centralized hub for all synchronized information and provides a secure and scalable environment.',
    liveUrl: null,
    hasCaseStudy: true,
    thumb: frameworkHover,
    hoverTone: 'light',
    hero: { type: 'video', src: frmwrkVideo, poster: frmwrkLaptop },
    screens: [
      { label: 'Desktop', device: 'laptop', src: frmwrkLaptop },
      { label: 'Tablet', device: 'tablet', src: frmwrkTablet },
      { label: 'Mobile', device: 'mobile', src: frmwrkMobile },
    ],
    achievements: [
      'Built an enterprise admin dashboard for users, roles, and permissions.',
      'Designed API usage monitoring and recent activity tracking views.',
      'Delivered responsive layouts for desktop, tablet, and mobile admins.',
    ],
  },
  {
    n: '05',
    slug: 'iwms-2',
    name: 'IWMS 2.0',
    loc: 'Philippines',
    type: 'Design & Development',
    team: 5,
    year: '2024',
    category: 'development',
    featured: true,
    c1: '#141C2A',
    c2: '#080C14',
    client: 'IWMS 2.0',
    credits: ['Design: Dixon Carnacete', 'Development: Dixon Carnacete'],
    overview:
      'Internal Workflow Management System (IWMS) is a platform for configuring request templates, approval workflows, and dynamic forms. It helps organizations streamline, automate, and manage internal business processes efficiently at scale.',
    liveUrl: null,
    hasCaseStudy: true,
    thumb: iwmsHover,
    hoverTone: 'light',
    hero: { type: 'video', src: iwmsVideo, poster: iwmsLaptop },
    screens: [
      { label: 'Desktop', device: 'laptop', src: iwmsLaptop },
      { label: 'Tablet', device: 'tablet', src: iwmsTablet },
      { label: 'Mobile', device: 'mobile', src: iwmsMobile },
    ],
    achievements: [
      'Designed workflow configuration with SLA tracking and status management.',
      'Built request template and dynamic form setup for internal teams.',
      'Shipped responsive views for approvals, support, and administration.',
    ],
  },
  {
    n: '06',
    slug: 'altgage',
    name: 'Altgage',
    loc: 'Philippines',
    type: 'Development',
    team: 2,
    personal: true,
    year: '2021',
    category: 'development',
    featured: false,
    hidden: true,
    c1: '#1A2420',
    c2: '#0E1612',
    client: 'Altgage',
    credits: ['Development: Dixon Carnacete'],
    overview:
      'Altgage is a modern lending experience focused on clarity and conversion, helping homebuyers explore rates, understand options, and move forward with confidence through a clean, approachable interface.',
    liveUrl: 'https://www.altgage.com/',
    hasCaseStudy: true,
    thumb: altHover,
    hoverTone: 'light',
    hero: { type: 'video', srcWebm: altVideo, poster: altLaptop },
    screens: [
      { label: 'Desktop', device: 'laptop', src: altLaptop },
      { label: 'Tablet', device: 'tablet', src: altTablet },
      { label: 'Mobile', device: 'mobile', src: altMobile },
    ],
    achievements: [
      'Added new loan type and rate exploration features for homebuyers and homeowners.',
      'Built calculator tools and apply flows to help users compare options faster.',
      'Extended site features for realtor workflows and clearer rate access points.',
    ],
  },
  {
    n: '07',
    slug: 'cinemato',
    name: 'Cinemato',
    loc: 'Philippines',
    type: 'Development',
    team: 2,
    personal: true,
    year: '2022',
    category: 'development',
    featured: false,
    hidden: true,
    c1: '#1C1418',
    c2: '#100A0E',
    client: 'Cinemato',
    credits: ['Design: Dixon Carnacete', 'Development: Dixon Carnacete'],
    overview:
      'Cinemato is a cinematic content experience designed for browsing, discovering, and engaging with media, pairing bold visuals with a focused, immersive interface.',
    liveUrl: 'https://cinemato.nl/',
    hasCaseStudy: true,
    thumb: cinHover,
    hoverTone: 'dark',
    hero: { type: 'video', srcWebm: cinVideo, poster: cinLaptop },
    screens: [
      { label: 'Desktop', device: 'laptop', src: cinLaptop },
      { label: 'Tablet', device: 'tablet', src: cinTablet },
      { label: 'Mobile', device: 'mobile', src: cinMobile },
    ],
    achievements: [
      'Added new project showcase and case study features for client work.',
      'Built content sections to highlight video and animation project types.',
      'Extended site features for browsing and presenting creative portfolios.',
    ],
  },
  {
    n: '06',
    slug: 'jiangnan',
    name: 'Jiangnan Hotpot',
    loc: 'Philippines',
    type: 'Development',
    team: 1,
    personal: true,
    year: '2020',
    category: 'development',
    featured: false,
    c1: '#241410',
    c2: '#140A08',
    client: 'Jiangnan',
    credits: ['Design: Dixon Carnacete', 'Development: Dixon Carnacete', 'Shopify'],
    overview:
      'Jiangnan Hotpot is a brand-forward digital experience that captures the warmth and energy of dining out, from menu discovery to promotions and location storytelling.',
    liveUrl: 'https://jiangnanhotpot.com/',
    hasCaseStudy: true,
    thumb: jiangHover,
    hoverTone: 'dark',
    hero: { type: 'video', srcWebm: jiangVideo, poster: jiangLaptop },
    screens: [
      { label: 'Desktop', device: 'laptop', src: jiangLaptop },
      { label: 'Tablet', device: 'tablet', src: jiangTablet },
      { label: 'Mobile', device: 'mobile', src: jiangMobile },
    ],
    achievements: [
      'Designed a brand-led restaurant experience with strong food storytelling.',
      'Built responsive pages for promotions, menus, and location highlights.',
      'Crafted a warm visual system aligned with the dining brand.',
    ],
  },
  {
    n: '09',
    slug: 'micdrop-agency',
    name: 'Micdrop Agency',
    loc: 'Philippines',
    type: 'Design & Development',
    year: '2025',
    category: 'development',
    featured: false,
    hidden: true,
    c1: '#181820',
    c2: '#0C0C14',
    client: 'Micdrop Agency',
    credits: ['Design: Dixon Carnacete', 'Development: Dixon Carnacete'],
    overview:
      'Micdrop Agency is a bold digital presence for a creative agency, built to showcase work, personality, and services with sharp hierarchy and confident motion-ready layout.',
    liveUrl: null,
    hasCaseStudy: true,
    thumb: micHover,
    hoverTone: 'dark',
    hero: { type: 'video', srcWebm: micVideo, poster: micLaptop },
    screens: [
      { label: 'Desktop', device: 'laptop', src: micLaptop },
      { label: 'Tablet', device: 'tablet', src: micTablet },
      { label: 'Mobile', device: 'mobile', src: micMobile },
    ],
    achievements: [
      'Designed a high-impact agency site with clear service storytelling.',
      'Built responsive layouts that keep portfolio work front and center.',
      'Established a bold, modern visual system for a creative brand.',
    ],
  },
  {
    n: '07',
    slug: 'olm',
    name: 'OLM',
    loc: 'Philippines',
    type: 'Design & Development',
    team: 1,
    personal: true,
    year: '2025',
    category: 'development',
    featured: false,
    c1: '#14181C',
    c2: '#0A0E12',
    client: 'OLM',
    credits: ['Design: Dixon Carnacete', 'Development: Dixon Carnacete'],
    overview:
      'OLM International is a Philippine recruitment agency connecting Filipino workers with employers abroad. The site presents the agency’s services, destinations, and trust-focused experience for applicants and partners seeking overseas placement.',
    liveUrl: 'https://olmintljobplacementcorp.com/',
    hasCaseStudy: true,
    thumb: olmHover,
    hoverTone: 'light',
    hero: { type: 'video', srcWebm: olmVideo, poster: olmLaptop },
    screens: [
      { label: 'Desktop', device: 'laptop', src: olmLaptop },
      { label: 'Tablet', device: 'tablet', src: olmTablet },
      { label: 'Mobile', device: 'mobile', src: olmMobile },
    ],
    achievements: [
      'Designed a clean product interface with strong information hierarchy.',
      'Built responsive layouts for desktop, tablet, and mobile.',
      'Focused on clarity and trust through spacing and typography.',
    ],
  },
]

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured && !p.hidden)

export const DEVELOPMENT_PROJECTS = PROJECTS.filter(
  (p) => p.category === 'development' && !p.hidden
)

export const WORK_CATEGORIES = [
  { id: 'development', label: 'Development Project' },
  { id: 'graphic-design', label: 'Design Project' },
]

export function getProjectBySlug(slug) {
  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project || project.hidden) return undefined
  return project
}

export function getNextProject(slug) {
  const list = DEVELOPMENT_PROJECTS.filter((p) => p.hasCaseStudy)
  const index = list.findIndex((p) => p.slug === slug)
  if (index === -1) return list[0]
  return list[(index + 1) % list.length]
}
