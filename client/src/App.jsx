import React from "react";
import { BrowserRouter as Router, Routes, Route,useNavigate } from "react-router-dom";
import Signup from "./components/pages/Signup";
import Login from "./components/pages/Login";
import Home from "./components/pages/artist/Home"
import ForgotPassword from "./components/pages/ForgotPassword"
import CheckIn from "./components/pages/artist/CheckIn"
import VerifyEmail from "./components/pages/VerifyEmail"
import PaymentTracker from "./components/pages/artist/PaymentTracker";
import IssueForm from "./components/pages/artist/IssueForm";
import OnboardingForm from "./components/pages/artist/OnboardingForm";
import BankingInfo from "./components/pages/artist/BreakingInfo";
import UpcomingShows from "./components/pages/artist/UpcomingShows";
import WelcomePage from "./common/welcomePage";
import ClientHome from "./components/pages/client/clientHome"
import ClientUpcomingShows from "./components/pages/client/clientUpcomingShows";
import EventsPage from "./components/pages/admin/EventsPage";
import EventDetailPage from "./components/pages/admin/EventDetails"
import AdminForm from "./components/Admin/userForm";
import AllissuePage from "./components/Admin/allIssuePAge";
import AdminsIssuePage from "./components/Admin/adminIssuePage";
import AdminHome from "./components/Admin/adminHome";
import CoordinatorDashboard from "./components/pages/coordinator/coordinatorDashboard";
import AnimatedBackground from "./components/pages/artist/AnimatedBackground";

const App = () => {
  return (
    <div className="text-3xl font-bold  ">
      <Router>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/artist-dashboard" element={<Home />} />
           <Route path="/client-dashboard" element={<ClientHome />} />
            <Route path="/admin-dashboard" element={<AdminHome/>} />
             <Route path="/coordinator-dashboard" element={<CoordinatorDashboard/>} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verifyemail" element={<VerifyEmail />} />
           <Route path="/checkin" element={<CheckIn />} />
           <Route path="/payments" element={<PaymentTracker />} />
           <Route path="/issues" element={<IssueForm />} />
            <Route path="/onboarding" element={<OnboardingForm />} />
        <Route path="/BankingInfo" element={<BankingInfo />} />
        <Route path="/upcoming_shows" element={<UpcomingShows />} />
         <Route path="/client_upcoming_shows" element={< ClientUpcomingShows/>} />
         <Route path="/events" element = {<EventsPage/>}/>
         <Route path="/events/:eventId" element={<EventDetailPage />} />

          <Route path="/adminform" element={< AdminForm/>} />
          <Route path="/all-issues" element={<AllissuePage />} />
        <Route path="/admin-issues" element={<AdminsIssuePage />} />
        </Routes>
      </Router>
    </div>
  
  );
};

export default App;
