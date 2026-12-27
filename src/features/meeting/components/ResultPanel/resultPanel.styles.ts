import { sharedStyles } from "../../styles/shared.styles";

export const styles = {
  panel: (hasNotes: boolean) =>
    `${sharedStyles.panel} min-h-[295px] scroll-mt-5 ${
      hasNotes ? "bg-surface" : "dotted-paper"
    }`,
  panelHeader: sharedStyles.panelHeader,
  panelTitle: sharedStyles.panelTitle,
  placeholder:
    "flex flex-1 flex-col items-center justify-center pt-2 pb-[18px] text-center split:pt-0 split:pb-[38px] [&>h3]:mt-3 [&>h3]:mb-2 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:tracking-[-0.035em] split:[&>h3]:text-xl [&>p]:leading-relaxed [&>p]:text-muted",
  spinner: "mb-3 size-11 text-brand motion-safe:animate-spin",
  illustration: "h-auto w-[130px] split:w-[182px]",
};
