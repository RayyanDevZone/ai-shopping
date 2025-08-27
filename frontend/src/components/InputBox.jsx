import React from 'react'
import { IoSearch } from "react-icons/io5";

const InputBox = () => {
  return (
    <div className="w-[600px] relative">
      <input
        type="text"
        className="h-12 shadow-lg w-full rounded-full border-white bg-white border-2 focus:outline-none pl-[30px] pr-[50px] text-[#8ABA30]-700 text-lg placeholder-gray-500 placeholder:text-lg"
        placeholder="4 meals under 80 dollars, dairy free"
        style={{ fontStyle: 'italic' }}
      />
      <span className="absolute right-5 top-1/2 transform -translate-y-1/2">
        <IoSearch className="text-2xl text-[#8ABA30]" />
      </span>
    </div>
  )
}

export default InputBox
