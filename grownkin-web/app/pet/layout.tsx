import localFont from 'next/font/local';

const manrope = localFont({ src: './fonts/Manrope-variable.ttf', variable: '--font-manrope', display: 'swap', weight: '200 800' });

export default function PetLayout({ children }: { children: React.ReactNode }) {
  return <div className={manrope.variable}>{children}</div>;
}
