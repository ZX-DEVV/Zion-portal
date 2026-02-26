import React from 'react';
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { GiMiner } from "react-icons/gi";
import { RiVipCrownLine } from "react-icons/ri";
import { MdMoneyOff } from "react-icons/md";
import { FaCreditCard } from "react-icons/fa";
import Navbar from './Navbar';
export default function Dash() {
  return (
    <div className="bg-zinc-900 w-screen h-screen  justify-center items-center ">
      <Navbar/>
      
      <section className='absolute right-0 w-8/9 h-screen flex flex-col gap-4 justify-start items-start p-10'>
    
      <Cards></Cards>
           
        
        <section className='flex flex-col w-full'>
            <div className='w-full h-20 bg-zinc-500/20 rounded-md'>
            </div>
        </section> 
      </section>
      
    </div>
  );
}
















const Cards = () => {
  return (
    <div className='flex-row flex  gap-6'>
       <div className='w-74 h-30 bg-green-500/20 rounded-lg p-6'>
           <h1 className='text-green-500 flex justify-start items-center gap-2 text-xl font-bold'><MdOutlineAccountBalanceWallet />Total balance</h1>
           <h1 className='text-white text-2xl font-thin'>$ 0.00</h1>
       </div>    
       <div className='w-74 h-30 bg-red-500/20 rounded-lg p-6'>
           <h1 className='text-red-500 text-xl font-bold flex justify-start items-center gap-2 '><MdMoneyOff />
Debt</h1>
           <h1 className='text-white text-2xl font-thin'>$ 0.00</h1>
         </div>   
         <div className='w-74 h-30 bg-yellow-500/20 rounded-lg p-6'>
             <h1 className='text-yellow-500 text-xl font-bold flex justify-start items-center gap-2 '><RiVipCrownLine />
Subscribtions MO</h1>
             <h1 className='text-white text-2xl font-thin'>$ 200.40</h1>
         </div>  
         <div className='w-74 h-30 bg-emerald-500/20 rounded-lg p-6'>
             <h1 className='text-emerald-500 text-xl font-bold flex justify-start items-center gap-2 '><GiMiner />
MINER</h1>
             <h1 className='text-white text-2xl font-thin'>$ 200.40</h1>
         </div>  
         <div className='w-74 h-30 bg-cyan-500/20 rounded-lg p-6'>
             <h1 className='text-cyan-500 text-xl font-bold flex justify-start items-center gap-2 '><FaCreditCard />

               ACC CARDS</h1>
             <h1 className='text-white text-2xl font-thin'>$ 200.40</h1>
         </div>  
         
    </div>
    
  )
}