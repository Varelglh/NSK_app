import { createSlice } from "@reduxjs/toolkit";
import { getInvestigationPage } from "../action/investigationAction";

const initialState = {
  dataInvestigationPage: {
    content: [],
    totalElements: 0,
    totalPages: 0,
    size: 10,
    number: 0,
  },
  isFetchingInvestigation: false,
  errorInvestigation: null,
};

const investigationSlice = createSlice({
  name: "investigation",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getInvestigationPage.pending, (state) => {
        state.isFetchingInvestigation = true;
        state.errorInvestigation = null;
      })
      .addCase(getInvestigationPage.fulfilled, (state, action) => {
        state.isFetchingInvestigation = false;
        state.dataInvestigationPage = {
          content: action.payload?.content || [],
          totalElements: action.payload?.totalElements || 0,
          totalPages: action.payload?.totalPages || 0,
          size: action.payload?.size || 10,
          number: action.payload?.number || 0,
        };
      })
      .addCase(getInvestigationPage.rejected, (state, action) => {
        state.isFetchingInvestigation = false;
        state.errorInvestigation =
          action.payload || "Failed to load investigation list";
      });
  },
});

export default investigationSlice.reducer;
