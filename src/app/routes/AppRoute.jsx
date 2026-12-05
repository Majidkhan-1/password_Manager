import React, { Children, useEffect } from 'react'
import {createHashRouter,RouterProvider} from 'react-router'
import Manager from '../../features/manager/ui/components/Manager'

import Register from '../../features/auth/ui/pages/register'
import Login from '../../features/auth/ui/pages/login'
import AppLayout from '../Layouts/AppLayout'
import { currentLoggedUser } from '../../features/auth/state/authAction'
import { useDispatch } from 'react-redux'
import { PublicRoute } from './protected/publicRoute'
import ProtectedRoute from './protected/ProtectedRoute'
import { removePassword } from '../../features/auth/state/authSlice'
import Admin from '../../features/manager/ui/components/pages/Admin'

const AppRoute = () => {
    let dispatch = useDispatch();

    useEffect(()=>{(
        ()=>{
            dispatch(currentLoggedUser())
        }
    )()
        
        
    },[])
    let router = createHashRouter([
        {       
            path:"/",
            element:<PublicRoute/>,
            children:[
                {
                    element:<AppLayout/>,
                    children:[
                            {
                                path:"",
                                element:<Login/>
                            },
                            {
                                path:"register",
                                element:<Register/>
                            }]
                                

                            }
            ]
           
               
        },
        {
            path:"/home",
            element:<ProtectedRoute/>,
            children:[
                {
                    path:"",
                    element:<Manager/>,
                },
                {
                    path:"Admin",
                    element:<Admin/>
                }
            ]
        }
    ])
  return <RouterProvider router={router}/>
}

export default AppRoute
