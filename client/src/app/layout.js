import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mahzil Sohail | Full-Stack Software Engineer & Portfolio",
    template: "%s | Mahzil Sohail"
  },
  description:
    "Portfolio of Mahzil Sohail, Software Engineering student & Full-Stack Developer specializing in Next.js, React, NestJS, Flutter, and scalable backend systems.",
  keywords: [
    "Mahzil Sohail",
    "Full-Stack Developer",
    "Software Engineer",
    "Next.js",
    "React",
    "Flutter",
    "NestJS",
    "Portfolio"
  ],
  authors: [{ name: "Mahzil Sohail" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mahzil Sohail Portfolio",
    title: "Mahzil Sohail | Full-Stack Software Engineer",
    description:
      "Explore full-stack web applications, Flutter mobile systems, AI projects, and engineering experience by Mahzil Sohail.",
    images: [
      {
        url: "/images/Mahzil.png",
        width: 1200,
        height: 630,
        alt: "Mahzil Sohail Portfolio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahzil Sohail | Full-Stack Software Engineer",
    description:
      "Full-stack web applications, Flutter mobile systems, and 3D interactive experiences.",
    images: ["/images/Mahzil.png"]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
