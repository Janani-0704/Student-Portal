import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

import bg1 from './assets/bg1.avif'
import loginimg from './assets/logingirl.png'

function Loginpage() {
  const [loginpage, setloginpage] = useState({
    regno: '',
    password: ''
  });

  const [message, setmessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setloginpage(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleLogin = (event) => {
    event.preventDefault();
    console.log("Demo")
    axios.post('http://localhost:5001/loginpage', loginpage)
      .then((res) => {
       if(res.data.status===200){
         setmessage(res.data.message);
         console.log('Result data: ',res.data.userdata.name,res.data.userdata.course_code,res.data.userdata.course)
        setTimeout(() => {
          navigate('/Welcome',{state:{username:res.data.userdata.name,coursecode:res.data.userdata.course_code,regno: res.data.userdata.regno,
            coursename:res.data.userdata.course,exam1:res.data.userdata.exam_set1, exam2:res.data.userdata.exam_set2,
            exam3:res.data.userdata.exam_set3}});
        }, 3000);
       }
        // window.location.reload();
      })
      .catch((error) => {
        console.log(error.message);
        setmessage('Login Failed');
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center  px-4 bg-cover bg-center bg-black-100">
    
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-8">
        <h2 className="text-2xl font-bold text-center text-blue-800 mb-6 font-serif">Login</h2>

        <form onSubmit={handleLogin} className="space-y-5">
          <input type="text" name="regno" value={loginpage.regno} onChange={handleChange} placeholder="Enter Your Reg Number"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>

          <input type="password" name="password" value={loginpage.password} onChange={handleChange} placeholder="Enter Your Password"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200">
            Login </button>

          <div className="text-right">
            <Link to="/forgot-password" className="text-sm hover:underline">Forgot Password?</Link>
          </div>
        </form>

        {message && (<p className="mt-4 text-xl text-center text-blue-800 font-bold font-large">{message}</p>)}
      </div>
    </div>
  );
}

export default Loginpage;
