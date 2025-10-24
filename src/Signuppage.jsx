import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import bg1 from './assets/bg1.avif'
import bg2 from './assets/bg2.jpeg'
import bg3 from './assets/bg3.webp'
import { useEffect } from "react";

function Signuppage() {
  const [input, setinput] = useState({
    name: '',
    regno:'',
    course:'',
    email: '',
    mobileno:'',
    password: '',
    conpassword: ''
  });

  const [result, setresult] = useState();
  const [passworderror, setpassworderror] = useState('');
  const [conpassworderror, setconpassworderror] = useState('');
  const[coursename,setcoursename]=useState()

  useEffect(()=>{
    axios.post('http://localhost:5001/courseRetrive')
    .then((res)=>{
      console.log(res.data.result);
      setcoursename(res.data.result)
    })
  },[])

  const handleChange = (event) => {
    const { name, value } = event.target;
    setinput(prevData => ({
      ...prevData,
      [name]: value
    }));

    if (name === "password" || name === "conpassword") {
      validation({ ...input, [name]: value });
    }
  };

  const validation = (data = input) => {
    let valid = true;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{5,}$/;

    if (!passwordRegex.test(data.password)) {
      setpassworderror("Password must be at least 5 characters and include uppercase, lowercase, number, and special character.");
      valid = false;
    } else {
      setpassworderror('');
    }

    if (data.password !== data.conpassword) {
      setconpassworderror("Password and Confirm Password do not match.");
      valid = false;
    } else {
      setconpassworderror('');
    }

    return valid;
  };

  const handleClick = (event) => {
    event.preventDefault();

    if (validation()) {
      axios.post('http://localhost:5001/register', input)
        .then((response) => {
          console.log(response.data.message);
          setresult(response.data.message);
          setTimeout(() => {
            setinput({name: '', regno:'', course:'', email: '', mobileno:'', password: '', conpassword: ''})
            setresult("")
        }, 2000);
        })
        .catch((error) => {
          console.log(error.message);
          setresult("Registration failed.");
        });
    }
  };

  return (
        <div className="min-h-screen flex items-center justify-center bg-green-400/30 px-4">
            <div className="w-full max-w-md bg-white shadow-md rounded-xl p-8 " >
             <form className="space-y-5" onSubmit={handleClick}>
             <h4 className="text-2xl font-bold text-center text-blue-800 mb-6 font-serif">Register</h4>

                <input type="text" onChange={handleChange} value={input.name} name="name" placeholder="Enter your Name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <input type="text" onChange={handleChange} value={input.regno} name="regno" placeholder="Enter your Regno"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>


                {
                  coursename && 
                  <>
                    <select name="course" value={input.course} onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">-- Select Course --</option>
                    {
                      coursename.map((item,index)=>(
                        <option key={index} value={item.subject_name} >{item.subject_name}</option>
                      ))
                    }
                  
                </select>
                  </>
                }


                <input type="email" onChange={handleChange} value={input.email} name="email" placeholder="Enter your Email ID" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <input type="number"  onChange={handleChange} value={input.mobileno} name="mobileno" placeholder="Enter your Mobile No" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                
                <div>
                    <input type="password" onChange={handleChange} value={input.password} name="password" placeholder="Enter your Password" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                    {passworderror && <small className="text-danger">{passworderror}</small>}
                </div>

                <div className="mb-3">
                    <input type="password" onChange={handleChange} value={input.conpassword} name="conpassword" placeholder="Enter Confirm Password" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                    {conpassworderror && <small className="text-danger">{conpassworderror}</small>}
                </div>

                <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200">Register</button>
                <div className="text-right">
                    <Link to="/Loginpage" className="text-sm hover:underline">Already Have Account</Link>
                </div>
      
            {result && <p className="mt-4 text-xl text-center text-blue-800 font-bold font-large">{result}</p>}
            </form>
        </div>
    </div>
    )}

export default Signuppage;
