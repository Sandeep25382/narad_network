"use server";

import * as z from "zod";
import { uploadMedia, createStory } from "@/lib/api";

const formSchema = z.object({
  name: z.string().optional(),
  location: z.string().min(2),
  category: z.enum(["Corruption","Education Scam","Police Abuse","Environment","Governance","Other"]),
  description: z.string().min(20),
  isAnonymous: z.enum(["true","false"]).transform(v => v === "true")
});

export async function submitStory(formData: FormData) {
  const raw = Object.fromEntries(formData.entries());
  const data = formSchema.parse(raw);

  const mediaFile = formData.get("media") as File | null;
  const mediaUrls: { url: string; type: string }[] = [];
  if (mediaFile && mediaFile.size > 0) {
    const uploaded = await uploadMedia(mediaFile);
    mediaUrls.push(uploaded);
  }

  const payload = {
    title: data.description.slice(0, 80), // or keep your existing title logic
    description: data.description,
    location: data.location,
    category: data.category,
    mediaUrls,
    isAnonymous: data.isAnonymous,
  };

  return await createStory(payload);
}
