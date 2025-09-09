import logo from "../assets/logo.png"
import { FaPlus } from "react-icons/fa";
import { RiHome2Line } from "react-icons/ri";
import { VscTypeHierarchySub } from "react-icons/vsc";
import { MdOutlineDashboard } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { SlCalender } from "react-icons/sl";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { HiOutlineSupport } from "react-icons/hi";
// import { useState } from "react";
import CardAddModal from "./CardAddModal";
import { useNavigate } from "react-router";


let SidePanel=()=>{
    // let [addCard,setAddCard]=useState(false);change
    let navigate=useNavigate();
    return (
        <div className="bg-[#ffffff] w-80  h-12/12 px-5 py-2">
            {/* logo and  name */}
            <div className="w-12/12 h-18  flex items-center justify-center ">
                <img src={logo} alt="" className="w-16 rounded-full mr-4"   />
                <h4 className="font-bold text-2xl mr-auto">TODO</h4>
            </div>

            {/* create button */}
            <div className="flex justify-center mt-2">
                <button
                // onClick={()=>setAddCard(true)} //change
                onClick={()=>navigate("/page/1")} 
                className="bg-black hover:bg-[#242424] text-white font-bold
                 w-12/12 h-12 rounded-2xl flex items-center justify-center
                 transition-transform duration-300"
                >Create ToDo &nbsp;<FaPlus/> </button>
            </div>

            {/* calling modal on badis of asking */}
            {/* {addCard&&<CardAddModal cancel={setAddCard} />} /change */}


            <hr className="border-t-2 border-gray-300 my-5 " />

            {/* set of buttons */}

            <div >
                <button 
                className="flex items-center text-xl font-semibold 
                w-12/12 py-1.5 px-3 bg-[#F2F2F2] hover:bg-[#DBDBDB] my-3 rounded
                transition-transform duration-300"
                ><RiHome2Line size={25}/>&nbsp; Home</button>

                <button 
                className="flex items-center text-xl font-semibold 
                w-12/12 py-1.5 px-3 bg-[#F2F2F2] hover:bg-[#DBDBDB] my-3 rounded
                transition-transform duration-500"
                ><VscTypeHierarchySub size={25}/>&nbsp; Categories</button>

                <button 
                className="flex items-center text-xl font-semibold 
                w-12/12 py-1.5 px-3 bg-[#F2F2F2] hover:bg-[#DBDBDB] my-3 rounded
                transition-transform duration-300"
                ><MdOutlineDashboard size={25}/>&nbsp; Dashboard</button>

                <button 
                className="flex items-center text-xl font-semibold 
                w-12/12 py-1.5 px-3 bg-[#F2F2F2] hover:bg-[#DBDBDB] my-3 rounded
                transition-transform duration-300"
                ><SlCalender size={25}/>&nbsp; Calender</button>

                <button 
                className="flex items-center text-xl font-semibold 
                w-12/12 py-1.5 px-3 bg-[#F2F2F2] hover:bg-[#DBDBDB] my-3 rounded
                transition-transform duration-300"
                ><HiOutlineSupport size={25}/>&nbsp; Support</button>

                <button 
                className="flex items-center text-xl font-semibold w-12/12 
                py-1.5 px-3 bg-[#F2F2F2] hover:bg-[#DBDBDB] my-3 rounded
                transition-transform duration-300"
                ><IoSettingsOutline size={25}/>&nbsp; Settings</button>
            </div>

            <hr className="border-t-2 border-gray-300 my-5 " />

            {/* shoiwing connection */}

            <div className="flex justify-evenly ">
                <span ><FaGithub  className="text-3xl hover:scale-125 transition-transform duration-500"/></span>
                <span ><FaLinkedin className="text-3xl hover:scale-125 transition-transform duration-500" /></span>
                <span ><FaFacebookSquare className="text-3xl hover:scale-125 transition-transform duration-500" /></span>
            </div>

            
        </div>
    )
}

export default SidePanel;