import React from 'react'
interface Product{
    id:number;
    title:string;
    description:string;
    category:string;
    price:number;
}
interface ProductResponse{
    products:Product[];
    total:number;
}

async function fetchProducts():Promise<ProductResponse>{
    const res= await fetch('https://dummyjson.com/products')
return res.json()
}

export default async function ServerFetch() {
    const product = await fetchProducts();
    console.log(product);
  return (
    <div>
      <h1>server side data fetching</h1>
        {/* <ul>
            {product.products.map((prod)=>(
                <li key={prod.id}>
                    {prod.title} - ${prod.price}
                </li>
            ))}
        </ul> */}

        {product.products[0].title}
        {product?.products?.map(prod => (
            <div key={prod.id}> {prod.title} - ${prod.price} under category {prod.category}</div>
        ) ) }
    </div>
  )
}
