
import React, { useState } from 'react'

const Cricket = () => {

    const [ball,setBall] = useState(0)
    const [run,setRun] = useState(0)

    const handleReset =()=>{
        setBall(0)
        setRun(0)
    }
    const handleBall = ()=>{
        setBall(prev=>prev+1)
        // const run = Math.floor(Math.random()*7)
        const runArr = [1,2,3,4,6]
        // setRun((prev)=>prev+run)
        const run= runArr[Math.floor(Math.random()*runArr.length)]
        setRun((prev)=>prev+run)
    }
  return (
    <div className='bg-amber-100 w-2xs'>

        <div className='bg-black text-white'>
            <h2>Cricket Score Board</h2>
            <p>balls:{ball} </p>
            <p>Runs: {run}</p>
        </div>
        <div>
            <h4>You get total of 6 balls (1 over) The Button gets disabled after that</h4>
            <button className='border-2 mx-2 px-2 rounded-lg' onClick={handleBall} disabled={ball===6?true:false} >Click to hit the ball</button>
            <button className='border-2 px-2 rounded-lg' onClick={handleReset} >Reset game</button>
        </div>
    </div>
  )
}

export default Cricket