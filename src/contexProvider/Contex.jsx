import React, { createContext, useState } from 'react'
import run from '../config/gemini'
export const userContex = createContext();
function Contex(props) {
    const [input, setInput] = useState("")
    const [recentPrompt, setRecent] = useState("")
    const [prevPrompt, setPrev] = useState([])
    const [showResult, setShowResult] = useState(false)
    const [loading, setLoading] = useState(false)
    const [resultData, setResultData] = useState("")

    const delayPara = (index , nextWord)=>{
        setTimeout(function (){
            setResultData(prev=>prev+nextWord)
        },75*index
        )
    }
    const newChart = () =>{
        setLoading(false)
        setShowResult(false)
    }
    const onSent = async (prompt) => {
        setResultData("")
        setLoading(true)
        setShowResult(true)
        let response;
        if (prompt !== undefined){
            response = await run(prompt)
            setRecent(prompt)
        }else{
            setPrev(prev=>[...prev,input])
            setRecent(input)
            response = await run(input)
        }
        let responseArray = response.split("**")
        let newResponse = "";
        for(let i = 0; i<responseArray.length;i++){
            if(i === 0 || i%2 !== 1){
                newResponse += responseArray[i]
            }else{
                newResponse +="<b>"+responseArray[i]+"</b>"
            }
        }
        let newResponse2 = newResponse.split("*").join("</br>")
        let newResponseArray = newResponse2.split(" ");
        for(let i=0 ; i<newResponseArray.length ; i++){
            const nextWord = newResponseArray[i];
            delayPara(i,nextWord+" ")
        }

        setLoading(false)
        setInput("")
    }
    console.log(resultData)

    const contexValue = {
        prevPrompt,
        setPrev,
        input,
        setInput,
        recentPrompt,
        setRecent,
        showResult,
        loading,
        resultData,
        onSent,
        newChart
    }
    return (
        <div>

            <userContex.Provider value={contexValue} >
                {props.children}
            </userContex.Provider>
        </div>
    )
}

export default Contex
