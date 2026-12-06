import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate} from 'react-router'
import { loginLocal } from "../state/authAction";
import {useDispatch} from 'react-redux'

const getRegisteredUsers = () => {
  const savedUsers = localStorage.getItem("authUsers");
  if (savedUsers) return JSON.parse(savedUsers);

  const legacyData = localStorage.getItem("authUser");
  if (!legacyData) return [];

  const parsedLegacyData = JSON.parse(legacyData);
  if (!Array.isArray(parsedLegacyData)) return [];

  localStorage.setItem("authUsers", JSON.stringify(parsedLegacyData));
  localStorage.removeItem("authUser");
  return parsedLegacyData;
};

const useAuth = () => {

  let dispatch = useDispatch();

      const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  let Navigate = useNavigate();


const submitLogin = (data) => {
  const users = getRegisteredUsers();
  const exist = users.find((elem)=>{
    return elem.name === data.username && elem.email === data.email;
  });

  if(!exist){
    return alert("Unauthorized user!")
  }
  alert("Logged in successfully.")
  dispatch(loginLocal(exist))
  };

   const submitRegister = async (data)=>{
    const users = getRegisteredUsers();
    localStorage.setItem("authUsers", JSON.stringify([...users, data]));

    alert("Registered successfully!")
    reset()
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