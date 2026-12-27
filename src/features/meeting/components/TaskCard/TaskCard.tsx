import { CalendarDays, ChevronDown, UserRound } from "lucide-react";
import { styles } from "./taskCard.styles";
import type { Task } from "@/src/shared/types/meeting.types";

type TaskCardProps = {
  task: Task;
  checked: boolean;
  onToggle: () => void;
};

const TaskCard = ({ task, checked, onToggle }: TaskCardProps) => {
  return (
    <div className={styles.card}>
      <label className={styles.label}>
        <input
          className={styles.checkbox}
          type="checkbox"
          checked={checked}
          onChange={onToggle}
        />
        <b className={styles.action}>{task.action}</b>
      </label>

      <div className={styles.meta}>
        {task.owner && (
          <span className={styles.owner}>
            <UserRound size={14} />
            {task.owner}
          </span>
        )}

        {task.deadline && (
          <span className={styles.deadline}>
            <CalendarDays size={14} />
            {task.deadline}
          </span>
        )}
      </div>

      <details className={styles.details}>
        <summary className={styles.summary}>
          Цитата
          <ChevronDown className={styles.chevron} size={14} />
        </summary>

        <blockquote className={styles.quote}>{task.quote}</blockquote>
      </details>
    </div>
  );
};

export default TaskCard;
