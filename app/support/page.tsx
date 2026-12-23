// Edit these three values with your real contact details.
const CONTACT = {
  email: "support@pryzma.in",
  phone: "+91 7358139544",
  address: "Door No.6/9, Third Cross, Street, Cit Colony, Mylapore, Chennai, Tamil Nadu 600004, India",
};

export default function Support() {
  return (
    <div className="bg-[#FF4D6D] min-h-screen">
      <div className="max-w-7xl mx-auto px-8 pt-6 pb-14 text-white">
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="leading-8 text-lg">
            Have a question, feedback, or need help with the Pryzma app? Our support team is here to help.
          </p>
          <ul className="list-disc pl-8 space-y-1 mt-2">
            <li className="text-lg">
              Email:{" "}
              <a href={`mailto:${CONTACT.email}`} className="underline">
                {CONTACT.email}
              </a>
            </li>
            <li className="text-lg">
              Phone:{" "}
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="underline"
              >
                {CONTACT.phone}
              </a>
            </li>
            <li className="text-lg">Address: {CONTACT.address}</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">1. What We Can Help With</h2>
          <ul className="list-disc pl-8 space-y-1">
            <li className="text-lg">
              Account access, registration, or login issues
            </li>
            <li className="text-lg">
              Questions about loyalty tiers, visit tracking, or rewards
            </li>
            <li className="text-lg">Issues redeeming a discount or voucher</li>
            <li className="text-lg">
              Requests related to your personal data or account deletion
            </li>
            <li className="text-lg">
              General feedback about the app or in-store experience
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">2. Response Time</h2>
          <p className="leading-8 text-lg">
            We aim to acknowledge all support requests within 48 hours and
            resolve them within 7 business days.
          </p>
        </section>
      </div>
    </div>
  );
}
