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
      <body className="bg-[#003865] min-h-screen flex items-center justify-center p-0 md:p-4">
        <div className="w-full max-w-sm h-screen md:h-[780px] md:rounded-3xl md:shadow-2xl bg-[#F5F7FA] relative overflow-hidden flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
