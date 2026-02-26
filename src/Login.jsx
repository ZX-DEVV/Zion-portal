import { BsGoogle } from "react-icons/bs";
export default function Login() {
  return (
    <div className="bg-zinc-900 w-screen h-screen flex justify-center items-center ">
      <form className="w-1/4 h-1/2 bg-zinc-800 rounded-lg flex flex-col justify-center items-center gap-2">
        <h1 className="text-white text-4xl font-thin mb-5 ">
          Welcome to ZION
        </h1>
        <input className="border border-zinc-600/50 w-2/3 h-8 p-2 rounded-md text-white" placeholder="Email" type="email"></input>
        <input className="border border-zinc-600/50 w-2/3 h-8 p-2 rounded-md text-white" placeholder="Password" type="password"></input>
        <button className="w-2/3 h-8 p-1 bg-zinc-100 rounded-md mt-5 cursor-pointer">Login</button>
        <button className="w-2/3 h-8 p-1 bg-zinc-950 rounded-md text-white flex justify-center items-center gap-2 cursor-pointer"><BsGoogle />With Google</button>

        
        
        
        
      
      </form>
    
    
    
    </div>
  )
}