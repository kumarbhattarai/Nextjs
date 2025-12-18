import React from 'react'
async function getData(){
    await new Promise((resolve)=>setTimeout(resolve,2000));
    return "data loaded";
}
export default async function  Loading() {
    const data= await getData();
    console.log(data);
  return (
    <div>
      {data}
    </div>
  )
}
