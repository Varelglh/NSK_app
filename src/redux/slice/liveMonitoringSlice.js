import { createSlice } from "@reduxjs/toolkit";
import { 
  getLiveMonitoringList,
  downloadLiveMonitoringFiles 
} from "../action/liveMonitoringAction"; // pastikan file ini benar

const initialState = {
  dataLiveMonitoring: [],
  isFetchingLiveMonitoring: false,
  errorLiveMonitoring: null,

  // tambahkan state untuk download
  isDownloadingLiveFiles: false,
  errorDownloadLiveFiles: null,
};

const liveMonitoringSlice = createSlice({
  name: "liveMonitoring",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ===========================
      // GET LIVE MONITORING LIST
      // ===========================
      .addCase(getLiveMonitoringList.pending, (state) => {
        state.isFetchingLiveMonitoring = true;
        state.errorLiveMonitoring = null;
      })
      .addCase(getLiveMonitoringList.fulfilled, (state, action) => {
        state.isFetchingLiveMonitoring = false;
        state.dataLiveMonitoring = action.payload || [];
      })
      .addCase(getLiveMonitoringList.rejected, (state, action) => {
        state.isFetchingLiveMonitoring = false;
        state.errorLiveMonitoring =
          action.payload || "Failed to load live monitoring list";
      })

      // ===========================
      // DOWNLOAD FILES
      // ===========================
      .addCase(downloadLiveMonitoringFiles.pending, (state) => {
        state.isDownloadingLiveFiles = true;
        state.errorDownloadLiveFiles = null;
      })
      .addCase(downloadLiveMonitoringFiles.fulfilled, (state) => {
        state.isDownloadingLiveFiles = false;
      })
      .addCase(downloadLiveMonitoringFiles.rejected, (state, action) => {
        state.isDownloadingLiveFiles = false;
        state.errorDownloadLiveFiles =
          action.payload || "Failed to download live monitoring files";
      });
  },
});

export default liveMonitoringSlice.reducer;
