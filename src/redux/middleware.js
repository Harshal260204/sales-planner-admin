"use client";

import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  deleteCreditAsync,
  fetchAllClientsAsync,
  fetchCreditListAsync,
  fetchHotelListAsync,
  fetchRoomsTypeAsync,
  getBookingsAsync,
  updateBookingsAsync,
  updateCreditAsync,
  updateRoomPriceAsync
} from "./services";

export const fetchCreditListActions = createAsyncThunk(
  "fetchcreditListData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchCreditListAsync();
      if (response?.status === 200 || response?.status === 201) {
        return response;
      }
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateCreditDataAction = createAsyncThunk(
  "updateCreditData",
  async (data, { rejectWithValue }) => {
    try {
      const response = await updateCreditAsync(data);
      if (response?.status === 200 || response?.status === 201) {
        return response;
      }
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
)

export const deleteCreditAction = createAsyncThunk(
  "deleteCredit",
  async (data, { rejectWithValue }) => {
    try {
      const response = await deleteCreditAsync(data);
      if (response?.status === 200 || response?.status === 201) {
        return response;
      }
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
)

export const getBookingsAction = createAsyncThunk(
  "getBookings",
  async (data, { rejectWithValue }) => {
    try {
      const response = await getBookingsAsync(data);
      if (response?.status === 200 || response?.status === 201) {
        return response;
      }
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
)

export const updateBookingsAction = createAsyncThunk(
  "updateBooking",
  async (data, { rejectWithValue }) => {
    try {
      const response = await updateBookingsAsync(data);
      if (response?.status === 200 || response?.status === 201) {
        return response;
      }
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
)

export const fetchAllClientsAction = createAsyncThunk(
  "fetchAllClientsAction",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchAllClientsAsync();
      if (response?.status === 200 || response?.status === 201) {
        return response;
      }
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);


export const fetchRoomsTypeAction = createAsyncThunk(
  "fetchRoomsTypeAction",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchRoomsTypeAsync();
      if (response?.status === 200 || response?.status === 201) {
        return response;
      }
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchHotelListAction = createAsyncThunk(
  "fetchHotelListAction",
  async (req, { rejectWithValue }) => {
    try {
      const response = await fetchHotelListAsync(req);
      if (response?.status === 200 || response?.status === 201) {
        return response;
      }
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
)

export const updateRoomPriceAction = createAsyncThunk(
  "updateRoomPriceAction",
  async (data, { rejectWithValue }) => {
    try {
      const response = await updateRoomPriceAsync(data);
      if (response?.status === 200 || response?.status === 201) {
        return response;
      }
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
)