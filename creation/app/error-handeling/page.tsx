
async function getProduct(){
    const errorChance=Math.random()>0.5
    console.log("errorChance",errorChance);
    if(errorChance){
        throw new Error("An error occurred while fetching data");
    }
    // return "Data fetched successfully";
    return[
        {id:1,name:"Item 1"},
        {id:2,name:"Item 2"},
        {id:3,name:"Item 3"},
    ]
}

export default async function ErrorHandle() {
    const products=await getProduct();
  return (
    
    <div className="">
      <h1 className="flex items-center justify-center font-bold text-2xl">product lists </h1>
      <br />
      <div className=" grid grid-cols-3 place-items-center gap-4 p-4">
        {products.map(product=>(
            <div key={product.id}>
            <p>{product.name}</p>
            </div>
        ))}
      </div>
    </div>
  )
}
