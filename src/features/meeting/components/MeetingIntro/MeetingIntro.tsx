import Image from "next/image";
import { styles } from "./meetingIntro.styles";

const MeetingIntro = () => {
  return (
    <div className={styles.container}>
      <div>
        <h1 className={styles.title}>
          Итоги{" "}
          <span className={styles.highlightedText}>
            встречи
            <svg
              className={styles.underline}
              viewBox="0 0 242 16"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M4 13 Q90 -1 237 7 Q122 4 48 13"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className={styles.description}>
          Превратите расшифровку разговора в краткое резюме и список задач.
        </p>
      </div>

      <Image
        unoptimized
        className={styles.illustration}
        alt=""
        src="/plane.svg"
        width={340}
        height={132}
      />
    </div>
  );
};

export default MeetingIntro;
