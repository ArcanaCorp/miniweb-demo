import "./globals.css";

export const metadata = {
  title: { default: "Lintro Business Demo — Miniwebs empresariales", template: "%s | Lintro Demo" },
  description: "Explora propuestas de páginas web diseñadas para negocios y empresas del centro del Perú.",
  metadataBase: new URL("https://lintro-demo.vercel.app"),
  openGraph: { title: "Lintro Business Demo", description: "Una presencia digital a la altura de tu empresa.", type: "website", locale: "es_PE" }
};

export default function RootLayout({ children }) {
  return <html lang="es"><body>{children}</body></html>;
}
