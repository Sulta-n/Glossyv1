import { LockIcon, Phone, StarIcon } from "lucide-react";
import { AiFillFormatPainter } from "react-icons/ai";
import { FaSpaceShuttle } from "react-icons/fa";
import { PiLightningSlashThin } from "react-icons/pi";
const nav = [
  {
    name: "Home",
    to: "/",
  },
  {
    name: "About",
    to: "/about",
  },
  {
    name: "Services",
    to: "/services",
  },
  {
    name: "Contact",
    to: "/contact",
  },
];

const homeCards = [
  {
    icon: StarIcon,
    title: "modern Design",
    text: "Beautiful glass morphism effects with backdrop blur and translucent elements that create depth and visual hierarchy.",
  },
  {
    icon: PiLightningSlashThin,
    title: "Fast Performance",
    text: "Optimized animations and effects that maintain smooth 60fps performance across all modern browsers and devices.",
  },
  {
    icon: Phone,
    title: "Responsive",
    text: "Fully responsive design that adapts beautifully to any screen size, from mobile phones to desktop displays.",
  },
  {
    icon: AiFillFormatPainter,
    title: "Interactive UI",
    text: "Engaging hover effects, smooth transitions, and micro-animations that create delightful user experiences.",
  },
  {
    icon: LockIcon,
    title: "Secure & Safe",
    text: "Built with modern security standards and best practices to ensure your data and user privacy are protected.",
  },
  {
    icon: FaSpaceShuttle,
    title: "Easy Integration",
    text: "Simple to implement and customize for any project with clean, well-documented code and flexible components.",
  },
];

const aboutNumCards = [
  {
    numbers: "150+",
    texts: "Projects Completed",
  },
  {
    numbers: "50+",
    texts: "Happy Clients",
  },
  {
    numbers: "3",
    texts: "Years of Experience",
  },
  {
    numbers: "24/7",
    texts: "Support Available",
  },
];

export { homeCards, nav, aboutNumCards };
