import React from 'react'
import useAuth from '../hook/useAuth'
import apiInstance from '../../../config/apiInstance';

const logout = async () => {
   console.log("Logout api:")
      try {
          let res = await apiInstance.post('/auth/logout');
            console.log(res)
      } catch (error) {
        console.log("Error in Logout api:",error)
        
      }
      
}

export default logout