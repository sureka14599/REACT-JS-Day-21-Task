const messageReducer = (state = { message: "Hello Redux" }, action) => {
  switch (action.type) {
    case "SET_MESSAGE":
      return { message: action.payload };
    default:
      return state;
  }
};

export default messageReducer;
