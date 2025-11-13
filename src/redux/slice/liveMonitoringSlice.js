import { createSlice } from "@reduxjs/toolkit";
import { getLiveMonitoringList } from "../action/liveMonitoringAction";

const initialState = {
  dataLiveMonitoring: [],
  isFetchingLiveMonitoring: false,
  errorLiveMonitoring: null,
};

const liveMonitoringSlice = createSlice({
  name: "liveMonitoring",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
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
      });
  },
});

export default liveMonitoringSlice.reducer;
