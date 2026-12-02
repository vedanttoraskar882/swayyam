import { useState, type FormEvent } from 'react';

interface PilotRequestRecord {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  organisationName: string;
  submissionDateTime: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function savePilotRequest(form: HTMLFormElement): void {
  const fields = new FormData(form);
  const value = (name: string) => String(fields.get(name) ?? '').trim();

  const fullName = value('fullName');
  const phoneNumber = value('phoneNumber');
  const emailAddress = value('emailAddress');
  const organisationName = value('organisationName');

  if (!fullName || !phoneNumber || !emailAddress || !organisationName) {
    throw new Error('Please complete every field.');
  }

  if (!EMAIL_PATTERN.test(emailAddress)) {
    throw new Error('Please enter a valid email address.');
  }

  const record: PilotRequestRecord = {
    fullName,
    phoneNumber,
    emailAddress,
    organisationName,
    submissionDateTime: new Date().toISOString(),
  };

  if (Object.values(record).some((entry) => entry.length === 0)) {
    throw new Error('Please complete every field.');
  }

  const key = 'swayyam.pilotRequests.' + crypto.randomUUID();
  window.localStorage.setItem(key, JSON.stringify(record));
}

type SubmitStatus =
  | { kind: 'idle'; message: '' }
  | { kind: 'success'; message: string }
  | { kind: 'error'; message: string };

export function PilotForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({
    kind: 'idle',
    message: '',
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    setIsSubmitting(true);
    setStatus({ kind: 'idle', message: '' });

    try {
      savePilotRequest(form);
      form.reset();
      setStatus({
        kind: 'success',
        message: 'Your pilot request has been sent.',
      });
    } catch (error) {
      const isValidationError =
        error instanceof Error &&
        (error.message === 'Please complete every field.' ||
          error.message === 'Please enter a valid email address.');

      setStatus({
        kind: 'error',
        message: isValidationError
          ? error.message
          : 'We could not send your request right now. Your details are still in the form.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="request-a-pilot" className="pilot-panel">
      <div className="pilot-panel-grid">
        <div className="pilot-panel-copy">
          <p className="eyebrow">Pilot interest</p>
          <h3 className="pilot-heading">Request a Pilot</h3>
          <p className="pilot-intro">
            Register your organisation’s interest in Swayyam’s planned Year 1
            employer pilot in London or Leicester.
          </p>
          <ul className="pilot-assurances">
            <li>Employer-paid service — employees are never charged</li>
            <li>One named case manager from instruction to case close</li>
            <li>Time-stamped milestone records for HR</li>
          </ul>
        </div>

        <form className="pilot-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="pilot-full-name" className="form-label">
                Full Name
              </label>
              <input
                id="pilot-full-name"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                className="form-input"
              />
            </div>

            <div className="form-field">
              <label htmlFor="pilot-phone-number" className="form-label">
                Phone Number
              </label>
              <input
                id="pilot-phone-number"
                name="phoneNumber"
                type="tel"
                required
                autoComplete="tel"
                className="form-input"
              />
            </div>

            <div className="form-field">
              <label htmlFor="pilot-email-address" className="form-label">
                Email Address
              </label>
              <input
                id="pilot-email-address"
                name="emailAddress"
                type="email"
                required
                autoComplete="email"
                className="form-input"
              />
            </div>

            <div className="form-field">
              <label htmlFor="pilot-organisation-name" className="form-label">
                Organisation Name
              </label>
              <input
                id="pilot-organisation-name"
                name="organisationName"
                type="text"
                required
                autoComplete="organization"
                className="form-input"
              />
            </div>
          </div>

          <div className="pilot-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending…' : 'Send a Pilot Request'}
            </button>
          </div>

          <div
            role="status"
            aria-live="polite"
            className={
              status.kind === 'success'
                ? 'form-status form-status-success'
                : status.kind === 'error'
                  ? 'form-status form-status-error'
                  : 'form-status'
            }
          >
            {status.message}
          </div>
        </form>
      </div>
    </div>
  );
}
