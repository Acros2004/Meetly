export interface Task {
  action: string;
  owner: string | null;
  deadline: string | null;
  quote: string;
}
export interface Notes {
  summary: string;
  tasks: Task[];
}
