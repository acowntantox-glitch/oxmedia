export const contactCopy = {
  title: "Let’s talk.",
  intro: "Get a free quote, no strings attached. Pick whatever’s easiest for you.",
  actions: {
    call: { label: "Call the studio" },
    whatsapp: { label: "Message on WhatsApp", value: "Chat with the team" },
    visit: { label: "Visit the studio" },
  },
  clock: { before: "It’s ", after: " in Dubai right now" },
  form: {
    title: "Or send a quick note",
    subtitle: "We reply within one working day.",
    fields: {
      name: "Your name",
      email: "Email address",
      message: "What are you working on?",
    },
    privacy: "We only use your details to reply to you.",
    submitLabel: "Send message",
    sentLabel: "Sent",
  },
} as const;

/**
 * Validation and status messages.
 * Prototype wording: nameRequired, emailInvalid, sent.
 * NEW (the prototype had no real sending): messageTooLong, sending, failed, timeout.
 */
export const contactMessages = {
  nameRequired: "Please add your name.",
  emailInvalid: "Please add a valid email, like name@company.com.",
  messageTooLong: "Please keep your message under 5,000 characters.",
  sending: "Sending your note…",
  sent: (firstName: string) => `Thanks, ${firstName}. We’ll reply within one working day.`,
  failed: "Sorry, your message couldn’t be sent. Please try again, or reach us on WhatsApp.",
} as const;
