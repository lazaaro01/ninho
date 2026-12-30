import type { SVGProps } from "react";

const paths: Record<string, React.ReactNode> = {
  home: (
    <>
      <path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 21v-7h6v7" />
    </>
  ),
  syringe: (
    <>
      <path d="m18 2 4 4m-5 1 2-2m-8 0 8 8m-6-6-7 7a2 2 0 0 0 0 3l1 1a2 2 0 0 0 3 0l7-7M3 21l3-3m3-6 2 2m1-5 2 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  chart: (
    <>
      <path d="M4 4v16h16M7 15l4-4 4 2 5-6m-4 0h4v4" />
    </>
  ),
  moon: <path d="M20.5 15A8.5 8.5 0 0 1 9 3.5 8.8 8.8 0 1 0 20.5 15Z" />,
  heart: (
    <path d="M12 20s-8.5-5-8.5-11a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2c0 6-8.5 11-8.5 11Z" />
  ),
  album: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="9" cy="9" r="1.5" />
      <path d="m3 17 5-4 4 3 4-5 5 6" />
    </>
  ),
  settings: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
      <path d="M8 5v4m8 1v4m-6 1v4" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  bell: (
    <>
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0" />
    </>
  ),
  down: <path d="m6 9 6 6 6-6" />,
  right: <path d="m9 6 6 6-6 6" />,
  left: <path d="m15 6-6 6 6 6" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  scale: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M8 10a4 4 0 0 1 8 0m-4 1 2-2" />
    </>
  ),
  ruler: (
    <>
      <rect x="8" y="3" width="8" height="18" rx="2" />
      <path d="M8 8h4m-4 4h3m-3 4h4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5m0 3h.01" />
    </>
  ),
  star: <path d="m12 3 2.7 5.6 6.2.9-4.5 4.4 1.1 6.1-5.5-2.9-5.5 2.9 1.1-6.1-4.5-4.4 6.2-.9z" />,
  sparkle: <path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z" />,
  tooth: (
    <path d="M12 5c-5-4-10 0-8 6 .7 2.1 1.2 3.1 2.4 7.5.8 3.1 3 2.7 3.5-.1.4-2.2.8-3.4 2.1-3.4s1.7 1.2 2.1 3.4c.5 2.8 2.7 3.2 3.5.1 1.2-4.4 1.7-5.4 2.4-7.5 2-6-3-10-8-6z" />
  ),
  steps: (
    <>
      <ellipse cx="8" cy="14" rx="3.5" ry="5" transform="rotate(-24 8 14)" />
      <ellipse cx="16" cy="8" rx="3" ry="4" transform="rotate(22 16 8)" />
      <path d="m9 21 1 .5m5-7 1 .5" />
    </>
  ),
  cake: (
    <>
      <path d="M4 21h16v-7H4zm1-7v-3h14v3M9 11V8m6 3V8m-6-3h.01m6 0h.01m-11 12c2 0 2 1 4 1s2-1 4-1 2 1 4 1 2-1 4-1" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  close: <path d="m6 6 12 12M6 18 18 6" />,
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8m-8 4h8" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-1 .5-1 1-1 2m0 3h.01" />
    </>
  ),
  brief: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="3" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-4 4v6m-3-3h6" />
    </>
  ),
};
export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name] || paths.heart}
    </svg>
  );
}
export function Nest() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M5 23c9 3 21 4 30 0-2 8-8 12-15 12S8 31 5 23Z" fill="#fff3dc" />
      <path
        d="M8 27c7 3 17 3 24 0M11 31c6 2 12 2 18 0"
        stroke="#4ea99b"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M20 22c-2.5-1.2-9-5.7-9-10 0-5 6.7-6.8 9-2.3C22.3 5.2 29 7 29 12c0 4.3-6.5 8.8-9 10Z"
        fill="#fff3dc"
      />
    </svg>
  );
}
export function Guardian() {
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#f8e6d7" />
      <path d="M11 37V20c0-8 6-13 13-13s13 4 13 13v17z" fill="#63473e" />
      <path d="M6 48c1-10 9-14 18-14s17 4 18 14" fill="#82b4a4" />
      <rect x="20" y="28" width="8" height="10" rx="4" fill="#e9ad8d" />
      <path d="M15 20c5 0 9-3 11-7 1 4 4 5 7 7v4c0 6-4 10-9 10s-9-4-9-10z" fill="#f5c5a7" />
      <path
        d="M20 24h.1m7.9 0h.1m-6 4c1 1 3 1 4 0"
        stroke="#63473e"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Baby({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox={compact ? "137 35 150 152" : "0 0 365 253"}
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={compact ? "small-shirt" : "shirt"}
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#94cbbb" />
          <stop offset="1" stopColor="#54a090" />
        </linearGradient>
      </defs>
      {!compact && (
        <>
          <path
            d="M76 217c-31-42-3-118 46-151 52-36 128-41 174 6 40 42 34 107-2 139-44 39-182 52-218 6Z"
            fill="#c9e6d6"
          />
          <path
            d="M98 229c-22-17-40-39-52-71m48 68c-23-8-36-15-51-32m54 29c-7-23-7-40-4-57m225 57c13-16 26-40 28-66m-25 64c17-8 31-18 36-32m-39 34c3-20 0-31-5-44"
            fill="none"
            stroke="#69aa97"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M50 170c-16-5-21-17-22-27 14 5 23 13 22 27Zm10 21c-13-1-22-8-24-17 12 0 20 6 24 17Zm-6 13c-13 0-22-6-25-15 11 0 21 5 25 15Zm35-14c-9-6-13-17-9-28 9 7 11 16 9 28Zm252-14c0-13 4-20 12-26 2 10-2 20-12 26Zm-9 18c-5-10-4-18 2-25 5 8 4 17-2 25Zm10 14c7-13 15-15 23-17-3 8-11 15-23 17Z"
            fill="#91c1a9"
          />
          <path d="M53 57c-7-13-18 2 1 12 17-12 3-22-1-12Z" fill="#e49d92" />
          <path
            d="M310 41v16m-8-8h16M108 42v14m-7-7h14m208 58v11m-5-5h10"
            stroke="#fdf8df"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="91" cy="90" r="3" fill="#fff8e2" />
          <circle cx="308" cy="83" r="3" fill="#e7ac84" />
          <circle cx="63" cy="133" r="3" fill="#fdf8df" />
          <ellipse cx="204" cy="231" rx="128" ry="13" fill="#a8cfbb" />
        </>
      )}
      <path
        d="M133 219c-6-31 13-63 47-73 25-7 56-5 74 12 18 17 25 40 20 65-34 17-102 21-141-4Z"
        fill={compact ? "url(#small-shirt)" : "url(#shirt)"}
      />
      <path
        d="M178 151c10 17 35 19 47 2m-67 22c-9 13-12 29-9 43m104-40c9 13 12 27 9 39"
        fill="none"
        stroke="#458c7e"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M191 134h26v21c-7 10-20 10-26 1z" fill="#e9a482" />
      <ellipse cx="145" cy="104" rx="14" ry="17" fill="#efae88" />
      <ellipse cx="262" cy="104" rx="14" ry="17" fill="#efae88" />
      <path
        d="M145 102c-2-37 23-62 56-64 37-2 63 23 63 62 0 34-26 52-60 52-32 0-58-16-59-50Z"
        fill="#f8c6a0"
      />
      <path
        d="M145 95c-5-28 9-50 32-59 13-5 18-12 19-19 8 4 8 12 4 16 9-4 13-9 13-16 9 6 7 13 2 17 26 3 49 23 49 48-12-5-17-12-20-20-11 11-27 11-41 8-20-3-35 1-58 25Z"
        fill="#81584a"
      />
      <path
        d="M166 65c16-13 31-14 47-11m6-13c13 2 24 8 31 18"
        stroke="#a77862"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="169" cy="117" rx="12" ry="7" fill="#ee9d92" />
      <ellipse cx="239" cy="117" rx="12" ry="7" fill="#ee9d92" />
      <path
        d="M171 100q7-9 14 0m38 0q7-9 14 0"
        fill="none"
        stroke="#5d4239"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M200 108q4-4 8 0"
        fill="none"
        stroke="#da9a79"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M194 119q10 7 20 0c0 14-20 15-20 0Z" fill="#9f5b52" />
      <path
        d="M198 126q6-4 12 0"
        fill="none"
        stroke="#ee9d92"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {!compact && (
        <>
          <path
            d="M187 182c8 5 12 15 14 23m-23-13c3 1 8 2 11 1m27-18c5-5 10-5 13-2"
            fill="none"
            stroke="#dff0df"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse
            cx="135"
            cy="228"
            rx="22"
            ry="12"
            fill="#f4bd98"
            transform="rotate(-12 135 228)"
          />
          <ellipse
            cx="257"
            cy="229"
            rx="22"
            ry="12"
            fill="#f4bd98"
            transform="rotate(12 257 229)"
          />
          <ellipse cx="110" cy="209" rx="24" ry="28" fill="#c99065" />
          <ellipse cx="110" cy="214" rx="14" ry="17" fill="#e5b88a" />
          <circle cx="86" cy="171" r="12" fill="#c99065" />
          <circle cx="130" cy="168" r="12" fill="#c99065" />
          <circle cx="86" cy="171" r="6" fill="#e5b88a" />
          <circle cx="130" cy="168" r="6" fill="#e5b88a" />
          <ellipse cx="109" cy="184" rx="30" ry="25" fill="#d49d71" />
          <ellipse cx="110" cy="193" rx="12" ry="8" fill="#f0c79d" />
          <path d="M96 182h.1m25 0h.1" stroke="#6c4a3b" strokeWidth="4" strokeLinecap="round" />
          <path
            d="m107 191 3 2 3-2"
            fill="none"
            stroke="#6c4a3b"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="m104 205 7 4 7-4-1 9-6-3-7 3z" fill="#b96056" />
          <path d="M280 173c-8-12-17 1 0 11 17-10 8-23 0-11Z" fill="#e49d92" />
        </>
      )}
    </svg>
  );
}
