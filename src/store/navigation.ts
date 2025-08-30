import { createSlice } from "@reduxjs/toolkit";

const navSelected = createSlice({
  name: "navigation",
  initialState: "",
  reducers: {
    setNavHome: (prevState) => {
      prevState = "Home";
    },
    setNavLocation: (prevState) => {
      return (prevState = "Location");
    },
    setNavRentLocations: (prevState) => {
      return (prevState = "Rentlocation");
    },
    setNavAddCar: (prevState) => {
      return (prevState = "addCars");
    },
    setNavUsers: (prevState) => {
      return (prevState = "Users");
    },
    setNavBooking: (prevState) => {
      return (prevState = "Booking");
    },
    setAllocateds: (prevState) => {
      return (prevState = "allocatedBookings");
    },
    setNavOngoings: (prevState) => {
      return (prevState = "OnGoing");
    },
    setNavCompletedTrips: (prevState) => {
      return (prevState = "CompletedTrips");
    },
    setNavCancelledTrips: (prevState) => {
      return (prevState = "CancelledTrips");
    },
    setNavOffers: (prevState) => {
      return (prevState = "Offers");
    },
    setNavBookingAttempts: (prevState) => {
      return (prevState = "Booking Attempts");
    },
    setNavLoginAttempts: (prevState) => {
      return (prevState = "Login Attempts");
    },
    setNavDrivers: (prevState) => {
      return (prevState = "Driver");
    },
    setNavCars: (prevState) => {
      return (prevState = "Cars");
    }
  },
});
export default navSelected.reducer;
export const {
  setNavLoginAttempts,
  setNavBookingAttempts,
  setNavOffers,
  setNavHome,
  setNavLocation,
  setNavRentLocations,
  setNavAddCar,
  setNavUsers,
  setNavBooking,
  setNavOngoings,
  setAllocateds,
  setNavCompletedTrips,
  setNavCancelledTrips,
  setNavDrivers,
  setNavCars,
} = navSelected.actions;
