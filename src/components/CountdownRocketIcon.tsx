type CountdownRocketIconProps = {
  className?: string;
};

export function CountdownRocketIcon({
  className = "",
}: CountdownRocketIconProps) {
  return (
    <svg
      className={`countdown-rocket-icon ${className}`}
      viewBox="0 0 24 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
      aria-hidden="true"
    >
      <path
        className="countdown-rocket-icon__body"
        d="M12 2.8C7.7 7.2 6.5 13.2 7.1 24.6H16.9C17.5 13.2 16.3 7.2 12 2.8Z"
      />
      <circle
        className="countdown-rocket-icon__window"
        cx="12"
        cy="13.2"
        r="2.7"
      />
      <path
        className="countdown-rocket-icon__fin"
        d="M7.1 19.4 3.7 24.1v5.3l4.2-2.7M16.9 19.4l3.4 4.7v5.3l-4.2-2.7"
      />
      <path
        className="countdown-rocket-icon__flame"
        d="M9.1 27.2 12 35.5l2.9-8.3"
      />
    </svg>
  );
}
