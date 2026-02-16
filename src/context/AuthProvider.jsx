import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    // localStorage.clear()

    const [userData, setUserData] = useState(null)

    useEffect(() => {
        const { employees } = getLocalStorage()
        // Seed default data only once if storage is empty.
        if (!employees || employees.length === 0) {
            setLocalStorage()
        }
        const { employees: latestEmployees } = getLocalStorage()
        setUserData(latestEmployees)
    }, [])

    return (
        <div>
            <AuthContext.Provider value={[userData,setUserData]}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider