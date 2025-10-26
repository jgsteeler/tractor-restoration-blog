import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'

const postsDirectory = path.join(process.cwd(), 'posts')

export interface BlogPost {
  slug: string
  title: string
  date: string
  content: string
  images?: string[]
  videos?: string[]
}

export interface BlogPostMetadata {
  slug: string
  title: string
  date: string
  excerpt?: string
  images?: string[]
  videos?: string[]
}

export function getAllPosts(): BlogPostMetadata[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)

      return {
        slug,
        title: data.title || slug,
        date: data.date || '',
        excerpt: data.excerpt || content.substring(0, 150) + '...',
        images: data.images || [],
        videos: data.videos || [],
      }
    })

  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    const htmlContent = marked(content)

    return {
      slug,
      title: data.title || slug,
      date: data.date || '',
      content: htmlContent as string,
      images: data.images || [],
      videos: data.videos || [],
    }
  } catch {
    return null
  }
}

export function getAllMedia(): { images: string[]; videos: string[] } {
  const posts = getAllPosts()
  const allImages: string[] = []
  const allVideos: string[] = []

  posts.forEach(post => {
    if (post.images) {
      allImages.push(...post.images)
    }
    if (post.videos) {
      allVideos.push(...post.videos)
    }
  })

  return {
    images: allImages,
    videos: allVideos,
  }
}
