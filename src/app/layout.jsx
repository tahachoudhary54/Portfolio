import "./globals.css";

export const metadata = {
  title: "Taha Choudhary — Creative Developer & AI/DS Student",
  description:
    "Portfolio of Taha Choudhary — AI & Data Science Student at Nexcore Institute of Technology, Web Developer, and UI/UX Designer.",
  openGraph: {
    title: "Taha Choudhary — Creative Developer",
    description:
      "Designing digital experiences through code, creativity & technology.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-bg text-fg">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bg text-fg antialiased selection:bg-fg selection:text-bg">
        {children}
      </body>
    </html>
  );
}
