import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDashboard = (props) => {
    return (
        <div className='h-screen w-full p-7'>
            <div className='ems-title-wrap mb-6 flex justify-center pointer-events-none'><h1 className='ems-title text-lg md:text-2xl font-bold tracking-wide'><span>EMPLOY MANAGEMENT SYSTEM</span></h1></div>
            <Header changeUser={props.changeUser} />
            <CreateTask />
            <AllTask />
        </div>
    )
}

export default AdminDashboard
