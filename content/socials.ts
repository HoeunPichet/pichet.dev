import type { SocialLink } from "./types";

export const EMAIL = "hoeunpichet@gmail.com";

export const socials: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@HoeunPichet",
    href: "https://github.com/HoeunPichet",
    evidence: { source: "Public GitHub profile" },
  },
  {
    id: "email",
    label: "Email",
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    evidence: {
      source: "Published on the HoeunPichet/HoeunPichet profile README and the previous portfolio",
    },
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/hoeun-pichet-141096373",
    href: "https://www.linkedin.com/in/hoeun-pichet-141096373",
    evidence: {
      source:
        "Linked from the public GitHub profile sidebar (owner-controlled). Confirm before launch.",
    },
  },
];

export const githubUrl = "https://github.com/HoeunPichet";
