import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import ToursPage from "./pages/ToursPage"
import TourDetailPage from "./pages/TourDetailPage"
import BookingPage from "./pages/BookingPage"
import SignupPage from "./pages/SignupPage"
import BecomeGuidePage from "./pages/BecomeGuidePage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/tours" element={<ToursPage />} />
      <Route path="/tours/:id" element={<TourDetailPage />} />
      <Route path="/booking/:id" element={<BookingPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/become-guide" element={<BecomeGuidePage />} />
    </Routes>
  )
}

export default App
