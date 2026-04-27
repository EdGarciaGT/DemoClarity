import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Banco Demo',
  description: 'Demo bancaria con Microsoft Clarity',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","wi0eid47y7");`,
          }}
        />
      </head>
      <body className="min-h-screen" style={{ backgroundColor: '#F0F2F5', fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
