import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate} from 'react-router'
import { LoginApi } from "../state/authAction";
import {useDispatch} from 'react-redux'
import apiInstance from "../../../config/apiInstance";

const useAuth = () => {

  let dispatch = useDispatch();

      const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  let Navigate = useNavigate();



const submitLogin = (data) => {
  dispatch(LoginApi(data))
  };

   const submitRegister = async (data)=>{
    let res = await apiInstance.post('/auth/register',data)
    console.log(res)
    //console.log(data)
   }

  return{
    register,
    handleSubmit,
    watch,
    dispatch,
     errors,
     isSubmitting ,
 
    submitLogin,
    submitRegister,
    Navigate
  }
  
  
}

export default useAuth