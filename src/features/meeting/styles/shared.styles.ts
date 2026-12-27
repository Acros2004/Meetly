export const sharedStyles = {
  container:
    "mx-auto w-[92%] max-w-[590px] split:w-[94%] split:max-w-[1120px] wide:w-[91%]",
  panel:
    "flex min-w-0 flex-col rounded-2xl border border-outline p-4 shadow-card compact:p-[18px] split:h-[clamp(430px,54vh,630px)] split:rounded-[22px] split:p-5 wide:px-[26px] wide:py-6",
  panelHeader: "flex min-h-[38px] items-center justify-between gap-1.5",
  panelTitle:
    "flex items-center gap-1.5 text-[1.06rem] font-bold tracking-[-0.035em] compact:gap-2.5 compact:text-xl [&>svg]:size-5 [&>svg]:text-brand compact:[&>svg]:size-6 max-[370px]:[&>svg]:hidden",
  iconButton:
    "size-9 shrink-0 rounded-[10px] text-muted hover:bg-soft hover:text-brand [&>svg]:size-[19px]",
};
