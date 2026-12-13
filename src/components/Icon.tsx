/** Ikony zo sady SDS (Feather), vykreslené ako inline SVG – dekoratívne, skryté pred čítačkami. */
const paths = {
  back: <path d="M15.83 10H4.17M10 4.17 4.17 10 10 15.83" />,
  check: <path d="m4.5 10.5 3.5 3.5 7.5-8" />,
  'check-circle': (
    <>
      <path d="M18.33 9.23V10a8.33 8.33 0 1 1-4.94-7.62" />
      <path d="M18.33 3.33 10 11.67l-2.5-2.5" />
    </>
  ),
  alert: (
    <>
      <circle cx="10" cy="10" r="8.33" />
      <path d="M10 6.67V10m0 3.33h.01" />
    </>
  ),
  upload: (
    <>
      <path d="M17.5 12.5v3.33a1.67 1.67 0 0 1-1.67 1.67H4.17a1.67 1.67 0 0 1-1.67-1.67V12.5" />
      <path d="M14.17 6.67 10 2.5 5.83 6.67M10 2.5v10" />
    </>
  ),
  image: (
    <>
      <rect x="2.5" y="2.5" width="15" height="15" rx="1.67" />
      <circle cx="7.08" cy="7.08" r="1.25" />
      <path d="m17.5 12.5-4.17-4.17L4.17 17.5" />
    </>
  ),
  file: (
    <>
      <path d="M11.67 1.67H5a1.67 1.67 0 0 0-1.67 1.66v13.34A1.67 1.67 0 0 0 5 18.33h10a1.67 1.67 0 0 0 1.67-1.66v-10z" />
      <path d="M11.67 1.67v5h5" />
    </>
  ),
  info: (
    <>
      <circle cx="10" cy="10" r="8.33" />
      <path d="M10 13.33V10m0-3.33h.01" />
    </>
  ),
} as const

export type IconName = keyof typeof paths

export function Icon({ name, size = 20 }: { name: IconName; size?: 16 | 20 | 32 | 40 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={size >= 32 ? 1.5 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}
