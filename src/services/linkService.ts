import { apiRequest } from "../api/client";

export const linkService = {
    getProfile: async (username: string) => {
        return apiRequest(`/links/profile/${username}`, { method: "GET" });
    },

    updateLinks: async (links: any[]) => {
        return apiRequest("/links/update", {
            method: "POST",
            body: JSON.stringify({ links }),
        });
    },

    trackClick: async (linkId: number) => {
        return apiRequest(`/links/track/${linkId}`, { method: "POST" });
    }
};