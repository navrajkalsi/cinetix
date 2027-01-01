import { format, parse, parseISO } from "date-fns";
import { toast } from "./components/ui/toast";
import type { User } from "./features/auth/types";
import { today } from "./constants";

export function showErrorToast(error: string) {
  toast.add({ id: error, description: error, type: "error", priority: "high" });
}

export function showUserToast(name: string) {
  toast.add({
    id: name,
    title: name,
    description: "Logged In",
    type: "success",
    priority: "high",
  });
}

export function showLogoutToast() {
  toast.add({
    id: "logout",
    title: "Logged Out",
    type: "info",
    priority: "high",
  });
}

export function showCreatorToast() {
  toast.add({
    id: "creator",
    title: "Browsing as the creator",
    description: "You are now exploring my movie journey",
    type: "success",
    priority: "high",
  });
}

export function parseDate(date: string) {
  return parseISO(date);
}

export function formatDate(date: Date) {
  return format(date, "E MMM d, y");
}

export function parseTime(time: string) {
  return parse(time, "HH:mm:ss", new Date());
}

export function formatTime(time: Date) {
  return format(time, "h:mm a");
}

export function shuffle<T>(arr: T[]): T[] {
  const indices = Array.from(Array(arr.length).keys());

  // active view in the indices array to pick the next index from
  let viewLen = arr.length;
  const ret: T[] = [];

  while (viewLen > 0) {
    // index of the number to target in indices
    // that number will then be the index to remove from arr
    const indicesIndex = Math.floor(Math.random() * viewLen);

    // index to remove from arr
    const arrIndex = indices[indicesIndex];

    ret.push(arr[arrIndex]);

    indices[indicesIndex] = indices[--viewLen];
    indices[viewLen] = arrIndex;
  }

  return ret;
}

export function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

export function initiales(user: User) {
  return user.first_name.charAt(0) + user.last_name.charAt(0);
}

export function isCurrentYear(date: Date) {
  return date.getFullYear() === today.getFullYear();
}

export function findArray<T extends { id: number }>(
  needle: number,
  haystack: T[],
) {
  return haystack.find((x) => x.id === needle);
}

export function findArrayStrict<T extends { id: number }>(
  needle: number,
  haystack: T[],
) {
  const res = haystack.find((x) => x.id === needle);
  if (res) return res;
  throw Error("Inconsistent data. Logic Error.");
}
