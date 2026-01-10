'use client'
import { useQueryClient, useQuery } from "@tanstack/react-query";
import React from "react";
interface Product {
  id: number;
  title: string;
  price: number;
  quantity: number;
}
interface Cart {
  id: number;
  products: Product[];
  discountedTotal: number;
}
interface CartResponse {
  total: number;
  carts: Cart[];
}
export default function ReactQuery() {

  const { data, isLoading, refetch, error } = useQuery<CartResponse>({
    queryKey: ["carts"],
    queryFn:async()=>{
      const response=await fetch("https://dummyjson.com/carts");
      if(!response.ok){
        throw new Error ("failed to fetch")
      }
      return response.json();
    },
    staleTime:2*60*1000,
  });
  if(isLoading) return <h1>Loading...</h1>
  if (error) return <h1>Error...</h1>
  return(
  <div>
    {data?.carts.map((cart:Cart) =>(
  <div key={cart.id}>
    <li>
      {cart.discountedTotal}
    </li>
  <ul>
    {cart.products.map((product:Product)=>(
      <li key={product.id}>{product.title}</li>
    ))}
  </ul>
  </div>
    ))}
  </div>
)
}

