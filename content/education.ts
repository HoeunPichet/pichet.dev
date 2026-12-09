import type { Evidence } from "./types";

export type Education = {
  school: string;
  shortName: string;
  url: string;
  status: string;
  detail: string;
  evidence: Evidence;
};

/** Confirmed by Pichet (9 Dec 2026): studied at KSHRD and has finished. */
export const education: Education = {
  school: "Korea Software HRD Center",
  shortName: "KSHRD",
  url: "https://www.kshrd.com.kh/",
  status: "Completed",
  detail:
    "Software development training, including the 13th-generation Spring Boot advanced course.",
  evidence: {
    source:
      "Owner confirmation (9 Dec 2026); GitHub org KSHRD-13th-gen-Spring-Advance-Group2; Springboot-Mini-Project1 README",
  },
};
