# **App Name**: Narad Network: Voice of Bharat

## Core Features:

- Home Page Hero Section: Display a hero section on the home page with a compelling title, CTA buttons, previews of top reporters/stories, and animated metrics to highlight the network's reach.
- Meet the Narads Directory: Present a grid-based UI to showcase local reporters with essential details like name, district, and avatar, linking to their respective story pages.
- Story Submission Form: Implement a form for story submissions, capturing name (optional), location, category, description, media uploads, and anonymity preference, storing the data and triggering admin notifications via Firebase Functions.
- AI-Powered Content Summarization tool: Utilize Genkit to automatically generate potential titles, summary paragraphs, and relevant tags for submitted stories, storing the results for admin review and approval.
- Ground Truth Blog Platform: Develop a Ground Truth Blog to feature stories about reporters, fetched from Firestore, allowing admins to review, edit, and publish content through a dedicated dashboard.
- Resource Kit for Reporters: Create a "Narad Starter Kit" page with downloadable resources, utilizing a carousel or grid UI to present guides, meme templates, and pledges, hosted on Firebase Storage.
- Access Control with Firebase Rules: Set up Firebase Rules to manage content access, allowing public viewing while restricting publishing and modification rights to admins only; enable authenticated users to submit and track their stories.

## Style Guidelines:

- Primary color: Deep Indigo (#4B0082), chosen to evoke the depth of Indian culture.
- Background color: Light Gray (#F0F0F0), providing a neutral backdrop for content.
- Accent color: Saffron (#FF9933), used sparingly to draw attention to key actions, referencing courage and sacrifice.
- Headline font: 'Poppins' (sans-serif) for bold headlines.
- Body font: 'PT Sans' (sans-serif) for clean, readable body text.
- Modernize culturally relevant icons such as the eye, conch, and scroll.
- Maintain a clean, modern layout that reflects a serious intent