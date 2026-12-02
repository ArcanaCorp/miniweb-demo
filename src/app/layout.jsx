import { Montserrat } from 'next/font/google'

const montserrat = Montserrat({
    variable: '--font-family',
    weight: ["200", "400", "600", "800"],
    subsets: ['latin'],
})

export default function RootLayout ({ children }) {
    return (
        <html lang='es' className={`${montserrat.className}`}>
            <body>{children}</body>
        </html>
    )
}