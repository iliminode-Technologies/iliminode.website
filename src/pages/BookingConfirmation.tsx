import { useEffect, useMemo } from 'react';
import '../styles/booking-confirmation.css';

function BookingConfirmation() {
  const details = useMemo(() => {
    const params = new URLSearchParams(window.location.search);

    return {
      name: params.get('invitee_full_name') || params.get('name') || '',
      email: params.get('invitee_email') || params.get('email') || '',
      eventName: params.get('event_type_name') || 'Discovery call',
      startTime: params.get('start_time') || '',
    };
  }, []);

  useEffect(() => {
    document.title = 'Booking confirmed | Iliminode';

    return () => {
      document.title = 'Iliminode | Digital Product & Creative Studio';
    };
  }, []);

  const formattedTime = details.startTime
    ? new Intl.DateTimeFormat(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZoneName: 'short',
      }).format(new Date(details.startTime))
    : '';

  return (
    <main className="booking-confirmation">
      <section className="booking-confirmation-card" aria-labelledby="booking-confirmation-title">
        <div className="booking-confirmation-mark" aria-hidden="true">✓</div>

        <p className="booking-confirmation-eyebrow">Booking received</p>
        <h1 id="booking-confirmation-title">
          {details.name ? `Thank you, ${details.name}.` : 'Thank you.'}
        </h1>
        <p className="booking-confirmation-lead">
          Your call has been scheduled. We look forward to speaking with you.
        </p>

        <div className="booking-confirmation-details" aria-label="Booking details">
          <div>
            <span>Meeting</span>
            <strong>{details.eventName}</strong>
          </div>
          {formattedTime && (
            <div>
              <span>Date and time</span>
              <strong>{formattedTime}</strong>
            </div>
          )}
          {details.email && (
            <div>
              <span>Confirmation sent to</span>
              <strong>{details.email}</strong>
            </div>
          )}
        </div>

        <p className="booking-confirmation-note">
          A confirmation and meeting details will be sent by email. If you need to make changes, use the link in that email.
        </p>

        <div className="booking-confirmation-actions">
          <a className="booking-confirmation-primary" href="/">
            Back to Iliminode
          </a>
          <a className="booking-confirmation-secondary" href="mailto:hello@iliminode.com">
            Contact our team
          </a>
        </div>
      </section>
    </main>
  );
}

export default BookingConfirmation;
