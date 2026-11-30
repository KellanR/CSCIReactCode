"use strict";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PlanetSelector from "./components/PlanetSelector.jsx";
import PlanetSummary from "./components/PlanetSummary.jsx";
import PlanetDetails from "./components/PlanetDetails.jsx";
import HomePage from "./pages/HomePage.jsx";
import PlanetExplorerPage from "./pages/PlanetExplorerPage.jsx";
import FormationPage from "./pages/FormationPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route
          path="explorer"
          element={
            <ProtectedRoute>
              <PlanetExplorerPage />
            </ProtectedRoute>
          }
        >
          <Route index element={<PlanetSelector />} />
          <Route path=":planetId" element={<PlanetSummary />} />
          <Route path=":planetId/details" element={<PlanetDetails />} />
        </Route>
        <Route
          path="formation"
          element={
            <ProtectedRoute>
              <FormationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="contact"
          element={
            <ProtectedRoute>
              <ContactPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
