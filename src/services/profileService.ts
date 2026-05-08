import { apiRequest } from "../api/client";

export interface ProfileData {
  username: string;
  headline: string;
  bio: string;
  avatarUrl?: string;
  theme: string;
  customColor?: string;
  links: Array<{ id: number; title: string; url: string; active: boolean }>;
}

export const profileService = {
  getProfile: async (username: string): Promise<ProfileData> => {
    try {
      return await apiRequest(`/profile/${username}`, { method: "GET" });
    } catch (error) {
      console.warn("Gagal konek backend, menggunakan data lokal sementara:", error);
      return JSON.parse(localStorage.getItem(`profile_${username}`) || "{}");
    }
  },

  saveProfile: async (data: ProfileData): Promise<{ success: boolean }> => {
    try {
      return await apiRequest(`/profile/save`, {
        method: "POST",
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.warn("Gagal simpan ke backend, menyimpan ke lokal...", error);
      localStorage.setItem(`profile_${data.username}`, JSON.stringify(data));
      return { success: true };
    }
  }
};