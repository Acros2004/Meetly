const badge =
  "mt-2 flex max-w-full items-center gap-1 rounded-md px-2 py-1 text-sm";

export const styles = {
  card: "mt-2.5 rounded-xl border border-outline p-3.5",
  label: "flex items-start gap-2.5",
  checkbox: "peer mt-1 size-[18px] shrink-0 accent-[#4355ed]",
  action: "peer-checked:text-muted peer-checked:line-through",

  meta: "flex flex-wrap gap-1.5 pl-7",
  owner: `${badge} bg-soft text-brand`,
  deadline: `${badge} bg-canvas text-muted`,

  details: "group",
  summary:
    "mt-2 ml-7 flex w-fit list-none items-center gap-1 text-sm text-muted hover:text-brand",
  chevron: "group-open:rotate-180",
  quote:
    "mt-2.5 ml-7 border-l-[3px] border-brand pl-3 text-[0.94rem] text-muted",
};
