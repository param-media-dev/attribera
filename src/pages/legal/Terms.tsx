import LegalLayout from '../../components/LegalLayout'

export default function Terms() {
  return (
    <LegalLayout title="Terms of Service" path="/legal/terms" updated="August 2026">
      <p>
        These terms govern access to and use of the Attribera platform by clinics, clinic groups and marketing agencies ("customers").
        By using Attribera, a customer agrees to these terms.
      </p>
      <div>
        <h2>What Attribera is</h2>
        <p>
          Attribera is a marketing and revenue attribution tool. It connects marketing activity to leads, appointments and revenue
          records supplied by the customer. It is not a CRM, EMR, EHR, clinic management system, billing system, or diagnostic tool, and
          customers should not rely on it as such.
        </p>
      </div>
      <div>
        <h2>Customer responsibilities</h2>
        <p>
          Customers are responsible for the accuracy of the data they connect to Attribera, for obtaining any consents required to
          collect and process lead or patient contact information, and for complying with applicable healthcare and data-protection laws
          in their jurisdiction.
        </p>
      </div>
      <div>
        <h2>No medical or clinical function</h2>
        <p>
          Attribera does not diagnose, treat, or provide medical advice, and does not replace the judgment of doctors or clinical staff.
        </p>
      </div>
      <div>
        <h2>Subscriptions and billing</h2>
        <p>
          Attribera is offered on a subscription basis as described on our Pricing page. Plan details, including features and limits, are
          subject to change with notice to active customers.
        </p>
      </div>
      <div>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent to hello@attribera.com.</p>
      </div>
    </LegalLayout>
  )
}
