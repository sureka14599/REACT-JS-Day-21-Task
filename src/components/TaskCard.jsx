const TaskCard = ({ title, children }) => (
  <div className="task-card">
    <h2>{title}</h2>
    {children}
  </div>
);

export default TaskCard;
