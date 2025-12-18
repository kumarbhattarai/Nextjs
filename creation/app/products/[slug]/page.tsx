import React from 'react'

export default  async function ProductDetails({params}:{params:{slug:string}}) {
const {slug}= await params;
  console.log(slug);
  return (
    <div>
      product details component{slug}
    </div>
  )
}
