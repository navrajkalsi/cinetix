import { Outlet, useNavigation } from "react-router";
import LoadScreen from "./components/LoadScreen";

export default function NavigateApp() {
  const loading = useNavigation().state !== "idle";
  return loading ? <LoadScreen /> : <Outlet />;
}
