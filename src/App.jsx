import TaskCard from "./components/TaskCard.jsx";
import Counter from "./components/Counter.jsx";
import Auth from "./components/Auth.jsx";
import Message from "./components/Message.jsx";

const App = () => (
  <div className="container">
    <h1>Redux Mini Project – 13 Tasks</h1>

    {/* Task 1 */}
    <TaskCard title="Task 1 – Introduction to Redux">
      <p>Redux manages global application state in a predictable way.</p>
    </TaskCard>

    {/* Task 2 */}
    <TaskCard title="Task 2 – Install Redux">
      <code>npm install redux react-redux</code>
    </TaskCard>

    {/* Task 3–6 Combined */}
    <TaskCard title="Task 3–6 – Store, Actions, Reducers & Provider">
      <p>
        Redux store is created using <b>createStore</b>, actions define
        state changes, reducers update state, and Provider connects Redux
        with React.
      </p>
    </TaskCard>

    {/* Task 7 & 8 Combined */}
    <TaskCard title="Task 7 & 8 – useSelector and useDispatch">
      <Counter />
    </TaskCard>

    {/* Task 9 */}
    <TaskCard title="Task 9 – Multiple Reducers (Auth Reducer)">
      <Auth />
    </TaskCard>

    {/* Task 10 */}
    <TaskCard title="Task 10 – Initial State">
      <p>
        Reducers define initial state values when the application loads.
      </p>
    </TaskCard>

    {/* Task 11 */}
    <TaskCard title="Task 11 – Redux DevTools">
      <p>
        Redux DevTools helps inspect actions and state changes in real time.
      </p>
    </TaskCard>

    {/* Task 12 */}
    <TaskCard title="Task 12 – Middleware Logger">
      <p>
        Middleware logs dispatched actions and updated state to console.
      </p>
    </TaskCard>

    {/* Task 13 */}
    <TaskCard title="Task 13 – Global Message State">
      <Message />
    </TaskCard>
  </div>
);

export default App;
