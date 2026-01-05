import { createStore, applyMiddleware, compose } from "redux";
import rootReducer from "../reducers/rootReducer.jsx";

const logger = store => next => action => {
  console.log("Dispatched:", action);
  return next(action);
};

const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(logger))
);

export default store;
