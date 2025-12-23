import { getProductApiHook } from "../CustomHook/ProductCustomHook";


const Home = () => {
 const { data, isPending } = getProductApiHook();

  if(isPending) return <h1>Loading....</h1>
  
  return <div>
    <h1 className="text-4xl font-extrabold">Name</h1>
    {
    data?.map((items) =>{
      return <div key={items.id}>
        <h1>{items.title}</h1>
      </div>
    })
    }</div>;
};

export default Home;
