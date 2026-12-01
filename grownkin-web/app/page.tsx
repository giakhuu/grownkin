import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <p className="eyebrow">Grownkin</p>
      <h1>Small steps.<br />Meaningful growth.</h1>
      <p>Grow your life. Grow your companion.</p>
      <p className="note">A gentle space for your tasks and personal growth. Coming soon.</p>
      <p><Link href="/pet">Meet your little companion →</Link></p>
    </main>
  );
}
