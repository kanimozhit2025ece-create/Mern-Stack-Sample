import React from 'react'

const Child = ({name,email,mobile,mark,dept,isactive}) => {
  return (
    <div>
       <h3>Name:{name}</h3>
       <p>Email:{email}</p>
       <p>Mobile No:{mobile}</p>
       {mark.map((m,i)=>
       <p key={i}>{`Mark ${i+1}:${m}`}</p>
    )}
      <h2>Department</h2>
      <p>Programming Language :{dept.PL}</p> 
       <p>Full Satck :{dept.Stack}</p> 
       <p>Status:{isactive?"Active":"Offline"}</p>
        </div>
  )
}

export default Child
