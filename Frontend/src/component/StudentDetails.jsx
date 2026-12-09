import React from 'react'
import { useParams } from 'react-router-dom'

const StudentDetails = () => {
    const { id } = useParams();
const StudentDetail = [
        { CId: 1, Name: "Kanimozhi" ,Dept:"ECE"},
        { CId: 2, Name: "Mahalakshimi",Dept:"ECE" },
        { CId: 3, Name: "Nikithashree",Dept:"ECE" }
    ]

    const student = StudentDetail.filter(
        (student) => Number(id) === student.CId
    )

    return (
        <div>
            {student.map((s) => (
                <React.Fragment key={s.CId}>
                    <h1>Student Detail of {id}</h1>
                    <p> Name: {s.Name}</p>
                    <p> Department: {s.Dept}</p>
                </React.Fragment>
            ))}
        </div>
    )
}

export default StudentDetails