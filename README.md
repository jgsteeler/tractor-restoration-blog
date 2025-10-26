# Tractor Restoration Blog

A Next.js-based blog website for documenting the restoration of a Ford 8N tractor and a tractor scoop.

## Features

- 📝 Markdown-based blog posts with frontmatter
- 📷 Photo gallery aggregating all images from blog entries
- 🎥 Video gallery for restoration progress videos
- 🎨 Clean, responsive design with Tailwind CSS
- ⚡ Fast, static site generation with Next.js 14

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Adding Blog Entries

Blog posts are stored as Markdown files in the `posts/` directory.

### Creating a New Post

1. Create a new `.md` file in the `posts/` directory (e.g., `posts/engine-rebuild.md`)
2. Add frontmatter at the top of the file:

```markdown
---
title: "Engine Rebuild - Part 1"
date: "2025-01-20"
excerpt: "Starting the engine rebuild process on the Ford 8N"
images:
  - /images/engine-before.jpg
  - /images/engine-disassembly.jpg
videos:
  - /videos/engine-teardown.mp4
---

# Your blog content here

Write your blog post content using Markdown syntax...
```

### Frontmatter Fields

- `title` (required): The title of your blog post
- `date` (required): Publication date in YYYY-MM-DD format
- `excerpt` (optional): A short description for the home page listing
- `images` (optional): Array of image paths (relative to `public/`)
- `videos` (optional): Array of video paths (relative to `public/`)

### Adding Media Files

1. Place images in `public/images/`
2. Place videos in `public/videos/` (or create this directory if it doesn't exist)
3. Reference them in your post's frontmatter using paths like `/images/photo.jpg` or `/videos/clip.mp4`

### Markdown Formatting

Use standard Markdown syntax:

```markdown
# Heading 1
## Heading 2
### Heading 3

**Bold text**
*Italic text*

- Bullet point
- Another point

1. Numbered item
2. Another item

[Link text](https://example.com)
```

## Project Structure

```
tractor-restoration-blog/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Main layout with navigation
│   ├── page.tsx           # Home page (blog listing)
│   ├── globals.css        # Global styles
│   ├── posts/
│   │   └── [slug]/
│   │       └── page.tsx   # Individual blog post page
│   └── gallery/
│       └── page.tsx       # Photo/video gallery
├── lib/
│   └── blog.ts            # Blog utility functions
├── posts/                 # Markdown blog posts
│   └── *.md
├── public/
│   └── images/            # Image files
├── package.json
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Deployment

This site can be easily deployed to:

- **Vercel** (recommended for Next.js): Connect your Git repository
- **Netlify**: Connect your Git repository
- **GitHub Pages**: Use `npm run build` and deploy the `out/` directory

## Technologies Used

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [gray-matter](https://github.com/jonschlinkert/gray-matter) - Frontmatter parsing
- [marked](https://marked.js.org/) - Markdown parsing

## License

Personal project - All rights reserved
