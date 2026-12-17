import { Mail } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import type { SocialLink } from "../data/content";

export const socialIconMap: Record<SocialLink["icon"], IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaXTwitter,
  facebook: FaFacebook,
  instagram: FaInstagram,
  mail: Mail,
};

export interface SocialBrand {
  /** Brand colour used on hover in light mode (icon, border, glow). */
  color: string;
  /** Brand colour used on hover in dark mode (e.g. X/GitHub flip to white). */
  darkColor: string;
  /** Optional multi-stop gradient painted onto the icon on hover. */
  gradient?: string[];
}

/** Official brand colours shown when hovering a social icon. */
export const socialBrandMap: Record<SocialLink["icon"], SocialBrand> = {
  facebook: { color: "#1877F2", darkColor: "#1877F2" },
  instagram: {
    color: "#E1306C",
    darkColor: "#E1306C",
    gradient: ["#FEDA75", "#FA7E1E", "#D62976", "#962FBF", "#4F5BD5"],
  },
  linkedin: { color: "#0A66C2", darkColor: "#0A66C2" },
  x: { color: "#000000", darkColor: "#FFFFFF" },
  github: { color: "#181717", darkColor: "#FFFFFF" },
  mail: { color: "#EA4335", darkColor: "#EA4335" },
};
