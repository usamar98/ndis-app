import {
  Accessibility,
  Armchair,
  ArrowRight,
  Bath,
  CalendarCheck,
  Car,
  ClipboardCheck,
  Clock3,
  Coffee,
  Compass,
  Flower2,
  HandHeart,
  HeartHandshake,
  Home,
  HousePlus,
  LifeBuoy,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Sprout,
  UsersRound,
} from 'lucide-react';

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'NDIS Support', href: '#ndis-support' },
  { label: 'Contact', href: '#contact' },
];

export const trustBadges = [
  { label: 'Person-Centred Support', icon: HandHeart },
  { label: 'Flexible Care Plans', icon: ClipboardCheck },
  { label: 'Family & Coordinator Friendly', icon: UsersRound },
  { label: 'NDIS Plan Support', icon: ShieldCheck },
];

export const contactActions = [
  { label: 'Call us', detail: 'Speak with our care team', icon: Phone, href: 'tel:1300000000' },
  { label: 'Send enquiry', detail: 'Tell us what you need', icon: Mail, href: '#contact' },
  { label: 'Book consultation', detail: 'Plan a calm next step', icon: CalendarCheck, href: '#contact' },
  { label: 'Service areas', detail: 'Metro and nearby suburbs', icon: MapPin, href: '#contact' },
];

export const services = [
  {
    title: 'Daily Living Support',
    description: 'Steady help with routines, meals, errands, appointments, and day-to-day confidence.',
    icon: Home,
  },
  {
    title: 'Personal Care',
    description: 'Respectful assistance with hygiene, dressing, grooming, mobility, and comfort.',
    icon: Bath,
  },
  {
    title: 'Community Access',
    description: 'Support to join activities, attend events, build friendships, and stay connected.',
    icon: Compass,
  },
  {
    title: 'Supported Independent Living',
    description: 'Practical home-based support that encourages independence, safety, and routine.',
    icon: HousePlus,
  },
  {
    title: 'Respite & Short-Term Accommodation',
    description: 'Calm short stays and flexible breaks designed around participant and family needs.',
    icon: Coffee,
  },
  {
    title: 'Transport Support',
    description: 'Reliable travel support for appointments, work, study, shopping, and community life.',
    icon: Car,
  },
  {
    title: 'Domestic Assistance',
    description: 'Help with cleaning, laundry, meal preparation, home organisation, and light tasks.',
    icon: Sparkles,
  },
  {
    title: 'Life Skills Development',
    description: 'Goal-based coaching for cooking, budgeting, travel, routines, and social confidence.',
    icon: Sprout,
  },
  {
    title: 'Support Coordination Assistance',
    description: 'Friendly guidance to understand options, coordinate services, and use plan supports.',
    icon: ListChecks,
  },
];

export const differentiators = [
  { title: 'Same-week enquiry response', icon: Clock3 },
  { title: 'Support worker matching', icon: HeartHandshake },
  { title: 'Clear family communication', icon: MessageCircle },
  { title: 'Flexible support schedules', icon: CalendarCheck },
  { title: 'Goal-based care planning', icon: ClipboardCheck },
  { title: 'Respectful and culturally aware support', icon: Flower2 },
];

export const journeySteps = [
  'Initial conversation',
  'Understand your NDIS plan',
  'Choose support services',
  'Match with support workers',
  'Ongoing care and progress check-ins',
];

export const packages = [
  {
    title: 'Essential Daily Support',
    bestFor: 'Participants who need dependable support with everyday routines at home.',
    included: ['Personal care support', 'Domestic assistance', 'Meal and routine support', 'Regular care check-ins'],
    featured: false,
  },
  {
    title: 'Community & Independence Support',
    bestFor: 'Participants building confidence, social connection, transport skills, and independence.',
    included: ['Community access', 'Transport support', 'Life skills coaching', 'Goal progress reviews'],
    featured: true,
  },
  {
    title: 'Complete Care Support',
    bestFor: 'Participants, families, and coordinators wanting a broader coordinated support mix.',
    included: ['Daily living support', 'SIL and respite guidance', 'Support coordination assistance', 'Family communication notes'],
    featured: false,
  },
];

export const dashboardItems = [
  { label: 'Weekly support schedule', value: 'Mon, Wed, Fri', icon: CalendarCheck },
  { label: 'Assigned support worker', value: 'Aisha R.', icon: UsersRound },
  { label: 'Goal progress', value: '72%', icon: Accessibility },
  { label: 'Hours used', value: '18.5 hrs', icon: Clock3 },
  { label: 'Upcoming appointments', value: '2 this week', icon: ClipboardCheck },
  { label: 'Family notes', value: 'Updated today', icon: MessageCircle },
];

export const testimonials = [
  {
    quote:
      'The team took time to understand our routine and communicate clearly with our family. It made the transition into support much less stressful.',
    name: 'M. R.',
    role: 'Family member',
  },
  {
    quote:
      'My support worker helps me get out into the community and practise the things I want to do more independently.',
    name: 'J. K.',
    role: 'Participant',
  },
  {
    quote:
      'They are responsive, organised, and genuinely participant-focused. Care notes and schedule updates are easy for everyone to follow.',
    name: 'S. T.',
    role: 'Support coordinator',
  },
];

export const faqs = [
  {
    question: 'Do you work with self-managed participants?',
    answer:
      'Yes. This frontend concept includes wording for self-managed participants, with support arranged around goals, routines, and preferred communication.',
  },
  {
    question: 'Do you support plan-managed participants?',
    answer:
      'Yes. Participants using a plan manager can enquire about available support, service suitability, and next steps for their plan.',
  },
  {
    question: 'How quickly can support begin?',
    answer:
      'Timing depends on participant needs, location, service type, and support worker availability. The enquiry flow is designed around a same-week response.',
  },
  {
    question: 'Can families and coordinators communicate with your team?',
    answer:
      'Yes. The page highlights clear communication with families, coordinators, and trusted circles of support where the participant wants that involvement.',
  },
  {
    question: 'Do you provide SIL or respite?',
    answer:
      'The site includes frontend sections for Supported Independent Living, respite, and short-term accommodation enquiries. Final support depends on individual needs and plan suitability.',
  },
  {
    question: 'Can support be changed later?',
    answer:
      'Yes. Support should be flexible as goals, routines, health needs, or family circumstances change over time.',
  },
];

export const serviceAreas = ['Brisbane', 'Logan', 'Ipswich', 'Gold Coast', 'Moreton Bay'];

export const ArrowIcon = ArrowRight;
