import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Swagat Kolhe | Lead Software Engineer & Full Stack Architect",
  description: "Lead Software Engineer with 12+ years of experience in microservices, cloud architecture, and full-stack development. Currently at SAP Ariba Inc, Plano TX.",
  keywords: [
    "Swagat Kolhe",
    "Lead Software Engineer",
    "Full Stack Developer",
    "Java Developer",
    "Microservices Architect",
    "SAP Ariba",
    "Spring Boot",
    "AWS",
    "Kubernetes",
    "Cloud Architecture",
  ],
  authors: [{ name: "Swagat Kolhe" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swagatkolhe.com",
    siteName: "Swagat Kolhe Portfolio",
    title: "Swagat Kolhe | Lead Software Engineer",
    description: "12+ years experience in software engineering - SAP Ariba, Globallogic (Hitachi Group)",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Swagat Kolhe - Lead Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Swagat Kolhe | Lead Software Engineer",
    description: "12+ years experience in software engineering at SAP Ariba Inc",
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
      className={`${poppins.variable} ${openSans.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased font-[family-name:var(--font-body)] bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:shadow-lg"
          >
            Skip to main content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
