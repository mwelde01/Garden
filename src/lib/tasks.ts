import { supabase } from './supabaseClient';

export type TodayTask = {
  id: string;
  due_date: string;
  task_type: string;
  priority: number;
  status: 'todo' | 'done' | 'skipped';
};

export async function fetchTodayTasks(): Promise<TodayTask[]> {
  const today = new Date().toISOString().slice(0, 10);

  const { data, error } = await supabase
    .from('tasks')
    .select('id,due_date,task_type,priority,status')
    .eq('due_date', today)
    .eq('status', 'todo')
    .order('priority', { ascending: true });

  if (error) throw error;
  return (data ?? []) as TodayTask[];
}

export async function markTaskDone(taskId: string): Promise<void> {
  const { error } = await supabase.rpc('mark_task_done', {
    p_task_id: taskId,
  });

  if (error) throw error;
}