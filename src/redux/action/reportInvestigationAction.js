import { createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { API_REPORTINVESTIGATION } from "../../constanst";

export const getReportInvestigation = createAsyncThunk(
  "reportInvestigation/getReportInvestigation",
  async (param, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      const size = param?.size || 10;
      const page = param?.page || 0;
      const name = param?.name ? encodeURIComponent(param.name) : "";

      const response = await fetch(
        `${API_REPORTINVESTIGATION}/api/report?size=${size}&page=${page}&name=${name}`,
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

      console.log("✅ Report Investigation data received:", result);
      if (response.ok && result.code === "200") {
        return result.data || { content: [], totalElements: 0, totalPages: 0, size, number: page };
      }
      else if (response.status === 204) {
        return { content: [], totalElements: 0, totalPages: 0, size, number: page };
      }
      else {
        return thunkAPI.rejectWithValue(result.message || "Failed to fetch report investigation");
      }

    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

export const getReportInvestigationById = createAsyncThunk(
  "reportInvestigation/getReportInvestigationById",
  async ({ reportId, page = 0, size = 10 }, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");

      if (!reportId) {
        return thunkAPI.rejectWithValue("Missing reportId parameter");
      }

      const response = await fetch(
        `${API_REPORTINVESTIGATION}/api/report/file/list?reportId=${reportId}&size=${size}&page=${page}`,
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
        console.warn("⚠️ Empty or invalid JSON response from API (file list)");
        return { content: [], totalElements: 0, totalPages: 0, size, number: page };
      }

      console.log("✅ Report Investigation File List received:", result);
      if (response.ok && result.code === "200") {
        return result.data || { content: [], totalElements: 0, totalPages: 0, size, number: page };
      } else if (response.status === 204) {
        return { content: [], totalElements: 0, totalPages: 0, size, number: page };
      } else {
        return thunkAPI.rejectWithValue(result.message || "Failed to fetch investigation file list");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

export const deleteReportInvestigation = createAsyncThunk(
  "reportInvestigation/deleteReportInvestigation",
  async (reportId, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      if (!reportId) {
        return thunkAPI.rejectWithValue("Missing reportId parameter");
      }

      const response = await fetch(
        `${API_REPORTINVESTIGATION}/api/report/delete/${reportId}`,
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
      } catch (err) {
        console.warn("⚠️ Empty response body after delete");
      }

      if (response.ok && (result.code === "200" || response.status === 200)) {
        console.log(`🗑️ Investigation Report deleted: ${reportId}`);
        return reportId;
      } else {
        return thunkAPI.rejectWithValue(result.message || "Failed to delete investigation report");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);

