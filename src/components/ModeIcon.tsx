import type { ModeIconName } from "@/types/explain";

interface ModeIconProps {
  name: ModeIconName;
  className?: string;
}

export function ModeIcon({ name, className = "h-4 w-4" }: ModeIconProps) {
  const props = {
    className,
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.75,
    stroke: "currentColor",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "sparkles":
      return (
        <svg {...props}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
        </svg>
      );
    case "book":
      return (
        <svg {...props}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.148 0-2.311.103-3.379.314a1.125 1.125 0 0 0-1.06 1.116V19.5a1.125 1.125 0 0 0 1.311 1.106c1.168-.192 2.35-.314 3.568-.314 2.178 0 4.168.672 5.75 1.5M12 6.042V19.5m0-13.458c1.168-.192 2.35-.314 3.568-.314 2.178 0 4.168.672 5.75 1.5M12 6.042V19.5" />
        </svg>
      );
    case "code":
      return (
        <svg {...props}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
        </svg>
      );
    case "list":
      return (
        <svg {...props}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
        </svg>
      );
  }
}
