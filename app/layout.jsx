import './globals.css'

export const metadata = {
  title: 'Kartavya VION - SIH 2026',
  description: 'AI-powered Personnel Stress and Welfare Monitoring System',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
