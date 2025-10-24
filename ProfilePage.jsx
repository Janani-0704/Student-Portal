import { Link, useNavigate } from 'react-router-dom';
import { useRef } from 'react';

import logo from './assets/Logo_png.png';

function ProfilePage (){

     const navigate = useNavigate();
  const scrollRef = useRef();

  const handleLangugage = ()=>{
    scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    navigate('/Languages')

  }
  const handleCourses = ()=>{
    navigate('/Courses')
  }

  const handleLogin =()=>{
    navigate('/Loginpage')
  }

  const handleSignup = ()=>{
    navigate('/Signuppage')
  }

    return(

         <div className='overall m-1 p-4 md:p-10 bg-blue-400/30'>
          <div>
            <h1>Welcom, {Profiler.name}</h1>
            <button onClick={()=>navigate('/App')}>Logout</button>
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
      <Link to='/syllabus'><div
        key={index}
        className="bg-gradient-to-br from-blue-50 via-white to-blue-50 shadow-lg rounded-xl p-5 text-center font-semibold text-gray-800 hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-br hover:from-blue-100 hover:via-white hover:to-blue-100 transition-all duration-300 ease-in-out cursor-pointer"
      >
        {item}
      </div></Link>
    ))}
  </div>
</div>


</div>

    )}

export default ProfilePage