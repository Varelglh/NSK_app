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

export const downloadLiveMonitoringFiles = createAsyncThunk(
  "reportLive/downloadFiles",
  async (filenames, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");

      const response = await fetch(
        "http://dev-nsk.rastek.id/api/patrol/api/live-monitoring/api/download",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ filenames }),
        }
      );

      if (!response.ok) {
        return thunkAPI.rejectWithValue("Failed to download files");
      }

      const blob = await response.blob();
      return { blob, filenames };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);
