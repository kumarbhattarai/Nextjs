'use client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools/production';
import React from 'react'

export default function ClientProvider({children}:{children:React.ReactNode}) {
    const[queryClient]=React.useState(()=>new QueryClient({
        defaultOptions:{
            queries:{
                //cache the data for 5 mins by default
                staleTime:5*60*1000,
                //set the item in cache for 30 mins
                gcTime:30*60*1000

            }
        }
    }));
  return (
<QueryClientProvider client={queryClient} >{children} 
    <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
  )
}
