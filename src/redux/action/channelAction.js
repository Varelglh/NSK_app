import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_MASTER } from "../../constanst";
import Cookies from "js-cookie";

// ✅ GET CHANNEL PAGE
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

      if (response.ok && (result.code === "200" || result.status === 200)) {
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

// ✅ GET CHANNEL BY ID
export const getChannelById = createAsyncThunk(
  "channel/byId",
  async (id, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      const response = await fetch(
        `${API_MASTER}/api/channel/subscription/detail/${id}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (response.ok && (result.code === "200" || result.status === 200)) {
        const data =
          Array.isArray(result.data) && result.data.length > 0
            ? result.data[0]
            : result.data;
        console.log("✅ Channel detail fetched:", data);
        return data || result;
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

// ✅ GET CHANNEL LIST
export const getChannelList = createAsyncThunk(
  "channel/list",
  async (_, thunkAPI) => {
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

      if (response.ok && (result.code === "200" || result.status === 200)) {
        return result.data || [];
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Gagal mengambil daftar channel"
        );
      }
    } catch (error) {
      console.error("🔥 Error getChannelList:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// ✅ GET CAMERA LIST
export const getCameraList = createAsyncThunk(
  "channel/cameraList",
  async (_, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      const response = await fetch(`${API_MASTER}/api/camera`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (response.ok && (result.code === "200" || result.status === 200)) {
        return result.data || [];
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Gagal mengambil daftar kamera"
        );
      }
    } catch (error) {
      console.error("🔥 Error getCameraList:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// ✅ UPDATE CHANNEL SUBSCRIPTION (utama)
export const updateChannelSubscription = createAsyncThunk(
  "channel/update",
  async ({ id, data }, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      const response = await fetch(
        `${API_MASTER}/api/channel/subscription/update/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      console.log("📤 Update Response:", result);

      if (response.ok && (result.code === "200" || result.status === 200)) {
        return result.data || data;
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Failed to update channel subscription"
        );
      }
    } catch (error) {
      console.error("🔥 Error updateChannelSubscription:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// ✅ UPDATE CHANNEL CONFIG (alias, tetap pakai endpoint sama)
export const updateChannelConfig = createAsyncThunk(
  "channel/updateSubscription",
  async ({ id, data }, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      // sama endpoint-nya, cuma beda key redux-nya
      const response = await fetch(
        `${API_MASTER}/api/channel/subscription/update/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      console.log("📤 Config Update Response:", result);

      if (response.ok && (result.code === "200" || result.status === 200)) {
        return result.data || data;
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Failed to update channel config"
        );
      }
    } catch (error) {
      console.error("🔥 Error updateChannelConfig:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
