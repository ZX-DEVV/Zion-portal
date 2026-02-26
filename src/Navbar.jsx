import React from 'react';
import { FaHome } from "react-icons/fa";

function Navbar() {
  return (
    <section className='absolute top-0 left-0 bg-zinc-950/50 w-1/9 h-full p-2'>
      <span className='w-full h-12'><img src=''/></span>
      <button className='w-full h-12 rounded-md bg-zinc-700 text-white text-xl font-semibold flex gap-2 justify-start items-center px-4 '><FaHome />
Home</button>
    
    </section>
  );
}

export default Navbar;