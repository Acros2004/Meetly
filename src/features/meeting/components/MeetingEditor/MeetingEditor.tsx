import { ChangeEvent, useRef, useState } from "react";
import { AlignLeft, Paperclip, Trash2 } from "lucide-react";
import { styles } from "./meetingEditor.styles";
import SubmitButton from "@/src/components/ui/SubmitButton/SubmitButton";
import ExampleMenu from "../ExampleMenu/ExampleMenu";
import { LIMIT } from "@/src/shared/constants/meeting.constants";
import { validateMeeting } from "@/src/shared/utils/validateMeeting";
import { FILE_TYPES, readMeetingFile } from "../../../../shared/utils/meetingFiles";

const sizes = new Intl.NumberFormat("ru-RU");

type MeetingEditorProps = {
  loading: boolean;
  requestError: string;
  onSubmit: (text: string) => void;
  onEdit: () => void;
};

const MeetingEditor = ({
  loading,
  requestError,
  onSubmit,
  onEdit,
}: MeetingEditorProps) => {
  const [text, setText] = useState("");
  const [inputError, setInputError] = useState("");
  const [fileError, setFileError] = useState("");
  const [reading, setReading] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const busy = loading || reading;
  const error = fileError || inputError || requestError;
  const input = useRef<HTMLTextAreaElement>(null);

  const change = (value: string) => {
    setFileError("");
    setText(value);
    setInputError(value.length > LIMIT ? validateMeeting(value) : "");
    onEdit();
  };

  const replace = (value: string) => {
    if (
      text.trim() &&
      value !== text &&
      !window.confirm(
        value ? "Заменить текущий текст?" : "Очистить текст и результат?",
      )
    )
      return;

    change(value);
    input.current?.focus();
  };

  const importFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file || busy) return;

    setReading(true);
    setFileError("");
    try {
      const value = await readMeetingFile(file);
      if (value !== text) replace(value);
    } catch (error) {
      setFileError(error instanceof Error ? error.message : "Ошибка чтения файла.");
    } finally {
      setReading(false);
    }
  };

  const submit = () => {
    if (busy) return;
    setFileError("");
    const message = validateMeeting(text);
    setInputError(message);

    if (message) {
      input.current?.focus();
      return;
    }

    onSubmit(text);
  };

  return (
    <section className={styles.container} aria-labelledby="input-title">
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle} id="input-title">
          <AlignLeft />
          Текст встречи
        </h2>

        <div className={styles.actions}>
          {text && (
            <button
              className={styles.clearButton}
              aria-label="Очистить"
              title="Очистить"
              disabled={busy}
              onClick={() => replace("")}
            >
              <Trash2 />
            </button>
          )}

          <ExampleMenu disabled={busy} onSelect={replace} />
        </div>
      </div>

      <div className={styles.inputWrapper}>
        <textarea
          className={styles.textarea}
          aria-labelledby="input-title"
          ref={input}
          value={text}
          readOnly={busy}
          aria-invalid={Boolean(inputError)}
          aria-describedby={error ? "meeting-error" : "meeting-hint"}
          onChange={(e) => change(e.target.value)}
          placeholder="Вставьте сюда расшифровку встречи…"
        />

        <div className={styles.footer}>
          <input
            ref={picker}
            type="file"
            accept={FILE_TYPES.join(",")}
            onChange={importFile}
            disabled={busy}
            hidden
          />
          <button
            type="button"
            className={styles.fileButton}
            title="Выбрать файл .txt или .md в UTF-8"
            disabled={busy}
            onClick={() => picker.current?.click()}
          >
            <Paperclip size={16} aria-hidden="true" />
            {reading && "Чтение…"}
            {!reading && "Из файла"}
          </button>
          <span className={text.length > LIMIT ? styles.counterExceeded : ""}>
            {sizes.format(text.length)} / {sizes.format(LIMIT)}
          </span>
        </div>
      </div>

      {error && (
        <div id="meeting-error" role="alert" className={styles.error}>
          {error}
        </div>
      )}

      <SubmitButton
        loading={busy}
        loadingText={reading ? "Читаем файл…" : undefined}
        retry={Boolean(requestError && !inputError)}
        onClick={submit}
      />
    </section>
  );
};

export default MeetingEditor;
