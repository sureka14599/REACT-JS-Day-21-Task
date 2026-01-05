import { combineReducers } from "redux";
import counterReducer from "./counterReducer.jsx";
import authReducer from "./authReducer.jsx";
import messageReducer from "./messageReducer.jsx";

export default combineReducers({
  counter: counterReducer,
  auth: authReducer,
  message: messageReducer,
});
