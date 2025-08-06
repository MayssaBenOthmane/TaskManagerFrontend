import React, { useEffect, useState } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { fetchTasks, createTask, updateTask, deleteTask } from './services/api';
import { startConnection, stopConnection } from './services/signalrClient';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);

  useEffect(() => {
    fetchTasks().then(res => setTasks(res.data));

    startConnection((message) => {
      const data = JSON.parse(message);
      const { action, task } = data;

      setTasks(prev => {
        const exists = prev.some(t => t.id === task.id);
      
        switch (action) {
          case 'created':
            return exists ? prev : [...prev, task]; 
          case 'updated':
            return prev.map(t => (t.id === task.id ? task : t));
          case 'deleted':
              return prev.filter(t => t.id !== task.id);
          default:
            return prev;
        }
      });      
    });

    return () => {
      stopConnection();
    };
  }, []);

  const handleAddOrUpdate = async (task) => {
    try {
      if (taskToEdit) {
        await updateTask(task.id, task);
        setTasks(prev => prev.map(t => (t.id === task.id ? task : t))); 
        setTaskToEdit(null);
      } else {
        const res = await createTask(task);
        setTasks(prev => [...prev, res.data]); 
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id)); 
    } catch (error) {
      console.error(error);
    }
  };
  
  const handleEdit = (task) => {
    setTaskToEdit(task);
  };

  const handleCancelEdit = () => {
    setTaskToEdit(null);
  };

  return (
    <div className="App">
      <h1>Task Manager</h1>
      <TaskForm
        onSubmit={handleAddOrUpdate}
        taskToEdit={taskToEdit}
        onCancel={handleCancelEdit}
      />
      <TaskList tasks={tasks} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}

export default App;
