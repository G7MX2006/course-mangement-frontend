import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import AppRoutes from "./routes/AppRoutes";
import ScrollToTopButton from "./components/common/ScrollToTopButton";

function AppShell() {
  const { theme } = useTheme();
  return (
    <>
      <AppRoutes />
      <ScrollToTopButton />
      <ToastContainer position="top-right" autoClose={3000} theme={theme} />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <AuthProvider>
            <AppShell />
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}
