"use client";
import { useEffect, useRef, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import PinCard from "./PinCard";
import { ConfirmModal, NoticeModal } from "../Modal";

function Submit({ label, busy, cls }) {
  const { pending } = useFormStatus();
  return (
    <button className={cls} disabled={pending}>
      {pending ? (
        <>
          <span className="spin" aria-hidden="true" /> {busy}
        </>
      ) : (
        label
      )}
    </button>
  );
}

// A form wired to a server action. Shows a saving spinner, then the success or error message the action returns.
// Also shows a nice popup on successful save.
export default function ActionForm({
  action,
  children,
  label = "Save",
  busy = "Saving...",
  className = "",
  cls = "btn",
  reset = true,
  confirm,
  confirmTitle,
  hideMsg = false,
  onSuccess,
}) {
  const [state, formAction] = useFormState(action, { ok: null, msg: "" });
  const ref = useRef(null);
  const done = useRef(onSuccess);
  const [asking, setAsking] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const approved = useRef(false);

  done.current = onSuccess;

  useEffect(() => {
    if (!state.ok) return;

    // Reset the form if needed
    if (reset) ref.current?.reset();

    // Call the optional onSuccess callback
    done.current?.();

    // Show the success popup
    setShowSuccess(true);
  }, [state, reset]);

  return (
    <>
      <form
        ref={ref}
        action={formAction}
        className={className}
        onSubmit={
          confirm
            ? (e) => {
                if (approved.current) {
                  approved.current = false;
                  return;
                }
                e.preventDefault();
                setAsking(true);
              }
            : undefined
        }
      >
        {children}
        <Submit label={label} busy={busy} cls={cls} />

        {/* Keep the small inline message as well */}
        {state.msg && !hideMsg && (
          <p
            className={"adm-msg " + (state.ok ? "ok" : "bad")}
            role={state.ok ? "status" : "alert"}
          >
            {state.msg}
          </p>
        )}

        {state.ok && state.card && <PinCard card={state.card} />}

        {confirm && (
          <ConfirmModal
            open={asking}
            title={confirmTitle || "Please confirm"}
            message={confirm}
            confirmLabel={label}
            danger={/danger/.test(cls)}
            onCancel={() => setAsking(false)}
            onConfirm={() => {
              setAsking(false);
              approved.current = true;
              ref.current?.requestSubmit();
            }}
          />
        )}
      </form>

      {/* Success Popup */}
      <NoticeModal
        open={showSuccess}
        title="Saved successfully"
        message={state.msg || "Your changes have been saved."}
        okLabel="OK"
        onClose={() => setShowSuccess(false)}
      />
    </>
  );
}