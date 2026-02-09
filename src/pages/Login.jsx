import React, { useState } from 'react'
import '../styles/index.css'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { Link } from 'react-router-dom';



const Login = () => {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className='min-h-screen flex flex-col md:flex-row font-poppins-medium '>
      {/* Left image section */}
      <div className="md:flex md:w-1/2 bg-gray-100 items-center sm:flex-col justify-center p-10 ">
        <div className=" flex flex-col items-center ">
          <img
            src="/Logo.png"
            alt="Logo"
            className="mb-10 w-28"
          />
          <img

            src="/LeftImage.png"
            alt="chair"
            className="w-[80%] object-cover"
          />
        </div>
      </div>
      {/* Right Section - Sign In */}

      <div className="w-full md:w-1/2 flex items-center justify-center p-10">
        <div className="w-full max-w-md space-y-4">

          <div className='space-y-2'>
            <h2 className="text-3xl font-semibold">Sign In</h2>
            <p className="text-sm text-gray-600">
              Don’t have an account yet?{" "}
              <Link to="/register" className="text-green-600 font-medium">
                Sign up
              </Link>
            </p>
          </div>

          <input
            type="text"
            placeholder="Your username or email address"
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black"
            />
            <button
              type="button"
              className="absolute right-0 top-2 text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          <div className="flex flex-col gap-4 text-sm text-gray-600">
            <div className="flex justify-between items-center">
              <label className="flex gap-2 items-center">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#" className="font-medium hover:text-green-600">
                Forgot password?
              </a>
            </div>

            <button className="w-full bg-black text-white py-2 rounded-lg">
              Sign In
            </button>
          </div>

        </div>
      </div>

    </div>




  )
}

export default Login