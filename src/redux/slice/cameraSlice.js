import { createSlice } from "@reduxjs/toolkit";
import {
  getCameraById,
  getCameraPage,
  createCamera,
  deleteCamera,
} from "../action/cameraAction";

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
  isCreatingCamera: false,
  isUpdatingCamera: false,
  isDeletingCamera: false,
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
      
      //Get Camera Page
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

      //Get Camera By ID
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
          action.payload ||
          action.error?.message ||
          "Failed to fetch camera detail";
        state.dataByIdCamera = null;
      })

      //Create Camera
      .addCase(createCamera.pending, (state) => {
        state.isCreatingCamera = true;
        state.errorCamera = null;
      })
      .addCase(createCamera.fulfilled, (state, action) => {
        state.isCreatingCamera = false;

        if (state.dataCameraPage?.content) {
          state.dataCameraPage.content.push(action.payload);
        } else {
          state.dataCameraPage = { content: [action.payload], totalElements: 1 };
        }
      })
      .addCase(createCamera.rejected, (state, action) => {
        state.isCreatingCamera = false;
        state.errorCamera =
          action.payload || "Failed to create new camera";
      })

      //Delete Camera
      .addCase(deleteCamera.pending, (state) => {
        state.isDeletingCamera = true;
        state.errorCamera = null;
      })
      .addCase(deleteCamera.fulfilled, (state, action) => {
        state.isDeletingCamera = false;
       
        if (state.dataCameraPage?.content) {
          state.dataCameraPage.content = state.dataCameraPage.content.filter(
            (cam) => cam.id !== action.payload
          );
        }
      })
      .addCase(deleteCamera.rejected, (state, action) => {
        state.isDeletingCamera = false;
        state.errorCamera =
          action.payload || "Failed to delete camera";
      });
  },
});

export const { openForm } = cameraSlice.actions;
export default cameraSlice.reducer;
