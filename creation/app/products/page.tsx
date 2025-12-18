import React from 'react'
import Link from 'next/link'
export default function products() {
    const products=[{
        id:1,
        name:"Mobile",
        price:10000,
    },
    {
        id:2,
        name:"Laptops",
        price:50000,
    
    },
       {
        id:3,
        name:"Tablets",
        price:30000,
    
    }
    ]
  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {products.map((product)=>(
        <div key={product.id}>
            
            <h1>{product.name}</h1>
            <p>Price: ₹{product.price}</p>
            <Link href={`/products/${product.id}`}>View Details</Link>
        
        </div>
      ))}
    </div>
  )
}
