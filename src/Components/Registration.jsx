/* eslint-disable no-undef */
import axios from 'axios';
import React, { useState } from 'react'
import { AiOutlineUser, AiOutlineMail, AiOutlineLock } from 'react-icons/ai'
import { PacmanLoader } from 'react-spinners';
import { toast, Zoom } from 'react-toastify';
import { FaEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router';

const Register = () => {
    const [showPassword,setShowPassword]=useState(false)
  const [isLoading,setIsLoading]=useState(false)

  const navigate=useNavigate();
    const [formData,setFromData]=useState({
"email": null,
  "password": null,
  "role": "ADMIN",
  "username": null,
"confirmPassword":null
    });
    const [allErrors,setAllErrors]=useState({nameError:"border-gray-300",emailError:"border-gray-300",passwordError:"border-gray-300",confirmPassError:"border-gray-300"})
//   ------- 
const handleRegister=(e)=>{
e.preventDefault()
    if(!formData.username) {
        setAllErrors((prev)=>({...prev,nameError:"border-red-500"}))
    }
     if(!formData.email) {
        setAllErrors((prev)=>({...prev,emailError:"border-red-500"}))
    }
     if(!formData.password) {
        setAllErrors((prev)=>({...prev,passwordError:"border-red-500"}))
    }
      if(!formData.confirmPassword) {
        setAllErrors((prev)=>({...prev,confirmPassError:"border-red-500"}))
    } 
    if(formData.password !== formData.confirmPassword) return setAllErrors((prev)=>({...prev,confirmPassError:"border-red-500"}))
setIsLoading(true)
      axios.post(
  'https://api.freeapi.app/api/v1/users/register',
  {
    email: formData.email,
  password: formData.password,
  username: formData.username
  },
  {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  }
)
.then((res) => {
toast.success('🦄 Registration successful!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Zoom,
})
setIsLoading(false)
formData.email=''
formData.password=''
formData.username=''
formData.confirmPassword=''
navigate('/login')
console.log(res);
})
.catch((err) => {
  toast.error('🦄 Registration unsuccesful!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Zoom,

})
setIsLoading(false)
  console.log(err);
});
console.log(formData);
}
    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 sm:p-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-2xl font-bold">A</div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Create your account</h1>
            <p className="text-sm text-gray-500">Join us — it's quick and easy.</p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleRegister}>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Username</span>
            <div className="mt-1 relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <AiOutlineUser />
              </span>
              <input value={formData.username}
              onChange={(e)=>{  setFromData((prev)=>({...prev,username:e.target.value}))
            setAllErrors((prev)=>({...prev,nameError:'border-gray-300'}))}
              
            }
                type="text"
                placeholder="Your display name"
                className={`w-full pl-10 pr-3 py-2 border ${allErrors.nameError} rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-200`}
              />
            </div>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Email</span>
            <div className="mt-1 relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <AiOutlineMail />
              </span>
              <input value={formData.email}
              onChange={(e)=>{ setFromData((prev)=>({...prev,email:e.target.value}))
            setAllErrors((prev)=>({...prev,emailError:'border-gray-300'}))
            }
                
            }
                type="email"
                placeholder="you@example.com"
                className={`w-full pl-10 pr-3 py-2 border ${allErrors.emailError} rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-200`}
              />
            </div>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700">Password</span>
            <div className="mt-1 relative ">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <AiOutlineLock />
              </span>
              <input
              value={formData.password}
              onChange={
                (e)=>{
                 setFromData((prev)=>({...prev,password:e.target.value}))
                 setAllErrors((prev)=>({...prev,passwordError:'border-gray-300'})) 
              }
             
            
            }
type={showPassword?"text":"password"}
placeholder="Create a password"
className={`w-full pl-10 pr-3 py-2 border ${allErrors.passwordError} rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-200`}
 />
<span className='absolute text-gray-400 flex items-center inset-y-0 right-3 cursor-pointer'
 onClick={() => setShowPassword(!showPassword)}>
{
showPassword? <FaRegEyeSlash/> : <FaEye/>
}

</span>
</div>
 </label>
<label className="block">
            <span className="text-sm font-medium text-gray-700">Confirm Password</span>
            <div className="mt-1 relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <AiOutlineLock />
              </span>
              <input
              value={formData.confirmPassword}
              onChange={(e)=>{
                 setFromData((prev)=>({...prev,confirmPassword:e.target.value}))
                 setAllErrors((prev)=>({...prev,confirmPassError:'border-gray-300'})) 
              }
             } 
 type={showPassword?"text":"password"}
 placeholder="Re-type your password"
className={`w-full pl-10 pr-3 py-2 border ${allErrors.confirmPassError} rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-200`}
/>
  <span className='absolute text-gray-400 flex items-center inset-y-0 right-3 cursor-pointer' onClick={() => setShowPassword(!showPassword)}>
{
   showPassword? <FaRegEyeSlash /> : <FaEye />
}
</span>
            </div>
          </label>
          {
            isLoading ? 
             <div
            
            className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
        <PacmanLoader color={'#fff'} size={20}/>   
          </div>:
<button
type="submit"
className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
 >
Register
</button>
}
</form>
<div className="mt-6 text-center text-sm text-gray-600">
<span>Already have an account?</span>{' '}
<Link to="/login" className="text-indigo-600 font-medium hover:underline">Login</Link>
 </div>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-2 text-gray-400">Or continue with</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2 rounded-lg border border-gray-200 hover:bg-gray-50">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-5 w-5">
                <path fill="#4285F4" d="M24 9.5c3.7 0 6.2 1.6 7.6 2.9l5.6-5.3C36.5 4 30.8 2 24 2 14.7 2 6.9 7.6 3.4 15.5l6.6 5.1C11.9 15.4 17.4 9.5 24 9.5z"/>
                <path fill="#34A853" d="M46.5 24.5c0-1.6-.1-2.8-.4-4H24v8h12.7c-.6 3-2.4 5.6-5 7.2l6.6 5.1c3.9-3.6 6.2-8.9 6.2-16.3z"/>
                <path fill="#FBBC05" d="M10 29.3c-1.1-3.2-1.1-6.8 0-10l-6.6-5.1C1 16.9 0 20.3 0 24s1 7.1 3.4 9.6L10 29.3z"/>
                <path fill="#EA4335" d="M24 46c6.5 0 12-2.1 16-5.7l-6.6-5.1c-2 1.3-4.5 2.1-9.4 2.1-6.6 0-12.1-5.9-13.6-11.9L3.4 32.4C6.9 40.4 14.7 46 24 46z"/>
              </svg>
              <span className="text-sm">Google</span>
            </button>

            <button className="flex items-center justify-center gap-2 py-2 rounded-lg border border-gray-200 hover:bg-gray-50">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 text-gray-700">
                <path fill="currentColor" d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 4.4 2.9 8.1 6.9 9.4.5.1.7-.2.7-.5v-2c-2.8.6-3.4-1.2-3.4-1.2-.4-1-1.1-1.3-1.1-1.3-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .8.1-.6.4-1.1.7-1.4-2.2-.3-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.8-.1-.3-.4-1.4.1-2.9 0 0 .8-.3 2.8 1 .8-.2 1.7-.3 2.6-.3s1.8.1 2.6.3c2-1.3 2.8-1 2.8-1 .5 1.5.2 2.6.1 2.9.6.8 1 1.7 1 2.8 0 3.8-2.3 4.6-4.5 4.9.4.3.8.9.8 1.8v2.7c0 .3.2.6.7.5C21.1 20.1 24 16.4 24 12z"/>
              </svg>
              <span className="text-sm">GitHub</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register