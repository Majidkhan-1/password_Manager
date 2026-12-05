import React, { useState } from 'react'
import {useForm} from 'react-hook-form'

const Main = () => {
     let {register,handleSubmit,formState:{errors},reset} = useForm();
     let users = JSON.parse(localStorage.getItem("User"))||[]
     const [data, setData] = useState(users);
    console.log(data);

     localStorage.setItem("User",JSON.stringify(data));

 


     

     const formData = (data)=>{
        console.log(data);
        let match = users.find((elem)=>{
            return (elem.password === data.password || elem.email === data.email);
        })
      if(match){
        alert("Credentials already exists!");
        return;
      }

        setData((prev)=>[...prev,data]);
        reset()
     }
  

        return (
  <div className="flex min-h-0 flex-1 w-full items-center justify-center px-4 py-4">

    <div className=" w-full max-w-md rounded-2xl border border-slate-700 bg-slate-800 p-5 shadow-xl sm:p-6">

      <h1 className="mb-5 text-center text-2xl font-bold text-sky-400">
        Password Manager
      </h1>

      <form
        className="flex flex-col gap-3"
        onSubmit={handleSubmit(formData)}
      >

        {/* Service Name */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300">
            What is this password for?
          </label>

          <input
            type="text"
            {...register("serviceName", {
              required: "Please enter the service name",
            })}
            placeholder="e.g. Google, GitHub, Instagram..."
            className="w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          />

          {errors.serviceName && (
            <p className="mt-1 text-xs text-red-400">
              {errors.serviceName.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
              pattern: {
                value: /^(?=.*[A-Z])(?=.*[0-9]).+$/,
                message: "Password must contain one uppercase letter and one number",
              },
            })}
            className="w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          />

          {errors.password && (
            <p className="mt-1 text-xs text-red-400">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-300">
            Email Address
          </label>

          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            })}
            placeholder="Enter email"
            className="w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          />

          {errors.email && (
            <p className="mt-1 text-xs text-red-400">
              {errors.email.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-sky-500 py-2.5 font-semibold text-white transition hover:bg-sky-600 active:scale-[0.98]"
        >
          Save Password
        </button>

      </form>
    </div>
  </div>
);
     }

export default Main