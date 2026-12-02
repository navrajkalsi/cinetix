import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { Toaster } from "./components/ui/toast.tsx";
import { TooltipProvider } from "./components/ui/tooltip.tsx";
import { GoogleOAuthProvider } from "@react-oauth/google";

const googleClientId: string = import.meta.env.VITE_GOOGLE_CLIENT_ID;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={googleClientId}>
      <TooltipProvider>
        <App />
        <Toaster />
      </TooltipProvider>
    </GoogleOAuthProvider>
  </StrictMode>,
);
