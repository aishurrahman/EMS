import React, { useEffect, useState } from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {
  const [employeeData, setEmployeeData] = useState(props.data)

  useEffect(() => {
    setEmployeeData(props.data)
  }, [props.data])

  const handleAcceptTask = (taskIndex) => {
    setEmployeeData((prev) => {
      if (!prev) return prev
      const tasks = prev.tasks.map((task, idx) =>
        idx === taskIndex
          ? { ...task, newTask: false, active: true, completed: false, failed: false }
          : task
      )
      return {
        ...prev,
        tasks,
        taskCounts: {
          ...prev.taskCounts,
          newTask: Math.max(0, prev.taskCounts.newTask - 1),
          active: prev.taskCounts.active + 1,
        },
      }
    })
  }

  const handleMarkCompleted = (taskIndex) => {
    setEmployeeData((prev) => {
      if (!prev) return prev
      const tasks = prev.tasks.map((task, idx) =>
        idx === taskIndex
          ? { ...task, active: false, completed: true, newTask: false, failed: false }
          : task
      )
      return {
        ...prev,
        tasks,
        taskCounts: {
          ...prev.taskCounts,
          active: Math.max(0, prev.taskCounts.active - 1),
          completed: prev.taskCounts.completed + 1,
        },
      }
    })
  }

  const handleMarkFailed = (taskIndex) => {
    setEmployeeData((prev) => {
      if (!prev) return prev
      const tasks = prev.tasks.map((task, idx) =>
        idx === taskIndex
          ? { ...task, active: false, failed: true, newTask: false, completed: false }
          : task
      )
      return {
        ...prev,
        tasks,
        taskCounts: {
          ...prev.taskCounts,
          active: Math.max(0, prev.taskCounts.active - 1),
          failed: prev.taskCounts.failed + 1,
        },
      }
    })
  }

  if (!employeeData) return null

  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
        <div className='ems-title-wrap mb-6 flex justify-center pointer-events-none'>
          <h1 className='ems-title text-lg md:text-2xl font-bold tracking-wide'>
            <span>EMPLOY MANAGEMENT SYSTEM</span>
          </h1>
        </div>
        
        <Header changeUser={props.changeUser} data={employeeData}/>
        <TaskListNumbers data={employeeData} />
        <TaskList
          data={employeeData}
          onAcceptTask={handleAcceptTask}
          onMarkCompleted={handleMarkCompleted}
          onMarkFailed={handleMarkFailed}
        />
    </div>
  )
}

export default EmployeeDashboard
