import type { IconName } from "@/components/kit/Icon";

export const SITE = {
  brand: "Hygiene Force",
  tagline: "Cleaner Spaces. Healthier Lives.",
  address: "1 Luck Street, Harare",
  fullAddress: "1 Luck Street, Harare, Zimbabwe",
  phone: "0782 999 063",
  phoneHref: "tel:0782999063",
  email: "hygieneForce@gmail.com",
  emailHref: "mailto:hygieneForce@gmail.com",
  logoSrc:
    "https://storage.googleapis.com/webild/users/user_3NQcOaDk8NpkhCbsZnZ2orS19Lh/uploaded-1798722601759-3inv4qv9.jpg",
  heroImageSrc:
    "https://storage.googleapis.com/webild/users/user_3NQcOaDk8NpkhCbsZnZ2orS19Lh/uploaded-1798722606483-lq4nk454.jpg",
  servicesBackgroundSrc:
    "https://storage.googleapis.com/webild/users/user_3NQcOaDk8NpkhCbsZnZ2orS19Lh/uploaded-1798722603822-iuqyqvg3.jpg",
  commercialWorkSrc:
    "https://storage.googleapis.com/webild/users/user_3NQcOaDk8NpkhCbsZnZ2orS19Lh/uploaded-1798722601762-8omyiplb.jpg",
  specialisedWorkSrc:
    "https://storage.googleapis.com/webild/users/user_3NQcOaDk8NpkhCbsZnZ2orS19Lh/uploaded-1798722602618-zc8k44r6.jpg",
  contactImageSrc:
    "https://img.b2bpic.net/free-photo/modern-office-space-with-city-view_23-2151972862.jpg",
  faqImageSrc:
    "https://img.b2bpic.net/free-photo/smiley-woman-cleaning_23-2148480376.jpg",
};

export const ABOUT_PILLARS: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "home",
    title: "Homes and businesses",
    description:
      "Cleaning care for residences, offices, hotels, real estate and commercial properties.",
  },
  {
    icon: "sparkles",
    title: "Range of services",
    description:
      "Residential, commercial and specialised cleaning for everyday upkeep or deep cleans.",
  },
  {
    icon: "droplets",
    title: "Cleaning products",
    description:
      "Practical cleaning solutions offered alongside our services for everyday surface hygiene.",
  },
];

export const SERVICES_BENTO = [
  {
    tag: "Homes",
    title: "Residential cleaning",
    description:
      "General and deep home cleaning for living areas, furniture, carpets and floors.",
    tags: [
      "General cleaning",
      "Deep cleaning",
      "Furniture",
      "Carpet",
      "Floor",
      "Upholstery",
    ],
  },
  {
    title: "Full service range",
    description:
      "Residential, commercial and specialised cleaning options available across Harare.",
    value: "16",
    valueLabel: "cleaning services offered",
  },
  {
    title: "Commercial cleaning",
    description:
      "Routine and detailed cleaning for offices, hotels and commercial properties.",
    imageSrc: SITE.commercialWorkSrc,
    imageAlt: "Worker wiping a large glass door at a brick building",
  },
  {
    title: "Commercial spaces",
    description: "Workplaces and managed properties served across Harare.",
    rows: [
      { label: "Office cleaning", value: "Commercial" },
      { label: "Hotel cleaning", value: "Hospitality" },
      { label: "Commercial property", value: "Businesses" },
      { label: "Real estate property", value: "Listings" },
    ],
  },
  {
    title: "Specialised cleaning",
    description:
      "Focused cleaning for roofs, windows, builds, events and property handovers.",
    imageSrc: SITE.specialisedWorkSrc,
    imageAlt: "Worker wiping an exterior glass window with a cloth",
  },
  {
    title: "Specialised tasks",
    description:
      "Specialist services covering exteriors, handovers, events and fumigation.",
    tags: [
      "Roof cleaning",
      "Window cleaning",
      "Post-construction",
      "Move-in/out",
      "Airbnb",
      "After-event",
      "Fumigation",
    ],
  },
];

export const WORK_ITEMS = [
  {
    title: "Deep Home Cleaning",
    tag: "Residential",
    description:
      "Thorough cleaning of kitchens, bathrooms, floors and living spaces for fresh, hygienic family homes.",
    href: "/contact",
    imageSrc:
      "https://img.b2bpic.net/free-photo/futuristic-kitchen-interior-design_23-2151821351.jpg",
    imageAlt: "Futuristic kitchen interior design",
  },
  {
    title: "Office & Workplace Care",
    tag: "Commercial",
    description:
      "Routine and detailed cleaning for desks, meeting rooms, lobbies and shared workplace surfaces.",
    href: "/contact",
    imageSrc:
      "https://img.b2bpic.net/free-photo/modern-corporate-boardroom-with-large-conference-table-natural-light_84443-73907.jpg",
    imageAlt:
      "Modern Corporate Boardroom with Large Conference Table and Natural Light",
  },
  {
    title: "Carpet & Upholstery Care",
    tag: "Residential",
    description:
      "Targeted cleaning for carpets, sofas, chairs and fabric furniture to lift dust and surface dirt.",
    href: "/contact",
    imageSrc: "https://img.b2bpic.net/free-photo/corner-couch_1203-11.jpg",
    imageAlt: "Corner of the couch",
  },
  {
    title: "Post-Construction Cleanup",
    tag: "Specialised",
    description:
      "Removal of fine dust, residue and build debris to prepare newly renovated spaces for handover.",
    href: "/contact",
    imageSrc:
      "https://img.b2bpic.net/free-photo/empty-room-background-with-copy-space_1194-639120.jpg",
    imageAlt: "empty room background with a copy space",
  },
  {
    title: "Window & Glass Cleaning",
    tag: "Specialised",
    description:
      "Interior and exterior glass cleaning for homes, storefronts and multi-room commercial buildings.",
    href: "/contact",
    imageSrc:
      "https://img.b2bpic.net/free-photo/sun-reflected-windows-office-building_1137-65.jpg",
    imageAlt: "Sun reflected in windows of an office building",
  },
  {
    title: "Hotel & Airbnb Turnovers",
    tag: "Hospitality",
    description:
      "Detailed room, surface and bathroom resets keeping guest accommodation welcoming between stays.",
    href: "/contact",
    imageSrc: "https://img.b2bpic.net/free-photo/pillow-bed_74190-4640.jpg",
    imageAlt: "Pillow on bed",
  },
];

export const ABOUT_WORK_PHOTOS = [
  {
    title: "Commercial Entry & Glass Care",
    tag: "Commercial",
    description:
      "On-site care for office entrances, large glass doors and customer-facing storefronts in Harare.",
    href: "/our-work",
    imageSrc: SITE.commercialWorkSrc,
    imageAlt: "Worker wiping a large glass door at a brick building",
  },
  {
    title: "Exterior Window Cleaning",
    tag: "Specialised",
    description:
      "Detailed exterior window wiping for bright, spotless residential and commercial glass.",
    href: "/our-work",
    imageSrc: SITE.specialisedWorkSrc,
    imageAlt: "Worker wiping an exterior glass window with a cloth",
  },
  {
    title: "Spaces Ready for Use",
    tag: "Residential & Commercial",
    description:
      "Dedicated cleaning support for homes, offices, hotels and managed properties across Harare.",
    href: "/our-work",
    imageSrc: SITE.heroImageSrc,
    imageAlt: "Hygiene Force cleaning work in Harare",
  },
];

export const PRODUCT_ITEMS = [
  {
    name: "Toilet surfaces",
    price: "Ask for price",
    description: "For toilet cleaning.",
    imageSrc:
      "https://img.b2bpic.net/free-photo/still-life-bathroom-cleaning-products_23-2150829700.jpg",
    imageAlt: "Still life of bathroom cleaning products",
    href: "/contact",
  },
  {
    name: "Kitchen surfaces",
    price: "Ask for price",
    description: "For kitchen cleaning.",
    imageSrc:
      "https://img.b2bpic.net/free-photo/kitchenware-white-table_23-2147731689.jpg",
    imageAlt: "Kitchenware on white table",
    href: "/contact",
  },
  {
    name: "Household surfaces",
    price: "Ask for price",
    description: "750ml bottle for everyday household surfaces.",
    imageSrc:
      "https://img.b2bpic.net/free-photo/close-up-cleaning-products_23-2148394941.jpg",
    imageAlt: "Close-up cleaning products",
    href: "/contact",
  },
];

export const PRICING_PLANS = [
  {
    name: "Residential",
    description: "Home cleaning tailored to rooms, floors and soft furnishings.",
    price: "Quote",
    period: "by home size",
    features: [
      "General home cleaning",
      "Deep cleaning services",
      "Furniture cleaning",
      "Carpet and floor cleaning",
      "Upholstery cleaning",
    ],
    cta: {
      text: "Request quote",
      href: "/contact",
    },
  },
  {
    name: "Commercial",
    description: "Dedicated cleaning for offices, hotels and managed properties.",
    price: "Quote",
    period: "by property scope",
    highlighted: true,
    features: [
      "Office cleaning",
      "Hotel cleaning",
      "Commercial property cleaning",
      "Real estate property cleaning",
    ],
    cta: {
      text: "Request quote",
      href: "/contact",
    },
  },
  {
    name: "Specialised",
    description:
      "Targeted jobs from post-construction builds to fumigation and events.",
    price: "Quote",
    period: "per job scope",
    features: [
      "Roof and window cleaning",
      "Post-construction cleaning",
      "Move-in and move-out cleaning",
      "Airbnb and after-event cleaning",
      "Fumigation services",
    ],
    cta: {
      text: "Request quote",
      href: "/contact",
    },
  },
];

export const PRICING_ENTERPRISE = {
  label: "Custom Scope",
  title: "Need a quote for multiple services?",
  description:
    "Share your property type and needed services, or call 0782 999 063 to arrange a quote.",
  cta: {
    text: "Get in Touch",
    href: "/contact",
  },
};

export const FAQ_ITEMS = [
  {
    title: "What services do you offer?",
    description:
      "Residential, commercial and specialised cleaning, including general, deep, furniture, carpet and floor, upholstery, office, hotel, commercial and real estate property, roof, window, post-construction, move-in/out, Airbnb, after-event and fumigation.",
  },
  {
    title: "Where are you located?",
    description: "We are based at 1 Luck Street, Harare, Zimbabwe.",
  },
  {
    title: "How do I request a quote?",
    description:
      "Use the contact form, email hygieneForce@gmail.com or call 0782 999 063.",
  },
  {
    title: "Do you offer cleaning products as well?",
    description:
      "Yes. Hygiene Force offers DIP Ultra Cleaner in a 750ml bottle for toilet, kitchen and household surfaces. Send an enquiry through our contact section to ask about it.",
  },
  {
    title: "Which property types can Hygiene Force clean?",
    description:
      "We clean homes, businesses and commercial properties across Harare, covering offices, hotels, real estate properties, Airbnb spaces and post-construction sites.",
  },
];

export const FAQ_HELP = {
  label: "Support",
  title: "Still have questions?",
  description:
    "Katie Brooks, Client Enquiries, Harare. Call 0782 999 063 or send an enquiry.",
  cta: {
    text: "Get in Touch",
    href: "/contact",
  },
  imageSrc: SITE.faqImageSrc,
  imageAlt: "Smiley woman cleaning",
};

export const CONTACT_COPY = {
  tag: "Contact",
  title: "Ready for a",
  highlight: "cleaner space?",
  openTitle: "Get in touch",
  imageAlt: "Modern office space with city view",
  nameLabel: "Full name",
  emailLabel: "Email address",
  dayLabel: "Day",
  timeLabel: "Time",
  messageLabel: "Tell us what needs cleaning",
  submitText: "Send enquiry",
  sentText: "Thanks, we will respond soon.",
  sendingText: "Sending...",
  errorText: "Not sent. Please try again or call 0782 999 063.",
  imageSrc: SITE.contactImageSrc,
  address: SITE.address,
  phone: SITE.phone,
  email: SITE.email,
  hours: [],
  askTime: false,
};
