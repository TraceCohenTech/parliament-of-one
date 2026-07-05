import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Parliament of One',
  description: 'A personal decision, deliberated by a parliament of 40 artificial minds.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-ink text-paper font-sans antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
