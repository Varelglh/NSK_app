import { createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { API_REPORTPATROLSCHEDULE } from "../../constanst";

export const getReportPatrolSchedule = createAsyncThunk(
  "reportPatrol/getReportPatrolSchedule",
  async (param, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");

      const size = param?.size || 10;
      const page = param?.page || 0;
      const name = param?.name ? encodeURIComponent(param.name) : "";
      const status = param?.status ? encodeURIComponent(param.status) : "";

      const response = await fetch(
        `${API_REPORTPATROLSCHEDULE}/api/page?size=${size}&page=${page}&name=${name}&status=${status}`,
        {
          method: "GET",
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
        console.warn("⚠️ Empty or invalid JSON response from API");
        return { content: [], totalElements: 0, totalPages: 0, size, number: page };
      }

      console.log("✅ Patrol schedule data received:", result);

  
      if (response.ok && result.code === "200") {
        return result.data || { content: [], totalElements: 0, totalPages: 0, size, number: page };
      } 
      else if (response.status === 204) {
        return { content: [], totalElements: 0, totalPages: 0, size, number: page };
      } 
      else {
        return thunkAPI.rejectWithValue(result.message || "Failed to fetch patrol schedule");
      }

    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

export const deleteReportPatrolSchedule = createAsyncThunk(
  "reportPatrol/deleteReportPatrolSchedule",
  async (patrolId, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      if (!patrolId) return thunkAPI.rejectWithValue("Missing patrolId parameter");

      const response = await fetch(
        `${API_REPORTPATROLSCHEDULE}/api/delete/${patrolId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      let result = {};
      try {
        result = await response.json();
      } catch {
        console.warn("⚠️ Empty response body after delete");
      }

      if (response.ok && (result.code === "200" || response.status === 200)) {
        console.log(`🗑️ Patrol Schedule deleted: ${patrolId}`);
        return patrolId;
      } else {
        return thunkAPI.rejectWithValue(result.message || "Failed to delete patrol schedule");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

export const downloadPatrolFiles = createAsyncThunk(
  "reportPatrol/downloadPatrolFiles",
  async (filenames, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      if (!filenames || filenames.length === 0) {
        return thunkAPI.rejectWithValue("Missing filenames parameter");
      }

      const response = await fetch(
        "http://dev-nsk.rastek.id/api/patrol/api/download",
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

      let resultBlob = null;

      try {
        resultBlob = await response.blob();
      } catch (err) {
        console.warn("⚠️ Invalid blob response when downloading file");
      }

      if (response.ok) {
        return {
          blob: resultBlob,
          filenames,
        };
      } else {
        return thunkAPI.rejectWithValue("Failed to download patrol files");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

