import { sharedStyles } from "../../styles/shared.styles";
export const styles = {
  panelHeader: sharedStyles.panelHeader,
  panelTitle: sharedStyles.panelTitle,
  copyButton: sharedStyles.iconButton,
  container:
    "mt-[18px] -mr-2.5 overflow-auto pr-2.5 wrap-anywhere [&>p]:mt-1.5 [&>p]:mb-5 [&>p]:leading-relaxed",
  actions: "flex items-center",
  status: "mb-3 text-sm text-brand",
  sectionTitle: "text-[1.06rem] font-bold tracking-tight",
  taskCount:
    "ml-1 inline-block min-w-6 rounded-lg bg-soft text-center text-sm text-brand",
};
