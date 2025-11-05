import { createSlice } from "@reduxjs/toolkit";
import {
  getPatrolSchedule,
  createPatrolSchedule,
  deletePatrolSchedule,
  getPatrolScheduleDetail,
} from "../action/patrolScheduleAction";

const initialState = {
  dataPatrolSchedule: {
    content: [],
    totalElements: 0,
    totalPages: 0,
    size: 0,
    number: 0,
  },
  dataDetailPatrol: null,
  isFetchingPatrolSchedule: false,
  isDeletingPatrolSchedule: false,
  isCreatingPatrolSchedule: false,
  isFetchingDetailPatrol: false,
  errorPatrolSchedule: null,
  errorDeletePatrolSchedule: null,
  errorCreatePatrolSchedule: null,
  errorDetailPatrol: null,
};

const patrolScheduleSlice = createSlice({
  name: "patrolSchedule",
  initialState,
  reducers: {
    resetPatrolSchedule: (state) => {
      state.dataPatrolSchedule = initialState.dataPatrolSchedule;
      state.errorPatrolSchedule = null;
      state.isFetchingPatrolSchedule = false;
    },
    resetPatrolDetail: (state) => {
      state.dataDetailPatrol = null;
      state.errorDetailPatrol = null;
      state.isFetchingDetailPatrol = false;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(getPatrolSchedule.pending, (state) => {
        state.isFetchingPatrolSchedule = true;
        state.errorPatrolSchedule = null;
      })
      .addCase(getPatrolSchedule.fulfilled, (state, action) => {
        state.isFetchingPatrolSchedule = false;
        state.dataPatrolSchedule = {
          content: action.payload?.content || [],
          totalElements: action.payload?.totalElements || 0,
          totalPages: action.payload?.totalPages || 0,
          size: action.payload?.size || 0,
          number: action.payload?.number || 0,
        };
      })
      .addCase(getPatrolSchedule.rejected, (state, action) => {
        state.isFetchingPatrolSchedule = false;
        state.errorPatrolSchedule = action.payload || "Failed to fetch";
      })

      .addCase(createPatrolSchedule.pending, (state) => {
        state.isCreatingPatrolSchedule = true;
        state.errorCreatePatrolSchedule = null;
      })
      .addCase(createPatrolSchedule.fulfilled, (state, action) => {
        state.isCreatingPatrolSchedule = false;
        if (action.payload) {
          state.dataPatrolSchedule.content.unshift(action.payload);
        }
      })
      .addCase(createPatrolSchedule.rejected, (state, action) => {
        state.isCreatingPatrolSchedule = false;
        state.errorCreatePatrolSchedule = action.payload || "Failed to create";
      })

      .addCase(deletePatrolSchedule.pending, (state) => {
        state.isDeletingPatrolSchedule = true;
        state.errorDeletePatrolSchedule = null;
      })
      .addCase(deletePatrolSchedule.fulfilled, (state, action) => {
        state.isDeletingPatrolSchedule = false;
        state.dataPatrolSchedule.content = state.dataPatrolSchedule.content.filter(
          (item) => item.id !== action.payload
        );
      })
      .addCase(deletePatrolSchedule.rejected, (state, action) => {
        state.isDeletingPatrolSchedule = false;
        state.errorDeletePatrolSchedule = action.payload || "Failed to delete";
      })

      .addCase(getPatrolScheduleDetail.pending, (state) => {
        state.isFetchingDetailPatrol = true;
        state.errorDetailPatrol = null;
      })
      .addCase(getPatrolScheduleDetail.fulfilled, (state, action) => {
        state.isFetchingDetailPatrol = false;
        state.dataDetailPatrol = action.payload;
      })
      .addCase(getPatrolScheduleDetail.rejected, (state, action) => {
        state.isFetchingDetailPatrol = false;
        state.errorDetailPatrol = action.payload || "Failed to fetch detail";
      });
  },
});

export const { resetPatrolSchedule, resetPatrolDetail } = patrolScheduleSlice.actions;
export default patrolScheduleSlice.reducer;
