// Centralized site copy, derived from the official RMS brochure (NCAI / ISD).
import {
  FiMap,
  FiTruck,
  FiTrendingUp,
  FiAlertTriangle,
  FiCpu,
  FiVideo,
  FiDatabase,
  FiMonitor,
  FiActivity,
  FiShield,
  FiZap,
  FiLayers,
} from 'react-icons/fi';
import type { IconType } from 'react-icons';

export const SITE = {
  name: 'RMS',
  fullName: 'Road Management System',
  tagline: 'A Smart Traffic Solution',
  developer: 'National Center of Artificial Intelligence (NCAI)',
  distributor: 'Intelligent Systems Design (ISD)',
  year: 2023,
  email: 'gk502@uetpeshawar.edu.pk',
  phone: '+92-91-9222104',
  address: 'NCAI, UET Peshawar',
  description:
    'The National Center of Artificial Intelligence (NCAI) has developed a state-of-the-art solution to control traffic congestion with the concept of digitalizing the transportation system with almost no human supervision.',
  whyChoose:
    'RMS functions on real-time cameras to provide useful insights on account of Artificial Intelligence Algorithms, enabling the end user to have traffic statistics and integrate with traffic signals for adaptive control using AI.',
};

export interface Feature {
  icon: IconType;
  title: string;
  description: string;
}

// The four core product features from the brochure.
export const FEATURES: Feature[] = [
  {
    icon: FiMap,
    title: 'Real-time road status on map',
    description:
      'See live road conditions across the network on an interactive map — congestion, flow, and incidents at a glance.',
  },
  {
    icon: FiTruck,
    title: 'Real-time car counting & classification',
    description:
      'AI counts and classifies every vehicle — cars, bikes, buses, trucks — by direction, continuously and automatically.',
  },
  {
    icon: FiTrendingUp,
    title: 'Predicting traffic patterns',
    description:
      'Machine-learning models forecast congestion before it happens so operators can act proactively.',
  },
  {
    icon: FiAlertTriangle,
    title: 'Road jam & block detection',
    description:
      'Automatic detection of stalled traffic, jams, and blockages — surfaced instantly to the control room.',
  },
];

// Extended capabilities for the Features page.
export const CAPABILITIES: Feature[] = [
  ...FEATURES,
  {
    icon: FiCpu,
    title: 'Adaptive signal control',
    description:
      'Integrate directly with traffic signals to reallocate green time toward demand using live AI insight.',
  },
  {
    icon: FiActivity,
    title: 'Live traffic statistics',
    description:
      'Per-lane, per-direction counts and density metrics, updated in real time on the analysis dashboard.',
  },
  {
    icon: FiShield,
    title: 'Minimal human supervision',
    description:
      'Designed to run autonomously, reducing the operational burden on control-room staff.',
  },
  {
    icon: FiLayers,
    title: 'Scalable architecture',
    description:
      'From a single junction to a city-wide network using standard IP cameras — no proprietary hardware per pole.',
  },
];

export interface ArchStep {
  icon: IconType;
  title: string;
  description: string;
}

// System architecture flow from the brochure.
export const ARCHITECTURE: ArchStep[] = [
  { icon: FiVideo, title: 'Real-Time Traffic', description: 'Roadside cameras capture live traffic at every approach.' },
  { icon: FiActivity, title: 'Vehicle Detection', description: 'AI detects each vehicle frame-by-frame in real time.' },
  { icon: FiLayers, title: 'Vehicle Classification', description: 'Vehicles are classified by type and direction of travel.' },
  { icon: FiDatabase, title: 'AI Server & Database', description: 'Data is sent to the AI server and stored for analysis.' },
  { icon: FiMonitor, title: 'Analysis Dashboard', description: 'Live statistics and trends are visualized for operators.' },
  { icon: FiZap, title: 'Control Room', description: 'Operators monitor and act — or let RMS control signals automatically.' },
];

export interface Solution {
  title: string;
  outcome: string;
  points: string[];
}

export const SOLUTIONS: Solution[] = [
  {
    title: 'Smart Intersections',
    outcome: 'Reduce wait times and emissions',
    points: [
      'Adaptive signal timing driven by live vehicle counts',
      'Per-approach demand balancing',
      'Auditable, data-driven decisions',
    ],
  },
  {
    title: 'Corridor Monitoring',
    outcome: 'End-to-end visibility',
    points: [
      'Real-time road status on an interactive map',
      'Congestion prediction across the corridor',
      'Early jam & blockage alerts',
    ],
  },
  {
    title: 'Incident Management',
    outcome: 'Respond in minutes, not hours',
    points: [
      'Automatic detection of stalled vehicles and blocks',
      'Live camera feed attached to every alert',
      'Faster dispatch and rerouting',
    ],
  },
  {
    title: 'City-wide Analytics',
    outcome: 'Plan with real data',
    points: [
      'Historical trends for infrastructure planning',
      'Vehicle-class density over time',
      'Exportable traffic statistics',
    ],
  },
];

export interface PricingTier {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export const PRICING: PricingTier[] = [
  {
    name: 'Pilot',
    price: 'Custom',
    cadence: 'single junction',
    blurb: 'Prove the value of RMS at one intersection.',
    features: [
      'Up to 4 camera feeds',
      'Real-time counting & classification',
      'Traffic Analysis Dashboard',
      'Email support',
    ],
    cta: 'Start a pilot',
  },
  {
    name: 'City',
    price: 'Custom',
    cadence: 'corridor / district',
    blurb: 'Scale across a corridor or district with prediction.',
    features: [
      'Up to 50 camera feeds',
      'Traffic pattern prediction',
      'Jam & block detection',
      'Adaptive signal integration',
      'Priority support',
    ],
    cta: 'Request a quote',
    highlighted: true,
  },
  {
    name: 'Nation-wide',
    price: 'Custom',
    cadence: 'enterprise',
    blurb: 'Operated nation-wide via our authorised distributor, ISD.',
    features: [
      'Unlimited camera feeds',
      'Dedicated AI servers',
      'Custom analytics & reporting',
      'On-site deployment & training',
      'SLA-backed support',
    ],
    cta: 'Talk to sales',
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: '24/7', label: 'Autonomous monitoring' },
  { value: '4+', label: 'Vehicle classes detected' },
  { value: 'Real-time', label: 'Traffic statistics' },
  { value: 'Nation-wide', label: 'Deployments via ISD' },
];

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];
