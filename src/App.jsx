// import { useState } from 'react'
// import './App.css'
import { Link, useNavigate } from 'react-router-dom';
import { useRef, useState } from 'react';
import axios from 'axios';
import bg1 from './assets/bg1.avif'
import logo from './assets/Logo_png.png';
import mainlogo from './assets/frontpage.svg'
import menu from './assets/menubar.png'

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
  const scrollRef = useRef();

  const handleLangugage = ()=>{
    scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    navigate('/Languages')
  }

  const [contactresult,setcontactresult] = useState()
  const [input,setinput] = useState({
    name:'',
    mobile:'',
    email:'',
    message:''
  })

  const handleChange = (event)=>{
    const {name,value} = event.target;
    setinput(prevData =>({
      ...prevData, [name]: value
    }));
  }

    const handleContact = (event)=>{
      event.preventDefault();

      axios.post('http://localhost:5001/informcontact',input)
      .then((res)=>{
        if(res.data.status===200){
          setcontactresult('We are Received your Data')
          // setinput({name:'', mobile:'', email:'', message:''})
          setTimeout(()=>{
            window.location.reload()
          },2000)
        }
        else{
          setcontactresult('others ',res.data.result)
        }
      })
      .catch((error)=>{
        console.error("Server Error:", error);
        setcontactresult("Server Error. Try again later.");
      })
    }



  return (
          <div className='overall m-1 p-4 md:p-10 bg-green-400/30'>
            {/* Navbar */}
            <div className='navbar flex flex-col md:flex-row justify-between items-center rounded-xl'>
              <img className='w-32 md:w-40 ml-5 p-2 m-2' src={logo} alt="Logo" />
              <div className='menubar '>
              <ul className="flex flex-wrap justify-center md:justify-end items-center gap-4 md:gap-6 text-black font-medium text-lg pr-0 md:pr-8 mt-4 md:mt-0">
                <li className="hover:text-blue-600 cursor-pointer transition">About Us</li>
                <li className="hover:text-blue-600 cursor-pointer transition"><Link to='/Courseview'> Courses</Link></li>
                <li className="hover:text-blue-600 cursor-pointer transition"><Link to = '/Loginpage'>Login  </Link></li>
                <li className="hover:text-blue-600 cursor-pointer transition"><Link to = '/Forum'>Forum </Link> </li>
                <li className="hover:bg-blue-700 text-white bg-blue-600 px-4 py-2 rounded-full cursor-pointer transition"><Link to = '/Signuppage'>Sign Up</Link></li>
              </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white py-2 px-4 text-center flex items-center justify-center gap-2 animate-pulse w-full max-w-7xl mx-auto rounded-xl shadow-lg">
            <span className="font-bold">🎉 Month-End Mega Offer!</span>
            <span className="hidden sm:inline">
              Get up to <span className="underline font-extrabold">40% OFF</span> on all courses.
            </span>
            <Link to = '/Enroll'><button className="ml-4 bg-white text-red-600 font-semibold px-3 py-1 rounded-lg hover:bg-gray-100 transition">
              Enroll Now
            </button></Link>
          </div>

          <div className="hero flex flex-col md:flex-row justify-center items-center bg-white rounded-xl mt-4 w-full max-w-7xl mx-auto p-6 shadow-md">
            {/* Left Side Content */}
            <div className="flex flex-col items-start gap-6 text-center md:text-left max-w-xl">
              <h1 className="text-l font-medium md:text-4xl text-gray-900 leading-tight">
                Learn <span className="text-blue-600">Programming</span> & <br /> 
                Kickstart Your Career 🚀
              </h1>
              <p className="text-gray-700 text-lg">
                Hands-on courses, expert trainers, and career guidance to make you job-ready.
              </p>
              <div className="flex gap-4">
                <Link to = '/Enroll' >
                <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">
                  Get Started
                </button></Link>
                <Link to='/Courses'><button className="border border-blue-600 text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-blue-50 transition">
                  Explore Courses
                </button></Link>
              </div>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
                  <div className="bg-white shadow-md rounded-xl p-6 text-left">
                    <span className="font-heading text-2xl text-blue-800 tracking-wide"> Vision </span>
                    <p className="mt-2 text-gray-700 text-lg">To create skilled, confident, and job-ready professionals who succeed in today’s competitive world.</p>
                  </div>

                  <div className="bg-white shadow-md rounded-xl p-6 text-left">
                    <span className="font-heading text-2xl text-blue-800 tracking-wide">Mission</span>
                    <p className="mt-2 text-gray-700 text-lg"> To provide quality, practical, and industry-focused training with guidance, hands-on projects, and career support.</p>
                  </div>
                </div>
              
            </div> 

            <div className="mt-6 md:mt-0">
              <img src={mainlogo} alt="Hero Graphic" className="w-full max-w-md" />
            </div>
          </div> 


          <div className="highlights bg-white mt-5 mx-auto rounded-xl w-full max-w-7xl p-6 shadow-md">
            <h2 className="font-bold text-2xl md:text-3xl text-blue-800 font-serif mb-8 text-center">
              What Makes Us Different?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">👨‍🏫 Expert Trainers</h3>
                <p className="text-gray-700">Learn from industry professionals with 10+ years of experience.</p>
              </div>

              {/* Card 2 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">💼 100% Placement Support</h3>
                <p className="text-gray-700">Dedicated placement team ensures you are job-ready from day one.</p>
              </div>

              {/* Card 3 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">🖥 Hands-on Projects</h3>
                <p className="text-gray-700">Work on real-time projects that mirror industry challenges.</p>
              </div>

              {/* Card 4 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">📜 Certification</h3>
                <p className="text-gray-700">Receive industry-recognized certificates to boost your career.</p>
              </div>

              {/* Card 5 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">📈 Career Guidance</h3>
                <p className="text-gray-700">Step-by-step mentoring to guide your career path.</p>
              </div>

              {/* Card 6 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">🌐 Flexible Learning</h3>
                <p className="text-gray-700">Choose from online, offline, or hybrid learning options.</p>
              </div>
            </div>
          </div>


          <div className="courses bg-white mt-5 mx-auto rounded-xl w-full max-w-7xl p-6 shadow-md">
            <h2 className="font-bold text-2xl md:text-3xl text-blue-800 font-serif mb-8 text-center">
              Popular Courses
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {/* Course Card 1 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <div>
                  <img src={python} alt="Python" className="h-14 mb-4" />
                  <h3 className="text-xl font-semibold text-blue-700 mb-2">Python Programming</h3>
                  <p className="text-gray-700 mb-3">Beginner friendly course with real-world projects.</p>
                  <p className="text-sm text-gray-500">Duration: 3 Months</p>
                </div>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Learn More
                </button>
              </div>

              {/* Course Card 2 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <div>
                  <img src={java} alt="Java" className="h-14 mb-4" />
                  <h3 className="text-xl font-semibold text-blue-700 mb-2">Java Full Stack</h3>
                  <p className="text-gray-700 mb-3">Master backend + frontend development with Java.</p>
                  <p className="text-sm text-gray-500">Duration: 4 Months</p>
                </div>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Learn More
                </button>
              </div>

              {/* Course Card 3 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <div>
                  <img src={jscript} alt="JavaScript" className="h-14 mb-4" />
                  <h3 className="text-xl font-semibold text-blue-700 mb-2">JavaScript + React</h3>
                  <p className="text-gray-700 mb-3">Frontend mastery with React, Tailwind, and JS.</p>
                  <p className="text-sm text-gray-500">Duration: 3.5 Months</p>
                </div>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Learn More
                </button>
              </div>

              {/* Course Card 4 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <div>
                  <img src={csharp} alt="CSharp" className="h-14 mb-4" />
                  <h3 className="text-xl font-semibold text-blue-700 mb-2">C# & .NET Development</h3>
                  <p className="text-gray-700 mb-3">Build enterprise apps with Microsoft technologies.</p>
                  <p className="text-sm text-gray-500">Duration: 4 Months</p>
                </div>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Learn More
                </button>
              </div>

              {/* Course Card 5 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <div>
                  <img src={php} alt="PHP" className="h-14 mb-4" />
                  <h3 className="text-xl font-semibold text-blue-700 mb-2">PHP & MySQL</h3>
                  <p className="text-gray-700 mb-3">Learn web backend with PHP and database integration.</p>
                  <p className="text-sm text-gray-500">Duration: 3 Months</p>
                </div>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Learn More
                </button>
              </div>

              {/* Course Card 6 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <div>
                  <img src={sql} alt="SQL" className="h-14 mb-4" />
                  <h3 className="text-xl font-semibold text-blue-700 mb-2">SQL & Database Management</h3>
                  <p className="text-gray-700 mb-3">Master relational databases and advanced queries.</p>
                  <p className="text-sm text-gray-500">Duration: 2.5 Months</p>
                </div>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-hidden whitespace-nowrap bg-white py-4 mt-5 w-full max-w-7xl mx-auto rounded-xl">
              <span className='block font-bold text-2xl md:text-3xl text-blue-800 font-serif mb-6 text-center'>Popular Developing Languages</span>
              <div className="relative flex items-center">
              <div ref={scrollRef} className='flex gap-20 px-4 overflow-x-auto scroll-smooth whitespace-nowrap w-full scrollbar-hide'>
                <img src={python} alt="Python" className="h-12 ml-2" />
                <img src={php} alt="PHP" className="h-12" />
                <img src={jscript} alt="JavaScript" className="h-12" />
                <img src={java} alt="Java" className="h-12" />
                <img src={tailwind} alt="Tailwind" className="h-14" />
                <img src={csharp} alt="CSharp" className="h-12" />
                <img src={c} alt="C" className="h-12" />
                <img src={cplus} alt="C++" className="h-12" />
                <img src={css} alt="CSS" className="h-12" />
                {/* <img src={flutter} alt="Flutter" className="h-12" /> */}
                {/* <img src={go} alt="Go" className="h-12" /> */}
                {/* <img src={kotlin} alt="Kotlin" className="h-12" /> */}
                {/* <img src={sql} alt="SQL" className="h-12" /> */}
                {/* <img src={swift} alt="Swift" className="h-12" />
                <img src={ts} alt="TypeScript" className="h-12" /> */}
              </div>
                <img onClick={handleLangugage} src={arrow} alt="Rightarrow" className="absolute right-2 cursor-pointer rounded-full p-1 hover:bg-blue-200" />
              </div>
            </div>




          {/* Upcoming Batches Section */}
          <div className="upcoming bg-white mt-5 mx-auto rounded-xl w-full max-w-7xl p-6 shadow-md">
            <h2 className="font-bold text-2xl md:text-3xl text-blue-800 font-serif mb-8 text-center">
              Upcoming Batches 📅
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Batch 1 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">Python Programming</h3>
                <p className="text-gray-700 mb-2">Mode: Online</p>
                <p className="text-gray-500 mb-2">Start Date: <span className="font-medium">22 Aug 2025</span></p>
                <Link to = '/Enroll'><button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Enroll Now
                </button></Link>
              </div>

              {/* Batch 2 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">Full Stack Development</h3>
                <p className="text-gray-700 mb-2">Mode: Classroom</p>
                <p className="text-gray-500 mb-2">Start Date: <span className="font-medium">5 Sep 2025</span></p>
                <Link to = '/Enroll'><button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Enroll Now
                </button></Link>
              </div>

              {/* Batch 3 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">Data Science & AI</h3>
                <p className="text-gray-700 mb-2">Mode: Hybrid</p>
                <p className="text-gray-500 mb-2">Start Date: <span className="font-medium">12 Sep 2025</span></p>
                <Link to = '/Enroll'><button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Enroll Now
                </button></Link>
              </div>
            </div>
          </div>

          {/* Free Resources Section */}
          <div className="resources bg-white mt-5 mx-auto rounded-xl w-full max-w-7xl p-6 shadow-md">
            <h2 className="font-bold text-2xl md:text-3xl text-blue-800 font-serif mb-8 text-center">
              Free Learning Resources 📘
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {/* Resource 1 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">📄 Python Cheatsheet</h3>
                <p className="text-gray-700 mb-3">Quick reference guide for Python basics and advanced topics.</p>
                <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Download PDF
                </button>
              </div>

              {/* Resource 2 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">📝 SQL Practice Questions</h3>
                <p className="text-gray-700 mb-3">Boost your database skills with 100+ SQL challenges.</p>
                <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Start Practice
                </button>
              </div>

              {/* Resource 3 */}
              <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">📚 Java Interview Guide</h3>
                <p className="text-gray-700 mb-3">Top 50 interview questions & answers for Java developers.</p>
                <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Read Now
                </button>
              </div>
            </div>
          </div>


          {/* FAQ Section */}
          <div className="faq bg-white mt-5 mx-auto rounded-xl w-full max-w-7xl p-6 shadow-md">
            <h2 className="font-bold text-2xl md:text-3xl text-blue-800 font-serif mb-8 text-center">
              Frequently Asked Questions ❓
            </h2>

            <div className="space-y-4">
              {/* FAQ 1 */}
              <details className="p-4 bg-blue-50 rounded-xl cursor-pointer">
                <summary className="font-semibold text-blue-700">What is the duration of courses?</summary>
                <p className="text-gray-700 mt-2">Most of our courses range from 2 to 6 months, depending on the program.</p>
              </details>

              {/* FAQ 2 */}
              <details className="p-4 bg-blue-50 rounded-xl cursor-pointer">
                <summary className="font-semibold text-blue-700">Do you provide placement support?</summary>
                <p className="text-gray-700 mt-2">Yes ✅, we provide placement training, mock interviews, and company tie-ups.</p>
              </details>

              {/* FAQ 3 */}
              <details className="p-4 bg-blue-50 rounded-xl cursor-pointer">
                <summary className="font-semibold text-blue-700">Are classes available online?</summary>
                <p className="text-gray-700 mt-2">Yes, we offer Online, Classroom, and Hybrid modes for most courses.</p>
              </details>

              {/* FAQ 4 */}
              <details className="p-4 bg-blue-50 rounded-xl cursor-pointer">
                <summary className="font-semibold text-blue-700">Can I pay the fees in installments?</summary>
                <p className="text-gray-700 mt-2">Yes, EMI options are available for selected courses.</p>
              </details>

              {/* FAQ 5 */}
              <details className="p-4 bg-blue-50 rounded-xl cursor-pointer">
                <summary className="font-semibold text-blue-700">Do you provide certificates?</summary>
                <p className="text-gray-700 mt-2">Yes 🎓, all students get an industry-recognized certificate after completion.</p>
              </details>
            </div>
          </div>

          {/* Contact Us Section */}
          <div className="contact bg-white mt-5 mx-auto rounded-xl w-full max-w-7xl p-6 shadow-md">
            <h2 className="font-bold text-2xl md:text-3xl text-blue-800 font-serif mb-8 text-center">
              Contact Us 📩
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Form */}
              <form onSubmit={handleContact} className="space-y-4">
                <input
                  type="text" onChange={handleChange} value={input.name} name='name'
                  placeholder="Your Name"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="tell" onChange={handleChange} value={input.mobile} name='mobile'
                  placeholder="Your Mobile"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email" onChange={handleChange} value={input.email} name='email'
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <textarea
                  placeholder="Your Message" onChange={handleChange} value={input.message} name='message'
                  rows="5"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                ></textarea>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Send Message
                </button>
                {contactresult && <p>{contactresult}</p>}
              </form>

              {/* Contact Info + Map */}
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-xl">
                  <p className="font-semibold text-blue-700">📍 Address:</p>
                  <p className="text-gray-700">Erode</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-xl">
                  <p className="font-semibold text-blue-700">📞 Phone:</p>
                  <p className="text-gray-700">+91 00000 00000</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-xl">
                  <p className="font-semibold text-blue-700">✉️ Email:</p>
                  <p className="text-gray-700">greencode@institute.com</p>
                </div>

                {/* Google Map */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.2371498792956!2d77.71522987476306!3d11.340498449005305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96f27dce0a63d%3A0xb2f9fbcda2a0a7c4!2sVCare%20Skin%20%26%20Hair%20Clinic%20-%20Erode!5e0!3m2!1sen!2sin!4v1692211337687!5m2!1sen!2sin"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  className="rounded-xl shadow"
                ></iframe>
              </div>
            </div>
          </div>


          {/* Blended Footer */}
          <footer className="w-full mt-10">
            <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col items-center space-y-6 text-gray-800">

              {/* Institute Name / Logo */}
              <h2 className="text-2xl font-bold tracking-wide text-blue-800">IT Training Institute</h2>
              <p className="text-gray-700 text-sm text-center max-w-md">
                Empowering students with industry-ready IT skills through expert training, real projects, and placement support.
              </p>

              {/* Quick Links */}
              <ul className="flex flex-wrap justify-center gap-6 text-sm font-medium">
                <li><a href="#courses" className="hover:text-blue-600">Courses</a></li>
                <li><a href="#about" className="hover:text-blue-600">About</a></li>
                <li><a href="#faq" className="hover:text-blue-600">FAQ</a></li>
                <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
              </ul>

              {/* Social Icons */}
              <div className="flex space-x-5 text-lg">
                <a href="#" className="hover:text-blue-600">🌐</a>
                <a href="#" className="hover:text-blue-600">📘</a>
                <a href="#" className="hover:text-blue-600">📸</a>
                <a href="#" className="hover:text-blue-600">🐦</a>
                <a href="#" className="hover:text-blue-600">🎥</a>
              </div>

              {/* Divider Line */}
              <div className="w-full border-t border-gray-300"></div>

              {/* Copyright */}
              <p className="text-gray-600 text-sm">© 2025 IT Training Institute | All Rights Reserved</p>
            </div>
          </footer>
            
            </div>

  )
}

export default App
