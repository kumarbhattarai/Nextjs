'use client'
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
export default function ClientFetch() {
    const[loading,setLoading]=React.useState(false);
    const[data,setData]=React.useState<Product[]>([]);
async function fetchListOfProducts(){
    try{
        setLoading(true);
    const res=await fetch('https://dummyjson.com/products');
    const result=await res.json();
    if(result)
    {
        setData(result?.products);
    }}catch(e){
    console.log("error",e);
}
finally{
    setLoading(false);
}
}

React.useEffect(()=>{
    fetchListOfProducts();
}, [])

if(loading){
    return <div>Loading...</div>
}
  return (
    <div>
      <h1>Client Side Data Fetching</h1>
      <h1>
        {
           
            data?.map(prod => (
                <div key={prod.id}>
                    {prod.title}
                    {prod.price}
                </div>
            ))
        }
      </h1>
    </div>
  )
}
