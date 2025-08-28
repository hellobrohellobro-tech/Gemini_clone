import React, { useContext, useState } from 'react'
import './sidebar.css'
import { LuMenu } from "react-icons/lu";
import { FiPlus } from "react-icons/fi";
import { BiMessage } from "react-icons/bi";
import { GoQuestion } from "react-icons/go";
import { FaHistory } from "react-icons/fa";
import { MdOutlineSettings } from "react-icons/md";
import { userContex } from '../contexProvider/contex';
function Sidebar() {
    const [extended ,setExtended] = useState(false)
    const {onSent,prevPrompt,setRecent,newChart} = useContext(userContex)
    const loadPrompt = async (prompt) =>{
        setRecent(prompt)
        await onSent(prompt)
    }
    function handleMenu(){
        setExtended(prev=>!prev)
    }
  return (
    <div className='sidebar' >
        <div className="top">
            <LuMenu size={32} color="black" className='menu' onClick={handleMenu} />
            <div onClick={()=>newChart()} className="new-chart">
            <FiPlus />
            {extended? <p>New Chart</p> : null}
            </div>
            <div className="resent">
            {extended?<p className="recent-title">Recent</p>:null}
               {prevPrompt.map((item , i)=>{
                    return (
                        <div key={i} onClick={()=>loadPrompt(item)} className="recent-entry">
                    <BiMessage />
                    {extended?<p>{item}...</p>:null}
                </div>
                    )
               })}
                
            </div>
        </div>

        <div className="buttom">
            <div className="button-item  recent-entry">
                <GoQuestion />
                {extended?<p>Help</p>:null}
            </div>
            <div className="button-item  recent-entry">
                <FaHistory />
               {extended?<p>Activity</p>:null}
            </div>
            <div className="button-item  recent-entry">
                <MdOutlineSettings />
               {extended?<p>settings</p>:null} 
            </div>
        </div>
    </div>
  )
}

export default Sidebar
