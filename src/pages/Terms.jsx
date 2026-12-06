import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage'
import { SITE } from '../config/site'

export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms" description={`Terms for using the ${SITE.name} website and ordering on WhatsApp.`} updated="December 2026">
      <p>
        These terms apply to your use of the {SITE.name} website and to orders you place with us. By using the website or
        placing an order, you agree to them.
      </p>

      <h2>Placing an order</h2>
      <ul>
        <li>The website lets you choose products and prepare an order message. It does not take payment and does not confirm orders automatically.</li>
        <li>An order is placed when you send the prepared message to us on WhatsApp, and it is accepted only when we confirm it in that chat.</li>
        <li>We may decline or cancel an order, for example if an item is unavailable or a price was shown incorrectly. If you have already paid, we will refund the amount for any cancelled item.</li>
      </ul>

      <h2>Prices and payment</h2>
      <ul>
        <li>Prices are in Indian Rupees (INR). Crossed-out prices show the original price listed in our catalogue.</li>
        <li>Shipping charges, if any, are confirmed on WhatsApp before you pay. The checkout total is an estimate until then.</li>
        <li>Payment instructions are shared on WhatsApp after your order is confirmed.</li>
      </ul>

      <h2>Products</h2>
      <p>
        We try to show our pieces as accurately as possible. Colours and finishes can look slightly different on different
        screens, and handcrafted or plated details may vary a little from piece to piece. Our jewellery is fashion jewellery;
        product descriptions mention materials only where we list them.
      </p>

      <h2>Shipping, returns and cancellations</h2>
      <p>
        Please see our <Link to="/shipping-returns">Shipping & Returns</Link> page.
      </p>

      <h2>Use of the website</h2>
      <p>
        All content on this website, including text, images and the {SITE.name} name and logo, belongs to {SITE.name} or is used
        with permission. Please do not copy or reuse it without our written consent.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent permitted by law, our liability for any order is limited to the amount you paid for it. Nothing in these
        terms limits your rights as a consumer under Indian law.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India.</p>

      <h2>Contact</h2>
      <p>Questions about these terms? Message us on WhatsApp at {SITE.whatsappDisplay}.</p>
    </LegalPage>
  )
}
