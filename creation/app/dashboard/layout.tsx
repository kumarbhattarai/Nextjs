import React from 'react'
import Link from 'next/link'
export default function CommonDashboardLayout({children}:{children:React.ReactNode}) {
  return (
    <div>
        <div className="flex ">
            <aside className='w-64 p-4 border-r'>
                <h2>Dashboard</h2>
                <nav>
                    <ul>
                        <li><Link href={"/dashboard"}>Home</Link></li>
                        <li><Link href={"/dashboard/analytics"}>Analytics</Link></li>
                    </ul>
                </nav>
            </aside>
        <div className='p-4'>{children}</div>
        </div>
      
    </div>
  )
}
