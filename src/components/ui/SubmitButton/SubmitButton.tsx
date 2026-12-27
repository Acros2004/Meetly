import { LoaderCircle, RotateCcw, Sparkles } from "lucide-react";

import { styles } from "./submitButton.styles";

type SubmitButtonProps = {
  loading: boolean;
  retry: boolean;
  onClick: () => void;
  loadingText?: string;
  retryText?: string;
  mainText?: string;
};

const SubmitButton = ({
  loading,
  retry,
  onClick,
  loadingText = "Подводим итоги…",
  retryText = "Повторить запрос",
  mainText = "Подвести итоги",
}: SubmitButtonProps) => {
  return (
    <button className={styles.button} onClick={onClick} disabled={loading}>
      {loading && (
        <>
          <LoaderCircle className={styles.spinner} />
          {loadingText}
        </>
      )}
      {!loading && retry && (
        <>
          <RotateCcw />
          {retryText}
        </>
      )}
      {!loading && !retry && (
        <>
          {mainText}
        </>
      )}
    </button>
  );
};

export default SubmitButton;
