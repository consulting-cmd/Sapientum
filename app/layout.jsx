export const metadata = {
  title: "Sapientum™ — AI Leadership Readiness & Workforce Gap Intelligence Platform",
  description: "Diagnose the gap. Prescribe the learning. Measure the transformation. A product of BIIM.EDUCATION.",
  keywords: "AI readiness, leadership intelligence, workforce gap, SaaS, BIIM.EDUCATION, Sapientum",
  openGraph: {
    title: "Sapientum™ by BIIM.EDUCATION",
    description: "AI Leadership Readiness & Workforce Gap Intelligence Platform. Diagnose the gap. Prescribe the learning. Measure the transformation.",
    type: "website",
    siteName: "Sapientum™",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sapientum™ by BIIM.EDUCATION",
    description: "AI Leadership Readiness & Workforce Gap Intelligence Platform.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
