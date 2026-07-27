export type OrbitIconName = "rocket" | "alien";

type OrbitIconProps = {
  name: OrbitIconName;
  className?: string;
  title?: string;
};

export function OrbitIcon({
  name,
  className = "",
  title,
}: OrbitIconProps) {
  const accessibilityProps = title
    ? { role: "img" as const, "aria-label": title }
    : { "aria-hidden": true as const };

  return (
    <svg
      className={`orbit-icon ${className}`}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
      {...accessibilityProps}
    >
      {name === "rocket" ? (
        <>
          <path
            d="M18.8 4.2c3.8 3.2 5.8 7.1 5.9 11.8l-6.2 6.2-8.7-8.7L16 7.3c.9-.9 1.8-2 2.8-3.1Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="m11.8 15.5-4.6 1.2-2.7 4.4 7-.8M16.5 20.2l-1.2 7 4.4-2.7 1.2-4.6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="18.6"
            cy="11.4"
            r="2.3"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="m8.8 23.2-3.4 3.4m7.2-3.1-2.8 3.9"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M7.2 15.5C7.2 8.9 11.1 5 16 5s8.8 3.9 8.8 10.5c0 6.2-3.6 11.1-8.8 11.1s-8.8-4.9-8.8-11.1Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M11 14.4c1.9.1 3.2.9 3.7 2.5-2 .3-3.5-.6-3.7-2.5Zm10 0c-1.9.1-3.2.9-3.7 2.5 2 .3 3.5-.6 3.7-2.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M13.2 21.5c1.9 1.1 3.7 1.1 5.6 0M16 5V2.8m0 0 1.7-1.2M16 2.8l-1.7-1.2"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
