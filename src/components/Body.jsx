import React from 'react'
import Button from "./Button";
import { GoCheckCircle } from "react-icons/go";

const Body = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-32">

      {/* Top Badge */}
      <div className="flex items-center gap-2 border border-green-300 text-green-600 px-4 py-1 rounded-full bg-green-50 w-fit">
        <GoCheckCircle className="text-lg" />
        <p className="text-sm font-medium">
          Trusted by 500+ Global Enterprises
        </p>
      </div>

      {/* Heading */}
      <div className="text-center mt-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800">
          Innovating Your
        </h1>
        <h1 className="text-5xl md:text-6xl font-extrabold text-blue-600 mt-2">
          Digital Future
        </h1>
      </div>

      {/* Description */}
      <div className="mt-6 text-center text-gray-600 max-w-xl">
        <p>
          We provide cutting-edge IT solutions, cloud infrastructure, and
        </p>
        <p>
          custom software designed to scale your business and secure your
        </p>
        <p>digital assets</p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-8">
        <Button 
          btn="Get Started Now →" 
          className="bg-blue-600 text-white shadow-md hover:bg-blue-700"
        />
        <Button 
          btn="View Our Services" 
          className="border border-blue-500 text-blue-600 hover:bg-blue-50"
        />
      </div>

      {/* Bottom Divider */}
      <div className="flex items-center gap-4 mt-10 w-full max-w-xl">
        <div className="flex-1 h-[1px] bg-gray-300"></div>
        <p className="text-gray-500 text-sm whitespace-nowrap">
          Powering Industry Leaders
        </p>
        <div className="flex-1 h-[1px] bg-gray-300"></div>
      </div>

    </div>
  )
}

export default Body