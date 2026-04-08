import { Routes, Route } from "react-router-dom";
import Home from "./src/pages/Home";
import Login from "./src/pages/Login"
import SignIn from "./src/pages/SignIn";
import AddDetails from "./src/pages/AddDetails";
import CourtInfo from "./src/pages/CourtInfo";
export default function Router() {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/" element={<Login />}/>
      <Route path="/signin" element={<SignIn/>}/>
      <Route path="/add-details" element={<AddDetails/>} />
      <Route path="/court-info/:courtName" element={<CourtInfo/>}/>
    </Routes>
  );
}
