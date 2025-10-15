import { createSlice } from "@reduxjs/toolkit";
import { getChannelPage, getChannelById } from "../action/channelAction";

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
      //  GET CHANNEL PAGE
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

      // GET CHANNEL DETAIL
      .addCase(getChannelById.pending, (state) => {
        state.isFetchingChannelDetail = true;
        state.errorChannel = null;
      })
      .addCase(getChannelById.fulfilled, (state, action) => {
        state.isFetchingChannelDetail = false;
        state.dataByIdChannel = action.payload || null;
      })
      .addCase(getChannelById.rejected, (state, action) => {
        state.isFetchingChannelDetail = false;
        state.errorChannel =
          action.payload ||
          action.error?.message ||
          "Failed to fetch channel detail";
        state.dataByIdChannel = null;
      });
  },
});

export const { setChannelId } = channelSlice.actions;
export default channelSlice.reducer;
