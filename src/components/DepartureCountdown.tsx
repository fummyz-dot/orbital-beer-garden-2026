import {
  useCallback,
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  type DepartureCountdownState,
  useDepartureCountdown,
} from "../hooks/useDepartureCountdown";
import { CountdownRocketIcon } from "./CountdownRocketIcon";
import { RocketLaunchOverlay } from "./RocketLaunchOverlay";

type DepartureCountdownProps = {
  variant?: "header" | "mobile";
};

type DepartureCountdownProviderProps = {
  children: ReactNode;
};

type LaunchPosition = {
  x: number;
  y: number;
  departureTargetMs: number;
};

const DepartureCountdownContext =
  createContext<DepartureCountdownState | null>(null);

export function DepartureCountdownProvider({
  children,
}: DepartureCountdownProviderProps) {
  const countdown = useDepartureCountdown();

  return (
    <DepartureCountdownContext.Provider value={countdown}>
      {children}
    </DepartureCountdownContext.Provider>
  );
}

function formatTime(remainingMs: number) {
  const totalCentiseconds = Math.ceil(remainingMs / 10);
  const centiseconds = totalCentiseconds % 100;
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    centiseconds: String(centiseconds).padStart(2, "0"),
  };
}

export function DepartureCountdown({
  variant = "header",
}: DepartureCountdownProps) {
  const countdown = useContext(DepartureCountdownContext);
  const rocketStageRef = useRef<HTMLSpanElement>(null);
  const [launchPosition, setLaunchPosition] =
    useState<LaunchPosition | null>(null);

  if (!countdown) {
    throw new Error(
      "DepartureCountdown must be used inside DepartureCountdownProvider.",
    );
  }

  const { departure, remainingMs, approaching, ignition, launching } =
    countdown;
  const { hours, minutes, seconds, centiseconds } = formatTime(remainingMs);
  const flightPrefix = departure.isTomorrow ? "翌日 " : "";
  const accessibleLabel = launching
    ? `${flightPrefix}${departure.label}${departure.time.replace(":", "時")}分、出発しました`
    : `次の出発は${flightPrefix}${departure.label}${departure.time.replace(":", "時")}分、出発まで${Number(hours)}時間${Number(minutes)}分${Number(seconds)}秒です`;
  const classNames = [
    "departure-countdown",
    `departure-countdown--${variant}`,
    approaching ? "departure-countdown--approaching" : "",
    ignition ? "departure-countdown--ignition" : "",
    launching ? "departure-countdown--launching" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const countdownState = launching
    ? "launching"
    : ignition
      ? "ignition"
      : approaching
        ? "approaching"
        : "counting";
  const activeLaunchPosition =
    launchPosition?.departureTargetMs === departure.targetTimeMs
      ? launchPosition
      : null;

  useEffect(() => {
    if (!launching) return;

    const captureTimeoutId = window.setTimeout(() => {
      const stage = rocketStageRef.current;
      if (!stage) return;

      const rect = stage.getBoundingClientRect();
      const correctViewport =
        variant === "header"
          ? window.matchMedia("(min-width: 981px)").matches
          : window.matchMedia("(max-width: 980px)").matches &&
            stage.closest(".mobile-menu--open") !== null;
      const isVisible =
        correctViewport &&
        rect.width > 0 &&
        rect.height > 0 &&
        rect.right > 0 &&
        rect.left < window.innerWidth &&
        rect.bottom > 0 &&
        rect.top < window.innerHeight;

      if (!isVisible) return;

      setLaunchPosition({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        departureTargetMs: departure.targetTimeMs,
      });
    }, 0);

    return () => window.clearTimeout(captureTimeoutId);
  }, [departure.targetTimeMs, launching, variant]);

  const handleLaunchAnimationComplete = useCallback(() => {
    setLaunchPosition(null);
  }, []);

  return (
    <>
      <div
        className={classNames}
        data-countdown-state={countdownState}
        aria-label={accessibleLabel}
      >
        <span
          ref={rocketStageRef}
          className="departure-countdown__rocket-stage"
          aria-hidden="true"
        >
          <CountdownRocketIcon className="departure-countdown__rocket" />
        </span>

        <span className="departure-countdown__flight">
          <small className="departure-countdown__flight-label">
            NEXT
            <span className="departure-countdown__flight-label-detail">
              {" "}
              FLIGHT
            </span>
          </small>
          <span className="departure-countdown__flight-main">
            <strong className="departure-countdown__flight-name">
              {flightPrefix}
              {departure.label}
            </strong>
            <time
              className="departure-countdown__flight-time"
              dateTime={departure.time}
            >
              {departure.time}
            </time>
          </span>
        </span>

        <span className="departure-countdown__timer" aria-hidden="true">
          <span className="departure-countdown__timer-main">
            <b className="departure-countdown__timer-unit">{hours}</b>
            <i className="departure-countdown__separator">:</i>
            <b className="departure-countdown__timer-unit">{minutes}</b>
            <i className="departure-countdown__separator">:</i>
            <b className="departure-countdown__timer-unit">{seconds}</b>
          </span>
          <span className="departure-countdown__timer-fraction">
            <i className="departure-countdown__separator departure-countdown__separator--fraction">
              .
            </i>
            <b className="departure-countdown__timer-centiseconds">
              {centiseconds}
            </b>
          </span>
        </span>

        <span
          className="departure-countdown__announcement"
          aria-live="polite"
        >
          <span
            className="departure-countdown__launch-text"
            aria-hidden="true"
          >
            LAUNCH
          </span>
          <span className="departure-countdown__announcement-text">
            {countdown.announcement}
          </span>
        </span>
      </div>

      {launching && activeLaunchPosition && (
        <RocketLaunchOverlay
          startX={activeLaunchPosition.x}
          startY={activeLaunchPosition.y}
          variant={variant}
          onComplete={handleLaunchAnimationComplete}
        />
      )}
    </>
  );
}
