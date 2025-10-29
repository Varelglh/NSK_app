import { createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { API_REPORTLIVEMONITORING } from "../../constanst";


export const getReportLiveMonitoring = createAsyncThunk(
  "reportLive/getReportLiveMonitoring",
  async ({ channelId = "", cameraId = "" }, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");

      const response = await fetch(
        `${API_REPORTLIVEMONITORING}/api/report?channelId=${channelId}&cameraId=${cameraId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();
      console.log("✅ Report data received:", result);

      if (response.ok && result.code === "200") {
        return result.data;
      } else {
        return thunkAPI.rejectWithValue(result.message || "Failed to fetch report");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

export const getReportLiveFileList = createAsyncThunk(
  "reportLive/getReportLiveFileList",
  async ({ reportId, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const token = Cookies.get("token_nsk");

      const response = await fetch(
        `${API_REPORTLIVEMONITORING}/api/report/file/list?reportId=${reportId}&size=${size}&page=${page}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (response.ok && result.code === "200") {
        return result.data; 
      } else {
        return rejectWithValue(result.message || "Failed to fetch file list");
      }
    } catch (error) {
      return rejectWithValue(error.message || "Network error");
    }
  }
);

export const deleteReportLiveMonitoring = createAsyncThunk(
  "reportLive/deleteReportLiveMonitoring",
  async (reportId, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");

      if (!reportId) {
        return thunkAPI.rejectWithValue("Missing reportId parameter");
      }

      const response = await fetch(
        `${API_REPORTLIVEMONITORING}/api/report/delete/${reportId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      let result;
      try {
        result = await response.json();
      } catch (err) {
        console.warn("⚠️ Empty or invalid JSON response from DELETE Live Monitoring API");
        return { code: response.status.toString(), message: "Deleted" };
      }

      console.log("🗑️ Report Live Monitoring Delete result:", result);

      if (response.ok && result.code === "200") {
        return result.message || "Report deleted successfully";
      } else if (response.status === 204) {
        return "Report deleted successfully";
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Failed to delete report live monitoring"
        );
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);


