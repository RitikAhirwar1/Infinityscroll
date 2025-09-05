import React from 'react'

const PostItems = ({id,titele,body}) => {
  return (

    
           <tr >
    <td>{id}</td>
    <td>{titele}</td>
    <td>{body}</td>
   </tr>
   

  )
}

export default PostItems