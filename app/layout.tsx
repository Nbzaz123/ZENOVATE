import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/animations/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zenovatesolutions.com"),
  title: {
    default:
      "Zenovate Solutions | Adobe Creative Cloud Subscriptions & Creative Software",
    template: "%s | Zenovate Solutions",
  },
  description:
    "Access the full Adobe Creative Cloud suite — Photoshop, Illustrator, Premiere Pro, After Effects, and more. Affordable subscriptions, instant activation, and professional support from Zenovate Solutions.",
  keywords: [
    "Adobe Creative Cloud",
    "Adobe subscription",
    "Photoshop",
    "Illustrator",
    "Premiere Pro",
    "After Effects",
    "InDesign",
    "creative software",
    "Adobe CC plans",
    "Zenovate Solutions",
    "digital creative tools",
    "video editing software",
    "graphic design software",
  ],
  authors: [{ name: "Zenovate Solutions" }],
  creator: "Zenovate Solutions",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zenovatesolutions.com",
    siteName: "Zenovate Solutions",
    title:
      "Zenovate Solutions | Adobe Creative Cloud Subscriptions & Creative Software",
    description:
      "Unlock the full power of Adobe Creative Cloud with affordable subscriptions, instant activation, and dedicated support.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zenovate Solutions — Adobe Creative Cloud",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenovate Solutions | Adobe Creative Cloud",
    description:
      "Professional creative tools, flexible subscriptions, and instant activation.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col light">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var savedTheme = localStorage.getItem('theme');
                if (savedTheme === 'dark') {
                  document.body.classList.remove('light');
                  document.body.classList.add('dark');
                } else {
                  document.body.classList.add('light');
                  document.body.classList.remove('dark');
                }
              })();
            `,
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
