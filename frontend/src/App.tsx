import { RouterProvider } from "react-router";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { TooltipProvider } from "./components/ui/tooltip";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Toaster } from "./components/ui/toast";
import { persister, queryClient } from "./queryClient.ts";
import router from "./router.ts";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
  defaultShouldDehydrateQuery,
  useIsRestoring,
} from "@tanstack/react-query";
import LoadScreen from "./components/LoadScreen.tsx";

const googleClientId: string = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function App() {
  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <TooltipProvider>
        <PersistQueryClientProvider
          client={queryClient}
          persistOptions={{
            persister,
            buster: import.meta.env.VITE_APP_VERSION,
            maxAge: Infinity,
            dehydrateOptions: {
              // do not persist user query
              // queries never go stale or are not gc and persist across sessions
              // this is alright for the logged in user, but the user must not persist
              // on reload user status will be checked again with the server using this query
              shouldDehydrateQuery: (query) =>
                defaultShouldDehydrateQuery(query) &&
                query.queryKey[0] !== "user",
            },
          }}
        >
          <Toaster />
          <QueryApp />
          <ReactQueryDevtools initialIsOpen={false} />
        </PersistQueryClientProvider>
      </TooltipProvider>
    </GoogleOAuthProvider>
  );
}

// Extract router so that we can use the useIsRestoring hook to check for localstorage persisted
// data restore
function QueryApp() {
  return useIsRestoring() ? (
    <LoadScreen />
  ) : (
    <RouterProvider router={router()} />
  );
}
