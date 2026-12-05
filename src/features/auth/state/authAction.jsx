import {createAsyncThunk} from '@reduxjs/toolkit'
import apiInstance from '../../../config/apiInstance'

export const LoginApi = createAsyncThunk('auth/login',async(credential,ThunkApi)=>{
   
   try {
     let res = await apiInstance.post("/auth/login",credential);
     console.log(res);
     return res.data.data;
   } catch (error) {
     console.log("Error in Login api:",error);
     return ThunkApi.rejectWithValue(error)
   }
})

export const currentLoggedUser = createAsyncThunk('auth/me',async(_ThunkApi)=>{
   
   try {
     let res = await apiInstance.get("/auth/me");

     console.log(res);
     return res.data.user;

   } catch (error) {
     console.log("Error in Hydrate api:",error);
     return ThunkApi.rejectWithValue(error)
   }
})