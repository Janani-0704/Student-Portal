// import { useState } from 'react'
import Navbar from '../Navbar'

function Navbar(){

    return(

    <div className='overall m-1 p-10 bg-[#a2a7a3]' >
        <div className='navbar flex justify-between items-center  '>
            <img className='w-40 ml-5' src={logo} alt="Logo" />
            <ul className="flex gap-6 justify-end items-center text-black font-medium text-lg pr-8">
                <li className="hover:text-blue-600 cursor-pointer transition">About Us</li>
                <li className="hover:text-blue-600 cursor-pointer transition">Courses</li>
                <li className="hover:text-blue-600 cursor-pointer transition">Login</li>
                <li className="hover:text-white bg-blue-600 px-4 py-2 rounded-full cursor-pointer transition">Sign Up</li>
            </ul>
        </div>
    </div>
    )
}

export default Navbar