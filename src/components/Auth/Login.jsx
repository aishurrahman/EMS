import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
    }


  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='ems-title-wrap absolute top-16 left-1/2 -translate-x-1/2 pointer-events-none'>
            <h1 className='ems-title text-lg md:text-2xl font-bold tracking-wide'>
                <span>EMPLOY MANAGEMENT SYSTEM</span>
            </h1>
        </div>
        <div className='border-2 rounded-2xl border-emerald-600 p-14 md:p-16 w-[42%] max-w-2xl'>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col items-center justify-center'
            >
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                required 
                className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-xl py-3 px-8 rounded-full placeholder:text-gray-400 w-90 max-w-xl' type="email" placeholder='Enter your email' 
                />
                <input
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                required 
                className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-xl py-3 px-8 rounded-full mt-3 placeholder:text-gray-400 w-90 max-w-xl' type="password" placeholder='Enter password' />
                <button className='mt-8 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-xl py-3 px-8 w-90 max-w-xl rounded-full placeholder:text-white'>Log in</button>
            </form>
        </div>
    </div>
  )
}

export default Login
