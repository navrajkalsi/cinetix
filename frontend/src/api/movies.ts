import { err, type AppError, type Result } from "@/types";
import { type Movie, type MovieCreate } from "../models/movies";
import { resolve } from "@/utils";

export async function getMovie(
  id: number,
  signal?: AbortSignal,
): Promise<Movie> {
  return moviesAPI.getMovie(id, signal);
}

export async function getMovies(signal?: AbortSignal): Promise<Movie[]> {
  return moviesAPI.getMovies(signal);
}

export async function getMovieMatches(
  searchTerm: string,
  signal?: AbortSignal,
): Promise<MovieCreate[]> {
  return moviesAPI.getMovieMatches(searchTerm, signal);
}

export async function postMovie(model: MovieCreate) {
  const headers = new Headers();
  headers.set("Content-Type", "application/json");
  headers.set("Accept", "application/json");

  const response = await fetch("/api/movies/", {
    method: "POST",
    headers: headers,
    credentials: "include",
    body: JSON.stringify(model),
  });

  return response.json();
}

export async function fetchExternalMovies(
  searchTerm: string,
  signal: AbortSignal,
): Promise<Result<MovieCreate[], AppError>> {
  const params = new URLSearchParams({
    search_term: searchTerm.trim(),
  });

  const headers = new Headers({
    Accept: "application/json",
  });

  const [error, response] = await resolve(
    fetch(`/api/movies/search?${params}`, {
      signal,
      headers: headers,
      credentials: "include",
    }),
    "Could not connect to server.",
  );

  if (error === null) {
    if (!response.ok)
      return err({ reason: `Request failed (${response.status}).` });

    return await resolve(response.json(), "Could not parse the response.");
  }

  return [error, null];
}

export const moviesAPI = {
  getMovies: async (signal?: AbortSignal): Promise<Movie[]> => {
    const response = await fetch(`/api/movies/`, {
      signal,
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch movies: ${response.statusText}`);
    }
    return await response.json();
  },

  getMovie: async (id: number, signal?: AbortSignal): Promise<Movie> => {
    const response = await fetch(`/api/movies/${id}`, {
      signal,
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch movie: ${response.statusText}`);
    }
    return await response.json();
  },

  getMovieMatches: async (
    searchTerm: string,
    signal?: AbortSignal,
  ): Promise<MovieCreate[]> => {
    const params = new URLSearchParams({ search_term: searchTerm });
    const response = await fetch("/api/movies/search?" + params, {
      signal,
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch movie matches: ${response.statusText}`);
    }
    return await response.json();
  },

  getPosters: async (signal?: AbortSignal): Promise<string[]> => {
    const response = await fetch("/api/movies/posters", {
      signal,
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch movie posters: ${response.statusText}`);
    }
    return await response.json();
  },
};
