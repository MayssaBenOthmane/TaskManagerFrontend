import React, { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, taskToEdit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
      setDone(taskToEdit.done);
    } else {
      setTitle('');
      setDescription('');
      setDone(false);
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      id: taskToEdit?.id,
      title,
      description,
      done,
    });
    setTitle('');
    setDescription('');
    setDone(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Description"
        required
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <label>
        Done:
        <input
          type="checkbox"
          checked={done}
          onChange={(e) => setDone(e.target.checked)}
        />
      </label>
      <button type="submit">{taskToEdit ? 'Update' : 'Add'} Task</button>
      {taskToEdit && <button onClick={onCancel}>Cancel</button>}
    </form>
  );
};

export default TaskForm;