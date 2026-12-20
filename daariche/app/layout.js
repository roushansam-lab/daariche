import "./globals.css";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Shell from "./components/Shell";
import { SITE, BRAND } from "./data";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: `Luxury Interior Design, BIM, Millwork & 3D Rendering | ${BRAND}`,
    template: `%s | ${BRAND}`,
  },
  description:
    "Luxury interior architecture and AEC engineering partner: BIM modeling, millwork engineering, construction drawings, 3D rendering, shop drawings and CAD conversion.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bg-obsidian text-[#D6CFC3] selection:bg-champagne selection:text-obsidian">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
