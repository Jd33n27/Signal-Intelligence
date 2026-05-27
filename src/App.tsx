import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Guide from "./pages/Guide";

// App is the main starting point for our React frontend.
// It acts as the "Traffic Cop" that decides which page to show based on the URL.
function App() {
  return (
    // <Router> enables the ability to change pages without reloading the browser tab.
    <Router>
      {/* <Routes> looks at the current URL and finds the first matching <Route> */}
      <Routes>
        {/*
          This is a "Layout Route". It doesn't have a path itself.
          Instead, it wraps all the routes inside it with the AppLayout component.
          This ensures the Navbar and Footer are visible on every page.
        */}
        <Route element={<AppLayout />}>
          {/* If the URL is exactly "/", show the Dashboard component */}
          <Route path="/" element={<Dashboard />} />
          {/* If the URL is "/guide", show the Guide component */}
          <Route path="/guide" element={<Guide />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
