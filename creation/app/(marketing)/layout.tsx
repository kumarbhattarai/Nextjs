import React from 'react'
import Link from 'next/link';
export default function MarketingLayout({children}:{children:React.ReactNode}) {
  return (
    <div>
        <header>
            <nav className=' flex gap-6 p-6 bg-gray-500 text-white '>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
            </nav>
        </header>
      {children}
    </div>
  )
}
