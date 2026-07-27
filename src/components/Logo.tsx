type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className={`logo${compact ? " logo--compact" : ""}`}>
      <span className="logo__mark" aria-hidden="true">
        <span className="logo__orbit" />
        <span className="logo__planet" />
      </span>
      <span className="logo__type">
        <span>ORBITAL</span>
        <span>BEER GARDEN</span>
      </span>
    </span>
  );
}
