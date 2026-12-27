import { sharedStyles } from "../../styles/shared.styles";

export const styles = {
  container: `${sharedStyles.panel} min-h-[378px] bg-surface`,
  panelHeader: sharedStyles.panelHeader,
  panelTitle: sharedStyles.panelTitle,
  actions: "flex items-center gap-1 compact:gap-1.5",
  clearButton: `${sharedStyles.iconButton} max-compact:w-7`,
  inputWrapper:
    "my-4 flex min-h-[215px] flex-1 flex-col rounded-2xl border border-outline transition-shadow focus-within:border-brand focus-within:ring-3 focus-within:ring-brand/10 has-aria-invalid:border-danger split:mt-5 split:mb-[18px] split:min-h-[100px]",
  textarea:
    "min-h-[60px] w-full flex-1 resize-none bg-transparent px-3 pt-3.5 pb-1.5 leading-[1.68] outline-none placeholder:text-muted/85 compact:px-[17px] compact:pt-[18px]",
  footer:
    "flex items-center justify-between gap-2 px-2.5 py-3 text-[0.81rem] text-muted compact:px-4 compact:pb-3.5",
  counterExceeded: "text-danger",
  error: "-mt-1.5 mb-3 text-sm text-danger",
  fileButton:
    "min-h-8 shrink-0 gap-1.5 rounded-lg px-1.5 text-brand hover:bg-soft disabled:opacity-60",
};
