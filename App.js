import Notification from "./src/screens/Notification.jsx";
import { fontType } from "./assets/theme";
import { useFonts } from "expo-font";

export default function App() {
  const [loaded] = useFonts(fontType);
  if (!loaded) return null;
  return <Notification />;
}
