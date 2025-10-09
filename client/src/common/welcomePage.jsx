import React from 'react'
import { useNavigate } from 'react-router-dom'

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center">
      {/* Top-right buttons */}
      <div className="absolute top-6 right-6 flex space-x-3">
        <button
          onClick={() => navigate('/signin')}
          className="w-28 bg-[#d72d18] text-white rounded-lg py-2 text-sm sm:text-base font-poppins hover:bg-gray-800 transition-colors"
        >
          Sign In
        </button>

        <button
          onClick={() => navigate('/signup')}
          className="w-28 bg-[#d72d18] text-white rounded-lg py-2 text-sm sm:text-base font-poppins hover:bg-gray-800 transition-colors"
        >
          Sign Up
        </button>
      </div>

      {/* Centered heading */}
      <h1 className="text-3xl font-bold">Welcome to Qalakaar</h1>
    </div>
  )
}

export default WelcomePage
