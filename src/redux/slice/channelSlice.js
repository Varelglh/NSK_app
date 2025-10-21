import { createSlice } from "@reduxjs/toolkit";
import {
  getChannelPage,
  getChannelById,
  getChannelList,
  getCameraList,
  updateChannelSubscription,
  updateChannelConfig,
} from "../action/channelAction";

const initialState = {
  dataChannelPage: {
    data: [],
    totalElements: 0,
    totalPages: 0,
    size: 0,
    number: 0,
  },
  dataByIdChannel: null,
  idChannel: "",
  isFetchingChannel: false,
  isFetchingChannelDetail: false,
  isFetchingList: false,
  channelList: [],
  cameraList: [],
  errorChannel: null,
};

const channelSlice = createSlice({
  name: "channel",
  initialState,
  reducers: {
    setChannelId: (state, action) => {
      state.idChannel = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // =========================================================
      // ✅ GET CHANNEL PAGE
      // =========================================================
      .addCase(getChannelPage.pending, (state) => {
        state.isFetchingChannel = true;
        state.errorChannel = null;
      })
      .addCase(getChannelPage.fulfilled, (state, action) => {
        state.isFetchingChannel = false;
        state.dataChannelPage = {
          data: action.payload?.data || [],
          totalElements: action.payload?.data?.length || 0,
          totalPages: 1,
          size: action.payload?.data?.length || 0,
          number: 0,
        };
      })
      .addCase(getChannelPage.rejected, (state, action) => {
        state.isFetchingChannel = false;
        state.errorChannel =
          action.payload ||
          action.error?.message ||
          "Failed to fetch channel list";
      })

      // =========================================================
      // ✅ GET CHANNEL DETAIL
      // =========================================================
      .addCase(getChannelById.pending, (state) => {
        state.isFetchingChannelDetail = true;
        state.errorChannel = null;
        state.dataByIdChannel = null;
      })
      .addCase(getChannelById.fulfilled, (state, action) => {
        state.isFetchingChannelDetail = false;
        const payload = action.payload;
        if (Array.isArray(payload) && payload.length > 0) {
          state.dataByIdChannel = payload[0];
        } else if (payload && typeof payload === "object") {
          state.dataByIdChannel = payload;
        } else {
          state.dataByIdChannel = null;
        }
      })
      .addCase(getChannelById.rejected, (state, action) => {
        state.isFetchingChannelDetail = false;
        state.errorChannel =
          action.payload ||
          action.error?.message ||
          "Failed to fetch channel detail";
        state.dataByIdChannel = null;
      })

      // =========================================================
      // ✅ GET CHANNEL LIST (for dropdown Channel Name)
      // =========================================================
      .addCase(getChannelList.pending, (state) => {
        state.isFetchingList = true;
        state.errorChannel = null;
      })
      .addCase(getChannelList.fulfilled, (state, action) => {
        state.isFetchingList = false;
        state.channelList = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getChannelList.rejected, (state, action) => {
        state.isFetchingList = false;
        state.errorChannel =
          action.payload ||
          action.error?.message ||
          "Failed to fetch channel list";
      })

      // =========================================================
      // ✅ GET CAMERA LIST (for dropdown CCTV)
      // =========================================================
      .addCase(getCameraList.pending, (state) => {
        state.isFetchingList = true;
        state.errorChannel = null;
      })
      .addCase(getCameraList.fulfilled, (state, action) => {
        state.isFetchingList = false;
        state.cameraList = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(getCameraList.rejected, (state, action) => {
        state.isFetchingList = false;
        state.errorChannel =
          action.payload ||
          action.error?.message ||
          "Failed to fetch camera list";
      })

      // =========================================================
      // ✅ UPDATE CHANNEL SUBSCRIPTION
      // =========================================================
      .addCase(updateChannelSubscription.pending, (state) => {
        state.isFetchingChannelDetail = true;
        state.errorChannel = null;
      })
      .addCase(updateChannelSubscription.fulfilled, (state, action) => {
        state.isFetchingChannelDetail = false;
        const updated = action.payload;
        state.dataByIdChannel = updated;

        // 🔄 Update dataChannelPage agar sinkron di tabel utama
        if (Array.isArray(state.dataChannelPage.data)) {
          const idx = state.dataChannelPage.data.findIndex(
            (item) =>
              item.id === updated.id || item.channelId === updated.channelId
          );
          if (idx !== -1) {
            state.dataChannelPage.data[idx] = {
              ...state.dataChannelPage.data[idx],
              ...updated,
            };
          }
        }
      })
      .addCase(updateChannelSubscription.rejected, (state, action) => {
        state.isFetchingChannelDetail = false;
        state.errorChannel =
          action.payload ||
          action.error?.message ||
          "Failed to update channel subscription";
      })

      // =========================================================
      // ✅ UPDATE CHANNEL CONFIG (alias, endpoint sama)
      // =========================================================
      .addCase(updateChannelConfig.pending, (state) => {
        state.isFetchingChannelDetail = true;
        state.errorChannel = null;
      })
      .addCase(updateChannelConfig.fulfilled, (state, action) => {
        state.isFetchingChannelDetail = false;
        const updated = action.payload;
        state.dataByIdChannel = updated;

        if (Array.isArray(state.dataChannelPage.data)) {
          const idx = state.dataChannelPage.data.findIndex(
            (item) =>
              item.id === updated.id || item.channelId === updated.channelId
          );
          if (idx !== -1) {
            state.dataChannelPage.data[idx] = {
              ...state.dataChannelPage.data[idx],
              ...updated,
            };
          }
        }
      })
      .addCase(updateChannelConfig.rejected, (state, action) => {
        state.isFetchingChannelDetail = false;
        state.errorChannel =
          action.payload ||
          action.error?.message ||
          "Failed to update channel config";
      });
  },
});

export const { setChannelId } = channelSlice.actions;
export default channelSlice.reducer;
