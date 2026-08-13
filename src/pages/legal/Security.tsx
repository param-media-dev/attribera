import LegalLayout from '../../components/LegalLayout'

export default function Security() {
  return (
    <LegalLayout title="Security" path="/legal/security" updated="August 2026">
      <p>
        Attribera handles marketing, lead and revenue data on behalf of healthcare businesses. Security is treated as a default, not an
        add-on. This page summarizes our current practices.
      </p>
      <div>
        <h2>Encryption</h2>
        <p>Data is encrypted in transit using TLS and encrypted at rest.</p>
      </div>
      <div>
        <h2>Access control</h2>
        <p>
          Access to customer data is role-based and limited to what is required for a given function. Internal access to production data
          is logged and restricted.
        </p>
      </div>
      <div>
        <h2>Authentication</h2>
        <p>Customer accounts are protected by authentication controls, with support for strong password requirements.</p>
      </div>
      <div>
        <h2>Audit logging</h2>
        <p>Key actions — data connections, exports, permission changes — are logged for review.</p>
      </div>
      <div>
        <h2>Reporting a concern</h2>
        <p>If you believe you've found a security issue, contact us at security@attribera.com.</p>
      </div>
      <div>
        <h2>Certifications</h2>
        <p>
          Attribera does not currently claim HIPAA, GDPR, ABDM, ISO or government certification. This page will be updated if that
          changes.
        </p>
      </div>
    </LegalLayout>
  )
}
