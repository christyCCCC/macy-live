import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import UserProfile from "./pages/UserProfile";
import AccountSettings from "@/pages/AccountSettings";
import NotificationSettings from "@/pages/NotificationSettings";
import Register from "@/pages/Register";
import Login from "@/pages/Login";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import Onboarding from "@/pages/Onboarding";
import OnboardingPreview from "@/pages/OnboardingPreview";
import UploadArtwork from "./pages/UploadArtwork";
import MyArtworks from "./pages/MyArtworks";
import MyFeed from "./pages/MyFeed";
import Community from "./pages/Community";
import ArtistZone from "./pages/ArtistZone";
import Landing from "./pages/Landing";
import CreatorPortal from "./pages/CreatorPortal";
import LiveRoom from "./pages/LiveRoom";
import CreatorProfile from "./pages/CreatorProfile";
import Explore from "./pages/Explore";
import Ranking from "./pages/Ranking";
import { OnboardingRedirect } from "./components/OnboardingRedirect";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Landing} />
      <Route path={"/portal"} component={CreatorPortal} />
      <Route path={"/live/:id"} component={LiveRoom} />
      <Route path={"/creator/:id"} component={CreatorProfile} />
      <Route path={"/explore"} component={Explore} />
      <Route path={"/ranking"} component={Ranking} />
      <Route path="/profile" component={UserProfile} />
      <Route path="/settings" component={AccountSettings} />
      <Route path="/notifications" component={NotificationSettings} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/reset-password" component={ResetPassword} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/onboarding-preview" component={OnboardingPreview} />
      <Route path="/upload-artwork" component={UploadArtwork} />
      <Route path="/my-artworks" component={MyArtworks} />
      <Route path="/my-feed" component={MyFeed} />
      <Route path="/community" component={Community} />
      <Route path={"/artist-zone"} component={ArtistZone} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <OnboardingRedirect />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
