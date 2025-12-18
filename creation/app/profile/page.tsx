"use client";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react'

export default function Profile() {
  const router = useRouter();
  const pathName=usePathname();
  const searchParams= useSearchParams();
  
  console.log(router,pathName," and Params ",searchParams.get("name"));
  console.log(searchParams.getAll("name"));
  const handleNav=()=>{
   router.push('/')
  }
  return (
    <div>
      <h1>profile component</h1>
      <button onClick={handleNav}>Navigate to home screen</button>
  
    </div>
  )
}
