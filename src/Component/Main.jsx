import React, { useCallback, useContext } from 'react'
import './main.css'
import { FaUserAstronaut } from "react-icons/fa";
import { VscCompass } from "react-icons/vsc";
import { IoBulbOutline } from "react-icons/io5";
import { MdOutlineMessage } from "react-icons/md";
import { FaCode } from "react-icons/fa6";
import { TfiGallery } from "react-icons/tfi";
import { FaMicrophone } from "react-icons/fa";
import { IoMdSend } from "react-icons/io";
import { RiGeminiFill } from "react-icons/ri";
import { userContex } from "../contexProvider/Contex";
function Main() {
  const { prevPrompt,
    setPrev,
    input,
    setInput,
    recentPrompt,
    setRecent,
    showResult,
    loading,
    resultData,
    onSent } = useContext(userContex)
    function handleInput(e){
      setInput(e.target.value)
    }
  return (
    <div className='main' >
      <div className="nav">
        <p>Gemini</p>
        <FaUserAstronaut />
      </div>
      <div className="main-container">
        {!showResult?<>
          <div className="greet">
          <p><span>Hello, Dev.</span></p>
          <p>How can i help you today?</p>
        </div>
        <div className="cards">
        <div className="card">
          <p>Suggest beautiful place to see on an upcoming road trip</p>
          <VscCompass  className='icons' />
        </div>
        <div className="card">
          <p>Create an boll image</p>
          <IoBulbOutline  className='icons' />
        </div>
        <div className="card">
          <p>Tell me an story</p>
          <MdOutlineMessage  className='icons' />
        </div>
        <div className="card">
          <p>Write a blog</p>
          <FaCode  className='icons' />
        </div>
        </div>
        </>:<div className='result' >
          <div className="result-title">
            <FaUserAstronaut className='icon3' />
            <p>{recentPrompt}</p>
          </div>
          <div className="result-data">
          <RiGeminiFill className='icon4'/>
          {loading?
          <div className='loader' >
            <hr />
            <hr />
            <hr />
          </div>
          :<p dangerouslySetInnerHTML={{__html:resultData}}></p>
        }
          </div>
        </div>
        
          }
      
        <div className="main-bottom">
          <div className="search-box">
            <input type="text" placeholder="Enter prompt here" value={input} onChange={handleInput} />
            <div>
            <TfiGallery   className='icon2'/>
            <FaMicrophone   className='icon2'/>
            {input?<IoMdSend  className='icon2' onClick={()=>onSent()} />:null}
            </div>
          </div>
          <p className="bottom-info">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab, ad!
          </p>
        </div>
      </div>
    </div>
  )
}

export default Main
