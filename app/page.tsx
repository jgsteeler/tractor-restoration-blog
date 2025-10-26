import { getAllPosts } from '@/lib/blog'
import Link from 'next/link'

export default function Home() {
  const posts = getAllPosts()

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Tractor Restoration Blog</h1>
        <p className="text-xl text-gray-600">
          Documenting the restoration of a Ford 8N tractor and a tractor scoop
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500">No blog posts yet. Check back soon!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map(post => (
            <article
              key={post.slug}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <Link href={`/posts/${post.slug}`}>
                <h2 className="text-2xl font-bold mb-2 text-green-800 hover:text-green-600">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm mb-3">{post.date}</p>
                {post.excerpt && (
                  <p className="text-gray-700 mb-4">{post.excerpt}</p>
                )}
                {(post.images && post.images.length > 0) || (post.videos && post.videos.length > 0) ? (
                  <div className="flex gap-2 text-sm text-gray-500">
                    {post.images && post.images.length > 0 && (
                      <span>📷 {post.images.length} photo{post.images.length !== 1 ? 's' : ''}</span>
                    )}
                    {post.videos && post.videos.length > 0 && (
                      <span>🎥 {post.videos.length} video{post.videos.length !== 1 ? 's' : ''}</span>
                    )}
                  </div>
                ) : null}
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
