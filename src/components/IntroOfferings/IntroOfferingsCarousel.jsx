import { useModals } from '../../context/ModalContext';

const ALIGNER_COLUMNS = [
  ['Step 1: Book Your Scan.', 'Step 3: 3D Plan of your smile.'],
  ['Step 2: Visit Nearby Alignaa Partner clinic.', 'Step 4: Your treatment begins.'],
];

const RETAINER_COLUMNS = [
  [
    'Step 1: Book your Scan',
    'Step 3: Visit Nearby Alignaa Partner Clinic for 3D scans',
  ],
  [
    'Step 2: Make Payment',
    'Step 4: Your retainers are fabricated and delivered at your door step.',
  ],
];

function StepsColumns({ columns }) {
  return (
    <div style={{ display: 'flex' }}>
      {columns.map((col, ci) => (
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
  );
}

export default function IntroOfferingsCarousel({ onBookNow }) {
  const { openRetainerModal } = useModals();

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
          <StepsColumns columns={ALIGNER_COLUMNS} />
        </div>

        <div className="pricing-cta">
          <button type="button" onClick={onBookNow}>
            Book Now
          </button>
        </div>
      </div>

      {/* Card 2: Retainer (Matches Pricing TIER 1 & Aligner Treatment structure, font sizes & spacing) */}
      <div className="slide-block pricing-details intro-offering-card">
        <div className="intro-offering-media intro-offering-media--retainer">
          <img
            src="/assets/images/retainer.jpeg"
            alt="Wire Retainer and Clear Retainer"
            loading="lazy"
          />
        </div>

        <div className="block intro-offering-aligner-body" style={{ padding: '0 10px 76px 10px' }}>
          <h4>Retainer.</h4>
          <p
            style={{
              fontWeight: 600,
              color: '#f5f5f5',
              marginTop: '2px',
              marginBottom: '14px',
              fontSize: '15px',
            }}
          >
            Starting from Rs.2,499/-
          </p>
          <StepsColumns columns={RETAINER_COLUMNS} />
        </div>

        <div className="pricing-cta">
          <button type="button" onClick={openRetainerModal}>
            Get Your Retainer
          </button>
        </div>
      </div>
    </div>
  );
}
