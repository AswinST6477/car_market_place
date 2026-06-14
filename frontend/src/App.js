import React from "react";
import HomePage from "./pages/HomePage/HomePage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CarDetailsPage from "./pages/CarDetailsPage/CarDetailsPage";
import ChatScreen from "./pages/ChatScreen/ChatScreen";
import BlogsPage from "./pages/BlogsPage/BlogsPage";
import AboutUs from "./pages/AboutUs/AboutUs";
import AllCarsPage from "./pages/AllCarsPage/AllCarsPage";

import DealerDashboard from "./pages/DealerDashboard/DealerDashboard";
import SignInPage from "./pages/SignInPage/SignInPage";
import DealerProfile from "./pages/DealerDashboard/components/DealerProfile";
import DealerProfileUpdate from "./pages/DealerProfileUpdate/DealerProfileUpdate";
import Dealeronboarding from "./pages/Dealeronboarding/Dealeronboarding";
import { UserProvider } from "./context/AuthContext";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cars/:id" element={<CarDetailsPage />} />
          <Route path="/chat" element={<ChatScreen />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/cars" element={<AllCarsPage />} />
          <Route path="/dashboard/*" element={<DealerDashboard />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/dealer/profile" element={<DealerProfileUpdate />} />
          <Route path="/dealer/onboard" element={<Dealeronboarding />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
