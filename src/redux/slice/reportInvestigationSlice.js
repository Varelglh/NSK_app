import { createSlice } from "@reduxjs/toolkit";
import {
  getReportInvestigation,
  getReportInvestigationById,
  deleteReportInvestigation,
} from "../action/reportInvestigationAction";

const initialState = {
  dataReportInvestigation: {
    content: [],
    totalElements: 0,
    totalPages: 0,
    size: 0,
    number: 0,
  },
  dataReportInvestigationById: {
    content: [],
    totalElements: 0,
    totalPages: 0,
    size: 0,
    number: 0,
  },
  isFetchingReportInvestigation: false,
  isFetchingReportInvestigationById: false,
  isDeletingReportInvestigation: false,
  errorReportInvestigation: null,
  errorReportInvestigationById: null,
  errorDeleteReportInvestigation: null, 
};

const reportInvestigationSlice = createSlice({
  name: "reportInvestigation",
  initialState,
  reducers: {
    resetReportInvestigation: (state) => {
      state.dataReportInvestigation = initialState.dataReportInvestigation;
      state.errorReportInvestigation = null;
      state.isFetchingReportInvestigation = false;
    },
    resetReportInvestigationById: (state) => {
      state.dataReportInvestigationById =
        initialState.dataReportInvestigationById;
      state.errorReportInvestigationById = null;
      state.isFetchingReportInvestigationById = false;
    },
  },
  extraReducers: (builder) => {

    builder
      .addCase(getReportInvestigation.pending, (state) => {
        state.isFetchingReportInvestigation = true;
        state.errorReportInvestigation = null;
      })
      .addCase(getReportInvestigation.fulfilled, (state, action) => {
        state.isFetchingReportInvestigation = false;
        state.dataReportInvestigation = {
          content: action.payload?.content || [],
          totalElements: action.payload?.totalElements || 0,
          totalPages: action.payload?.totalPages || 0,
          size: action.payload?.size || 0,
          number: action.payload?.number || 0,
        };
      })
      .addCase(getReportInvestigation.rejected, (state, action) => {
        state.isFetchingReportInvestigation = false;
        state.errorReportInvestigation =
          action.payload || "Failed to fetch report investigation";
      });


    builder
      .addCase(getReportInvestigationById.pending, (state) => {
        state.isFetchingReportInvestigationById = true;
        state.errorReportInvestigationById = null;
      })
      .addCase(getReportInvestigationById.fulfilled, (state, action) => {
        state.isFetchingReportInvestigationById = false;
        state.dataReportInvestigationById = {
          content: action.payload?.content || [],
          totalElements: action.payload?.totalElements || 0,
          totalPages: action.payload?.totalPages || 0,
          size: action.payload?.size || 0,
          number: action.payload?.number || 0,
        };
      })
      .addCase(getReportInvestigationById.rejected, (state, action) => {
        state.isFetchingReportInvestigationById = false;
        state.errorReportInvestigationById =
          action.payload || "Failed to fetch investigation file list";
      });


    builder
      .addCase(deleteReportInvestigation.pending, (state) => {
        state.isDeletingReportInvestigation = true;
        state.errorDeleteReportInvestigation = null;
      })
      .addCase(deleteReportInvestigation.fulfilled, (state, action) => {
        state.isDeletingReportInvestigation = false;
        const deletedId = action.payload;
        state.dataReportInvestigation.content = state.dataReportInvestigation.content.filter(
          (item) => item.id !== deletedId
        );
        state.dataReportInvestigation.totalElements =
          state.dataReportInvestigation.content.length;

        console.log(`🗑️ Investigation report deleted: ${deletedId}`);
      })
      .addCase(deleteReportInvestigation.rejected, (state, action) => {
        state.isDeletingReportInvestigation = false;
        state.errorDeleteReportInvestigation =
          action.payload || "Failed to delete investigation report";
      });
  },
});

export const {
  resetReportInvestigation,
  resetReportInvestigationById,
} = reportInvestigationSlice.actions;
export default reportInvestigationSlice.reducer;
