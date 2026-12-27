"use client";

import { styles } from "./workspace.styles";
import useMeetingSummary from "../../hooks/useMeetingSummary";
import ResultPanel from "../ResultPanel/ResultPanel";
import WorkspaceHeader from "../WorkspaceHeader/WorkspaceHeader";
import MeetingIntro from "../MeetingIntro/MeetingIntro";
import MeetingEditor from "../MeetingEditor/MeetingEditor";

const Workspace = () => {
  const { notes, loading, error, submit, resetError } = useMeetingSummary();

  return (
    <div className={styles.container}>
      <WorkspaceHeader />

      <main className={styles.main}>
        <MeetingIntro />

        <div className={styles.content}>
          <MeetingEditor
            loading={loading}
            requestError={error}
            onSubmit={submit}
            onEdit={resetError}
          />

          <ResultPanel notes={notes} loading={loading} />
        </div>
        <p id="meeting-hint" className={styles.hint}>
          Текст встречи отправляется в OpenAI.
        </p>
      </main>
    </div>
  );
};

export default Workspace;
