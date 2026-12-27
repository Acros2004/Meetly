import { Task } from "../types/meeting.types";


export const isTask = (value: unknown): value is Task => {
  if (!value || typeof value !== "object") return false;
  const task = value as Partial<Task>;
  return (
    typeof task.action === "string" &&
    typeof task.quote === "string" &&
    (task.owner === null || typeof task.owner === "string") &&
    (task.deadline === null || typeof task.deadline === "string")
  );
};
