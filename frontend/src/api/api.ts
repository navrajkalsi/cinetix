import { persister, queryClient } from "@/queryClient";
import { showErrorToast } from "@/utils";
import { redirect } from "react-router";

// every call to the api must be authenticated
// therefore on receiving a 401, the app is redirected to /signin
export default async function api(input: string, init?: RequestInit) {
  const res = await fetch("/api" + input, { credentials: "include", ...init });

  if (res.status === 401) {
    queryClient.clear();
    persister.removeClient();
    showErrorToast("Please sign in.");
    redirect("/signin");
  }

  return res;
}
