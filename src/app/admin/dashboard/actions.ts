"use server";

import { approveStory, rejectStory } from "@/lib/api";

export async function approveStoryAction(storyId: string) {
  return await approveStory(storyId);
}
export async function rejectStoryAction(storyId: string) {
  return await rejectStory(storyId);
}
