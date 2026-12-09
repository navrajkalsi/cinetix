import type { Stats } from "@/models/stats";

export async function getStats(
  year?: number,
  signal?: AbortSignal,
): Promise<Stats> {
  const response = await fetch(`/api/stats/?${year ? `year=${year}&` : ""}`, {
    signal,
    credentials: "include",
  });

  if (!response.ok)
    throw new Error(`Failed to fetch stats: ${response.statusText}`);

  return response.json();
}
