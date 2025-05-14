import { createSlice } from '@reduxjs/toolkit';
import { deleteCreditAction, fetchAllClientsAction, fetchCreditListActions, fetchHotelListAction, fetchRoomsTypeAction, getBookingsAction, updateCreditDataAction } from './middleware';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    creditListData: [],
    bookingListData: [],
    clientListData: [],
    allHotelListData: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    // eslint-disable-next-line no-unused-expressions
    builder
      .addCase(fetchCreditListActions.fulfilled, (state, { payload }) => {
        return {
          ...state,
          creditListData: payload,
        };
      })
      .addCase(updateCreditDataAction.fulfilled, (state, { payload }) => {

        if (!payload) return;

        return {
          ...state,
          creditListData: [
            ...state.creditListData.map((item) =>
              item.id === payload.id ? { ...item, credit: payload.credit } : item,
            ),
          ],
        };
      })
      .addCase(deleteCreditAction.fulfilled, (state, { payload }) => {
        return {
          ...state,
          creditListData: state.creditListData.filter(
            (item) => item.id !== payload,
          ),
        };
      })
      // bookings
      .addCase(getBookingsAction.fulfilled, (state, { payload }) => {
        state.bookingListData = payload;
      })
      .addCase(fetchAllClientsAction.fulfilled, (state, { payload }) => {
        state.clientListData = payload;
      })
      .addCase(fetchHotelListAction.fulfilled, (state, { payload }) => {
        state.allHotelListData = payload || [];
      })
  },
});

export const authSelector = (state) => state.auth;

export default authSlice.reducer;
