import React from 'react'
import Child from './Child'

const Parent = () => {
  return (
    <div>
        <Child name="Kani"
        email="kanimozhitsn@gmail.com"
        mobile={8870167563}
        mark={[97,88,95,93,87]}
        dept={{
            PL:"JavaScript",
            Stack:"MERN"
        }}
        isactive={true}/>
         <Child name="Priya"
        email="priya@gmail.com"
        mobile={1234567890}
        mark={[99,98,97,100,99]}
         dept={{
            PL:"JavaScript",
            Stack:"MERN"
        }}
        isactive={false}/>
    </div>
  )
}

export default Parent
