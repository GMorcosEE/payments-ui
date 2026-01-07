import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Payments System',
  description: 'Enterprise payment processing and reconciliation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', backgroundColor: '#f5f5f5' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
          <header style={{ marginBottom: '40px', borderBottom: '2px solid #333', paddingBottom: '20px' }}>
            <h1 style={{ margin: 0, fontSize: '32px', fontWeight: 'bold' }}>Payments System</h1>
            <p style={{ margin: '8px 0 0 0', color: '#666' }}>Enterprise payment processing and reconciliation</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
