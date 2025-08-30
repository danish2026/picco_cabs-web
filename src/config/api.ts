const API = {
  // BASE_URL: "https://picco-server.devsdeckapp.com",
  BASE_URL: "http://localhost:8020",
  GET_LOCATION: "https://maps.googleapis.com/maps/api/geocode/json",
  GGL_TOKEN: "AIzaSyBS17KiJVZWcPh0dLI9KKqVTcnUYwYp3PQ",
  GET_AUTOCOMPLETE:
    "https://maps.googleapis.com/maps/api/place/autocomplete/json",
  // GET_ALL_BOOKINGS: "/Booking/booking",
  GET_ALL_BOOKINGS: "/Booking/",
  GET_ALL_AIRPORT: "/Airport/",
  DELETE_ALL_BOOKING: "/Booking/",
  // UPDATE_ALL_BOOKING:"/booking",
  GET_BOOKING_ATTEMPT: "/booking-attempt/BookingAttempt",
  GET_OFFERS: "/Offers/Offer",
  DELETE_BOOKING_ATTEMPT: "/booking-attempt/",
  GET_DRIVER: "/Driver/",
  DELETE_DRIVER: "/Driver/",
  GET_DRIVER_LOCATION: "/Driver/location",
  // GET_CARS: "/Cars/",
  GET_CARS_DETAILS: "/Cars/Details",
  GET_BOOKING_CANCELLEDTRIPS: "/Booking/cancelledTrips",
  GET_BOOKING_TRIPCOMPLETED: "/Booking/tripCompleted",
  GET_PICKUP_LOCATION: "/Pickuplocation/location",
  DELETE_PICKUP_LOCATION: "/Pickuplocation/",
  GET_LOGIN_ATTEMPTS: "/Loginattempts/get",
  CREATE_BOOKING: "/Booking",
  CREATE_CARS: "/Cars",
  DELETE_CARS: "/Cars/",
  DELETE_OFFERS: "/Offers/",
  GET_BOOKING_ONGOING: "/Booking/ongoing",
  GET_USER: "/User/get",

  CREATE_BOOKINGATTEMPT: "/booking-attempt",
  CREATE_LOGINATTEMPTS: "/Loginattempts",
  CREATE_USER_FIND: "/User/user",
  CREATE_IMAGE_UPLODER: "/img_compress/compress",
  CREATE_OFFERS: "/Offers",
  CREATE_DRIVER: "/Driver",
  CREATE_PICKUP_LOCATION: "/Pickuplocation",

  UPDATE_ALL_BOOKING: "/Booking/",
  UPDATE_DRIVER: "/Driver/",
  UPDATE_CARS: "/Cars/",
  UPDATE_PICKUP_LOCATION: "/Pickuplocation/",
  // UPDATE_AIRPORT: "/Airport/",


  GET_RENTAL_CARS: "/RouteCars/getRentals/",
  GET_RENT_LOCATIONS: "/RentLocation/Details",
  GET_TAXI_CARS: "/RouteCars/taxi/",
  POST_CARS: "/RouteCars/addRentals",
  DELETE_ROUTE_CARS: "/RouteCars/",
  GET_CARS_LOCATION: "/RouteCars/Details",

  ADD_LOCATION: "/Pickuplocation/location",
  RENT_LOCATION: "/RentLocation",


  ////////
  PRODUCT_FILTER: "/Booking/filter",
  GET_ONE_CAR: "/RouteCars/one/",
  UPDATE_POST_CARS: "/RouteCars/updateCars/",
  RENTALS: "/Rentals/Details",
};

export default API;
