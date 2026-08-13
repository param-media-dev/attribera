import LegalLayout from '../../components/LegalLayout'

export default function DataProcessing() {
  return (
    <LegalLayout title="Data Processing" path="/legal/data-processing" updated="August 2026">
      <p>
        This page describes, at a high level, how Attribera processes data on behalf of customers. It is intended for clinic owners,
        marketing managers and IT contacts evaluating Attribera for their organization.
      </p>
      <div>
        <h2>Categories of data processed</h2>
        <p>
          Marketing data (campaign, ad set, spend, source), lead contact data (name, phone, email, source), appointment data (status,
          date, location), and revenue data (treatment value, date, associated lead). Attribera does not require clinical notes,
          diagnoses, or treatment records to operate.
        </p>
      </div>
      <div>
        <h2>Where data comes from</h2>
        <p>
          Customers connect data via supported integrations (such as Google Ads, Meta Lead Ads, website forms and UTM tracking), CSV
          import, or webhooks from their existing systems.
        </p>
      </div>
      <div>
        <h2>Sub-processors</h2>
        <p>
          Attribera relies on infrastructure and integration providers to operate the platform, including cloud hosting and the
          third-party marketing platforms a customer chooses to connect. A current list of sub-processors is available on request.
        </p>
      </div>
      <div>
        <h2>Data residency</h2>
        <p>Attribera is built with an India-first customer base and infrastructure choices are made with that in mind.</p>
      </div>
      <div>
        <h2>Recommendation</h2>
        <p>
          Because healthcare data-processing obligations vary by jurisdiction and by the specific data a clinic chooses to connect, we
          recommend reviewing your specific requirements with qualified legal counsel before onboarding.
        </p>
      </div>
    </LegalLayout>
  )
}
