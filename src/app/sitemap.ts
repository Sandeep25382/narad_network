import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://narad.network' // Replace with your actual domain

  // In a real app, you would fetch dynamic routes (e.g., stories, reporters) from your database
  // const stories = await db.collection('stories').where('status', '==', 'approved').get()
  // const storyEntries = stories.docs.map(doc => ({ url: `${baseUrl}/ground-truth/${doc.id}`, lastModified: new Date() }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/ground-truth`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/narads`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/submit-story`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/starter-kit`,
      lastModified: new Date(),
    },
    // ...storyEntries
  ]
}
