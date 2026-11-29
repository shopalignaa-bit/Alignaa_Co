import { useState } from 'react';
import {
  CalendarPlus,
  Check,
  Hospital,
  Monitor,
  User,
} from 'lucide-react';

function ClearArchIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 7c0 6.5 3 11 7 11s7-4.5 7-11c0-1.6-1.4-2.5-2.8-1.7-1.2.7-2.6 1.2-4.2 1.2s-3-.5-4.2-1.2C6.4 4.5 5 5.4 5 7z" />
      <path d="M8.5 11.5h7" opacity="0.5" />
    </svg>
  );
}

function WireArchIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 15c1.5-5.5 4.2-8.5 8-8.5s6.5 3 8 8.5" />
      <path d="M6.5 13c1.6-3 3.4-4.5 5.5-4.5s3.9 1.5 5.5 4.5" strokeDasharray="2 2" />
    </svg>
  );
}

const ALIGNER_COLUMNS = [
  ['Step 1: Book Your Scan.', 'Step 2: Visit Nearby Alignaa Partner clinic.'],
  ['Step 3: 3D Plan of your smile.', 'Step 4: Your treatment begins.'],
];

export default function IntroOfferingsCarousel({ onBookNow }) {
  const [retainerType, setRetainerType] = useState('clear');
  const [isExistingCustomer, setIsExistingCustomer] = useState(true);

  return (
    <div className="intro-offerings-grid" aria-label="Treatment options">
      {/* Card 1: Aligner Treatment (Pricing TIER 1 structure, font sizes, spacing & bullet points) */}
      <div className="slide-block pricing-details intro-offering-card">
        <div className="intro-offering-media">
          <img
            src="/assets/images/pricing-3.jpg"
            alt="Aligner Treatment clear aligner case"
            loading="lazy"
          />
        </div>

        <div className="block intro-offering-aligner-body" style={{ padding: '0 10px 76px 10px' }}>
          <h4>Aligner Treatment.</h4>
          <p
            style={{
              fontWeight: 600,
              color: '#f5f5f5',
              marginTop: '2px',
              marginBottom: '14px',
              fontSize: '15px',
            }}
          >
            Starting from Rs 22,999
          </p>
          <div style={{ display: 'flex' }}>
            {ALIGNER_COLUMNS.map((col, ci) => (
              <div key={ci} style={{ width: '50%' }}>
                <ul style={{ margin: 0, paddingLeft: '14px' }}>
                  {col.map((step) => (
                    <li key={step} style={{ marginBottom: '4px', lineHeight: 1.35 }}>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pricing-cta">
          <button type="button" onClick={onBookNow}>
            Book Now
          </button>
        </div>
      </div>

      {/* Card 2: Retainer (Exact structure & data from shared Retainer image) */}
      <div className="slide-block pricing-details intro-offering-card intro-retainer-card">
        <div className="intro-offering-media intro-offering-media--retainer">
          <img
            src="/assets/images/retainer.jpeg"
            alt="Wire Retainer and Clear Retainer"
            loading="lazy"
          />
        </div>

        <div className="intro-retainer-body">
          <h4 className="intro-retainer-title">Retainer.</h4>
          <p className="intro-retainer-price">Rs.2,999/-</p>

          <div className="intro-retainer-top-row">
            <div className="intro-retainer-cell">
              <div className="intro-retainer-step-info">
                <span className="intro-retainer-icon">
                  <ClearArchIcon size={15} />
                </span>
                <div className="intro-retainer-copy">
                  <strong>Step 1:</strong>
                  <span>Choose Your Retainer Type.</span>
                </div>
              </div>

              <div className="intro-retainer-pills">
                <button
                  type="button"
                  className={`intro-retainer-pill ${retainerType === 'clear' ? 'is-selected' : ''}`}
                  onClick={() => setRetainerType('clear')}
                  aria-pressed={retainerType === 'clear'}
                >
                  <ClearArchIcon size={16} />
                  <span>Clear Retainer</span>
                </button>
                <button
                  type="button"
                  className={`intro-retainer-pill ${retainerType === 'wire' ? 'is-selected' : ''}`}
                  onClick={() => setRetainerType('wire')}
                  aria-pressed={retainerType === 'wire'}
                >
                  <WireArchIcon size={16} />
                  <span>Wire Retainer</span>
                </button>
              </div>
            </div>

            <div className="intro-retainer-cell">
              <div className="intro-retainer-step-info">
                <span className="intro-retainer-icon">
                  <User size={15} strokeWidth={1.7} />
                </span>
                <div className="intro-retainer-copy">
                  <strong>Step 2:</strong>
                  <span>Are you an ALIGNAA customer?</span>
                </div>
              </div>

              <div className="intro-retainer-pills">
                <button
                  type="button"
                  className={`intro-retainer-choice ${isExistingCustomer ? 'is-selected' : ''}`}
                  onClick={() => setIsExistingCustomer(true)}
                  aria-pressed={isExistingCustomer}
                >
                  <span className="intro-retainer-choice-badge">
                    <Check size={10} strokeWidth={2.8} />
                  </span>
                  <span className="intro-retainer-choice-text">
                    <strong>Yes</strong>
                    <span>We use your existing scans.</span>
                  </span>
                </button>
                <button
                  type="button"
                  className={`intro-retainer-choice ${!isExistingCustomer ? 'is-selected' : ''}`}
                  onClick={() => setIsExistingCustomer(false)}
                  aria-pressed={!isExistingCustomer}
                >
                  <span className="intro-retainer-choice-badge">
                    <CalendarPlus size={10} strokeWidth={2} />
                  </span>
                  <span className="intro-retainer-choice-text">
                    <strong>No</strong>
                    <span>Book a new scan at an ALIGNAA Partner clinic.</span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="intro-retainer-h-divider" />

          <div className="intro-retainer-bottom-row">
            <div className="intro-retainer-step-info">
              <span className="intro-retainer-icon">
                <Monitor size={15} strokeWidth={1.7} />
              </span>
              <div className="intro-retainer-copy">
                <strong>Step 3:</strong>
                <span>Your retainer is designed and crafted.</span>
              </div>
            </div>

            <div className="intro-retainer-step-info">
              <span className="intro-retainer-icon">
                <Hospital size={15} strokeWidth={1.7} />
              </span>
              <div className="intro-retainer-copy">
                <strong>Step 4:</strong>
                <span>
                  Receive your custom retainer or visit a Partner clinic for wire retainer placement.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pricing-cta">
          <button type="button" onClick={onBookNow}>
            Get Your Retainer
          </button>
        </div>
      </div>
    </div>
  );
}
