import Link from 'next/link';

export default function Terms() {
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
          <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>

          <div className="space-y-6 text-gray-300">
            <p className="text-sm text-gray-400">Last updated: April 26, 2024</p>

            <p>
              Welcome to GuessMind AI. These Terms of Service ("Terms") govern your use of our website and services.
              By accessing or using GuessMind AI, you agree to be bound by these Terms.
            </p>

            <h2 className="text-2xl font-semibold">Acceptance of Terms</h2>
            <p>
              By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms.
              If you do not agree to these Terms, please do not use our services.
            </p>

            <h2 className="text-2xl font-semibold">Description of Service</h2>
            <p>
              GuessMind AI is an entertainment platform that provides an AI-powered guessing game. The service allows users
              to input words or phrases and receive AI-generated guesses and analysis.
            </p>

            <h2 className="text-2xl font-semibold">User Responsibilities</h2>
            <p>As a user of GuessMind AI, you agree to:</p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Use the service in accordance with applicable laws and regulations</li>
              <li>Not attempt to interfere with or disrupt the service</li>
              <li>Not use the service for any harmful or malicious purposes</li>
              <li>Respect the rights of other users and third parties</li>
              <li>Provide accurate information when contacting us</li>
            </ul>

            <h2 className="text-2xl font-semibold">Intellectual Property</h2>
            <p>
              All content, features, and functionality of GuessMind AI, including but not limited to text, graphics,
              logos, and software, are owned by us or our licensors and are protected by copyright, trademark, and other
              intellectual property laws.
            </p>

            <h2 className="text-2xl font-semibold">Privacy</h2>
            <p>
              Your privacy is important to us. Please review our
              <Link href="/privacy" className="text-purple-300 hover:text-purple-100 ml-1">
                Privacy Policy
              </Link>
              to understand how we collect, use, and protect your information.
            </p>

            <h2 className="text-2xl font-semibold">Disclaimer of Warranties</h2>
            <p>
              GuessMind AI is provided "as is" without warranties of any kind. We do not guarantee that the service
              will be uninterrupted, error-free, or meet your specific requirements. The AI responses are simulated
              and for entertainment purposes only.
            </p>

            <h2 className="text-2xl font-semibold">Limitation of Liability</h2>
            <p>
              In no event shall GuessMind AI or its creators be liable for any indirect, incidental, special, or
              consequential damages arising out of or in connection with your use of the service.
            </p>

            <h2 className="text-2xl font-semibold">Modifications to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting
              on this page. Your continued use of the service constitutes acceptance of the modified Terms.
            </p>

            <h2 className="text-2xl font-semibold">Termination</h2>
            <p>
              We may terminate or suspend your access to GuessMind AI at our discretion, without prior notice, for
              conduct that we believe violates these Terms or is harmful to other users or us.
            </p>

            <h2 className="text-2xl font-semibold">Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with applicable laws, without regard to
              conflict of law principles.
            </p>

            <h2 className="text-2xl font-semibold">Contact Information</h2>
            <p>
              If you have any questions about these Terms, please contact us through our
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