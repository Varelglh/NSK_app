import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_MASTER } from "../../constanst";
import Cookies from "js-cookie";

export const getCameraPage = createAsyncThunk(
  "camera/page",
  async (param, thunkAPI) => {
    // Ambil token dari cookies langsung
    const token = Cookies.get("token_nsk");

    const respone = await fetch(
      `${API_MASTER}/api/camera/page?page=${param.page}&size=${param.size}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    );

    if (respone.status === 200) {
      const responeResult = await respone.json();
      return responeResult;
    } else {
      return {
        data: {
          content: [],
          totalElements: 0,
          totalPages: 0,
          last: true,
          size: 0,
          number: 0,
          numberOfElements: 0,
          first: true,
          empty: false,
        },
      };
    }
  }
);

export const getCameraById = createAsyncThunk(
  "camera/byId",
  async (id, thunkAPI) => {
    const token = Cookies.get("token_nsk");
    const response = await fetch(`${API_MASTER}/api/camera/byId/${id}`, {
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
      return thunkAPI.rejectWithValue("Failed to fetch camera detail");
    }
  }
);

export const createCamera = createAsyncThunk(
  "camera/create",
  async (cameraData, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      const response = await fetch(`${API_MASTER}/api/camera/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(cameraData),
      });

      const result = await response.json();
      if (response.ok) {
        return result;
      } else {
        return thunkAPI.rejectWithValue(result.message || "Failed to create camera");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteCamera = createAsyncThunk(
  "camera/delete",
  async (cameraId, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      const response = await fetch(
        `${API_MASTER}/api/camera/delete/${cameraId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      if (response.ok) {
        return cameraId; 
      } else {
        const result = await response.json();
        return thunkAPI.rejectWithValue(result.message || "Failed to delete camera");
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);