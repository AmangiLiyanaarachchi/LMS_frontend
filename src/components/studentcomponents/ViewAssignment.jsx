import React from 'react'
import assignment from '../../images/assignment.png'
function AssignmentCard() {
    return (
        <div className='flex flex-row p-4 flex-start bg-gray-200 shadow-xl m-4 rounded-md'>
            {/* ICON */}
            <div>
                <img
                    src={assignment}
                    alt="jhjhjhh"
                    style={{ width: '64px', height: '64px' }}
                />
            </div>
            <div className='ml-8'>
                <p>
                    <span className='font-bold'><a href="/student/assignment/submission/:id"><p className='hover:underline font-bold'>Assignment Title </p></a></span> 
                    <span>Due Date: 2021/12/12</span>
                </p>
                
            </div>
            {/* Assignment Title - Clickable */}
        </div>
    )
}

export default AssignmentCard