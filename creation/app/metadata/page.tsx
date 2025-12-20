import React from 'react'
import Link from 'next/link'
// this is static metadata for about us page
export const metadata={
    title:"About Us - Company",
    description:"This is the about us page of our company."
}

export default function MetadataExample() {
    const elements=[
        {
            id:1,
            name:"abc",age:30
        },
        {
            id:2,
            name:"xyz",age:25
        }
    ]
  return (
    <div>
      <ul>
        {elements.map((element)=>(
            <li key={element.id}>
                <Link href={`metadata/page-${element.id}`}>{element.name} - {element.age}</Link>
            </li>
        ))}
      </ul>
    </div>
  )
}
