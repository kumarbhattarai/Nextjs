

async function optional({params}:{params:{slug:string[] | undefined}}) {
const slug=await params;
console.log(slug);
  return (
    <div>
      This is optional catch all route
    </div>
  )
}

export default optional;
