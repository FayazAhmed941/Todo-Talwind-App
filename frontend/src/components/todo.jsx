import React, { useEffect, useState } from 'react';
import profileImg from '../assets/react.svg';
import { useNavigate } from 'react-router-dom';

const TodoPage = () => {
  const [user, setUser] = useState(null);
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const res = await fetch('http://localhost:3000/auth/user', { credentials: 'include' });
      const data = await res.json();
      setUser(data.user);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await fetch('http://localhost:3000/task/get', { credentials: 'include' });
      const data = await res.json();
      setTasks(data.tasks);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    try {
      // optimistic update
      const newTask = { _id: Date.now().toString(), text: task, done: false };
      setTasks(prev => [newTask, ...prev]);
      setTask('');

      const res = await fetch('http://localhost:3000/task/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ text: task }),
      });
      if (!res.ok) throw new Error("Failed to add task");
      fetchTasks(); // sync with server
    } catch (err) {
      console.error(err);
      fetchTasks(); // rollback if error
    }
  };

  const toggleDone = async (index) => {
    const task = tasks[index];
    const updated = [...tasks];
    updated[index] = { ...task, done: !task.done };
    setTasks(updated); // instant update

    try {
      const res = await fetch('http://localhost:3000/task/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ taskId: task._id }),
      });
      if (!res.ok) throw new Error("Update failed");
    } catch (err) {
      console.error(err);
      fetchTasks(); // rollback if error
    }
  };

  const deleteTask = async (index) => {
    const task = tasks[index];
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated); // instant UI update

    try {
      const res = await fetch('http://localhost:3000/task/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ taskId: task._id }),
      });
      if (!res.ok) throw new Error("Delete failed");
    } catch (err) {
      console.error(err);
      fetchTasks(); // rollback if error
    }
  };

  const handleSignout = async () => {
    try {
      const res = await fetch('http://localhost:3000/auth/signout', {
        method: 'GET',
        credentials: 'include',
      });
      if (res.ok) {
        setUser(null);
        setTasks([]);
        navigate('/');
      }
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <div className="bg-[#0d0d0d] text-[#e0e0e0] min-h-screen p-8 font-sans">
      {/* Header */}
      <header className="flex justify-end items-center pb-4 border-b border-[#333]">
        <div className="flex items-center gap-4">
          <img
            src={(user && user.profilePic) || profileImg}
            alt="Profile"
            className="w-10 h-10 rounded-full border-2 border-[#555]"
          />
          <span className="text-base font-medium text-[#f2f2f2]">
            {user?.username || 'User'}
          </span>
        </div>
        {user && (
          <button
            onClick={handleSignout}
            className="ml-auto px-4 py-2 bg-[#ff4d4d] text-white rounded-full font-bold text-sm hover:bg-[#cc0000] transition-colors"
          >
            Sign Out
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-xl mx-auto mt-8">
        <h2 className="text-2xl text-center text-[#f9f9f9] mb-4">My To-Do List</h2>

        {/* Task Form */}
        <form onSubmit={handleAddTask} className="flex gap-4 mb-8">
          <input
            type="text"
            placeholder="Add a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 py-3 px-4 rounded-lg border border-[#444] bg-[#1a1a1a] text-white text-base placeholder-gray-400"
          />
          <button
            type="submit"
            className="py-3 px-5 bg-[#4c8bf5] text-white rounded-lg hover:bg-[#3a6fd6] transition-colors"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <ul className="list-none p-0 m-0">
          {Array.isArray(tasks) && tasks.length > 0 && tasks.map((t, index) => (
            <li
              key={t._id}
              className={`bg-[#1c1c1c] p-4 rounded-xl mb-4 flex justify-between items-center transition-colors border-l-4 ${
                t.done ? 'bg-[#242424] border-l-green-600' : 'border-l-transparent'
              }`}
            >
              <span
                onClick={() => toggleDone(index)}
                className={`flex-1 cursor-pointer text-base ${
                  t.done ? 'line-through text-gray-500' : 'text-gray-300'
                }`}
              >
                {t.text}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleDone(index)}
                  className="px-3 py-2 bg-green-600 text-white rounded-md text-sm hover:bg-green-700 hover:scale-105 transition"
                >
                  {t.done ? 'Undo' : 'Complete'}
                </button>
                <button
                  onClick={() => deleteTask(index)}
                  className="px-3 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-700 hover:scale-105 transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
};

export default TodoPage;
