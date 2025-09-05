import React, { useEffect, useState } from 'react'

const Timer = () => {

    const [count,setCount] = useState(0)
    const[isRunning , setIsRunning] = useState(false)
    const [time,setTime] = useState(1);
    const [run,setRun] = useState(false)

    useEffect(()=>{
        
     let interval;
      
     if(run){
        interval=setInterval(() => {
            console.log("yimer start")
            setTime((value)=>{
                if(value===0){
                    clearInterval(interval)
                    return 0
                }
                return value-1;
            })
            
        }, 1000);
     }
        return ()=>{
            console.log("clean...")
            clearInterval(interval)
        }
    },[run])
   useEffect(()=>{
     let interval;

     if(isRunning){
        interval = setInterval(() => {
        console.log("tick",count)
        setCount((prev)=>prev+1);
        
    }, 1000);

     }

    return ()=>{clearInterval(interval)
        console.log("Clean up called")
    }
   },[isRunning])

   const handleTimer=(e)=>{
    setTime(Number(e.target.value))
    setRun(false)
   }
  return (
    <div>
        <p>{count}</p>
        <button className='border-2 px-1 mx-2 py-1'onClick={()=>setIsRunning(true)} >Start</button>
        <button className='border-2 px-1 mx-2 py-1'onClick={()=>setIsRunning(false)} >Stop</button>
        <input type="number" placeholder='enter number' value={time} onChange={handleTimer}/>
        <button onClick={()=>{setRun(true)}}>start</button>
        <h1>Time: {time}</h1>
    </div>
  )
}

export default Timer