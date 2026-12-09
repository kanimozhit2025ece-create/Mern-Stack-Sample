import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const Student= () => {
    const navigate = useNavigate();

    const StudentList = [
        { CId: 1, Name: "Kanimozhi" },
        { CId: 2, Name: "Mahalakshimi" },
        { CId: 3, Name: "Nikithashree" }
    ]

    const handleClick = (id) => {
        navigate(`${id}`)
    }

    return (
        <div>
            {StudentList.map((student) => (
                <button
                    key={student.CId}
                    onClick={() => handleClick(student.CId)}
                >
                    {student.Name}
                </button>
            ))}
            <Outlet />
        </div>
    )
}

export default Student 