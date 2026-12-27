import { sharedStyles } from "../../styles/shared.styles";

export const styles = {
  header: "border-b border-outline bg-surface",
  container: `${sharedStyles.container} flex h-[66px] items-center justify-between split:h-[78px]`,
  brand:
    "flex items-center gap-2 text-xl font-bold tracking-[-0.05em] split:gap-2.5 split:text-2xl",
  logo: "size-8 split:size-[38px]",
};
