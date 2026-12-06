import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage'
import { SITE } from '../config/site'

/**
 * NOTE FOR THE BUSINESS: specific timelines, charges and the return window are
 * intentionally not stated because they have not been supplied. Add them here
 * once confirmed (search this file for "To confirm").
 */
export default function ShippingReturns() {
  return (
    <LegalPage
      title="Shipping & Returns"
      path="/shipping-returns"
      description={`How shipping, delivery, exchanges and returns work for ${SITE.name} orders placed on WhatsApp.`}
      updated="December 2026"
    >
      <h2>How shipping works</h2>
      <p>
        Every {SITE.name} order is confirmed personally on WhatsApp. After you send your order message, we check that your
        pieces are available and confirm the following with you in the chat before you pay:
      </p>
      <ul>
        <li>whether we deliver to your PIN code;</li>
        <li>the shipping charge for your order, if any;</li>
        <li>an estimated dispatch and delivery time.</li>
      </ul>
      <p>
        The total shown at checkout is an estimate of your product total. The final amount, including shipping, is the one we
        confirm on WhatsApp.
      </p>

      <h2>Tracking your order</h2>
      <p>
        Once your order is dispatched, we will share the available shipping details with you on WhatsApp. If you have a question
        about a parcel, message us with your order reference (it begins with “OC-”).
      </p>

      <h2>Damaged, incorrect or missing items</h2>
      <p>
        If your parcel arrives damaged, or something is missing or incorrect, please message us on WhatsApp as soon as possible
        after delivery with your order reference and clear photos of the parcel and the item. We recommend recording a short
        video while opening your parcel, as it helps us resolve any issue quickly.
      </p>

      <h2>Returns and exchanges</h2>
      <p>
        Because many of our pieces are worn close to the skin, earrings in particular, eligibility for returns or exchanges is
        confirmed on a case-by-case basis. Please contact us on WhatsApp before sending anything back; parcels returned without
        prior confirmation may not be accepted.
      </p>
      <p>Mystery boxes and gift hampers are curated sets. If you have a preference for any item in them, please tell us on WhatsApp before your order is dispatched.</p>

      <h2>Cancellations</h2>
      <p>
        You can cancel or change your order by replying in the same WhatsApp chat before it is dispatched. If you have already
        paid, we will discuss the refund or adjustment with you in the chat.
      </p>

      <h2>Questions</h2>
      <p>
        Message us on WhatsApp at {SITE.whatsappDisplay} or see our <Link to="/faq">FAQ</Link>.
      </p>
    </LegalPage>
  )
}
