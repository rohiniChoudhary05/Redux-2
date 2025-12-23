import { getUserApisHook } from "../CustomHook/UserCustomHook"

const Users = () => {
const { data, isPending } = getUserApisHook();

 if(isPending) return <h1>Loading....</h1>
 
  
  return (
    <div>
        <h1 className="text-4xl font-extrabold">Name</h1>
      {
        data?.map(( user) =>{
     return <div key={user.id}>
       <h1>{user.username}</h1>
     </div>
        })
      }
    </div>
  )
}

export default Users