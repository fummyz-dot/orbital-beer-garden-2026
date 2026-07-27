import { useEffect, useRef, useState } from "react";

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
const SECOND_MS = 1000;
const UPDATE_INTERVAL_MS = 100;
const LAUNCH_DURATION_MS = 3200;

export type Departure = {
  id: "flight-1" | "flight-2";
  label: "第1便" | "第2便";
  hour: 16 | 19;
  minute: 30;
  time: "16:30" | "19:30";
  targetTimeMs: number;
  isTomorrow: boolean;
};

export type DepartureCountdownState = {
  departure: Departure;
  remainingMs: number;
  approaching: boolean;
  ignition: boolean;
  launching: boolean;
  announcement: string;
};

function getNextDeparture(nowMs: number): Departure {
  const jst = new Date(nowMs + JST_OFFSET_MS);
  const year = jst.getUTCFullYear();
  const month = jst.getUTCMonth();
  const day = jst.getUTCDate();
  const secondsSinceMidnight =
    jst.getUTCHours() * 3600 +
    jst.getUTCMinutes() * 60 +
    jst.getUTCSeconds() +
    jst.getUTCMilliseconds() / 1000;

  if (secondsSinceMidnight < 16.5 * 3600) {
    return {
      id: "flight-1",
      label: "第1便",
      hour: 16,
      minute: 30,
      time: "16:30",
      targetTimeMs: Date.UTC(year, month, day, 16 - 9, 30),
      isTomorrow: false,
    };
  }

  if (secondsSinceMidnight < 19.5 * 3600) {
    return {
      id: "flight-2",
      label: "第2便",
      hour: 19,
      minute: 30,
      time: "19:30",
      targetTimeMs: Date.UTC(year, month, day, 19 - 9, 30),
      isTomorrow: false,
    };
  }

  return {
    id: "flight-1",
    label: "第1便",
    hour: 16,
    minute: 30,
    time: "16:30",
    targetTimeMs: Date.UTC(year, month, day + 1, 16 - 9, 30),
    isTomorrow: true,
  };
}

function makeState(
  departure: Departure,
  nowMs: number,
): DepartureCountdownState {
  const remainingMs = Math.max(0, departure.targetTimeMs - nowMs);

  return {
    departure,
    remainingMs,
    approaching: remainingMs <= 60 * SECOND_MS,
    ignition: remainingMs <= 10 * SECOND_MS,
    launching: false,
    announcement: "",
  };
}

function isDemoEnabled() {
  return (
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get("rocketDemo") === "1"
  );
}

export function useDepartureCountdown(): DepartureCountdownState {
  const [configuration] = useState(() => {
    const nowMs = Date.now();
    const scheduledDeparture = getNextDeparture(nowMs);
    const demo = isDemoEnabled();

    return {
      departure: demo
        ? {
            ...scheduledDeparture,
            targetTimeMs: nowMs + 12 * SECOND_MS,
          }
        : scheduledDeparture,
    };
  });
  const [state, setState] = useState(() =>
    makeState(configuration.departure, Date.now()),
  );
  const departureRef = useRef(configuration.departure);
  const previousRemainingRef = useRef<number | null>(state.remainingMs);
  const launchingRef = useRef(false);
  const launchTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const clearLaunchTimeout = () => {
      if (launchTimeoutRef.current !== null) {
        window.clearTimeout(launchTimeoutRef.current);
        launchTimeoutRef.current = null;
      }
    };

    const selectNextDeparture = (nowMs: number) => {
      const nextDeparture = getNextDeparture(nowMs + SECOND_MS);
      const nextRemainingMs = nextDeparture.targetTimeMs - nowMs;

      departureRef.current = nextDeparture;
      previousRemainingRef.current = nextRemainingMs;
      launchingRef.current = false;
      setState(makeState(nextDeparture, nowMs));
    };

    const startLaunch = () => {
      if (launchingRef.current) return;

      launchingRef.current = true;
      previousRemainingRef.current = 0;
      setState((current) => ({
        ...current,
        remainingMs: 0,
        approaching: true,
        ignition: true,
        launching: true,
        announcement: `${departureRef.current.label}が出発しました`,
      }));

      clearLaunchTimeout();
      launchTimeoutRef.current = window.setTimeout(() => {
        launchTimeoutRef.current = null;
        selectNextDeparture(Date.now());
      }, LAUNCH_DURATION_MS);
    };

    const tick = () => {
      if (launchingRef.current || document.visibilityState === "hidden") {
        return;
      }

      const nowMs = Date.now();
      const departure = departureRef.current;
      const remainingMs = departure.targetTimeMs - nowMs;
      const previousRemainingMs = previousRemainingRef.current;
      const crossedZero =
        previousRemainingMs !== null &&
        previousRemainingMs > 0 &&
        remainingMs <= 0;

      if (crossedZero) {
        startLaunch();
        return;
      }

      previousRemainingRef.current = remainingMs;
      setState(makeState(departure, nowMs));
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        if (launchingRef.current) {
          clearLaunchTimeout();
          selectNextDeparture(Date.now());
        }
        return;
      }

      const nowMs = Date.now();
      if (departureRef.current.targetTimeMs <= nowMs) {
        selectNextDeparture(nowMs);
      } else {
        const remainingMs = departureRef.current.targetTimeMs - nowMs;
        previousRemainingRef.current = remainingMs;
        setState(makeState(departureRef.current, nowMs));
      }
    };

    const intervalId = window.setInterval(tick, UPDATE_INTERVAL_MS);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.clearInterval(intervalId);
      clearLaunchTimeout();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return state;
}
