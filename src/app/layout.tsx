
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KongoSchool Pro - Logiciel de Gestion Scolaire Ultra-Moderne',
  description: 'Simplifiez la gestion de votre établissement avec KongoSchool Pro. Modules intelligents et design élégant.',
  icons: {
    icon: [
      { url: '/logo (2).png', href: '/logo (2).png' },
    ],
    apple: [
      { url: '/logo (2).png', href: '/logo (2).png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
