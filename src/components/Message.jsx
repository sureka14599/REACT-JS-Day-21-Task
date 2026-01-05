import { useSelector, useDispatch } from "react-redux";
import { setMessage } from "../actions/messageActions.jsx";

const Message = () => {
  const message = useSelector(state => state.message.message);
  const dispatch = useDispatch();

  return (
    <>
      <p>{message}</p>
      <button onClick={() => dispatch(setMessage("Redux Global State Updated"))}>
        Update Message
      </button>
    </>
  );
};

export default Message;
