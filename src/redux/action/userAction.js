import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_MASTER } from "../../constanst";
import Cookies from "js-cookie";

// Get User Page
export const getUserPage = createAsyncThunk(
  "user/page",
  async (param, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      const baseUrl = API_MASTER.replace("/master", "");
      const url = `${baseUrl}/account/api/user/page?page=${param.page}&size=${param.size}`;
      console.log("📡 Fetching user data from:", url);

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (response.status === 401) {
        return thunkAPI.rejectWithValue("Unauthorized - token tidak valid");
      }

      const result = await response.json();
      console.log("✅ User data result:", result);

      if (response.ok && result.code === "200") {
        return result.data;
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Gagal mengambil data user"
        );
      }
    } catch (error) {
      console.error("🔥 Error getUserPage:", error);
      return thunkAPI.rejectWithValue(
        error.message || "Terjadi kesalahan saat memuat data user"
      );
    }
  }
);

// Create User
export const createUser = createAsyncThunk(
  "user/create",
  async (userData, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      // 🔹 Pastikan base URL tidak double /api
      const baseUrl = API_MASTER.replace("/master", "");
      const url = `${baseUrl}/account/api/user/register`;

      console.log("🚀 Creating user at:", url);

      // 🔹 Payload sesuai struktur API backend
      const payload = {
        username: userData.username,
        nik: userData.nik,
        email: userData.email,
        firstname: userData.firstname,
        lastname: userData.lastname,
        password: userData.password,
        roleId: userData.roleId,
      };

      console.log("📦 Payload dikirim ke API:", payload);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      // 🔹 Parse hasil API
      const result = await response.json().catch(() => null);
      console.log("🟢 Create User Result:", result);

      // 🔹 Kondisi sukses
      if (response.ok && (result?.code === "200" || result?.status === 200)) {
        return result.data;
      }

      // 🔹 Kondisi gagal
      const message =
        result?.message ||
        result?.error ||
        "Gagal membuat user (response tidak sesuai format)";
      return thunkAPI.rejectWithValue(message);
    } catch (error) {
      console.error("🔥 Error createUser:", error);
      return thunkAPI.rejectWithValue(
        error.message || "Terjadi kesalahan saat membuat user"
      );
    }
  }
);

// Delete User
export const deleteUser = createAsyncThunk(
  "user/delete",
  async (userId, thunkAPI) => {
    const token = Cookies.get("token_nsk");

    try {
      const baseUrl = API_MASTER.replace("/master", "");
      const url = `${baseUrl}/account/api/user/delete/${userId}`;

      console.log("🗑️ Deleting user at:", url);

      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const result = await response.json();
      console.log("🟢 Delete User Result:", result);

      if (response.ok && (result.code === "200" || result.status === 200)) {
        return userId;
      } else {
        return thunkAPI.rejectWithValue(
          result.message || "Gagal menghapus user"
        );
      }
    } catch (error) {
      console.error("🔥 Error deleteUser:", error);
      return thunkAPI.rejectWithValue(
        error.message || "Terjadi kesalahan saat menghapus user"
      );
    }
  }
);
