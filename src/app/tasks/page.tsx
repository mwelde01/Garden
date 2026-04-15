'use client';

import { useEffect, useState } from 'react';
import { fetchTodayTasks, markTaskDone, TodayTask } from '@/lib/tasks';

export default function TasksPage() {
  const [tasks, setTasks] = useState<TodayTask[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadTasks() {
    setLoading(true);
    try {
      const data = await fetchTodayTasks();
      setTasks(data);
    } catch (e) {
      console.error(e);
      alert('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }

  async function handleDone(taskId: string) {
    try {
      await markTaskDone(taskId);
      await loadTasks();
    } catch (e) {
      console.error(e);
      alert('Failed to mark task done');
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>Today’s Tasks</h1>
      {loading ? (
        <p>Loading...</p>
      ) : tasks.length === 0 ? (
        <p>No todo tasks for today.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id} style={{ marginBottom: 12 }}>
              <strong>{task.task_type}</strong> (priority {task.priority})
              <br />
              <button onClick={() => handleDone(task.id)}>Mark done</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}