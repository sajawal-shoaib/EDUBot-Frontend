import api from "../lib/axios";

/**
 * Profile endpoints. Adjust paths once your backend is confirmed.
 */

export async function fetchProfile() {
  const { data } = await api.get("/profile");
  // Expected shape: { name, email, bio, joinedAt, stats: { studyHours, quizzesTaken, avgScore, streakDays } }
  return data;
}

export async function updateProfile(payload) {
  const { data } = await api.put("/profile", payload);
  return data;
}

export async function fetchAchievements() {
  const { data } = await api.get("/profile/achievements");
  // Expected shape: [{ id, title, description, icon, isUnlocked, unlockedAt }]
  return data;
}
