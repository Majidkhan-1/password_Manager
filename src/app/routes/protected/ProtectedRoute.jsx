import React from 'react'
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router';


const ProtectedRoute = () => {

     let{isLoading,user} = useSelector((store)=>store.auth);

    if(isLoading) return <h1>Loading protected Routes....</h1>

    if(!user) return <Navigate to='/' />

  return <Outlet/>
}

export default ProtectedRoute