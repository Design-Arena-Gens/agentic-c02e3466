import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'शिक्षाप्रद वीडियो - Educational Video Generator',
  description: 'बच्चों के लिए शिक्षाप्रद एनिमेशन वीडियो',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
