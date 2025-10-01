import React, { createContext, useContext, useEffect, useState } from 'react'


const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)


const mockFetch = async (path) => {
await new Promise((r) => setTimeout(r, 300))
if (path === '/api/me') return { id: 1, name: 'Asha Patel', role: 'student' }
return {}
}


export function AuthProvider({ children }) {
const [user, setUser] = useState(null)
const [loading, setLoading] = useState(true)


useEffect(() => {
(async () => {
const me = await mockFetch('/api/me')
setUser(me)
setLoading(false)
})()
}, [])


const login = async () => {
const me = await mockFetch('/api/me')
setUser(me)
}


const logout = () => setUser(null)


return (
<AuthContext.Provider value={{ user, login, logout, loading }}>
{children}
</AuthContext.Provider>
)
}
