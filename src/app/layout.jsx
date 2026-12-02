import "./globals.css";

export const metadata = {
    title: {
        default: "Lintro Business Demo — Miniwebs empresariales",
        template: "%s | Lintro Demo",
    },
    description: "Explora propuestas de páginas web diseñadas para negocios y empresas del centro del Perú.",
    openGraph: {
        title: "Lintro Business Demo",
        description: "Una presencia digital a la altura de tu empresa.",
        type: "website",
        locale: "es_PE",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="es" suppressHydrationWarning>
            <body suppressHydrationWarning>{children}</body>
        </html>
    );
}