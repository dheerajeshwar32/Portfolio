import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { inter } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ndep-portfolio.vercel.app"),
  title: "NDEP — Portfolio",
  description:
    "Software Engineer | AWS Certified Cloud Practitioner & OCI GenAI Pro | B.Tech CSE @ VIT Vellore | Full-Stack, Edge AI & Systems",
  openGraph: {
    title: "Nagula Dheeraj Eshwar Prudhvi | Software Engineer",
    description:
      "Software Engineer | AWS Certified Cloud Practitioner & OCI GenAI Pro | B.Tech CSE @ VIT Vellore | Full-Stack, Edge AI & Systems",
    url: "https://ndep-portfolio.vercel.app/",
    siteName: "NDEP Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nagula Dheeraj Eshwar Prudhvi | Software Engineer",
    description:
      "Software Engineer | AWS Certified Cloud Practitioner & OCI GenAI Pro | B.Tech CSE @ VIT Vellore | Full-Stack, Edge AI & Systems",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}