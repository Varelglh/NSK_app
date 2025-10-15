import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_MASTER } from "../../constanst";
import Cookies from "js-cookie";

export const getChannelPage = createAsyncThunk(
  "channel/page",
  async (param, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      const response = await fetch(
        `${API_MASTER}/api/channel/subscription/list`,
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
        return { data: result.data || [] };
      } else {
        return {
          data: [],
          totalElements: 0,
          message: result.message || "Gagal mengambil data channel",
        };
      }
    } catch (error) {
      console.error("🔥 Error getChannelPage:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getChannelById = createAsyncThunk(
  "channel/byId",
  async (id, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      const response = await fetch(`${API_MASTER}/api/channel/byId/${id}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (response.ok && (result.code === "200" || result.status === 200)) {
        return result.data || result;
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Failed to fetch channel detail"
        );
      }
    } catch (error) {
      console.error("🔥 Error getChannelById:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
