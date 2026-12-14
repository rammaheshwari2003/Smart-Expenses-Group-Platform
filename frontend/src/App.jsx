import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Groups from "./pages/Groups";
import AllGroups from "./pages/AllGroups";
import GroupDetails from "./pages/GroupDetails";
import AddExpense from "./pages/AddExpenses";
import Expenses from "./pages/Expenses";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/register" element={<Register/>} />

    <Route element={<ProtectedRoute />}>
    <Route element={<DashboardLayout/>}>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/group" element={<Groups />}/>
      <Route path="/all-groups" element={<AllGroups />}/>
      <Route path="/groups/:id" element={<GroupDetails />}/>
      <Route path="/groups/:groupId/add-expense" element={<AddExpense />}/>
      <Route path="/groups/:groupId/expense" element={<Expenses />}/>
      <Route path="/profile" element={<Profile />}/>
    </Route>
    </Route>
    
    </Routes>
    </BrowserRouter>
  )
};

export default App;