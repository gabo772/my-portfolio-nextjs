import type { Metadata } from "next";
import "./globals.css";
import Head from "next/head";

export const metadata : Metadata = {
  title: "Gabriel Ignacio Ramírez Lemus - Portfolio",
  description:
    "Portfolio de Gabriel Ignacio Ramírez Lemus, desarrollador de software y QA Automation Engineer con experiencia en desarrollo frontend/backend y automatización de pruebas.",
  icons: {
    icon: '/icon.png', // Ruta relativa a public/
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
    keywords: [
    "Gabriel Ignacio Ramírez Lemus",
    "Desarrollador de software",
    "QA Automation Engineer",
    "Desarrollo frontend",
    "Desarrollo backend",
    "Automatización de pruebas"
  ]
};
/*import { Geist, Geist_Mono } from "next/font/google";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}*/
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <Head>
        <link rel="icon" href="/icon.png" type="image/png" />
      </Head>
      <body className="min-h-screen bg-[#eef4f8] bg-tech-grid text-slate-800 antialiased relative overflow-x-hidden">
        {/* Orbes difuminados estilo Nimbus */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-sky-300/35 blur-3xl" />
          <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-cyan-200/40 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 w-96 h-96 rounded-full bg-indigo-200/30 blur-3xl" />
        </div>

        <main className="max-w-5xl mx-auto px-6 py-12">
          {children}
        </main>
      </body>
    </html>
  );
}
