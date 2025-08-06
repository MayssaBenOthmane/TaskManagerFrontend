import React from 'react';

const TaskList = ({ tasks, onDelete, onEdit }) => (
  <div>
    {tasks.length === 0 ? (
      <p>No tasks available</p>
    ) : (
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <h3 style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
              {task.title}
            </h3>
            <p>{task.description}</p>
            <p>Status: {task.done ? 'Done' : 'Pending'}</p>
            <button onClick={() => onEdit(task)}>Edit</button>
            <button onClick={() => onDelete(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default TaskList;