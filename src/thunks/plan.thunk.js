import { createAsyncThunk } from '@reduxjs/toolkit';
import { planService } from '../apiServices/plan.service';

// CREATE PLAN
export const createPlan = createAsyncThunk(
  'plan/create',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await planService.createPlan(payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || 'Failed to generate plan',
      );
    }
  },
);

// GET HISTORY
export const getHistory = createAsyncThunk(
  'plan/getHistory',
  async (_, { rejectWithValue }) => {
    try {
      const response = await planService.getHistory();
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || 'Failed to fetch history',
      );
    }
  },
);
