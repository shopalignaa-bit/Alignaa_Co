import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, CheckCircle2, X } from 'lucide-react';
import { useModals } from '../../context/ModalContext';
import { sendBookingEmail } from '../../utils/emailService';

const RETAINER_OPTIONS = [
  { id: 'both', label: 'Both Arches', price: 'Rs. 3,999/-' },
  { id: 'upper', label: 'Upper Arch', price: 'Rs. 2,499/-' },
  { id: 'lower', label: 'Lower Arch', price: 'Rs. 2,499/-' },
];

export default function RetainerOrderModal() {
  const { retainerModalOpen, closeRetainerModal, openAlertModal } = useModals();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [selectedRetainer, setSelectedRetainer] = useState('both');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  const formWrapRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && retainerModalOpen) {
        closeRetainerModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [retainerModalOpen, closeRetainerModal]);

  const activeOption = RETAINER_OPTIONS.find((opt) => opt.id === selectedRetainer);

  const handleToggleOption = (id) => {
    setSelectedRetainer((curr) => (curr === id ? '' : id));
  };

  const handleClose = () => {
    closeRetainerModal();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanName = name.trim();
    if (cleanName.length < 2) {
      openAlertModal('Name Required', 'Please enter your full name (at least 2 characters).');
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const emailRe = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    if (!cleanEmail || !emailRe.test(cleanEmail)) {
      openAlertModal('Invalid Email ID', 'Please enter a valid email address.');
      return;
    }

    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      openAlertModal('Invalid Phone Number', 'Please enter a valid 10-digit mobile number.');
      return;
    }

    const cleanAddress = address.trim();
    if (cleanAddress.length < 10) {
      openAlertModal('Address Required', 'Please enter your complete delivery address.');
      return;
    }

    const cleanPin = pinCode.trim();
    if (!/^[1-9][0-9]{5}$/.test(cleanPin)) {
      openAlertModal('Invalid PIN Code', 'Please enter a valid 6-digit PIN code.');
      return;
    }

    if (!activeOption) {
      openAlertModal('Select Retainer', 'Please select a retainer option before submitting.');
      return;
    }

    setSubmitting(true);
    const details = [
      `• Order Type: Retainer Request`,
      `• Full Name: ${cleanName}`,
      `• Email ID: ${cleanEmail}`,
      `• Phone Number: ${cleanPhone}`,
      `• Selected Retainer: ${activeOption.label} (${activeOption.price})`,
      `• Delivery Address: ${cleanAddress}`,
      `• PIN Code: ${cleanPin}`,
    ].join('\n');

    try {
      await sendBookingEmail({
        form_type: 'Get Your Retainer',
        user_name: cleanName,
        user_email: cleanEmail,
        user_phone: cleanPhone,
        pin_code: cleanPin,
        coupon_code: 'None',
        booking_details: details,
      });
    } catch (err) {
      console.error('EmailJS retainer order error:', err);
    } finally {
      setSubmitting(false);
      setConfirmed({
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        address: cleanAddress,
        pinCode: cleanPin,
        retainerLabel: activeOption.label,
        retainerPrice: activeOption.price,
      });
      if (formWrapRef.current) {
        formWrapRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div
      className={`book-now-overlay ${retainerModalOpen ? 'booking-overlay-opened' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Get Your Retainer"
      aria-hidden={!retainerModalOpen}
    >
      <div className="book-now-flex">
        <div className="book-now-image" onClick={handleClose}>
          <button
            type="button"
            className="book-now-close-button"
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            aria-label="Close retainer overlay"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="book-now-form-wrap" ref={formWrapRef}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button
              type="button"
              className="book-now-back-button"
              onClick={handleClose}
              aria-label="Close retainer overlay"
            >
              <ArrowLeft size={24} />
            </button>
            <h4 style={{ margin: '10px 0' }}>GET YOUR RETAINER</h4>
          </div>
          <div style={{ height: '1px', borderBottom: '1px solid #9b9a9d', marginBottom: '16px' }} />

          {confirmed ? (
            <div style={{ padding: '20px 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <CheckCircle2 size={28} color="#221f20" />
                <h3 style={{ margin: 0 }}>Retainer Request Submitted</h3>
              </div>
              <p>
                Thanks, <strong>{confirmed.name}</strong>! Your retainer request has been recorded:
              </p>
              <div className="retainer-summary-box">
                <div>
                  <strong>Retainer:</strong> {confirmed.retainerLabel} ({confirmed.retainerPrice})
                </div>
                <div>
                  <strong>Phone:</strong> {confirmed.phone}
                </div>
                <div>
                  <strong>Email:</strong> {confirmed.email}
                </div>
                <div>
                  <strong>Address:</strong> {confirmed.address} (PIN: {confirmed.pinCode})
                </div>
              </div>
              <p style={{ fontSize: '13px', color: '#555' }}>
                Our team will reach out shortly for payment and 3D scan scheduling at your nearby Alignaa Partner Clinic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(null);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setAddress('');
                  setPinCode('');
                  setSelectedRetainer('both');
                  handleClose();
                }}
                style={{ width: '100%', marginTop: '16px', fontSize: '16px' }}
              >
                Done
              </button>
            </div>
          ) : (
            <form className="retainer-form" onSubmit={handleSubmit} noValidate>
              <p style={{ marginTop: 0, fontSize: '14px', color: '#555' }}>
                Enter your details below and choose your retainer option to get started.
              </p>

              <label htmlFor="retainer_name">Name:</label>
              <input
                id="retainer_name"
                type="text"
                maxLength={60}
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label htmlFor="retainer_email">Email ID:</label>
              <input
                id="retainer_email"
                type="email"
                maxLength={100}
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label htmlFor="retainer_phone">Phone Number:</label>
              <input
                id="retainer_phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                required
              />

              <label htmlFor="retainer_address">Address:</label>
              <textarea
                id="retainer_address"
                maxLength={250}
                placeholder="House/Flat No., Street, Landmark, City, State"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />

              <label htmlFor="retainer_pin">PIN code:</label>
              <input
                id="retainer_pin"
                type="text"
                inputMode="numeric"
                pattern="[1-9][0-9]{5}"
                maxLength={6}
                placeholder="6-digit PIN code"
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                required
              />

              <div className="retainer-options-label">Select Retainer:</div>
              <div className="retainer-options-list" role="group" aria-label="Select Retainer">
                {RETAINER_OPTIONS.map((opt) => {
                  const isChecked = selectedRetainer === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`retainer-checkbox-row ${isChecked ? 'is-checked' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleOption(opt.id)}
                      />
                      <span className="retainer-option-name">{opt.label}</span>
                      <span className="retainer-option-price">{opt.price}</span>
                    </label>
                  );
                })}
              </div>

              <button
                type="submit"
                disabled={submitting}
                style={{ margin: '20px auto', fontSize: '16px', width: '100%' }}
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
              <div className="block" style={{ height: '24px' }} />
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
