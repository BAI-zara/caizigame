import Link from 'next/link';

const posts = [
  {
    title: 'How AI guessing games work',
    slug: 'ai-guessing-game',
    excerpt: 'Explore the fascinating technology behind AI-powered guessing games and how they understand human language.',
    date: '2024-04-26',
  },
  {
    title: 'Top 5 fun word games to play online',
    slug: 'top-word-games',
    excerpt: 'Discover the best online word games that combine fun, learning, and AI technology.',
    date: '2024-04-26',
  },
];

export default function Blog() {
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
        <h1 className="text-4xl font-bold text-center mb-8">Blog</h1>
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <div key={post.slug} className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition">
              <h2 className="text-2xl font-bold mb-2">
                <Link href={`/blog/${post.slug}`} className="hover:text-purple-300">
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-300 mb-4">{post.excerpt}</p>
              <p className="text-sm text-gray-400">{post.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}