import Image from "next/image";
import { styles } from "./workspaceHeader.styles";

const WorkspaceHeader = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Image
            unoptimized
            className={styles.logo}
            alt=""
            src="/favicon.svg"
            width="38"
            height="38"
          />
          Meetly
        </div>
      </div>
    </header>
  );
};

export default WorkspaceHeader;
