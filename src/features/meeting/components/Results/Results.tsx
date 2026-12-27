import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, ListChecks } from "lucide-react";
import { styles } from "./results.styles";
import { Notes } from "@/src/shared/types/meeting.types";
import TaskCard from "../TaskCard/TaskCard";
import { downloadMeeting } from "../../../../shared/utils/meetingFiles";
import { formatMeeting } from "@/src/shared/utils/formatMeeting";

const Results = ({ notes }: { notes: Notes }) => {
  const [completed, setCompleted] = useState(() => notes.tasks.map(() => false));
  const [status, setStatus] = useState("");
  const toggle = (index: number) => {
    setCompleted((prev) => prev.map((done, i) => (i === index ? !done : done)));
  };

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const notify = (message: string) => {
    clearTimeout(timer.current);
    setStatus(message);
    timer.current = setTimeout(() => setStatus(""), 3000);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(formatMeeting(notes));
      notify("Скопировано");
    } catch {
      notify("Нет доступа к буферу.");
    }
  };

  const download = () => {
    try {
      downloadMeeting(notes, completed);
    } catch {
      notify("Не удалось скачать файл. Попробуйте скопировать итоги.");
    }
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
            type="button"
            className={styles.downloadButton}
            title="Скачать итоги в .txt"
            aria-label="Скачать итоги в .txt"
            onClick={download}
          >
            <Download size={17} aria-hidden="true" />
            <span className={styles.downloadLabel}>Скачать</span>
          </button>
          <button
            type="button"
            className={styles.copyButton}
            title="Скопировать"
            aria-label="Скопировать итоги"
            onClick={copy}
          >
            {status === "Скопировано" && <Check />}
            {status !== "Скопировано" && <Copy />}
          </button>
        </div>
      </div>

      <div className={styles.container}>
        {status && (
          <div role="status" className={styles.status}>
            {status}
          </div>
        )}

        <h3 className={styles.sectionTitle}>Резюме встречи</h3>
        <p>{notes.summary}</p>

        <h3 className={styles.sectionTitle}>
          Задачи{" "}
          <small className={styles.taskCount}>{notes.tasks.length}</small>
        </h3>

        {!notes.tasks.length && <p>На встрече не обсуждали задачи.</p>}

        {notes.tasks.map((task, index) => (
          <TaskCard
            key={index}
            task={task}
            checked={completed[index]}
            onToggle={() => toggle(index)}
          />
        ))}
      </div>
    </>
  );
};

export default Results;
