import { SITE } from '../config/site'

export const faqs = [
  {
    group: 'Ordering',
    items: [
      {
        q: 'How do I place an order?',
        a: 'Add the pieces you love to your bag, go to checkout and fill in your delivery details. When you tap “Place order on WhatsApp”, WhatsApp opens with your complete order already written. Send that message to us and we will reply to confirm.',
      },
      {
        q: 'Is my order confirmed once WhatsApp opens?',
        a: 'Not yet. Your order is confirmed only after you send the WhatsApp message and we reply confirming availability, the final amount and payment details.',
      },
      {
        q: 'Do I need an account?',
        a: 'No. There are no accounts or passwords. Your bag and wishlist are saved in your own browser on this device.',
      },
      {
        q: 'Can I change my order after sending it?',
        a: 'Yes. Simply reply in the same WhatsApp chat before your order is dispatched and we will help you update it.',
      },
    ],
  },
  {
    group: 'Payment',
    items: [
      {
        q: 'How do I pay?',
        a: 'This website does not take payments. After we confirm your order on WhatsApp, we will share payment instructions with you in the chat.',
      },
      {
        q: 'Are the prices on the website final?',
        a: 'Product prices are shown in Indian Rupees. Shipping charges, if any, are confirmed with you on WhatsApp before you pay, so the total at checkout is an estimate.',
      },
    ],
  },
  {
    group: 'Shipping & care',
    items: [
      {
        q: 'Where do you deliver and how long does it take?',
        a: 'Share your PIN code at checkout and we will confirm delivery availability and an estimated delivery time for your address on WhatsApp.',
      },
      {
        q: 'How should I care for my jewellery?',
        a: 'Keep pieces away from perfume, water and lotions, wipe them gently with a soft dry cloth after wearing, and store each one separately in a pouch or box to avoid scratches.',
      },
    ],
  },
  {
    group: 'Gifting',
    items: [
      {
        q: 'Can I send a gift directly to someone?',
        a: 'Yes. Enter the recipient’s delivery address at checkout and mention that it is a gift in the order instructions. You can also add a short message you would like included.',
      },
      {
        q: 'What is inside the mystery boxes?',
        a: 'The jewellery piece is a surprise. If you have a preference, mention it in your order instructions or ask us on WhatsApp.',
      },
    ],
  },
  {
    group: 'Contact',
    items: [
      {
        q: 'How can I reach you?',
        a: `Message us on WhatsApp at ${SITE.whatsappDisplay} or send us a DM on Instagram @${SITE.handle}.`,
      },
    ],
  },
]
