import '@/app/ui/global.css';
import { atkinson } from '@/app/ui/fonts';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${atkinson.className}`}>{children}</body>
    </html>
  );
}
