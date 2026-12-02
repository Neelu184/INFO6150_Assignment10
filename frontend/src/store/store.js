import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import usersReducer from "./usersSlice";
import jobsReducer from "./jobsSlice"; // added
import companiesReducer from "./companiesSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    jobs: jobsReducer,
    companies: companiesReducer,
  },
});

// Keep the session across page refreshes
store.subscribe(() => {
  const { user } = store.getState().auth;
  if (user) {
    sessionStorage.setItem("user", JSON.stringify(user));
  } else {
    sessionStorage.removeItem("user");
  }
});