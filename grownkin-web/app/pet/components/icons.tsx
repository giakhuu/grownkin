export function Icon({ name, size = 22 }: { name: 'leaf' | 'home' | 'pet' | 'studio' | 'arrow' | 'heart' | 'shield' | 'sun' | 'moon' | 'edit' | 'check' | 'spark' | 'reset'; size?: number }) {
  const paths = {
    leaf: <><path d="M19.5 3.5c-7-1-14 1-14 8a6 6 0 0 0 6 6c7 0 9-7 8-14Z" /><path d="M4 21 15 10M8 17v-5m4 1h5" /></>,
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" /></>,
    pet: <><path d="M7 8 4 4v9a8 8 0 0 0 16 0V4l-3 4a10 10 0 0 0-10 0Z" /><path d="M8 13h.01M16 13h.01m-6 3q2 2 4 0" /></>,
    studio: <><path d="m12 3 2.6 5.4 5.9.9-4.3 4.2 1 5.9L12 16.6l-5.2 2.8 1-5.9-4.3-4.2 5.9-.9Z" /></>,
    arrow: <><path d="M4 12h15m-5-5 5 5-5 5" /></>,
    heart: <path d="M20.3 5.5a5 5 0 0 0-7.1 0L12 6.7l-1.2-1.2a5 5 0 0 0-7.1 7.1L12 21l8.3-8.4a5 5 0 0 0 0-7.1Z" />,
    shield: <><path d="m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6Z" /><path d="m8 12 3 3 5-6" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" /></>,
    moon: <path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z" />,
    edit: <><path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-4-4L5 15Z" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    spark: <><path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3Z" /><path d="M20 2v4m-2-2h4" /></>,
    reset: <><path d="M3 11a9 9 0 1 1 2.5 7M3 4v7h7" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
