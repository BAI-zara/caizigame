'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitMessage('Message sent successfully');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitMessage(data.error || 'Failed to send message');
      }
    } catch (error) {
      setSubmitMessage('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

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
          <h1 className="text-4xl font-bold mb-6">Contact Us</h1>

          <div className="space-y-6 text-gray-300">
            <p>
              We'd love to hear from you! Whether you have questions about GuessMind AI,
              feedback on your experience, or suggestions for improvement, we're here to listen.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">General Inquiries</h3>
                <p>
                  For general questions about the game or website, feel free to reach out.
                  We're committed to providing the best possible experience for our players.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Technical Support</h3>
                <p>
                  Experiencing issues with the game? Our technical support team is ready to help.
                  Please provide as much detail as possible about the problem you're encountering.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Business Partnerships</h3>
                <p>
                  Interested in partnering with us or exploring collaboration opportunities?
                  We're always open to discussing exciting new projects and partnerships.
                </p>
              </div>
            </div>

            <div className="bg-gray-700 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Contact Form</h3>
              <p className="mb-4">
                Send us a message and we'll get back to you as soon as possible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Your message..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 rounded-lg font-semibold transition"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>

              {submitMessage && (
                <p className={`mt-4 text-sm ${submitMessage.includes('successfully') ? 'text-green-400' : 'text-red-400'}`}>
                  {submitMessage}
                </p>
              )}

              <p className="text-sm text-gray-400 mt-4">
                Your message will be sent to our support team.
              </p>
            </div>

            <div className="pt-6 border-t border-gray-600">
              <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
              <p>
                Stay updated with the latest news and features by following our blog and social media channels.
                <Link href="/blog" className="text-purple-300 hover:text-purple-100 ml-2">
                  Visit our blog →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}