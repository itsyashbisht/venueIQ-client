import { createSlice } from '@reduxjs/toolkit';
import { createPlan, getHistory } from '../thunks/plan.thunk';

const initialState = {
  currentResult: null,
  history: [],
  loading: false,
  historyLoading: false,
  error: null,
};

const planSlice = createSlice({
  name: 'plan',
  initialState,
  reducers: {
    clearPlanError(state) {
      state.error = null;
    },
    clearCurrentResult(state) {
      state.currentResult = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE PLAN
      .addCase(createPlan.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.currentResult = null;
      })
      .addCase(createPlan.fulfilled, (state, action) => {
        state.loading = false;
        state.currentResult = action.payload;
        // PREPEND TO HISTORY
        state.history = [action.payload, ...state.history];
      })
      .addCase(createPlan.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET HISTORY
      .addCase(getHistory.pending, (state) => {
        state.historyLoading = true;
        state.error = null;
      })
      .addCase(getHistory.fulfilled, (state, action) => {
        state.historyLoading = false;
        state.history = action.payload;
      })
      .addCase(getHistory.rejected, (state, action) => {
        state.historyLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearPlanError, clearCurrentResult } = planSlice.actions;
export default planSlice.reducer;
