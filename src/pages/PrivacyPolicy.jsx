import LegalPage from '../components/LegalPage'
import { SITE } from '../config/site'

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" description={`How ${SITE.name} handles your personal information.`} updated="December 2026">
      <p>
        This policy explains what information the {SITE.name} website uses and how. We have kept the website simple: there are
        no accounts, no online payments and no tracking or advertising cookies.
      </p>

      <h2>Information stored on your device</h2>
      <p>To make shopping easier, the website saves a few things in your browser’s local storage, on your device only:</p>
      <ul>
        <li>the items in your bag;</li>
        <li>your wishlist and recently viewed products;</li>
        <li>your checkout details, only if you tick “Remember my details on this device”.</li>
      </ul>
      <p>This information is not sent to us or anyone else by the website. You can remove it at any time by clearing your bag and wishlist, or by clearing your browser’s site data.</p>

      <h2>Information you send us on WhatsApp</h2>
      <p>
        When you place an order, the website prepares a WhatsApp message containing your name, phone number, optional email
        address, delivery address, order details and any instructions. Nothing is sent until you choose to send that message in
        WhatsApp. Once you send it, we use these details only to confirm, process and deliver your order, and to contact you
        about it.
      </p>
      <p>
        Messages sent through WhatsApp are also subject to WhatsApp’s own terms and privacy policy. We may share your name,
        phone number and address with a courier partner solely to deliver your order.
      </p>

      <h2>Third-party services</h2>
      <ul>
        <li>The website is hosted on GitHub Pages (GitHub, Inc.), which may log standard technical information such as IP addresses for security.</li>
        <li>Fonts are loaded from Google Fonts.</li>
        <li>Links to Instagram and WhatsApp take you to those services, which have their own privacy policies.</li>
      </ul>

      <h2>Your choices</h2>
      <p>
        You can ask us what personal information we hold from your WhatsApp conversations with us, or ask us to delete it, by
        messaging us at {SITE.whatsappDisplay}. We will keep information we need for genuine business or legal reasons, such as
        records of completed orders.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy as the website changes. The date at the top of the page shows the latest version.</p>
    </LegalPage>
  )
}
