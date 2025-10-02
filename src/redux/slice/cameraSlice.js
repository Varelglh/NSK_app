import { createSlice } from "@reduxjs/toolkit";
import { getCameraById, getCameraPage } from "../action/cameraAction";

const initialState = {
  dataCameraPage: {
    content: [],
    totalElements: 0,
    totalPages: 0,
    size: 0,
    number: 0,
  },
  dataCameraList: [],
  dataByIdCamera: null,
  idCamera: "",
  state: "",
  isOpenForm: false,
  isLoading: false,
  errorCamera: null,
  isFetchingCamera: false,
  isFetchingCameraDetail: false,
};

const cameraSlice = createSlice({
  name: "camera",
  initialState,
  reducers: {
    openForm: (state, action) => {
      state.isOpenForm = action.payload.open;
      state.state = action.payload.state;
      if (["edit", "delete"].includes(action.payload.state)) {
        state.dataByIdCamera = action.payload.data;
        state.idCamera = action.payload.id;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCameraPage.pending, (state) => {
        state.isFetchingCamera = true;
        state.errorCamera = null;
      })
      .addCase(getCameraPage.fulfilled, (state, action) => {
        state.isFetchingCamera = false;
        state.dataCameraPage = action.payload?.data || {
          content: [],
          totalElements: 0,
          totalPages: 0,
          size: 0,
          number: 0,
        };
      })
      .addCase(getCameraPage.rejected, (state, action) => {
        state.isFetchingCamera = false;
        state.errorCamera =
          action.error?.message || "Failed to fetch camera data";
      })
      .addCase(getCameraById.pending, (state) => {
        state.isFetchingCameraDetail = true;
        state.errorCamera = null;
      })
      .addCase(getCameraById.fulfilled, (state, action) => {
        state.isFetchingCameraDetail = false;
        state.dataByIdCamera = action.payload;
      })
      .addCase(getCameraById.rejected, (state, action) => {
        state.isFetchingCameraDetail = false;
        state.errorCamera =
          action.payload || action.error?.message || "Failed to fetch camera detail";
        state.dataByIdCamera = null;
      });
  },
});

export const { openForm } = cameraSlice.actions;
export default cameraSlice.reducer;
