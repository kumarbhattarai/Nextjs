export default async function Products({params}:{params:{slug:string[]}}) {
    const slug = await params;
    console.log(slug);
    return(
        <div>
            <h1>Catch All Routes</h1>
        
        </div>
    )
}