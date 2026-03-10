'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <main style={{background:'#111',color:'#fff',minHeight:'100vh',padding:'40px'}}>
      <h1>Memory Lost</h1>
      <Link href="/game">▶ Start Game</Link>
    </main>
  );
}
