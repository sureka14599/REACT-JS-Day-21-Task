import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../actions/authActions.jsx";

const Auth = () => {
  const status = useSelector(state => state.auth.isLoggedIn);
  const dispatch = useDispatch();

  return (
    <>
      <p>Status: {status ? "Logged In" : "Logged Out"}</p>
      <button onClick={() => dispatch(login())}>Login</button>
      <button onClick={() => dispatch(logout())}>Logout</button>
    </>
  );
};

export default Auth;
