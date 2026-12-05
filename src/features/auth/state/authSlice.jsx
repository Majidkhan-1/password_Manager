import {createSlice} from '@reduxjs/toolkit'
import { currentLoggedUser, LoginApi } from './authAction';


const authSlice = createSlice({
    name:"auth",
    initialState:{
        user:null,
        isLoading:false,

    },
    reducers:{
        addPassword:(state,action)=>{
            state.user = action.payload;
            state.isLoading = false;
        },

        removePassword:(state)=>{
            state.user = null;
            state.isLoading = false;
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(LoginApi.pending,(state)=>{
            state.isLoading = true;
        })
        .addCase(LoginApi.fulfilled,(state,action)=>{
            state.isLoading = false;
            state.user = action.payload;
        })
        .addCase(LoginApi.rejected,(state)=>{
            state.isLoading = false
        })
        .addCase(currentLoggedUser.pending,(state)=>{
            state.isLoading = true;

        })
        .addCase(currentLoggedUser.fulfilled,(state,action)=>{
            state.isLoading = false;
            state.user = action.payload;
        })
        .addCase(currentLoggedUser.rejected,(state)=>{
            state.isLoading = false
        })
    }
})

export const {addPassword,removePassword} = authSlice.actions;
export default authSlice.reducer
