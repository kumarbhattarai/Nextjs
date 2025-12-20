'use client';

import { useEffect } from "react";

export default function ErrorExample({error,reset}:{error:Error&{digest?:string},reset:()=>void }) {
    useEffect(()=>{

    },[error]);
  return (
    <div className="text-3xl font-bold text-red-600 flex items-center justify-center h-screen">
      {error.message||"Something went wrong!"}
    </div>
  )
}
