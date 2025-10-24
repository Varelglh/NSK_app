import { createSlice } from "@reduxjs/toolkit";
import { getChannelList, getTotalChannel } from "../action/dashboardAction";

const initialState = {
  totalChannel: "",
  isLoadingTotalChannel: false,
  errorTotalChannel: null,

  channelList: [],
  isLoadingChannelList: false,
  errorChannelList: null,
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
      .addCase(getChannelList.pending, (state) => {
        state.isLoadingChannelList = true;
      })
      .addCase(getChannelList.fulfilled, (state, action) => {
        state.isLoadingChannelList = false;
        state.channelList = action.payload?.data || [];
      })
      .addCase(getChannelList.rejected, (state, action) => {
        state.isLoadingChannelList = false;
        state.errorChannelList =
          action.payload || "Failed to load channel list";
      });
  },
});

export default dashboardSlice.reducer;
