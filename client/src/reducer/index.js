// src/reducer/index.js
import { combineReducers } from "@reduxjs/toolkit";
import counterReducer from "./counter.js";

// Combine all reducers here
const rootReducer = combineReducers({
  counter: counterReducer,
  // later you can add: user: userReducer, events: eventsReducer, etc.
});

export default rootReducer;
