import { sharedStyles } from "../../styles/shared.styles";

export const styles = {
  container:
    "min-h-dvh bg-canvas font-sans leading-[1.55] text-ink antialiased",
  main: sharedStyles.container,
  hint: "px-2 pt-6 pb-9 text-center text-sm text-muted",
  content: "grid grid-cols-1 gap-4 split:grid-cols-2 wide:gap-6",
};
