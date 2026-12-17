// Single source of truth for all site content (copied from righttrackvetphysio.co.uk).
// Pages and components read from here, so a CMS can replace this file later.

export const site = {
  name: "Right Track Vet Physio",
  phone: "07587 692853",
  phoneHref: "tel:07587692853",
  whatsapp: "https://wa.me/447587692853",
  email: "righttrackvetphysio@outlook.com",
  base: "Halifax, West Yorkshire",
  instagram:
    "https://www.instagram.com/righttrack_vetphysio?igsh=MXJrYmlhcmx5dGNwZw%3D%3D&igsi=MXJrYmlhcmx5dGNwZw%3D%3D&utm_source=qr",
  facebook: "https://www.facebook.com/share/1Ev4xVvEWp/?mibextid=wwXIfr",
  referralForm: "/docs/vet-referral-form.pdf",
  footerText:
    "Appointment bookings and enquiries welcomed. Reach out via phone or email to schedule a consultation or learn more about services.",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Abigail", href: "/about" },
  { label: "Canine Services", href: "/canine-services" },
  { label: "Equine Services", href: "/equine-services" },
  { label: "Contact", href: "/contact" },
  { label: "T&Cs", href: "/terms" },
];

export const footerNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/contact" },
];

/* ---------------- Home ---------------- */

export const home = {
  hero: {
    title: "Friendly and Reliable Mobile Vet Physio Services based in West Yorkshire",
    text: "Specialised physiotherapy for dogs and horses across Yorkshire, using evidence-based techniques to get your animals back on track.",
    slides: [
      { src: "/images/photo-1.webp", alt: "Canine physiotherapy treatment session in Yorkshire" },
      { src: "/images/photo-2.webp", alt: "Mobile veterinary physiotherapy for dogs in West Yorkshire" },
      { src: "/images/photo-3.webp", alt: "Dog rehabilitation and recovery physiotherapy North Yorkshire" },
      { src: "/images/photo-4.webp", alt: "Equine physiotherapy for horses in East Yorkshire" },
    ],
  },
  intro: {
    title: "Getting you and your animals back on track!",
    text: "Right Track Vet Physio provides knowledgeable, compassionate and mobile veterinary physiotherapy for horses and dogs throughout Yorkshire. With a genuine passion for animal welfare and rehabilitation, Abigail aims to provide individualised care that is tailored to each animal and their specific needs.",
    image: "/images/abigail-horse.webp",
  },
  services: [
    {
      title: "Canine Services",
      href: "/canine-services",
      image: "/images/canine-service.webp",
      text: "Supporting dogs from a range of cases, whether this is post operative recovery, maintaining mobility or maintenance support for sporting dogs, physiotherapy can benefit all breeds and ages of dogs!",
    },
    {
      title: "Equine Services",
      href: "/equine-services",
      image: "/images/equine-service.webp",
      text: "Supporting horses to move and feel their best, whether post injury rehabilitation is required or your sporting horse requires some extra support, physiotherapy can help all horses' physical demands!",
    },
  ],
  benefitsTitle: "Benefits Of Our Mobile Veterinary Physiotherapy Services",
  benefits: [
    { icon: "ClipboardList", title: "Personalised Rehabilitation", text: "Carefully customised physiotherapy plans to support recovery and maintain mobility using evidence based techniques." },
    { icon: "Car", title: "Expert Mobile Care", text: "Physiotherapy brought directly to your home or yard across Yorkshire — no stressful journeys for your animal." },
    { icon: "PawPrint", title: "Specialist Canine & Equine Support", text: "Focused rehabilitation and maintenance for sporting and companion animals of all breeds and ages." },
    { icon: "HeartHandshake", title: "Compassionate Professionalism", text: "Approachable service with a genuine focus on animal welfare and clear, honest client communication." },
  ],
  areas: {
    title: "Areas Covered",
    text: "Based in Halifax, West Yorkshire — Right Track Vet Physio is a fully mobile service covering Yorkshire and surrounding areas. We come to you, at your home or yard. Travel charges may apply for some areas.",
    note: "Not sure if we cover your area? Get in touch — Abigail will always try to accommodate where possible. Travel charges may apply for some locations.",
  },
  social: {
    title: "Stay Up to Date",
    text: "Follow Right Track Vet Physio on Instagram and Facebook for tips, updates and behind-the-scenes from Abigail's sessions across Yorkshire.",
  },
};

export const areas = [
  { region: "West Yorkshire", towns: ["Leeds", "Bradford", "Wakefield", "Huddersfield", "Halifax"] },
  { region: "North Yorkshire", towns: ["Thirsk", "Harrogate", "Ripon", "Northallerton", "York"] },
  { region: "East Yorkshire", towns: ["Hull", "Beverley", "Driffield", "Bridlington", "Hornsea"] },
  { region: "South Yorkshire", towns: ["Sheffield", "Barnsley", "Doncaster"] },
];

/* ---------------- About ---------------- */

export const about = {
  eyebrow: "Meet your physiotherapist",
  name: "Abigail Barlow (BSc Hons) MNAVP",
  intro: "Fully qualified and insured mobile Veterinary Physiotherapist.",
  images: [
    { src: "/images/about-abigail-1.webp", alt: "Abigail Barlow, Veterinary Physiotherapist" },
    { src: "/images/about-abigail-2.webp", alt: "Abigail treating a canine patient in Yorkshire" },
    { src: "/images/about-abigail-3.webp", alt: "Abigail at work with a patient" },
    { src: "/images/about-abigail-4.webp", alt: "Abigail with an animal" },
  ],
  points: [
    { icon: "Heart", title: "Passion for Animal Welfare", text: "Abigail offers a friendly, reliable mobile service for dogs and horses, with a genuine passion for helping animals move and feel their best." },
    { icon: "Trophy", title: "Racing Yard Background", text: "Having owned ex-racehorses and completed a placement year at a well-known North Yorkshire racing yard, Abigail understands the demands placed on sporting animals." },
    { icon: "FlaskConical", title: "Evidence-Based Approach", text: "As a Harper Adams University graduate, Abigail combines the latest technologies with hands-on care — every treatment plan is always tailored to the individual animal's specific needs and goals." },
    { icon: "BookOpen", title: "Research in Equine Rehabilitation", text: "Abigail's undergraduate dissertation explored 'The Effects of the Saddle on Forelimb Kinematics of Horses Walking over Varying Heights of Poles' — reflecting her deep interest in equine rehabilitation, movement analysis, and evidence-based groundwork." },
    { icon: "MapPin", title: "Fully Mobile, based in West Yorkshire", text: "Based in Halifax, Abigail travels to you across Yorkshire — all sessions take place in the comfort of your own home or yard, keeping your animal relaxed and at ease. You'll also receive ongoing support between sessions, so you always feel guided and confident in your animal's progress." },
    { icon: "BadgeCheck", title: "NAVP Member & Ongoing CPD", text: "Abigail is a fully registered Member of the National Association of Veterinary Physiotherapists (NAVP), meeting strict standards for qualifications, insurance, and ethics. As a member, she completes a minimum of 25 hours of continuing professional development every year — keeping her skills at the cutting edge of veterinary physiotherapy." },
  ],
  cta: { title: "Get in touch with Abigail", text: "Ready to book, or just have a question? Abigail is always happy to chat." },
} as const;

/* ---------------- Service pages (canine + equine share one shape) ---------------- */

export type ServicePageData = {
  slug: "canine-services" | "equine-services";
  animal: "dog" | "horse";
  meta: { title: string; description: string };
  hero: { title: string; text: string; image: string };
  intro: { title: string; paragraphs: string[]; images: { src: string; alt: string }[] };
  servicesIntro: string;
  services: { title: string; text: string }[];
  techniques: string[];
  workingWithYou: string;
  conditions: string[];
  note: string;
  techIntro: string;
  technologies: { title: string; text: string }[];
  expect: { paragraphs: string[]; image: { src: string; alt: string } };
  referral: string;
  booking: { title: string; text: string };
};

const referralText = (a: string) =>
  `Before your ${a}'s first physiotherapy session, Abigail requires a signed referral or consent from your vet. This is a quick and straightforward process — simply download the referral form below, pass it to your vet to complete, and return it to Abigail ahead of your appointment.`;

const laser = { title: "Class 3B Laser Therapy", text: "Infrared light therapy using Class 3B laser to reduce inflammation, relieve pain and accelerate tissue healing at a cellular level." };
const tens = { title: "TENS", text: "Transcutaneous Electrical Nerve Stimulation to manage acute and chronic pain by stimulating the body's natural pain-relief pathways." };
const pemf = { title: "PEMF Therapy", text: "Pulsed Electromagnetic Field Therapy to support cellular repair, reduce inflammation and improve circulation deep within tissues." };
const communication = (goals: string) =>
  `Communication is at the heart of everything Abigail does — she'll keep you fully informed at every stage, explain each treatment and its purpose, and work with you to reach the goals that matter most, whether that's ${goals}.`;

export const canine: ServicePageData = {
  slug: "canine-services",
  animal: "dog",
  meta: { title: "Canine Physiotherapy Yorkshire", description: "Physiotherapy for dogs of all breeds and ages, in the comfort of your own home across Yorkshire." },
  hero: { title: "Canine Physiotherapy Services", text: "Physiotherapy for dogs of all breeds and ages, in the comfort of your own home.", image: "/images/canine-hero.webp" },
  intro: {
    title: "Supporting your dog to move, recover and thrive",
    paragraphs: [
      "Whether your dog is recovering from surgery, managing a long-term condition, or you simply want to keep them moving well as they age — physiotherapy can make a real difference. Sessions are tailored entirely to your dog's individual needs and carried out in the comfort of your own home.",
      "Abigail uses evidence-based treatments and the latest technologies — including Class 3B laser, therapeutic ultrasound and Pulsed Electromagnetic Field Therapy (PEMF) — to deliver the most effective care for your dog. All treatment plans are developed following a thorough initial assessment and continually reviewed to ensure your dog progresses at the right pace.",
    ],
    images: [
      { src: "/images/canine-treatment-1.webp", alt: "Canine physiotherapy treatment" },
      { src: "/images/canine-treatment-2.webp", alt: "Canine rehabilitation session" },
    ],
  },
  servicesIntro: "A wide range of conditions benefit from physiotherapy — here are some of the most common.",
  services: [
    { title: "Post-Operative Rehabilitation", text: "Structured recovery programmes following orthopaedic or soft tissue surgery, helping your dog regain strength, movement and confidence safely and at the right pace." },
    { title: "Neurological Rehabilitation", text: "Targeted exercises, manual therapy and electrotherapies to support dogs recovering from spinal conditions, disc disease (IVDD), or nerve injury — improving coordination and quality of life." },
    { title: "Osteoarthritis Management", text: "Ongoing physiotherapy to manage pain, maintain joint mobility and slow the progression of arthritis — giving your dog the best possible quality of life as they age." },
    { title: "Sporting & Working Dog Support", text: "Performance maintenance, injury prevention and recovery plans tailored specifically for agility dogs, working dogs and other high-performance canine athletes." },
    { title: "Pain Management", text: "Evidence-based treatments using the latest technologies — including Class 3B laser, TENS, therapeutic ultrasound and Pulsed Electromagnetic Field Therapy (PEMF) — to reduce pain and improve your dog's day-to-day comfort." },
    { title: "Mobility & Strength", text: "Bespoke exercise programmes designed to rebuild muscle, improve balance and restore full mobility — whether recovering from injury or have declining mobility with age." },
  ],
  techniques: [
    "Therapeutic massage",
    "Passive & active range of motion exercises",
    "Stretching programmes",
    "Class 3B laser therapy",
    "TENS (Transcutaneous Electrical Nerve Stimulation)",
    "Therapeutic ultrasound",
    "Pulsed Electromagnetic Field Therapy (PEMF)",
    "Balance & proprioceptive work",
    "Home exercise plans",
    "Gait analysis",
  ],
  workingWithYou: "Abigail works closely with owners at every stage — understanding your goals too. Tailored management advice is provided so you feel confident and supported between sessions.",
  conditions: [
    "Hip & elbow dysplasia",
    "Cruciate ligament injury (CCL)",
    "Intervertebral disc disease (IVDD)",
    "Patella luxation",
    "Fracture recovery",
    "Soft tissue injuries",
    "Degenerative myelopathy",
    "Spondylosis",
    "And more — please ask!",
  ],
  note: "A vet referral or consent is required before physiotherapy treatment can begin. Your vet simply needs to confirm they are happy for your dog to receive physiotherapy. See the referral form section below for details.",
  techIntro: "Abigail combines hands-on therapy with clinically proven technologies to achieve the best outcomes for your dog.",
  technologies: [
    laser,
    { title: "Therapeutic Ultrasound", text: "Deep tissue treatment that promotes healing of soft tissue injuries, reduces scar tissue formation and improves tissue extensibility." },
    tens,
    pemf,
  ],
  expect: {
    paragraphs: [
      "Every new patient begins with a thorough assessment — Abigail will review your dog's history, watch them move, and carry out a hands-on evaluation before putting together a personalised treatment plan. Everything is discussed with you so you understand exactly what she's doing and why. All sessions take place in the comfort of your own home, keeping your dog relaxed and at ease.",
      "Sessions typically last 45–60 minutes. You'll receive a home exercise programme and ongoing management advice between visits so you always feel confident in supporting your dog's progress.",
      communication("post-operative recovery, managing a long-term condition, or simply keeping your dog moving well"),
    ],
    image: { src: "/images/canine-what-to-expect.webp", alt: "A relaxed dog during a physiotherapy session" },
  },
  referral: referralText("dog"),
  booking: { title: "Book a Canine Session", text: "Fill in your details below and Abigail will be in touch to arrange your appointment." },
};

export const equine: ServicePageData = {
  slug: "equine-services",
  animal: "horse",
  meta: { title: "Equine Physiotherapy Yorkshire", description: "Specialist mobile physiotherapy for horses, delivered to your yard across Yorkshire." },
  hero: { title: "Equine Physiotherapy Services", text: "Specialist mobile physiotherapy for horses, delivered to your yard across Yorkshire.", image: "/images/equine-hero.webp" },
  intro: {
    title: "Helping your horse move and feel their very best",
    paragraphs: [
      "Whether your horse is recovering from injury, dealing with back pain, or you simply want to keep them supple and performing well — physiotherapy can have a transformative effect. Treatment is always tailored to your individual horse and carried out at your own yard, so they stay relaxed and comfortable throughout.",
      "Abigail uses evidence-based treatments and the latest technologies — including Class 3B laser, H-Wave, therapeutic ultrasound, PEMF and the Epiony heat pad — to deliver outstanding results. She works closely with your vet and wider care team to ensure a fully joined-up approach to your horse's health and performance.",
    ],
    images: [
      { src: "/images/equine-treatment-1.webp", alt: "Horse care and treatment" },
      { src: "/images/equine-treatment-2.webp", alt: "Equine physiotherapy session" },
    ],
  },
  servicesIntro: "From competition horses to happy hackers — physiotherapy benefits horses at every level.",
  services: [
    { title: "Post-Injury Rehabilitation", text: "Structured recovery programmes following tendon, ligament or muscle injury — helping your horse return to work safely, progressively and with reduced risk of re-injury." },
    { title: "Post-Operative Recovery", text: "Physiotherapy following orthopaedic surgery or other procedures, supporting tissue healing and rebuilding strength and movement in a controlled, evidence-based way." },
    { title: "Performance & Competition Support", text: "Maintenance physiotherapy for sport and competition horses — keeping them supple, balanced and performing at their best throughout the season." },
    { title: "Back & Sacroiliac Issues", text: "Assessment and treatment of back pain, muscle tension and sacroiliac dysfunction — common in ridden horses and often a key contributor to uneven movement or resistance." },
    { title: "Muscle Asymmetry & Imbalance", text: "Targeted work to address muscle wastage, asymmetry and compensatory patterns — helping your horse move more evenly and comfortably under saddle." },
    { title: "Injury Prevention", text: "Regular physiotherapy to identify early signs of tension, weakness or asymmetry before they develop into injury — particularly valuable for horses in hard work." },
  ],
  techniques: [
    "Therapeutic & sports massage",
    "Stretching & mobilisation",
    "Class 3B laser therapy",
    "H-Wave therapy",
    "TENS (Transcutaneous Electrical Nerve Stimulation)",
    "Therapeutic ultrasound",
    "Epiony heat pad therapy",
    "Pulsed Electromagnetic Field Therapy (PEMF)",
    "Proprioceptive & core exercises",
    "Home management advice",
    "Remedial exercise plans",
  ],
  workingWithYou: "Abigail works closely with owners at every stage — understanding your goals. Tailored management advice is provided so you feel confident and supported between sessions.",
  conditions: [
    "Tendon & ligament injuries",
    "Back pain & muscle tension",
    "Sacroiliac dysfunction",
    "Post-surgical rehabilitation",
    "Kissing spines",
    "Girth & saddle sensitivity",
    "Unevenness & asymmetry",
    "Ataxia & neurological conditions",
    "Sporting horse maintenance & performance support",
    "And more — please ask!",
  ],
  note: "A vet referral or consent is required before physiotherapy treatment can begin. Your vet simply needs to confirm they are happy for your horse to receive physiotherapy. See the referral form section below for details.",
  techIntro: "Abigail combines hands-on therapy with clinically proven technologies to achieve the very best outcomes for your horse.",
  technologies: [
    laser,
    { title: "H-Wave Therapy", text: "A unique electrical stimulation therapy that helps manage pain and improve circulation in muscles — particularly effective at re educating muscle pathways and providing longer lasting pain relief." },
    { title: "Therapeutic Ultrasound", text: "Deep tissue treatment that promotes healing of soft tissue injuries, reduces scar tissue and improves tissue extensibility." },
    pemf,
    { title: "Epiony Heat Pad", text: "Targeted deep heat therapy that relaxes muscle tension, improves blood flow and prepares tissues for hands-on treatment." },
    tens,
  ],
  expect: {
    paragraphs: [
      "All new equine patients receive a comprehensive initial assessment, including a thorough history, observation at walk and trot, and a detailed hands-on evaluation of muscles, joints and soft tissues. From this, Abigail builds a personalised treatment plan with clear goals and timelines — always discussed with you so you understand exactly what she's doing and why.",
      "Sessions are carried out at your yard and typically last 60–75 minutes. You'll receive a home exercise programme and ongoing management advice between appointments, so you always feel confident in how to support your horse's progress.",
      communication("returning to competition, improving comfort, or supporting long-term rehabilitation"),
    ],
    image: { src: "/images/equine-what-to-expect.webp", alt: "A relaxed horse during a physiotherapy session" },
  },
  referral: referralText("horse"),
  booking: { title: "Book an Equine Session", text: "Fill in your details below and Abigail will be in touch to arrange your appointment." },
};

/* ---------------- Contact ---------------- */

export const contact = {
  title: "Get in Touch",
  text: "Book a session or ask Abigail anything about your animal's needs — she'd love to hear from you.",
  leadTitle: "Contact Abigail to book or to discuss your animal's needs.",
  lead: "Appointment bookings and enquiries are always welcomed. Reach out via phone or fill in the form and Abigail will get back to you as soon as possible.",
  consent:
    "I confirm I have read and agree to the Privacy Policy and Terms & Conditions, and I consent to Right Track Vet Physio contacting me regarding my enquiry.",
};

/* ---------------- Legal ---------------- */

export type LegalBlock = { h: string; p?: string[]; list?: string[]; after?: string[] };

export const terms: { intro: string; updated: string; sections: LegalBlock[] } = {
  intro: "Please read these terms carefully before booking a session with Right Track Vet Physio.",
  updated: "August 2026",
  sections: [
    { h: "1. About Right Track Vet Physio", p: [
      "Right Track Vet Physio is operated by Abigail Barlow (BSc Hons) MNAVP, a qualified and insured veterinary physiotherapist based in Halifax, West Yorkshire. Services are provided on a mobile basis across Yorkshire.",
      "By booking an appointment you agree to the terms set out on this page. These terms apply to all canine and equine physiotherapy services provided by Right Track Vet Physio.",
    ] },
    { h: "2. Vet Referral & Consent", p: [
      "A signed vet referral or letter of consent from your veterinary surgeon is required before your animal can be treated in the case of any medical or injury related services. This is a professional requirement and cannot be waived.",
      "It is your responsibility to ensure your animal has seen a vet if any problems arise and requires a vet diagnosis. Treatment cannot begin without this. A referral form is available to download from our website or by contacting Abigail directly who can send this form to your vet on your behalf.",
    ] },
    { h: "3. Appointment Bookings", p: [
      "All appointments are subject to availability and are confirmed only once Abigail has been in contact to confirm the booking.",
      "When booking, please ensure you provide accurate information about your animal's condition, any existing injuries, and current medications. Withholding relevant information may affect the safety and suitability of treatment.",
    ] },
    { h: "4. Cancellation Policy", p: [
      "Cancellations made with less than 24 hours' notice will be liable for the full cost of the scheduled treatment. This charge reflects the time reserved and travel arrangements made on your behalf.",
      "If you need to cancel or rearrange, please contact Abigail as early as possible to avoid this charge. Cancellations made with more than 24 hours' notice will not be charged.",
      "In the event that Right Track Vet Physio needs to cancel or rearrange an appointment, you will be notified as soon as possible and offered the next available slot at no additional cost.",
    ] },
    { h: "5. Payment Terms", p: [
      "All appointment fees must be settled before or on the day of treatment. Payment can be made by bank transfer or cash.",
      "Invoices not settled on the day of treatment will be subject to a late payment fee. Continued non-payment may result in future appointments being withheld until the outstanding balance is cleared.",
      "Prices are as agreed at the time of booking. Right Track Vet Physio reserves the right to update pricing with reasonable notice.",
    ] },
    { h: "6. Travel Charges", p: [
      "Right Track Vet Physio operates across Yorkshire. Travel charges may apply depending on the distance from Halifax. Any applicable travel charge will be confirmed at the time of booking before you commit to an appointment.",
    ] },
    { h: "7. Your Animal's Welfare & Safety", p: [
      "The safety and welfare of your animal is the highest priority at all times. Abigail reserves the right to pause or stop treatment at any point if she believes it is not in the best interest of the animal.",
      "You are responsible for ensuring your animal is safely restrained during sessions. For equine patients, a competent handler must be present throughout the appointment. For canine patients, the owner or a trusted representative must be present.",
      "Right Track Vet Physio holds full professional indemnity and public liability insurance. However, we cannot accept liability for pre-existing conditions or complications arising from incomplete or inaccurate information provided at the time of booking.",
    ] },
    { h: "8. Home Exercise Plans", p: [
      "Home exercise plans and management advice are provided as part of your animal's treatment programme. It is your responsibility to carry out these exercises safely and as directed. Right Track Vet Physio cannot accept liability for injury arising from exercises carried out incorrectly or without due care.",
      "If you are unsure about any aspect of your animal's home care plan, please contact Abigail before proceeding.",
    ] },
    { h: "9. Complaints", p: [
      "If you are unhappy with any aspect of the service provided, please contact Abigail directly in the first instance so the matter can be resolved promptly. As an NAVP member, Abigail is bound by the NAVP Code of Professional Conduct and complaints may also be raised through the NAVP if required.",
    ] },
    { h: "10. Changes to These Terms", p: [
      "Right Track Vet Physio reserves the right to update these terms at any time. The most current version will always be available on this page. Continued use of our services following any update constitutes acceptance of the revised terms.",
    ] },
    { h: "11. Contact", p: ["If you have any questions about these terms, please get in touch:"], list: [
      "Abigail Barlow (BSc Hons) MNAVP",
      "Right Track Vet Physio",
      "Halifax, West Yorkshire",
      "07587 692853",
      "righttrackvetphysio@outlook.com",
    ] },
  ],
};

export const privacy: { intro: string; updated: string; sections: LegalBlock[] } = {
  intro: "How Right Track Vet Physio handles your information",
  updated: "August 2026",
  sections: [
    { h: "Introduction", p: [
      "This privacy policy explains how Abigail Barlow, trading as Right Track Vet Physio, based in Halifax, West Yorkshire, collects, uses, and protects the personal information you provide when using this website or contacting us about our services.",
      "We are committed to protecting your privacy and handling your data in an open and transparent manner in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.",
    ] },
    { h: "Who We Are", list: [
      "Data Controller: Abigail Barlow",
      "Trading as: Right Track Vet Physio",
      "Location: Halifax, West Yorkshire",
      "Email: righttrackvetphysio@outlook.com",
      "Phone: 07587 692853",
    ] },
    { h: "What Information We Collect", p: ["When you use the contact or booking forms on this website, we collect:"],
      list: ["Your name", "Your phone number", "Any message or details you choose to share with us"],
      after: ["We do not collect sensitive personal data, payment information, or data about children through this website."] },
    { h: "Why We Collect Your Information", p: ["We collect your information for the following purposes:"],
      list: [
        "To respond to your enquiry or booking request",
        "To provide you with information about our veterinary physiotherapy services",
        "To arrange and manage appointments",
      ],
      after: ["Our legal basis for processing your data is legitimate interests (to respond to your enquiry) and consent (which you provide by ticking the consent box on our contact form)."] },
    { h: "How We Store Your Information", p: [
      "Your enquiry details are stored securely. We take appropriate technical and organisational measures to protect your personal data against unauthorised access, loss, or disclosure.",
      "We retain your contact information for up to 2 years after your last contact with us, after which it is securely deleted. If you become a client, we may retain records relating to your animal's treatment for longer in accordance with our professional obligations as an NAVP member.",
    ] },
    { h: "Who We Share Your Information With", p: [
      "We do not sell, rent, or share your personal information with third parties for marketing purposes. Your data is only used by Abigail Barlow / Right Track Vet Physio to respond to your enquiry and provide our services.",
      "In some cases, we may be required to share information with your vet as part of the referral and treatment process — this will always be done with your knowledge.",
    ] },
    { h: "Your Rights", p: ["Under UK GDPR, you have the right to:"],
      list: [
        "Access — request a copy of the personal data we hold about you",
        "Rectification — ask us to correct inaccurate or incomplete data",
        "Erasure — ask us to delete your personal data",
        "Restriction — ask us to limit how we use your data",
        "Objection — object to us processing your data",
        "Withdraw consent — at any time, where processing is based on consent",
      ],
      after: [
        "To exercise any of these rights, please contact us at righttrackvetphysio@outlook.com or call 07587 692853.",
        "You also have the right to lodge a complaint with the Information Commissioner's Office (ICO) at ico.org.uk or by calling 0303 123 1113.",
      ] },
    { h: "Cookies", p: ["This website does not use tracking cookies or analytics tools that collect personal data. The site may use essential technical cookies required for it to function correctly."] },
    { h: "Changes to This Policy", p: ["We may update this privacy policy from time to time. Any changes will be posted on this page with an updated date at the top. We encourage you to review this policy periodically."] },
  ],
};
