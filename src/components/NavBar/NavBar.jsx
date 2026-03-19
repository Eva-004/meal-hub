import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../../assets/food.png';

const NavBar = () => {
    
    const [open, setOpen]= useState(false)

    return (
        <div className="navbar bg-base-100 shadow-sm gap-4 md:gap-10 ">
  <div className="navbar-start">
   <div>
   <span className='flex justify-between items-center gap-2 ' onClick={()=> setOpen(!open)}>
    {
       open ? <X className='w-20'></X> : <Menu className='md:hidden cursor-pointer w-20'></Menu>
    }
    <span className='flex  items-center gap-2'>
        <img src={logo} alt="" className='w-10 h-10 rounded-full' />
        <h2 className='font-bold  md:text-2xl'>Meal Hub</h2>
    </span>
   </span>
   <ul className={`md:hidden absolute bg-base-200 menu ${open ? 'top-15' : '-top-100'}`}>
    <li>Home</li>
    <li>About</li>
    <li>Order</li>
    <li>Blog</li>
   </ul>
   </div>
  </div>
  <div className="navbar-center">
    <ul className="menu menu-horizontal px-1 hidden md:flex  justify-between items-center gap-10">
      <li><a href='#'>Home</a></li>
        <li>About</li>
        <li>Order</li>
        <li>Blog</li>
    </ul>
  </div>
  <div className="navbar-end ">
    <button className='btn btn-primary text-white text-md '>Sign Out</button>
  </div>
</div>
    );
};

export default NavBar;