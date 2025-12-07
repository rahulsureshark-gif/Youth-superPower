import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Youth SuperPower - AI Co-Pilot for Youth Empowerment',
  description: 'Empowering youth with AI tools for career growth, safety, civic awareness, and personal development',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}