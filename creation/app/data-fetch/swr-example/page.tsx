"use client"

interface comment{
  id:number;
  body:string;
}
interface CommentResponse{
comments:comment[];
total:number;
}

import React from 'react'
import useSWR from 'swr';
  const fetcher= (url:string)=>fetch(url).then(res=>res.json()) 
export default function SwrExample() {
const {data,error,isLoading,mutate}=useSWR("https://dummyjson.com/comments",fetcher,{
  revalidateOnFocus:true,
  refreshInterval:30000,
  errorRetryCount:5,
});
if(isLoading)return <div>Loading...</div>

console.log("data",data);
console.log("error",error);
console.log("isLoading",isLoading);
function handleRefresh(){
  mutate();
}
  return (
    <div>
      {data?.comments.map((comment:comment) =>(
        <div key={comment.id}>
        <li>{comment.body}</li>
        </div>
      ))}
      <button onClick={handleRefresh}>refresh</button>
    </div>
  )
}
