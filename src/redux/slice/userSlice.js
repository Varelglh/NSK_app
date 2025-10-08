import { createSlice } from "@reduxjs/toolkit";
import { getUserPage, createUser, deleteUser } from "../action/userAction"; // ✅ tambahkan deleteUser

const initialState = {
  dataUserPage: null,      
  isFetchingUser: false,  
  isCreatingUser: false,  
  isDeletingUser: false,   // ✅ tambahkan ini
  errorUser: null,         
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // ✅ FETCH (GET USER PAGE)
    builder
      .addCase(getUserPage.pending, (state) => {
        state.isFetchingUser = true;
        state.errorUser = null;
      })
      .addCase(getUserPage.fulfilled, (state, action) => {
        state.isFetchingUser = false;
        state.dataUserPage = action.payload;
      })
      .addCase(getUserPage.rejected, (state, action) => {
        state.isFetchingUser = false;
        state.errorUser = action.payload || "Gagal mengambil data user";
      });

    // ✅ CREATE (REGISTER USER)
    builder
      .addCase(createUser.pending, (state) => {
        state.isCreatingUser = true;
        state.errorUser = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.isCreatingUser = false;
        state.errorUser = null;

        // auto nambah ke list tanpa reload API lagi
        if (state.dataUserPage?.content) {
          state.dataUserPage.content.push(action.payload);
        } else {
          state.dataUserPage = { content: [action.payload], totalElements: 1 };
        }
      })
      .addCase(createUser.rejected, (state, action) => {
        state.isCreatingUser = false;
        state.errorUser = action.payload || "Gagal menambah user";
      });

    // ✅ DELETE USER
    builder
      .addCase(deleteUser.pending, (state) => {
        state.isDeletingUser = true;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.isDeletingUser = false;
        if (state.dataUserPage?.content) {
          state.dataUserPage.content = state.dataUserPage.content.filter(
            (u) => u.id !== action.payload
          );
        }
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.isDeletingUser = false;
        state.errorUser = action.payload || action.error.message;
      });
  },
});

export default userSlice.reducer;
