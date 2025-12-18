'use client';
import React from 'react'
import { useRouter } from 'next/navigation';
// import Link from 'next/dist/client/link';

export default function NotFound() {
    const router=useRouter();
    function Home(){
router.push('/');
    }
  return (
    <div>
      The page you are looking for is not found.
      <br />
      <button className=" w-30 h-15 rounded-2xl bg-rose-500 cursor-pointer" onClick={Home}>Go Back</button>
      {/* <Link href="/">Home</Link> */}
    </div>
  )
}
