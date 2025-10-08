import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_MASTER } from "../../constanst";
import Cookies from "js-cookie";


export const getUserPage = createAsyncThunk(
  "user/page",
  async (param, thunkAPI) => {
    try {
      const token = Cookies.get("token_nsk");
      const baseUrl = API_MASTER.replace("/master", "");
      const url = `${baseUrl}/account/api/user/page?page=${param.page}&size=${param.size}`;

      console.log("📡 Fetching:", url);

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

      const result = await response.json().catch(() => null);

      if (!result) {
        return thunkAPI.rejectWithValue("Invalid JSON response");
      }

      console.log("✅ User data result:", result);

      if (response.ok && result.code === "200") {
        return result.data; 
      } else {
        return thunkAPI.rejectWithValue(result.message || "Gagal mengambil data user");
      }
    } catch (error) {
      console.error("🔥 Error in getUserPage:", error);
      return thunkAPI.rejectWithValue(error.message || "Terjadi kesalahan saat memuat data user");
    }
  }
);


export const createUser = createAsyncThunk(
  "user/create",
  async (userData, thunkAPI) => {
    const token = Cookies.get("token_nsk");
    const baseUrl = API_MASTER.replace("/api/master", "");
    const url = `${baseUrl}/account/api/user/register`;

    console.log("🚀 Creating user at:", url);

    const payload = {
      username: userData.username,
      nik: userData.nik,
      email: userData.email,
      firstname: userData.firstname,
      lastname: userData.lastname,
      password: userData.password,
      roleId: userData.roleId,
    };

    console.log("📦 Payload dikirim ke API:", JSON.stringify(payload, null, 2));

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      console.log("🟢 Create User Result:", result);

      if (res.ok && (result.code === "200" || result.status === 200)) {
        return result.data;
      }

      // ❌ Kalau error 422 atau lainnya
      if (result.code === "422" || res.status === 422) {
        const msg =
          result.data || result.message || "Data tidak valid (Unprocessable Entity)";
        return thunkAPI.rejectWithValue(msg);
      }

      // ❌ Error umum
      const msg = result.message || result.error || "Gagal membuat user";
      return thunkAPI.rejectWithValue(msg);
    } catch (err) {
      console.error("🔥 Error createUser:", err);
      return thunkAPI.rejectWithValue(err.message || "Terjadi kesalahan pada server");
    }
  }
);

//DELETE USER (dengan URL baru)
export const deleteUser = createAsyncThunk(
  "user/delete",
  async (userId, thunkAPI) => {
    const token = Cookies.get("token_nsk");
    const baseUrl = API_MASTER.replace("/master", "");
    const url = `${baseUrl}/account/api/user/delete/${userId}`; // ✅ URL kamu yang benar

    console.log("🗑️ Deleting user at:", url);

    try {
      const res = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const result = await res.json();
      console.log("🟢 Delete User Result:", result);

      if (res.ok && (result.code === "200" || result.status === 200)) {
        return userId; // ✅ Return id supaya bisa difilter di slice
      } else {
        const msg = result.message || "Gagal menghapus user";
        return thunkAPI.rejectWithValue(msg);
      }
    } catch (err) {
      console.error("🔥 Error deleteUser:", err);
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

