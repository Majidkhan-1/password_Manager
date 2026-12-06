import React from 'react'
import { useSelector } from 'react-redux'
import { Outlet ,Navigate} from 'react-router'

export const PublicRoute = () => {

    let{isLoading,user} = useSelector((store)=>store.auth);
    if(isLoading) return <h1>Loading Public Routes....</h1>
  
   
    if(user) return <Navigate to='/home'/>;

    return <Outlet/>
  
}
