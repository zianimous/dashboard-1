import React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

function withBase(
  path: React.ReactNode,
  { size = 20, className, ...props }: IconProps
) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {path}
    </svg>
  );
}

/* Base Icons */
export const IconHome = (props: IconProps) =>
  withBase(
    <g>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 10v10h14V10" />
    </g>,
    props
  );

export const IconProjects = (props: IconProps) =>
  withBase(
    <g>
      <rect x="3" y="4" width="18" height="6" rx="2" />
      <rect x="3" y="14" width="18" height="6" rx="2" />
    </g>,
    props
  );

export const IconUser = (props: IconProps) =>
  withBase(
    <g>
      <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Z" />
      <path d="M3 21a9 9 0 0 1 18 0" />
    </g>,
    props
  );

export const IconSettings = (props: IconProps) =>
  withBase(
    <g>
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 .6 1.65 1.65 0 0 0-.36 1.05V21a2 2 0 1 1-4 0v-.06a1.65 1.65 0 0 0-.36-1.05 1.65 1.65 0 0 0-1-.6 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-.6-1 1.65 1.65 0 0 0-1.05-.36H3a2 2 0 1 1 0-4h.06a1.65 1.65 0 0 0 1.05-.36 1.65 1.65 0 0 0 .6-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6c.39 0 .75-.14 1-.36.28-.26.47-.62.54-1L10.6 3a2 2 0 1 1 4 0v.06c.07.38.26.74.54 1 .25.22.61.36 1 .36a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06c-.22.25-.36.61-.36 1 0 .39.14.75.36 1 .26.28.62.47 1 .54H21a2 2 0 1 1 0 4h-.06c-.38.07-.74.26-1 .54-.22.25-.36.61-.36 1Z" />
    </g>,
    props
  );

export const IconSearch = (props: IconProps) =>
  withBase(
    <g>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </g>,
    props
  );

export const IconBell = (props: IconProps) =>
  withBase(
    <g>
      <path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 7H3s3 0 3-7" />
      <path d="M10.3 21a1.7 1.7 0 0 0 3.4 0" />
    </g>,
    props
  );

export const IconChevronRight = (props: IconProps) =>
  withBase(<path d="m9 18 6-6-6-6" />, props);

export const IconChevronLeft = (props: IconProps) =>
  withBase(<path d="m15 18-6-6 6-6" />, props);

export const IconChevronUp = (props: IconProps) =>
  withBase(<path d="m18 15-6-6-6 6" />, props);

export const IconChevronDown = (props: IconProps) =>
  withBase(<path d="m6 9 6 6 6-6" />, props);

export const IconFilter = (props: IconProps) =>
  withBase(
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />,
    props
  );

export const IconEdit = (props: IconProps) =>
  withBase(
    <g>
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </g>,
    props
  );

export const IconTrash = (props: IconProps) =>
  withBase(
    <g>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </g>,
    props
  );

export const IconMoreVertical = (props: IconProps) =>
  withBase(
    <g>
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="19" r="1" />
    </g>,
    props
  );

export const IconArrowUpDown = (props: IconProps) =>
  withBase(
    <g>
      <path d="m21 16-4 4-4-4" />
      <path d="M17 20V4" />
      <path d="m3 8 4-4 4 4" />
      <path d="M7 4v16" />
    </g>,
    props
  );

export const IconEye = (props: IconProps) =>
  withBase(
    <g>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
      <circle cx="12" cy="12" r="3" />
    </g>,
    props
  );

export const IconEyeOff = (props: IconProps) =>
  withBase(
    <g>
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" x2="23" y1="1" y2="23" />
    </g>,
    props
  );

export const IconMail = (props: IconProps) =>
  withBase(
    <g>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </g>,
    props
  );

export const IconLock = (props: IconProps) =>
  withBase(
    <g>
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </g>,
    props
  );

/* 🔥 New Icons for Full Dashboard Template */
export const IconChart = (props: IconProps) =>
  withBase(
    <g>
      <line x1="4" y1="19" x2="20" y2="19" />
      <rect x="6" y="10" width="3" height="9" />
      <rect x="11" y="6" width="3" height="13" />
      <rect x="16" y="13" width="3" height="6" />
    </g>,
    props
  );

export const IconMessage = (props: IconProps) =>
  withBase(
    <g>
      <path d="M21 11.5a8.38 8.38 0 0 1-9 8.5 8.5 8.5 0 1 1 9-8.5Z" />
      <polyline points="8 11 12 15 16 11" />
    </g>,
    props
  );

export const IconHelp = (props: IconProps) =>
  withBase(
    <g>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 1 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </g>,
    props
  );

export const IconCreditCard = (props: IconProps) =>
  withBase(
    <g>
      <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </g>,
    props
  );

  // In your icons.tsx file, add this icon:
export function IconLogs({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}
