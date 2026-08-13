import LegalLayout from '../../components/LegalLayout'

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy" path="/legal/privacy" updated="August 2026">
      <p>
        Attribera is a marketing and revenue intelligence platform for healthcare businesses. This policy explains, in plain terms, how we
        approach the data that passes through the platform. It is a summary of our practices, not a substitute for legal advice — clinics
        should review their specific healthcare data-privacy obligations with qualified legal counsel before connecting any
        patient-identifying data to Attribera.
      </p>
      <div>
        <h2>Data minimisation</h2>
        <p>
          Attribera is designed to work with the minimum data needed to connect a marketing touchpoint to an outcome — typically lead
          contact details, campaign identifiers, appointment status, and treatment revenue figures. We do not require clinical records,
          diagnoses, or treatment notes to function.
        </p>
      </div>
      <div>
        <h2>Encryption</h2>
        <p>Data is encrypted in transit and at rest using industry-standard protocols.</p>
      </div>
      <div>
        <h2>Role-based access</h2>
        <p>
          Access within Attribera is controlled by role — front-desk, marketing, owner and admin roles see only the data relevant to
          their function.
        </p>
      </div>
      <div>
        <h2>Authentication and audit logs</h2>
        <p>
          Account access requires authentication, and key actions within the platform are logged so clinics can review who accessed or
          changed data and when.
        </p>
      </div>
      <div>
        <h2>Data retention, export and deletion</h2>
        <p>
          Clinics can export their data at any time. On request, data associated with a clinic account can be deleted subject to our
          standard retention procedures.
        </p>
      </div>
      <div>
        <h2>A note on certifications</h2>
        <p>
          Attribera does not currently hold HIPAA, GDPR, ABDM or ISO certification. We will update this page if and when a formal
          certification is obtained.
        </p>
      </div>
    </LegalLayout>
  )
}
