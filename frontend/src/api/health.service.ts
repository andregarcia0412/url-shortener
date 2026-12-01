import { api } from "./client";

export const healthService = {
  async ping(): Promise<void> {
    try {
      await api.get("/health/live");
    } catch {}
  },
};
