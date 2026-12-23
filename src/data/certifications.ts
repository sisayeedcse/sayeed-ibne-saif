/**
 * Certifications data.
 *
 * Certificate images live in:  public/certs/<filename>  (referenced as /certs/...)
 */

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  /** Short category badge shown on the credential card */
  tag: string;
  /** Path relative to /public — must match the actual file in /public/certs/ */
  image: string;
  credentialId?: string;
  verifyUrl?: string;
}

export const certifications: Certification[] = [
  {
    id: "network-fundamentals",
    name: "Networking Fundamentals",
    issuer: "Akamai Technologies via Coursera",
    date: "May 4, 2025",
    tag: "Networking",
    image: "/certs/network-fundamentals.webp",
    verifyUrl: "https://coursera.org/verify/4VUPOC8415V4",
  },
  {
    id: "hands-on-linux",
    name: "Hands-on Introduction to Linux Commands and Shell Scripting",
    issuer: "IBM via Coursera",
    date: "May 10, 2025",
    tag: "Linux & Shell",
    image: "/certs/hands-on-linux.webp",
    verifyUrl: "https://coursera.org/verify/Y6IZZQ9SL7II",
  },
  {
    id: "command-line-basics",
    name: "Command Line Basics",
    issuer: "Scrimba",
    date: "July 13, 2025",
    tag: "Command Line",
    image: "/certs/command-line-basics.jpg",
    verifyUrl:
      "https://scrimba.com/certificate-cert2fentAFN57J96QJUr8Qwvo1EufJnUADCR3ozZA6nezoXG",
  },
  {
    id: "learn-python",
    name: "Learn Python",
    issuer: "Scrimba",
    date: "July 13, 2025",
    tag: "Python",
    image: "/certs/learn-python.jpg",
    verifyUrl:
      "https://scrimba.com/certificate-cert2uNjgWdv7Rrk2nH8qnXvQnL7dm9BKYadr5F",
  },
  {
    id: "app-development-kotlin",
    name: "Android App Development with Kotlin",
    issuer: "FutureNation · Creative IT Institute",
    date: "December 8, 2024",
    tag: "Mobile",
    image: "/certs/app-development-kotlin.webp",
  },
  {
    id: "hack-the-code-challenge",
    name: "Hack the Code Challenge — Standard Edition",
    issuer: "Reply · Team QuantumX · Position 164",
    date: "March 12, 2025",
    tag: "Competition",
    image: "/certs/hack-the-code-challenge.webp",
  },
];
