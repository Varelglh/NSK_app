import { createSlice } from "@reduxjs/toolkit";
import { getDashboardChannelList, getDashboardGrafik, getTopDetected, getTotalChannel } from "../action/dashboardAction";

const initialState = {
  totalChannel: "",
  isLoadingTotalChannel: false,
  errorTotalChannel: null,

  channelList: [],
  isLoadingChannelList: false,
  errorChannelList: null,

  topDetection: [],
  isLoadingTopDetection: false,
  errorTopDetection: null,

  dashboardGrafik: [],
  isLoadingDashboardGrafik: false,
  errorDashboardGrafik: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTotalChannel.pending, (state) => {
        state.isLoadingTotalChannel = true;
        state.errorTotalChannel = null;
      })
      .addCase(getTotalChannel.fulfilled, (state, action) => {
        state.isLoadingTotalChannel = false;
        state.totalChannel = action.payload?.data?.totalChannel || "0/0";
      })
      .addCase(getTotalChannel.rejected, (state, action) => {
        state.isLoadingTotalChannel = false;
        state.errorTotalChannel =
          action.payload || "Failed to load total channel";
      })
      .addCase(getDashboardChannelList.pending, (state) => {
        state.isLoadingChannelList = true;
      })
      .addCase(getDashboardChannelList.fulfilled, (state, action) => {
        state.isLoadingChannelList = false;
        state.channelList = action.payload?.data || [];
      })
      .addCase(getDashboardChannelList.rejected, (state, action) => {
        state.isLoadingChannelList = false;
        state.errorChannelList =
          action.payload || "Failed to load channel list";
      })
      .addCase(getTopDetected.pending, (state) => {
        state.isLoadingTopDetection = true;
      })
      .addCase(getTopDetected.fulfilled, (state, action) => {
        state.isLoadingTopDetection = false;
        state.topDetection = action.payload?.data || [];
      })
      .addCase(getTopDetected.rejected, (state, action) => {
        state.isLoadingTopDetection = false;
        state.errorTopDetection =
          action.payload || "Failed to load Top Detection";
      })
      .addCase(getDashboardGrafik.pending, (state) => {
        state.isLoadingDashboardGrafik = true;
      })
      .addCase(getDashboardGrafik.fulfilled, (state, action) => {
        state.isLoadingDashboardGrafik = false;
        state.dashboardGrafik = action.payload?.data || [];
      })
      .addCase(getDashboardGrafik.rejected, (state, action) => {
        state.isLoadingDashboardGrafik = false;
        state.errorDashboardGrafik =
          action.payload || "Failed to load Analytic Graphic";
      });
  },
});

export default dashboardSlice.reducer;
