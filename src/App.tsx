import { AppThemeProvider } from "@app/providers";
import { AppRouter } from "@app/router";

export default function App() {
  return (
    <AppThemeProvider>
      <AppRouter />
    </AppThemeProvider>
  );
}
