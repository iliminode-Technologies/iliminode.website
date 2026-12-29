import {  Routes, Route } from "react-router-dom";
import StudioHome from './pages/StudioHome';
import Join from './pages/Join';
import NotFound from './pages/NotFound';
import BookingConfirmation from './pages/BookingConfirmation';
import ServicesPage from './pages/ServicesPage';
function App() {
  return (
      <Routes>
        <Route path="/" element={<StudioHome />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/join" element={<Join />} />
        <Route path="/booking-confirmation" element={<BookingConfirmation />} />
        <Route path="/booking-confirmed" element={<BookingConfirmation />} />
        <Route path="*" element={<NotFound />} />

      </Routes>
  )
}

export default App