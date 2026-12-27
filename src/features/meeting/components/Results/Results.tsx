import { useEffect, useRef, useState } from "react";
import { Check, Copy, ListChecks } from "lucide-react";
import { styles } from "./results.styles";
import { Notes } from "@/src/shared/types/meeting.types";
import { formatMeeting } from "@/src/shared/utils/formatMeeting";
import TaskCard from "../TaskCard/TaskCard";

const Results = ({ notes }: { notes: Notes }) => {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(formatMeeting(notes));
      setStatus("success");
    } catch {
      setStatus("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <>
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle}>
          <ListChecks />
          Результат
        </h2>

        <div className={styles.actions}>
          <button
            className={styles.copyButton}
            title="Скопировать"
            aria-label="Скопировать итоги"
            onClick={copy}
          >
            {status === "success" ? <Check /> : <Copy />}
          </button>
        </div>
      </div>

      <div className={styles.container}>
        {status !== "idle" && (
          <div role="status" className={styles.status}>
            {status === "success" && "Скопировано"}
            {status === "error" && "Нет доступа к буферу."}
          </div>
        )}

        <h3 className={styles.sectionTitle}>Резюме встречи</h3>
        <p>{notes.summary}</p>

        <h3 className={styles.sectionTitle}>
          Задачи{" "}
          <small className={styles.taskCount}>{notes.tasks.length}</small>
        </h3>

        {!notes.tasks.length && <p>На встрече не обсуждали задачи.</p>}

        {notes.tasks.map((t, i) => (
          <TaskCard key={i} task={t} />
        ))}
      </div>
    </>
  );
};

export default Results;
