import React from 'react'
import { Metadata } from 'next'
const dummyData={
    "page-1":{
        title:"Page One",   
        description:"This is the first page."
    },
    "page-2":{
        title:"Page Two",
        description:"This is the second page."
    }
}

export async function generateMetadata({params}:{params:{slug:string}}):Promise<Metadata>{
const {slug}= await params
const data=dummyData[slug as keyof typeof dummyData]
 if (!data) {
    return {
      title: "Not Found",
      description: "Invalid page",
    };
  }
return{
    title:data.title,
    description:data.description
}
}

export default async function MetadataExample({params}:{params:{slug:string}}) {
    const {slug} = await params
    console.log(slug);
    const data=dummyData[slug as keyof typeof dummyData]
    console.log(data);
    if (!data) {
    return (
        <div>
            <h1>Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
        </div>
    )
  } 
  return (
    <div>
        <h1>{data.title}</h1>
        <p>{data.description}</p>
    </div>
  )
}
