import { createSlice } from "@reduxjs/toolkit";
import { getReportLiveMonitoring, getReportLiveFileList } from "../action/reportLiveAction";

const initialState = {
  dataReportLive: {
    content: [],
    totalElements: 0,
  },
  isFetchingReportLive: false,
  errorReportLive: null,
  dataReportFiles: {
    content: [],
    totalPages: 0,
    totalElements: 0,
  },
  isFetchingReportFiles: false,
  errorReportFiles: null,
};

const reportLiveSlice = createSlice({
  name: "reportLive",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(getReportLiveMonitoring.pending, (state) => {
        state.isFetchingReportLive = true;
        state.errorReportLive = null;
      })
      .addCase(getReportLiveMonitoring.fulfilled, (state, action) => {
        state.isFetchingReportLive = false;

        const dataArray = Array.isArray(action.payload)
          ? action.payload
          : Array.isArray(action.payload?.data)
          ? action.payload.data
          : [];

        state.dataReportLive = {
          content: dataArray,
          totalElements: dataArray.length,
        };

        console.log("✅ Redux saved data:", dataArray);
      })
      .addCase(getReportLiveMonitoring.rejected, (state, action) => {
        state.isFetchingReportLive = false;
        state.errorReportLive =
          action.payload || "Failed to fetch live monitoring report";
      })


      .addCase(getReportLiveFileList.pending, (state) => {
        state.isFetchingReportFiles = true;
        state.errorReportFiles = null;
      })
      .addCase(getReportLiveFileList.fulfilled, (state, action) => {
        state.isFetchingReportFiles = false;

        const dataArray = Array.isArray(action.payload?.content)
          ? action.payload.content
          : [];

        state.dataReportFiles = {
          content: dataArray,
          totalPages: action.payload?.totalPages || 0,
          totalElements: action.payload?.totalElements || dataArray.length,
        };

        console.log("✅ Redux saved file list:", dataArray);
      })
      .addCase(getReportLiveFileList.rejected, (state, action) => {
        state.isFetchingReportFiles = false;
        state.errorReportFiles =
          action.payload || "Failed to fetch report file list";
      });
  },
});

export default reportLiveSlice.reducer;
