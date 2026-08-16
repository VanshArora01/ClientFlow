export const fetchProjects = async () => fetch('/api/projects').then(res => res.json());
