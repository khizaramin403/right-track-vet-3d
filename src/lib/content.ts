// Single source of truth for site content — swap for a CMS later without touching components.

export const site = {
  name: "Right Track Vet Physio",
  tagline: "Getting you and your animals back on track",
  phone: "07587 692853",
  phoneHref: "tel:+447587692853",
  whatsapp: "https://wa.me/447587692853",
  email: "righttrackvetphysio@outlook.com",
  base: "Halifax, West Yorkshire",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Areas", href: "/#areas" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

export const services = [
  {
    key: "canine",
    title: "Canine Services",
    image: "/images/canine-service.webp",
    text: "Post-operative recovery, maintaining mobility or maintenance for sporting dogs — physiotherapy benefits all breeds and ages.",
    points: ["Post-op rehabilitation", "Mobility & arthritis support", "Sporting dog maintenance"],
  },
  {
    key: "equine",
    title: "Equine Services",
    image: "/images/equine-service.webp",
    text: "Helping horses move and feel their best, from post-injury rehabilitation to extra support for sporting horses.",
    points: ["Injury rehabilitation", "Performance support", "Movement & groundwork"],
  },
];

export const benefits = [
  { icon: "ClipboardList", title: "Personalised Rehab", text: "Plans tailored to each animal, using evidence-based techniques." },
  { icon: "Car", title: "Expert Mobile Care", text: "We come to your home or yard — no stressful journeys." },
  { icon: "PawPrint", title: "Canine & Equine", text: "Sporting and companion animals of all breeds and ages." },
  { icon: "HeartHandshake", title: "Compassionate", text: "Genuine focus on welfare and clear, honest communication." },
] as const;

export const areas = [
  { region: "West Yorkshire", towns: ["Leeds", "Bradford", "Wakefield", "Huddersfield", "Halifax"] },
  { region: "North Yorkshire", towns: ["Thirsk", "Harrogate", "Ripon", "Northallerton", "York"] },
  { region: "East Yorkshire", towns: ["Hull", "Beverley", "Driffield", "Bridlington", "Hornsea"] },
  { region: "South Yorkshire", towns: ["Sheffield", "Barnsley", "Doncaster"] },
];

export const about = {
  name: "Abigail Barlow",
  creds: "BSc (Hons) MNAVP",
  intro: "Fully qualified and insured mobile Veterinary Physiotherapist.",
  images: ["/images/about-abigail-1.webp", "/images/about-abigail-2.webp", "/images/about-abigail-3.webp"],
  points: [
    { icon: "Heart", title: "Passion for Animal Welfare", text: "A friendly, reliable mobile service for dogs and horses, with a genuine passion for helping animals move and feel their best." },
    { icon: "Trophy", title: "Racing Yard Background", text: "Having owned ex-racehorses and completed a placement year at a well-known North Yorkshire racing yard, Abigail understands the demands placed on sporting animals." },
    { icon: "FlaskConical", title: "Evidence-Based Approach", text: "A Harper Adams University graduate combining the latest technologies with hands-on care — every plan tailored to the individual animal." },
    { icon: "BookOpen", title: "Equine Rehabilitation Research", text: "Dissertation: 'The Effects of the Saddle on Forelimb Kinematics of Horses Walking over Varying Heights of Poles'." },
    { icon: "MapPin", title: "Fully Mobile from Halifax", text: "Sessions take place at your home or yard across Yorkshire, with ongoing support between sessions." },
    { icon: "BadgeCheck", title: "NAVP Member & CPD", text: "Registered with the National Association of Veterinary Physiotherapists, completing 25+ hours of CPD every year." },
  ],
} as const;
