const API_BASE_URL = "https://api.instacard.com/v1";

export const apiRequest = async (endpoint: string, options: any) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.json();
};