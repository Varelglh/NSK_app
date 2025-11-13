import { createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { API_LIVE_MONITORING } from "../../constanst";

export const getLiveMonitoringList = createAsyncThunk(
  "liveMonitoring/getList",
  async (_, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");

      const response = await fetch (
        `${API_LIVE_MONITORING}/api/subscriptions`,
        {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();
      console.log("✅ Live Monitoring data result:", result);

      if (response.ok && result.code === "200") {
        // return array langsung
        return result.data;
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Failed to fetch live monitoring data"
        );
      }
    } catch (error) {
      console.error("❌ Live Monitoring fetch error:", error);
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);
