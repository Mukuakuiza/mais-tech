import {
  facebook,
  instagram,
  shieldTick,
  support,
  truckFast,
  twitter,
} from "../assets/icons";

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about-us", label: "About Us" },
  { href: "#contact-us", label: "Contact Us" },
];

export const services = [
  {
    imgURL: "/webdev.png",
    name: "Full Stack Development",
    description:
      "We work with both frontend and backend to build stunning, high quality sites and applications loaded with features that actually attract your dream customers and.",
  },
  {
    imgURL: "/maintenance-1.png",
    name: "Web and App Maintenance ",
    description:
      "We manage, update  Website and App to ensure it remains functional, secure, and relevant. This enhances user experience, and ensure that the site continues to meet its goals.",
  },
  {
    imgURL: "/marketing-1.png",
    name: "Online Marketing",
    description:
      "To leverage digital channels to reach and engage customers, helping businesses to build brand awareness, drive traffic, and generate sales.  Also  Improving the user experience to increase visitors. ",
  },
  {
    imgURL: "/cybersecurity-2.png",
    name: "Cybesecurity ",
    description:
      "Using cybersecurity techniques to protect your business sensitive information, maintaining trust with customers, and ensuring the smooth operation of business.",
  },
];

export const benefits = [
  {
    imgURL: truckFast,
    label: "Scalability and Flexibility",
    subtext:
      "Our solutions are designed to expand with your business. Our primary focus is to create flexible architectures that can comfortably adapt to changes in your business environment or market conditions.",
  },
  {
    imgURL: shieldTick,
    label: "Enhanced Business Processes",
    subtext:
      "We aim to help your business to be more agile, responsive, and competitive. Our solutions will improve the way your business operates, often aimed at increasing efficiency, effectiveness, and overall performance",
  },
  {
    imgURL: support,
    label: "Robust Security Measures",
    subtext:
      "Security is on the top in every project for us. By implementing industry-standard security protocols and best practices to protect your data, assets and your users. All to ensure that there is not threat to your business processes.",
  },
];

export const footerLinks = [
  {
    title: "Services",
    links: [
      { name: "Full Stack Development", link: "#services" },
      { name: "Web and App Maintenance", link: "#services" },
      { name: "Online Marketing", link: "#services" },
      { name: "Cybersecurity", link: "#services" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      {
        name: "Email: hinomukuakuiza12@gmail.com",
      },
      { name: "Phone Number: +27815301691" },
      { name: "Address: 5 2nd Avenue Glenlily Parow West" },
    ],
  },
];

export const socialMedia = [
  { src: facebook, alt: "facebook logo" },
  { src: twitter, alt: "twitter logo" },
  { src: instagram, alt: "instagram logo" },
];
