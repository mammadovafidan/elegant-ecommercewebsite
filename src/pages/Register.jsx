import React, { useState } from 'react'
import '../styles/index.css'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { Link } from 'react-router-dom';

const Register = () => {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen flex flex-col md:flex-row font-poppins-medium">
            <div className="md:flex md:w-1/2 bg-gray-100 items-center sm:flex-col justify-center p-10 ">
            <div className='flex flex-col items-center'>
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

            {/* Right Section - Sign Up */}

            <div className="w-full md:w-1/2 flex items-center justify-center p-10 ">
                <div className='w-full max-w-md space-y-4' >
                    <div className="space-y-2">
                        <h2 className="text-3xl font-semibold">Sign Up</h2>

                        <p className="text-sm text-gray-600">
                            Already have an account?{" "}
                            <Link to="/login">
                                <span className="text-green-600 font-medium">Sign in</span>

                            </Link>
                        </p>

                    </div>
                    <div className="my-2">
                        <input
                            type="text"
                            placeholder="Your name"
                            className="w-full border-b  border-gray-300 py-1 focus:outline-none  focus:border-black" />
                    </div>

                    <div className="my-2">
                        <input
                            type="text"
                            placeholder="Username"
                            className="w-full border-b  border-gray-300 py-1 focus:outline-none  focus:border-black" />
                    </div>

                    <div className="my-2">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="w-full border-b  border-gray-300 py-1 focus:outline-none  focus:border-black" />
                    </div>


                    <div className="relative space-y-1">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="w-full border-b  border-gray-300 py-2 focus:outline-none focus:border-black " />

                        <button
                            type="button"
                            className="absolute right-0 top-2 text-gray-500"
                            onClick={() => setShowPassword(!showPassword)} >
                            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                        </button>

                        <div className="flex flex-col  text-sm text-gray-600 gap-4 mt-2 ">
                            <div className='flex items-center justify-between'>
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" />
                                    I agree with <b>Privacy Policy</b> and <b>Terms of Use</b>
                                </label>

                        
                            </div>
                            <button className="w-full bg-black text-white py-2 rounded-lg cursor-pointer">
                                Sign Up
                            </button>
                        </div>

                    </div>
                </div>

            </div>


        </div>
    )
}

export default Register;