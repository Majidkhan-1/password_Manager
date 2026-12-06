import {createAsyncThunk} from '@reduxjs/toolkit'

export const loginLocal = createAsyncThunk('auth/login', async (registeredUser) => {
  const user = Object.fromEntries(
    Object.entries(registeredUser).filter(
      ([key]) => !["password", "confirmPassword", "terms"].includes(key)
    )
  );
  localStorage.setItem("authUser", JSON.stringify(user));
  return user;
})

export const hydrateAuth = createAsyncThunk('auth/hydrate', async () => {
  const storedAuth = localStorage.getItem("authUser");
  if (!storedAuth) return null;

  const parsedAuth = JSON.parse(storedAuth);
  if (Array.isArray(parsedAuth)) {
    if (!localStorage.getItem("authUsers")) {
      localStorage.setItem("authUsers", JSON.stringify(parsedAuth));
    }
    localStorage.removeItem("authUser");
    return null;
  }

  return parsedAuth;
})