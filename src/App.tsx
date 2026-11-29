import { Routes, Route, useLocation } from "react-router-dom";
import type { Location } from "react-router-dom";
import Home from "./pages/Home/Home";
import AllProjects from "./pages/AllProjects/AllProjects";
import ProjectDetailPage from "./pages/ProjectDetailPage/ProjectDetailPage";
import PageTransitionProvider from "./components/PageTransition";

function App() {
  const location = useLocation();
  const state = location.state as { backgroundLocation?: Location } | null;

  return (
    <PageTransitionProvider>
      <Routes location={state?.backgroundLocation || location}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<AllProjects />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      </Routes>
      {state?.backgroundLocation && (
        <Routes>
          <Route
            path="/projects/:slug"
            element={<ProjectDetailPage isModal />}
          />
        </Routes>
      )}
    </PageTransitionProvider>
  );
}

export default App;
