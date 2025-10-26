import { createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { API_DASHBOARD } from "../../constanst";

export const getTotalChannel = createAsyncThunk(
  "dashboard/getTotalChannel",
  async (_, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      const response = await fetch(`${API_DASHBOARD}/api/dashboard/total`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (response.status === 200) {
        const result = await response.json();
        return result; // berisi { code, message, data: { totalChannel: "4/9" } }
      } else {
        return thunkAPI.rejectWithValue("Failed to fetch total channel");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getDashboardChannelList = createAsyncThunk(
  "dashboard/getDashboardChannelList",
  async ({ jenis, dataDate, dataMonth, dataYear }, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      const url = `${API_DASHBOARD}/api/dashboard/list/channel?jenis=${jenis}&dataDate=${dataDate}&dataMonth=${dataMonth}&dataYear=${dataYear}`;

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (response.status === 200) {
        const result = await response.json();
        return result;
      } else {
        return thunkAPI.rejectWithValue("Failed to fetch channel list");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getTopDetected = createAsyncThunk(
  "dashboard/getTopDetected",
  async ({ jenis, dataDate, dataMonth, dataYear }, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      const url = `${API_DASHBOARD}/api/dashboard/top/detection?jenis=${jenis}&dataDate=${dataDate}&dataMonth=${dataMonth}&dataYear=${dataYear}`;

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (response.status === 200) {
        const result = await response.json();
        return result;
      } else {
        return thunkAPI.rejectWithValue("Failed to fetch Top Detection");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getDashboardGrafik = createAsyncThunk(
  "dashboard/getDashboardGrafik",
  async ({ jenis, dataDate, dataMonth, dataYear }, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      const url = `${API_DASHBOARD}/api/dashboard/grafik/detection?jenis=${jenis}&dataDate=${dataDate}&dataMonth=${dataMonth}&dataYear=${dataYear}`;

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (response.status === 200) {
        const result = await response.json();
        return result;
      } else {
        return thunkAPI.rejectWithValue("Failed to fetch Analytic Graphic");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
