// import AuthService from "../services/auth.service";
import { React } from "react";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { API_AUTH } from "../../constanst";

const user = JSON.parse(localStorage.getItem("user"));

const initialState = user
  ? {
      startApp: false,
      isLoggedIn: true,
      isLoading: false,
      user: user,
    }
  : {
      startApp: true,
      isLoggedIn: false,
      user: "",
    };

export const login = createAsyncThunk(
  "auth/login",
  async ({ username, password }, thunkAPI) => {
    try {
      const response = await fetch(`${API_AUTH}/account/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `username=${username}&password=${password}&grant_type=password`,
      });

      if (!response.ok) {
        return thunkAPI.rejectWithValue("Invalid credentials");
      }

      const data = await response.json();
      console.log("RAW RESPONSE FROM API:", data);
      if (!data.access_token) {
        return thunkAPI.rejectWithValue("Token missing in response");
      }

      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = [];
      state.isLoggedIn = false;
      state.startApp = true;
      localStorage.clear();
      Cookies.remove("token_nsk");
      if (localStorage.getItem("user") === null) {
        window.location.href = "/login";
      }
    },
    loginState: (state, action) => {
      state.pass = action.payload.pass;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        console.log("LOGIN FULFILLED PAYLOAD:", action.payload);
        state.isLoading = false;
        state.isLoggedIn = true;
        state.startApp = false;
        state.user = action.payload;

        Cookies.set("token_nsk", action.payload.access_token, { expires: 1 });
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(login.rejected, (state, action) => {
        console.log("LOGIN REJECTED:", action.payload);
        state.isLoading = false;
        state.isLoggedIn = false;
        state.user = null;
      });
  },
});

export const { logout, loginState } = authSlice.actions;
export default authSlice.reducer;
