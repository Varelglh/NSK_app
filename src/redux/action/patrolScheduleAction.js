import { createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { API_PATROLSCHEDULE } from "../../constanst";

export const getPatrolSchedule = createAsyncThunk(
  "patrolSchedule/getPatrolSchedule",
  async (param, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      const size = param?.size || 10;
      const page = param?.page || 0;
      const name = param?.name ? encodeURIComponent(param.name) : "";
      const status = param?.status ? encodeURIComponent(param.status) : "";

      const url = `${API_PATROLSCHEDULE}/api/page?size=${size}&page=${page}&name=${name}&status=${status}`;
      console.log("📡 Fetching Patrol Schedule from:", url);

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      let result;
      try {
        result = await response.json();
      } catch (err) {
        console.warn("⚠️ Empty or invalid JSON response from API");
        return {
          content: [],
          totalElements: 0,
          totalPages: 0,
          size,
          number: page,
        };
      }

      console.log("✅ Patrol schedule data received:", result);
      if (response.ok && (result.code === "200" || result.code === 200)) {
        const data = result.data || {};
        return {
          content: data.content || [],
          totalElements: data.totalElements || data.content?.length || 0,
          totalPages: data.totalPages || 1,
          size: data.size || size,
          number: data.number || page,
        };
      }
      if (response.status === 204) {
        console.warn("ℹ️ No patrol schedule data found (204)");
        return {
          content: [],
          totalElements: 0,
          totalPages: 0,
          size,
          number: page,
        };
      }
      const errorMsg = result?.message || "Failed to fetch patrol schedule";
      console.error("🚨 Patrol Schedule API Error:", errorMsg);
      return thunkAPI.rejectWithValue(errorMsg);
    } catch (error) {
      console.error("💥 Network or unexpected error:", error);
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

export const deletePatrolSchedule = createAsyncThunk(
  "patrolSchedule/deletePatrolSchedule",
  async (id, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");

      const url = `${API_PATROLSCHEDULE}/api/delete/${id}`;
      console.log("🗑️ Deleting Patrol Schedule:", url);

      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();
      console.log("✅ Delete result:", result);

      if (response.ok && (result.code === "200" || result.code === 200)) {
        return id; 
      }

      return thunkAPI.rejectWithValue(result?.message || "Failed to delete patrol schedule");
    } catch (error) {
      console.error("💥 Delete Patrol Schedule Error:", error);
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

export const createPatrolSchedule = createAsyncThunk(
  "patrolSchedule/createPatrolSchedule",
  async (data, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      const response = await fetch(
        `${API_PATROLSCHEDULE}/api/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();
      console.log("✅ Create Patrol result:", result);

      if (response.ok && (result.code === "200" || result.code === 200)) {
        return result;
      } else {
        return thunkAPI.rejectWithValue(result.message || "Failed to create schedule");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

export const getPatrolScheduleDetail = createAsyncThunk(
  "patrolSchedule/getPatrolScheduleDetail",
  async (id, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      const response = await fetch(
        `http://dev-nsk.rastek.id/api/patrol/api/detail/${id}`,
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
        return thunkAPI.rejectWithValue(result.message || "Failed to fetch detail");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);
