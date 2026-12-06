import {createSlice} from '@reduxjs/toolkit'
import { hydrateAuth, loginLocal } from './authAction';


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
        builder.addCase(loginLocal.pending,(state)=>{
            state.isLoading = true;
        })
        .addCase(loginLocal.fulfilled,(state,action)=>{
            state.isLoading = false;
            state.user = action.payload;
        })
        .addCase(loginLocal.rejected,(state)=>{
            state.isLoading = false
        })
        .addCase(hydrateAuth.pending,(state)=>{
            state.isLoading = true;

        })
        .addCase(hydrateAuth.fulfilled,(state,action)=>{
            state.isLoading = false;
            state.user = action.payload;
        })
        .addCase(hydrateAuth.rejected,(state)=>{
            state.isLoading = false
        })
    }
})

export const {addPassword,removePassword} = authSlice.actions;
export default authSlice.reducer
