import { createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { API_INVESTIGATION } from "../../constanst";

export const getInvestigationPage = createAsyncThunk(
  "investigation/getPage",
  async ({ page = 0, size = 10, name = "", status = "" }, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");

      const response = await fetch(
        `${API_INVESTIGATION}/api/investigations?page=${page}&size=${size}&name=${name}&status=${status}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();
      console.log("✅ Investigation data result:", result);

      if (response.ok && result.code === "200") {
        return result.data;
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Failed to fetch investigation data"
          );
        }
    } catch (error) {
      console.error("❌ Investigation fetch error:", error);
      return thunkAPI.rejectWithValue(error.message || "Network Error");
    }
  }
);
