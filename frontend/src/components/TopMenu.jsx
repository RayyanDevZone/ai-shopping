import React from "react";
import InputBox from "./InputBox";
import { IoPersonOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa6";
import { MdOutlineShoppingCart } from "react-icons/md";
import { useNavigate } from "react-router-dom";
const TopMenu = () => {
    const navigate = useNavigate();
  return (
    <div className="w-full h-20 px-6 rounded-2xl bg-[#8ABA30] flex justify-between items-center flex-row">
      <div
      onClick={()=>navigate('/account')}
       className="w-10 h-10 border-2 border-white bg-white shadow-lg  rounded-full flex justify-center items-center">
        <IoPersonOutline className="text-2xl text-[#8ABA30] cursor-pointer" />
      </div>
      <InputBox />
      <div className="flex gap-4">
      <div
      onClick={()=>navigate('/watchlist')}
       className="w-10 h-10 shadow-lg border-2 border-white bg-white  rounded-full flex justify-center items-center">
        <FaRegHeart className="text-2xl text-[#EF233C] cursor-pointer" />
      </div>
      <div
      onClick={()=>navigate('/cart')}
       className="w-10 h-10 shadow-lg border-2 border-white bg-white  rounded-full flex justify-center items-center">
        <MdOutlineShoppingCart className="text-2xl text-[#8ABA30] cursor-pointer"/>
      </div>
      </div>
    </div>
  );
};

export default TopMenu;
