import { persister, queryClient } from "@/queryClient";
import router from "@/router.ts";
import { showErrorToast } from "@/utils";

// Every API error that will hit the error boundary.
export class ApiError extends Error {
  public status?: [number, string]; // undefined for network errors on fetch

  constructor(status?: [number, string], message?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// Every received from the API will be a JSON object with a `message` string.
interface ApiErrorBody {
  message: string;
}

let signingOut = false;

// Handles 401 responses from the backend API.
// Redirects the user to "/signin".
function unauthorized() {
  if (signingOut) return;
  signingOut = true;
  queryClient.cancelQueries();
  queryClient.clear();
  persister.removeClient();
  showErrorToast("Please sign in.");
  router()
    .navigate("/signin", { replace: true })
    .finally(() => {
      signingOut = false;
    });
}

// Backend API calling abstraction.
//
// Every call unauthorized call made through this function will lead to "/signin" redirect and
// clearing of query cache and local storage.
// Redirect can be skipped using the `skipRedirect` parameter.
export default async function fetchAPI<T>(
  path: string,
  init?: RequestInit,
  skipRedirect: boolean = false,
): Promise<T> {
  let res: Response;
  try {
    res = await fetch("/api" + path, {
      ...init,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...init?.headers,
      }, // can be used for posting
      credentials: "include", // send cookies
    });
  } catch (e) {
    // fetch maybe aborted by query and should be thrown as is.
    // https://developer.mozilla.org/en-US/docs/Web/API/DOMException#error_names
    if (e instanceof DOMException && e.name == "AbortError") throw e;
    throw new ApiError();
  }

  if (res.status === 401 && !skipRedirect) unauthorized();

  if (!res.ok) {
    const body: ApiErrorBody | null = await res.json().catch(() => null);

    throw new ApiError(
      [res.status, res.statusText],
      body?.message ?? undefined,
    );
  }

  return (res.status === 204 ? undefined : await res.json()) as T;
}
