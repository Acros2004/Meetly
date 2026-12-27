import { useRef, useState } from "react";
import { AlignLeft, Trash2 } from "lucide-react";
import { styles } from "./meetingEditor.styles";
import SubmitButton from "@/src/components/ui/SubmitButton/SubmitButton";
import ExampleMenu from "../ExampleMenu/ExampleMenu";
import { LIMIT } from "@/src/shared/constants/meeting.constants";
import { validateMeeting } from "@/src/shared/utils/validateMeeting";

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
  const error = inputError || requestError;
  const input = useRef<HTMLTextAreaElement>(null);

  const change = (value: string) => {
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

  const submit = () => {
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
              disabled={loading}
              onClick={() => replace("")}
            >
              <Trash2 />
            </button>
          )}

          <ExampleMenu disabled={loading} onSelect={replace} />
        </div>
      </div>

      <div className={styles.inputWrapper}>
        <textarea
          className={styles.textarea}
          aria-labelledby="input-title"
          ref={input}
          value={text}
          readOnly={loading}
          aria-invalid={Boolean(inputError)}
          aria-describedby={error ? "meeting-error" : "meeting-hint"}
          onChange={(e) => change(e.target.value)}
          placeholder="Вставьте сюда расшифровку встречи…"
        />

        <div className={styles.footer}>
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
        loading={loading}
        retry={Boolean(requestError && !inputError)}
        onClick={submit}
      />
    </section>
  );
};

export default MeetingEditor;
