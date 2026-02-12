import { createSlice } from "@reduxjs/toolkit";
import {
  getReportPatrolSchedule,
  deleteReportPatrolSchedule,
  downloadPatrolFiles
} from "../action/reportPatrolAction";

const initialState = {
  dataReportPatrol: {
    content: [],
    totalElements: 0,
    totalPages: 0,
    size: 0,
    number: 0,
  },
  isFetchingReportPatrol: false,
  isDeletingReportPatrol: false,
  isDownloadingReportPatrol: false,

  errorReportPatrol: null,
  errorDeleteReportPatrol: null,
  errorDownloadReportPatrol: null,
};

const reportPatrolSlice = createSlice({
  name: "reportPatrol",
  initialState,
  reducers: {
    resetReportPatrol: (state) => {
      state.dataReportPatrol = initialState.dataReportPatrol;
      state.errorReportPatrol = null;
      state.isFetchingReportPatrol = false;
    },
  },
  extraReducers: (builder) => {

    builder
      .addCase(getReportPatrolSchedule.pending, (state) => {
        state.isFetchingReportPatrol = true;
        state.errorReportPatrol = null;
      })
      .addCase(getReportPatrolSchedule.fulfilled, (state, action) => {
        state.isFetchingReportPatrol = false;
        state.dataReportPatrol = {
          content: action.payload?.content || [],
          totalElements: action.payload?.totalElements || 0,
          totalPages: action.payload?.totalPages || 0,
          size: action.payload?.size || 0,
          number: action.payload?.number || 0,
        };
      })
      .addCase(getReportPatrolSchedule.rejected, (state, action) => {
        state.isFetchingReportPatrol = false;
        state.errorReportPatrol =
          action.payload || "Failed to fetch patrol schedule";
      });

    builder
      .addCase(deleteReportPatrolSchedule.pending, (state) => {
        state.isDeletingReportPatrol = true;
        state.errorDeleteReportPatrol = null;
      })
      .addCase(deleteReportPatrolSchedule.fulfilled, (state, action) => {
        state.isDeletingReportPatrol = false;
        const deletedId = action.payload;

        state.dataReportPatrol.content = state.dataReportPatrol.content.filter(
          (item) => item.id !== deletedId
        );

        state.dataReportPatrol.totalElements =
          state.dataReportPatrol.content.length;

        console.log(`✅ Patrol Schedule deleted: ${deletedId}`);
      })
      .addCase(deleteReportPatrolSchedule.rejected, (state, action) => {
        state.isDeletingReportPatrol = false;
        state.errorDeleteReportPatrol =
          action.payload || "Failed to delete patrol schedule";
      });


    builder
      .addCase(downloadPatrolFiles.pending, (state) => {
        state.isDownloadingReportPatrol = true;
        state.errorDownloadReportPatrol = null;
      })
      .addCase(downloadPatrolFiles.fulfilled, (state) => {
        state.isDownloadingReportPatrol = false;
      })
      .addCase(downloadPatrolFiles.rejected, (state, action) => {
        state.isDownloadingReportPatrol = false;
        state.errorDownloadReportPatrol =
          action.payload || "Failed to download patrol files";
      });
  },
});

export const { resetReportPatrol } = reportPatrolSlice.actions;
export default reportPatrolSlice.reducer;
