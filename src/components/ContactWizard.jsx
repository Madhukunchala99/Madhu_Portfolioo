import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const serviceId = 'service_k407olc';

const templateId = 'template_b2yb797';

const publicKey = 'Y_qoI17gv9Xwb8zBw';
const configured = Boolean(
  serviceId && templateId && publicKey
);

const options = [
  [
    'Job opportunity',
    'Project collaboration',
    'Networking',
    'Other'
  ],
  [
    'Data Engineering',
    'ML Engineering',
    'AI Engineering',
    'Forward Deployed Engineering',
    'Other'
  ]
];

const empty = {
  name: '',
  email: '',
  message: ''
};

export default function ContactWizard() {

  const [step, setStep] = useState(0);
  const [kind, setKind] = useState(options[0][0]);
  const [role, setRole] = useState(options[1][0]);
  const [details, setDetails] = useState(empty);

  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const subject = kind + ' — ' + role;

  async function submit(e) {

    e.preventDefault();

    if (busy || sent) return;

    if (step < 2) {
      setStep(step + 1);
      setStatus('');
      return;
    }

    if (e.currentTarget.elements['bot-field']?.value) {
      setStatus('Unable to submit. Please try again.');
      return;
    }

    if (
      !details.name.trim() ||
      !details.email.trim() ||
      !details.message.trim()
    ) {
      setStatus('Please complete all required fields.');
      return;
    }

    if (!configured) {
      setStatus(
        'Email service is currently unavailable. Please try again later.'
      );

      console.error('EmailJS configuration is missing.');
      return;
    }

    setBusy(true);
    setStatus('');
    setSent(false);

    try {

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: details.name.trim(),
          from_email: details.email.trim(),
          reply_to: details.email.trim(),
          enquiry_type: kind,
          area_of_interest: role,
          subject: subject,
          message: details.message.trim()
        },
        {
          publicKey: publicKey
        }
      );

      setSent(true);

      setStatus(
        "Thank you for reaching out! I'll get back to you soon."
      );

      setDetails(empty);

    } catch (err) {

      console.error('EmailJS error:', err);

      setStatus(
        'Unable to send your message. Please try again.'
      );

    } finally {

      setBusy(false);

    }
  }

  function resetForm() {
    setSent(false);
    setStep(0);
    setStatus('');
    setDetails(empty);
    setKind(options[0][0]);
    setRole(options[1][0]);
  }

  return (

    <form className="wizard" onSubmit={submit}>

      <p hidden aria-hidden="true">
        <label>
          Leave this field empty
          <input
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </p>

      <div className="wizard-progress">
        {[0, 1, 2].map(i => (
          <span
            key={i}
            className={i <= step ? 'filled' : ''}
          />
        ))}
      </div>

      <h2>
        {sent
          ? 'Message sent successfully!'
          : [
              'What brings you here?',
              'What should we explore?',
              'Tell me about yourself.'
            ][step]
        }
      </h2>

      {!sent && (
        <>

          <p className="micro">
            STEP {step + 1} OF 3
          </p>

          {step < 2 ? (

            <fieldset>

              <legend>
                {step === 0
                  ? 'Choose your inquiry'
                  : 'Area of interest'}
              </legend>

              {options[step].map(x => (

                <label
                  className="wizard-option"
                  key={x}
                >

                  <input
                    type="radio"
                    name="choice"
                    checked={
                      (step === 0 ? kind : role) === x
                    }
                    onChange={() =>
                      step === 0
                        ? setKind(x)
                        : setRole(x)
                    }
                  />

                  {x}

                </label>

              ))}

            </fieldset>

          ) : (

            <div className="wizard-fields">

              <label>
                Name
                <input
                  required
                  maxLength={100}
                  value={details.name}
                  autoComplete="name"
                  disabled={busy}
                  onChange={e =>
                    setDetails({
                      ...details,
                      name: e.target.value
                    })
                  }
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  required
                  maxLength={254}
                  value={details.email}
                  autoComplete="email"
                  disabled={busy}
                  onChange={e =>
                    setDetails({
                      ...details,
                      email: e.target.value
                    })
                  }
                />
              </label>

              <label>
                Message
                <textarea
                  rows="4"
                  required
                  maxLength={5000}
                  value={details.message}
                  disabled={busy}
                  onChange={e =>
                    setDetails({
                      ...details,
                      message: e.target.value
                    })
                  }
                />
              </label>

              <small>
                Your message will be sent directly to my inbox.
              </small>

            </div>

          )}

          <div className="wizard-actions">

            <button
              type="button"
              disabled={!step || busy}
              onClick={() => {
                setStep(step - 1);
                setStatus('');
              }}
            >
              ← Back
            </button>

            <button
              className="primary"
              disabled={busy}
              type="submit"
            >
              {step === 2
                ? busy
                  ? 'Sending…'
                  : 'Send message'
                : 'Next'
              } →
            </button>

          </div>

        </>
      )}

      {status && (
        <div
          className="form-feedback"
          role="status"
        >
          {status}
        </div>
      )}

      {sent && (
        <button
          type="button"
          className="secondary"
          onClick={resetForm}
        >
          Send another message
        </button>
      )}

    </form>
  );
}