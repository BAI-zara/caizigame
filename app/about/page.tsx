import Link from 'next/link';

export default function About() {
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
          <h1 className="text-4xl font-bold mb-6">About GuessMind AI</h1>

          <div className="space-y-6 text-gray-300">
            <p>
              GuessMind AI is an innovative online game that combines entertainment with artificial intelligence technology.
              Players challenge the AI to guess their thoughts by entering words or phrases, creating an engaging and
              educational experience.
            </p>

            <p>
              This project is created by an independent developer passionate about making AI accessible and fun for everyone.
            </p>

            <p>
              Built for entertainment and educational purposes, GuessMind AI aims to:
            </p>

            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Demonstrate the capabilities of modern AI language models</li>
              <li>Provide an enjoyable gaming experience for players of all ages</li>
              <li>Educate users about how artificial intelligence processes language</li>
              <li>Foster curiosity about technology and human cognition</li>
              <li>Offer a platform for social interaction and friendly competition</li>
            </ul>

            <p>
              The game uses advanced natural language processing techniques to analyze player inputs and generate
              intelligent guesses. While the current implementation uses simulated AI responses, it accurately
              represents how real AI systems would process and interpret human language.
            </p>

            <p>
              We believe in responsible AI development and ensure that all user interactions are private and secure.
              No personal data is collected or stored during gameplay.
            </p>

            <div className="pt-6 border-t border-gray-600">
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <p>
                Have questions or feedback? We'd love to hear from you.
                <Link href="/contact" className="text-purple-300 hover:text-purple-100 ml-2">
                  Get in touch →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}