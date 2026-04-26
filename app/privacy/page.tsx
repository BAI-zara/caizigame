import Link from 'next/link';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black text-white">
      {/* Navigation */}
      <nav className="p-4 bg-black bg-opacity-50">
        <div className="max-w-4xl mx-auto flex justify-center space-x-6">
          <Link href="/" className="hover:text-purple-300">Home</Link>
          <Link href="/blog" className="hover:text-purple-300">Blog</Link>
          <Link href="/about" className="hover:text-purple-300">About</Link>
          <Link href="/contact" className="hover:text-purple-300">Contact</Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-gray-800 p-8 rounded-lg">
          <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

          <div className="space-y-6 text-gray-300">
            <p className="text-sm text-gray-400">Last updated: April 26, 2024</p>

            <p>
              This Privacy Policy describes how GuessMind AI ("we," "us," or "our") collects, uses, and protects
              your information when you use our website and services.
            </p>

            <h2 className="text-2xl font-semibold">Information We Collect</h2>

            <h3 className="text-xl font-semibold">Information You Provide</h3>
            <p>
              When you use GuessMind AI, you may provide certain information voluntarily:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Words or phrases you enter into the game</li>
              <li>Contact information if you reach out to us</li>
              <li>Feedback or comments you choose to share</li>
            </ul>

            <h3 className="text-xl font-semibold">Automatically Collected Information</h3>
            <p>
              We may automatically collect certain information about your use of our website:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>IP address and location information</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Pages visited and time spent on our site</li>
              <li>Referral sources</li>
            </ul>

            <h2 className="text-2xl font-semibold">How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Provide and maintain our game services</li>
              <li>Improve and optimize the user experience</li>
              <li>Respond to your inquiries and support requests</li>
              <li>Analyze usage patterns and improve our services</li>
              <li>Ensure the security and integrity of our platform</li>
            </ul>

            <h2 className="text-2xl font-semibold">Information Sharing</h2>
            <p>
              We do not sell, trade, or otherwise transfer your personal information to third parties, except in the following circumstances:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>With your explicit consent</li>
              <li>To comply with legal obligations</li>
              <li>To protect our rights and prevent fraud</li>
              <li>In connection with a business transfer or acquisition</li>
            </ul>

            <h2 className="text-2xl font-semibold">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission
              over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-2xl font-semibold">Cookies and Tracking</h2>
            <p>
              We use cookies and similar technologies to enhance your experience on our website. These may include:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Essential cookies for website functionality</li>
              <li>Analytics cookies to understand user behavior</li>
              <li>Preference cookies to remember your settings</li>
            </ul>

            <h2 className="text-2xl font-semibold">Google AdSense</h2>
            <p>
              We use Google AdSense to display ads on our website. Google may use cookies to personalize ads based on your interests and browsing history. You can opt out of personalized advertising by visiting Google's Ads Settings.
            </p>
            <p>
              Google AdSense may collect information about your interactions with ads, which helps us improve our services and provide relevant advertising. This information is subject to Google's Privacy Policy.
            </p>

            <h2 className="text-2xl font-semibold">Third-Party Services</h2>
            <p>
              Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party services you use.
            </p>

            <h2 className="text-2xl font-semibold">Children's Privacy</h2>
            <p>
              Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.
            </p>

            <h2 className="text-2xl font-semibold">Your Rights</h2>
            <p>Depending on your location, you may have the following rights regarding your personal information:</p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Access to your personal information</li>
              <li>Correction of inaccurate information</li>
              <li>Deletion of your personal information</li>
              <li>Restriction or objection to processing</li>
              <li>Data portability</li>
            </ul>

            <h2 className="text-2xl font-semibold">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. We encourage you to review this policy periodically.
            </p>

            <h2 className="text-2xl font-semibold">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our privacy practices, please contact us through our
              <Link href="/contact" className="text-purple-300 hover:text-purple-100 ml-1">
                contact page
              </Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}