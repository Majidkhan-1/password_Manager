import React from 'react'
import axios from 'axios'

const apiInstance = axios.create({
    baseURL:"https://team-sync-backend-n78w.onrender.com/api",
    withCredentials:true,
})

export default apiInstance