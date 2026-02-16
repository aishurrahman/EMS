import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

   const [userData, setUserData] = useContext(AuthContext)

   const getTaskCounts = (tasks) => {
      return tasks.reduce(
         (acc, task) => {
            if (task.newTask) acc.newTask += 1
            if (task.active) acc.active += 1
            if (task.completed) acc.completed += 1
            if (task.failed) acc.failed += 1
            return acc
         },
         { newTask: 0, active: 0, completed: 0, failed: 0 }
      )
   }

   const getTaskStatus = (task) => {
      if (task.newTask) return 'New'
      if (task.active) return 'Active'
      if (task.completed) return 'Completed'
      if (task.failed) return 'Failed'
      return 'Unknown'
   }

   const handleDeleteTask = (employeeId, taskIndex) => {
      const updatedUsers = userData.map((employee) => {
         if (employee.id !== employeeId) return employee

         const updatedTasks = employee.tasks.filter((_, idx) => idx !== taskIndex)
         return {
            ...employee,
            tasks: updatedTasks,
            taskCounts: getTaskCounts(updatedTasks),
         }
      })

      setUserData(updatedUsers)
      localStorage.setItem('employees', JSON.stringify(updatedUsers))
   }

   
  return (
    <div className='bg-[#1c1c1c] p-5 rounded mt-5'>
        <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='text-lg font-medium w-1/5'>Employee Name</h2>
            <h3 className='text-lg font-medium w-1/5'>New Task</h3>
            <h5 className='text-lg font-medium w-1/5'>Active Task</h5>
            <h5 className='text-lg font-medium w-1/5'>Completed</h5>
            <h5 className='text-lg font-medium w-1/5'>Failed</h5>
        </div>
        <div className=''>
        {userData.map(function(elem,idx){
            return <div key={idx} className='border-2 border-emerald-500 mb-3 p-3 rounded'>
                <div className='py-2 px-2 flex justify-between rounded'>
                    <h2 className='text-lg font-medium  w-1/5'>{elem.firstName}</h2>
                    <h3 className='text-lg font-medium w-1/5 text-blue-400'>{elem.taskCounts.newTask}</h3>
                    <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskCounts.active}</h5>
                    <h5 className='text-lg font-medium w-1/5 text-white'>{elem.taskCounts.completed}</h5>
                    <h5 className='text-lg font-medium w-1/5 text-red-600'>{elem.taskCounts.failed}</h5>
                </div>

                <div className='mt-2 px-2'>
                    <h4 className='text-sm font-semibold text-gray-300 mb-2'>Assigned Tasks (Admin Control)</h4>
                    {elem.tasks.length === 0 ? (
                        <p className='text-sm text-gray-400'>No tasks assigned.</p>
                    ) : (
                        elem.tasks.map((task, taskIndex) => (
                            <div key={taskIndex} className='flex items-center justify-between bg-[#111] rounded px-3 py-2 mb-2'>
                                <div>
                                    <p className='text-sm font-medium'>{task.taskTitle}</p>
                                    <p className='text-xs text-gray-400'>{task.taskDate} | {getTaskStatus(task)} | {task.category}</p>
                                </div>
                                <button
                                    onClick={() => handleDeleteTask(elem.id, taskIndex)}
                                    className='bg-red-600 hover:bg-red-700 text-xs px-3 py-1 rounded'
                                >
                                    Delete Task
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        })}
        </div>
        
        
    </div>
  )
}

export default AllTask
