import axios from 'axios'
import React, { useEffect, useState } from 'react'

const User = () => {
const [users,setUseres]=useState([])
const fetchData=async()=>{
   const data=await axios.get("https://jsonplaceholder.typicode.com/users")
   setUseres(data.data);
}
useEffect(()=>{
 fetchData();
},[])
  return (
    <div>
     <ul>
        {users.map((user)=>(
        <li key={user.id}>Name:{user.name}</li>
     ))} 
     </ul>
    </div>
  )
}

export default User

