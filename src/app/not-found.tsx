import Link from 'next/link';

export default function NotFound() {
  return <main className="wrap"><header className="intro"><h1>Page not found</h1><p><Link href="/">Back to all guides</Link></p></header></main>;
}
