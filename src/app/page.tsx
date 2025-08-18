import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to Next.js Blog</h1>
      <nav>
        <Link href="/about">About</Link> <br />
        <Link href="/blog/1">Blog 1</Link> <br />
        <Link href="/csr">CSR Example</Link> <br />
        <Link href="/ssr">SSR Example</Link> <br />
        <Link href="/ssg">SSG Example</Link> <br />
        <Link href="/isr">ISR Example</Link> <br />
        <Link href="/news">news</Link>
      </nav>
    </div>
  );
}
