// import { useState } from 'react'
// import './App.css'
import { useNavigate } from 'react-router-dom';
import logo from './assets/Logo.jpg';
import mainlogo from './assets/frontpage.svg'

import python from './assets/logos/python.png'
import php from './assets/logos/php.png'
import jscript from './assets/logos/js.png'
import tailwind from './assets/logos/tailwind.png'
import c from './assets/logos/c.webp'
import cplus from './assets/logos/c++.png'
import css from './assets/logos/css.png'
import flutter from './assets/logos/flutter.png'
import go from './assets/logos/go.png'
import java from './assets/logos/java.png'
import kotlin from './assets/logos/kotlin.png'
import sql from './assets/logos/sql.png'
import swift from './assets/logos/swift.jpeg'
import ts from './assets/logos/ts.png'
import csharp from './assets/logos/csharp.jpeg'

import arrow from './assets/arrow_right.png'

import location from './assets/location.png'
import mail from './assets/mail.png'
import contact from './assets/contact.png'

// import Navbar from '../Navbar';

function App() {
  
  const navigate = useNavigate();

  const handleLangugage = ()=>{
    navigate('/Languages')
  }
  const handleCourses = ()=>{
    navigate('/Courses')
  }

  return (
    <div className='overall m-1 p-10 bg-blue-400/30' >
      <div className='navbar flex justify-between items-center rounded-xl'>
        <img className='w-40 ml-5' src={logo} alt="Logo" />
        <ul className="flex gap-6 justify-end items-center text-black font-medium text-lg pr-8">
          <li className="hover:text-blue-600 cursor-pointer transition">About Us</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Courses</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Login</li>
          <li className="hover:text-white bg-blue-600 px-4 py-2 rounded-full cursor-pointer transition">Sign Up</li>
        </ul>
      </div>

      <div className='welcome flex justify-center items-center gap-50 bg-white rounded-xl mt-2 w-350 ml-5'>
        <div className="flex flex-col items-center gap-4 mt-10">
          <span className="font-bold text-3xl text-gray-800 font-serif tracking-wide animate-bounce">Your Tech Journey Starts With US</span>
          <span className="font-bold text-2xl text-blue-600 font-mono tracking-widest animate-pulse">eat(); sleep(); code(); repeat();</span>
        </div>
        <img src={mainlogo} alt="Mainlogo" />
      </div>
      <div className="overflow-hidden whitespace-nowrap bg-white py-4 mt-5 w-350 h-36 ml-5 rounded-xl">
      <span className='font-bold text-3xl text-blue-800 font-serif mb-6 flex items-center justify-center '>Popular Developing Languages</span>
       <div className="flex animate-marquee gap-16">
        <div className="flex items-center gap-25">
          <img src={python} alt="Python" className="h-12 ml-10" />
          <img src={php} alt="PHP" className="h-12" />
          <img src={jscript} alt="JavaScript" className="h-12" />
          <img src={java} alt="Java" className="h-12" />
          <img src={tailwind} alt="Tailwind" className="h-17" />
          <img src={csharp} alt="CSharp" className="h-12" />
          <img src={c} alt="C" className="h-12" />
          <img src={cplus} alt="C++" className="h-12" /> 
          <img onClick={handleLangugage} src={arrow} alt="Rightarrow" />
          <img src={css} alt="CSS" className="h-12" />
          <img src={flutter} alt="Flutter" className="h-12" />
          <img src={go} alt="Go" className="h-12" />
          <img src={kotlin} alt="Kotlin" className="h-12" />
          <img src={sql} alt="SQL" className="h-12" />
          <img src={swift} alt="Swift" className="h-12" />
          <img src={ts} alt="TypeScript" className="h-12" />
        </div>
        </div>
      </div>
      <div className='courses flex flex-col items-center bg-white mt-5 ml-5 rounded-xl w-350 p-6 shadow-md'>
        <span className='font-bold text-3xl text-blue-800 font-serif mb-6'>Trending Courses</span>
        <ul className='flex gap-16 items-center text-gray-700 font-medium text-lg '>
          <li className="hover:text-blue-600 cursor-pointer transition">Data Science</li>
          <li className="hover:text-blue-600 cursor-pointer transition">CyberSecurity</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Full Stack Development</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Machine Learning / AI</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Cloud Computing</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Digital Marketing</li>
          <img onClick={handleCourses} src={arrow} alt="Rightarrow" />
        </ul>
      </div>
      
    <div className='footer text-black mt-5 p-6 h-40 font-medium text-lg'>
      <div className='flex justify-between items-start h-full'>
        <div className='leftside'>
          <div className='flex gap-4 m-3'>
           <img src={location} alt="Location" className="h-5" />
           <span>Erode</span>
          </div>
          <div className='flex gap-4 m-3'>
           <img src={contact} alt="Contact" className="h-5" />
           <span>+91 00000 00000</span>
          </div>
          <div className='flex gap-4 m-3'>
           <img src={mail} alt="Mail" className="h-5" />
           <span>xxxx23@gmail.com</span>
          </div>
        </div>

        <div className='rightside text-right mr-4 flex flex-col gap-2'>
          <span className="font-bold text-2xl text-black font-serif tracking-wide animate-bounce ">About Programming</span>
          <p>Programming is not a Science</p>
          <p><span className='font-bold text-2xl text-black font-serif '>Programming</span> is a Craft</p>
       </div>
      </div>
    </div>


    </div>
  )
}

export default App
