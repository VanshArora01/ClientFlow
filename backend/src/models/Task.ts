export interface Task { id: string; milestoneId: string; title: string; status: 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'DONE'; }
