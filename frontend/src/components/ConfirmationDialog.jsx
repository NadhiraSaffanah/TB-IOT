import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'

export default function ConfirmationDialog({ stationName, onConfirm, onCancel }) {
  const cancelButtonRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    cancelButtonRef.current?.focus()
    return () => {
      previouslyFocused?.focus?.()
    }
  }, [])

  function handleDialogKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onCancel()
      return
    }

    if (event.key !== 'Tab') return

    const buttons = event.currentTarget.querySelectorAll('button:not([disabled])')
    const firstButton = buttons[0]
    const lastButton = buttons[buttons.length - 1]

    if (event.shiftKey && document.activeElement === firstButton) {
      event.preventDefault()
      lastButton.focus()
    } else if (!event.shiftKey && document.activeElement === lastButton) {
      event.preventDefault()
      firstButton.focus()
    }
  }

  return (
    <div
      className="confirmation-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel()
      }}
    >
      <section
        className="confirmation-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
        aria-describedby="confirmation-description"
        onKeyDown={handleDialogKeyDown}
      >
        <div className="confirmation-dialog-content">
          <span className="confirmation-dialog-icon">
            <Icon name="archive" size={23} />
          </span>
          <h2 id="confirmation-title">Arsipkan station ini?</h2>
          <p id="confirmation-description">
            <strong>{stationName}</strong> akan dipindahkan ke arsip. Data sensor dan riwayat
            pengukuran tetap tersimpan dan station dapat dipulihkan kapan saja.
          </p>
        </div>
        <div className="confirmation-dialog-actions">
          <button
            ref={cancelButtonRef}
            className="button confirmation-cancel"
            type="button"
            onClick={onCancel}
          >
            Batal
          </button>
          <button
            className="button button-primary confirmation-submit"
            type="button"
            onClick={onConfirm}
          >
            <Icon name="archive" size={16} />
            Arsipkan
          </button>
        </div>
      </section>
    </div>
  )
}
