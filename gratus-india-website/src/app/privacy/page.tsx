export const revalidate = 60;

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
      
      <div className="prose prose-lg max-w-none space-y-8">
        <div>
          <p className="text-gray-600 mb-6">
            <strong>Last updated:</strong> {new Date().toLocaleDateString()}
          </p>
          <p className="text-gray-600">
            At Gratus India, we respect your privacy and are committed to protecting your personal data. 
            This privacy policy explains how we collect, use, and safeguard your information when you visit our website.
          </p>
        </div>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information We Collect</h2>
          <p className="text-gray-600 mb-4">We may collect the following types of information:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>Personal identification information (name, email address, etc.) when you contact us</li>
            <li>Usage data about how you interact with our website</li>
            <li>Device information such as browser type, IP address, and operating system</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">How We Use Your Information</h2>
          <p className="text-gray-600 mb-4">We use the collected information for:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>Responding to your inquiries and providing customer support</li>
            <li>Improving our website and user experience</li>
            <li>Analyzing website usage and performance</li>
            <li>Complying with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information Sharing</h2>
          <p className="text-gray-600 mb-4">
            We do not sell, trade, or otherwise transfer your personal information to third parties, 
            except in the following circumstances:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>When you make a purchase through our marketplace partners (their privacy policies apply)</li>
            <li>To comply with legal requirements or protect our rights</li>
            <li>With service providers who help us operate our website (under strict confidentiality agreements)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Data Security</h2>
          <p className="text-gray-600">
            We implement appropriate security measures to protect your personal information against 
            unauthorized access, alteration, disclosure, or destruction. However, no method of 
            transmission over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cookies</h2>
          <p className="text-gray-600">
            Our website may use cookies to enhance user experience. You can choose to accept or 
            decline cookies through your browser settings. Declining cookies may affect some 
            functionality of the website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights</h2>
          <p className="text-gray-600 mb-4">You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate or incomplete data</li>
            <li>Request deletion of your personal information</li>
            <li>Withdraw consent for data processing</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-600">
            If you have any questions about this privacy policy or your personal data, 
            please contact us at:{" "}
            <a href="mailto:privacy@gratusindia.com" className="text-blue-600 hover:text-blue-700">
              privacy@gratusindia.com
            </a>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to This Policy</h2>
          <p className="text-gray-600">
            We may update this privacy policy from time to time. We will notify you of any 
            changes by posting the new privacy policy on this page and updating the "Last updated" date.
          </p>
        </section>
      </div>
    </div>
  );
}