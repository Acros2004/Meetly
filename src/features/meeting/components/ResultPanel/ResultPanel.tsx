import Image from "next/image";
import { useEffect, useRef } from "react";
import { ListChecks, LoaderCircle } from "lucide-react";
import { styles } from "./resultPanel.styles";
import Results from "../Results/Results";
import type { Notes } from "@/src/shared/types/meeting.types";

type ResultPanelProps = {
  notes: Notes | null;
  loading: boolean;
};

const ResultPanel = ({ notes, loading }: ResultPanelProps) => {
  const result = useRef<HTMLElement>(null);

  useEffect(() => {
    if (notes && window.matchMedia("(max-width: 800px)").matches) {
      result.current?.scrollIntoView({ block: "start" });
    }
  }, [notes]);

  return (
    <section
      ref={result}
      className={styles.panel(Boolean(notes))}
      aria-label="Результат"
      aria-busy={loading}
    >
      {notes && <Results notes={notes} />}

      {!notes && (
        <>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>
              <ListChecks />
              Результат
            </h2>
          </div>

          <div className={styles.placeholder} role="status">
            {loading && (
              <>
                <LoaderCircle className={styles.spinner} />
                <h3>Разбираем встречу</h3>
                <p>Выделяем решения и проверяем, кому поручили задачи.</p>
              </>
            )}

            {!loading && (
              <>
                <Image
                  unoptimized
                  className={styles.illustration}
                  src="/notes.svg"
                  alt=""
                  width="182"
                  height="138"
                />
                <h3>Здесь появятся итоги</h3>
                <p>
                  Резюме и задачи с ответственными
                  <br />и сроками, если их назвали.
                </p>
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default ResultPanel;
