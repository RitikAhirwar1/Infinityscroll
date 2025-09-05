import React from 'react'
import { useState } from 'react'
const Counter = () => {

    const [count, setCount] =useState(0);
    const handleCount=(value)=>{
        setCount(count+value)
    }
  return (
    <>
    <div>
        <p>{count}</p>
        <button onClick={()=>{handleCount(1)}} className='bg-black text-white gap-3 mx-2 rounded-b-sm'>Increase</button>
        <button onClick={()=>{handleCount(-1)}} disabled={count===0?true:false} className='bg-black text-white gap-3'>Decrease</button>
    </div>
    </>
  )
}

export default Counter