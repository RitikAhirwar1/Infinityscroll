import axios from 'axios'
import React, { useEffect, useState } from 'react'
import PostItems from './PostItems'

const Posts = () => {
    const [post, setPost] = useState([])
    const [load,setLoad] =useState(false)
    const [error,setError] =useState(false)
    const [page,setPage] = useState(1)

    const handlepages=(e)=>{
        setPage(page+e)
    }

    // const getData=()=>{
    //     return fetch('https://jsonplaceholder.typicode.com/posts')
    //     .then((res)=>{
    //         return res.json()
    //     })
    // }
    const getData=(page)=>{
        return axios(`https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`)
    }

    const fetchAndUpdateData= async(page)=>{
        try {
            setLoad(true)
            const data= await getData(page);
            setLoad(false)
            console.log(data.data)
            setPost(data.data);


        } catch (error) {
            setLoad(false)
            setError(true)
            
        }
    }
 useEffect(()=>{
    fetchAndUpdateData(page)
 },[page])

 if(load){
    return <h1>Loading...</h1>
 }
 if(error){
    return <h1>Error...</h1>
 }
  return (
    <div>
        <h1>Api Posts</h1>
        <button >Get Data</button>
        <hr />
         <span><button onClick={()=>handlepages(-1)} disabled={page===1?true:false}>-1</button></span>  <span>  <p>{page}</p></span>
      
        <button onClick={()=>handlepages(1)}>+1</button>
        <div>
{
    <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Title</th>
                <th>Body</th>
            </tr>
        </thead>
        <tbody>
            {
                post.map((items)=>(
                    <PostItems key={items.id} id={items.id} title={items.title} body={items.body} />
                ))
            }
        </tbody>
    </table>
}
        </div>
    </div>
  )
}

export default Posts