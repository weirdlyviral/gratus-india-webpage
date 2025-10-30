export const revalidate = 60;

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
      
      <div className="prose prose-lg max-w-none space-y-8">
        <div>
          <p className="text-gray-600 mb-6">
            <strong>Last updated:</strong> {new Date().toLocaleDateString()}
          </p>
          <p className="text-gray-600">
            Welcome to Gratus India. These terms of service ("Terms") govern your use of our website 
            and services. By accessing or using our services, you agree to be bound by these Terms.
          </p>
        </div>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Acceptance of Terms</h2>
          <p className="text-gray-600">
            By accessing and using this website, you accept and agree to be bound by the terms 
            and provision of this agreement. If you do not agree to abide by these terms, 
            please do not use this service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Description of Service</h2>
          <p className="text-gray-600">
            Gratus India operates as a tech accessories company that showcases and promotes products 
            available through various e-commerce platforms. We do not directly handle transactions, 
            shipping, or returns - these are managed by our marketplace partners.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Use License</h2>
          <p className="text-gray-600 mb-4">
            Permission is granted to temporarily download one copy of the materials on Gratus India's 
            website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>modify or copy the materials</li>
            <li>use the materials for any commercial purpose or for any public display</li>
            <li>attempt to reverse engineer any software contained on the website</li>
            <li>remove any copyright or other proprietary notations from the materials</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Product Information</h2>
          <p className="text-gray-600">
            We strive to provide accurate product information, but we do not warrant that product 
            descriptions, prices, or other content is accurate, complete, reliable, current, or error-free. 
            Final product details, pricing, and availability are determined by our marketplace partners.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Third-Party Links</h2>
          <p className="text-gray-600">
            Our website contains links to third-party websites (marketplace partners). We are not 
            responsible for the content, policies, or practices of these external sites. 
            Your interactions with these sites are governed by their respective terms and conditions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Limitation of Liability</h2>
          <p className="text-gray-600">
            In no event shall Gratus India or its suppliers be liable for any damages (including, 
            without limitation, damages for loss of data or profit, or due to business interruption) 
            arising out of the use or inability to use the materials on Gratus India's website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Accuracy of Materials</h2>
          <p className="text-gray-600">
            The materials appearing on Gratus India's website could include technical, typographical, 
            or photographic errors. We do not warrant that any of the materials on its website are 
            accurate, complete, or current and may make changes to these materials at any time without notice.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Intellectual Property</h2>
          <p className="text-gray-600">
            All content on this website, including text, graphics, logos, images, and software, 
            is the property of Gratus India or its content suppliers and is protected by 
            international copyright laws.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Governing Law</h2>
          <p className="text-gray-600">
            These terms and conditions are governed by and construed in accordance with the laws of India, 
            and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to Terms</h2>
          <p className="text-gray-600">
            We reserve the right to revise these terms of service at any time without notice. 
            By using this website, you are agreeing to be bound by the then current version of these terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
          <p className="text-gray-600">
            If you have any questions about these Terms of Service, please contact us at:{" "}
            <a href="mailto:legal@gratusindia.com" className="text-blue-600 hover:text-blue-700">
              legal@gratusindia.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}