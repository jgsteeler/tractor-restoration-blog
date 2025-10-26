import { getAllMedia } from '@/lib/blog'

export default function Gallery() {
  const { images, videos } = getAllMedia()

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">📷 Photo & Video Gallery</h1>
        <p className="text-xl text-gray-600">
          All photos and videos from the restoration project
        </p>
      </div>

      {images.length === 0 && videos.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500">No media files yet. Check back soon!</p>
        </div>
      ) : (
        <div className="space-y-12">
          {images.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6">Photos ({images.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                  >
                    <img
                      src={image}
                      alt={`Restoration photo ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {videos.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6">Videos ({videos.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {videos.map((video, index) => (
                  <div
                    key={index}
                    className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-md"
                  >
                    <video
                      src={video}
                      controls
                      className="w-full h-full"
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
