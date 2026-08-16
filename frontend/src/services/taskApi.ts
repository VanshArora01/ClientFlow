export const fetchTasks = async () => fetch('/api/tasks').then(res => res.json());
