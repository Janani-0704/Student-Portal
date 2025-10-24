import axios from "axios"
import { Link, useNavigate } from 'react-router-dom';
import logo from "./assets/logo_png.png";
import arrow from './assets/arrow_right.png'


function Courseview (){

    const navigate = useNavigate()

    const handleCourse = ()=>{
        navigate('/Courses')
    }

    return(
           
        <div className='overall m-1 p-4 md:p-10 bg-black-100'>
            <div className='navbar flex flex-col md:flex-row justify-between items-center rounded-xl'>
                {/* <img className='w-32 md:w-40 ml-5' src={logo} alt="Logo" /> */}
                    <div className='menubar '>
                      <ul className="flex flex-wrap justify-center md:justify-end items-center gap-4 md:gap-6 text-black font-medium text-lg pr-0 md:pr-8 mt-4 md:mt-0">
                      <li className="hover:text-blue-600 cursor-pointer transition">About Us</li>
                      <li className="hover:text-blue-600 cursor-pointer transition"><Link to = '/Loginpage'>Login  </Link></li>
                      <li className="hover:bg-blue-700 text-white bg-blue-600 px-4 py-2 rounded-full cursor-pointer transition"><Link to = '/Signuppage'>Sign Up</Link></li>
                      </ul>
                    </div>
            </div>



            <div className="courses flex flex-col items-center bg-white mt-5 mx-auto rounded-xl w-full max-w-7xl p-6 shadow-md">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">🔥 Trending Languages & Courses</h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 w-full">
                    {[
                    "Python",
                    "Java",
                    "Javascript",
                    "C#",
                    "C++",
                    "PHP",
                    "TypeScript",
                    "Kotlin",
                    "Swift",
                    "Go (Golang)",
                    "Java Full Stack",
                    "MERN Full Stack",
                    "Machine Learning",
                    "Data Science",
                    "Cyber Security",
                    "Cloud Computing",
                    "UI/UX Design",
                    "Digital Marketing",
                    "C++ Programming",
                    "DevOps Engineering",
                    "Blockchain Development",
                    "Mobile App Development",
                    "AI & Chatbot Development",
                    "SQL & Database Management"
                ].map((item, index) => (  
                    <div 
                    key={index} 
                    className="bg-gradient-to-br from-blue-50 via-white to-blue-50 shadow-lg rounded-xl p-5 text-center font-semibold 
                    text-gray-800 hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-br hover:from-blue-100 hover:via-white hover:to-blue-100 
                    transition-all duration-300 ease-in-out cursor-pointer">
                    {item}
                    </div>
                ))}
                </div>
                <div className="flex justify-center w-full ">
                    <img onClick={handleCourse} src={arrow} alt="Rightarrow" className="w-20 h-20 cursor-pointer rounded-full p-3 hover:bg-blue-200 transition " />
                </div>
            </div>
      </div>
    )
}

export default Courseview;