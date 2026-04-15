# Troubleshooting: “Today’s Tasks → No todo tasks for today”

## Where this file lives
- Put this file at: `<repo-root>/docs/troubleshooting-no-tasks.md`.
- Keep it in the same repository as your Next.js app and migration notes so it is easy to find during setup/debugging.

## Local vs GitHub
- Add/edit this file in your **local project folder** first.
- Then commit + push to publish it to **GitHub**.

If the app loads but shows no tasks, run these checks in Supabase SQL Editor.

## 1) Confirm there are todo tasks at all

```sql
select id, due_date, task_type, status
from public.tasks
where status = 'todo'
order by due_date, created_at
limit 20;
```

## 2) Confirm tasks exist for today

```sql
select id, due_date, task_type, status
from public.tasks
where status = 'todo'
  and due_date = current_date
order by created_at;
```

## 3) Insert a quick test task for today

```sql
insert into public.tasks (section_id, due_date, task_type, priority, status, notes)
select s.id, current_date, 'Test task', 2, 'todo'::task_status, 'Frontend smoke test'
from public.sections s
limit 1;
```

## 4) If your frontend still shows nothing

- Restart `npm run dev` after changing `.env.local`.
- Confirm `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are from the same Supabase project that holds your seeded data.
- Confirm you are signed in as a user role that can `SELECT` tasks (`viewer`, `editor`, or `admin`).
