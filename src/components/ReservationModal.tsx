import { useEffect, useRef } from "react";
import { Logo } from "./Logo";
import { ProtectedText } from "./ProtectedText";

type ReservationModalProps = {
  open: boolean;
  onClose: () => void;
};

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        ref={dialogRef}
        className="reservation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-title"
        aria-describedby="reservation-description"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="reservation-modal__top">
          <Logo compact />
          <button
            ref={closeButtonRef}
            className="reservation-modal__close"
            type="button"
            onClick={onClose}
            aria-label="予約案内を閉じる"
          >
            <span />
            <span />
          </button>
        </div>
        <p className="reservation-modal__eyebrow">
          ご搭乗案内
          <small aria-hidden="true">BOARDING INFORMATION</small>
        </p>
          <h2 id="reservation-title">
        <span className="reservation-modal__title">
          ご予約・搭乗申込み
        </span>
        <small aria-hidden="true">RESERVATION</small>
      </h2>

      <div className="reservation-modal__body">
        <p
          id="reservation-description"
          className="reservation-modal__message"
        >
          <span className="reservation-modal__body-line">
            <ProtectedText>
              ORBITAL BEER GARDENへの搭乗を
            </ProtectedText>
          </span>

          <span className="reservation-modal__body-line">
            <ProtectedText>
              ご検討いただき、ありがとうございます。
            </ProtectedText>
          </span>
        </p>

        <div className="reservation-modal__notice">
          <span>重要なお知らせ</span>
          <p>
            本サービスは架空のイベントです。実際の予約や決済は発生しません。
          </p>
        </div>
      </div>
        <div className="reservation-modal__actions">
          <a className="button button--gold" href="#plan" onClick={onClose}>
            搭乗プランを見る
            <span aria-hidden="true">→</span>
          </a>
          <button className="button button--dark" type="button" onClick={onClose}>
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
