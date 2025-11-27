import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import SendMoney from './pages/SendMoney';
import Recharge from './pages/Recharge';
import PayBills from './pages/PayBills';
import AddMoney from './pages/AddMoney';
import Transactions from './pages/Transactions';
import TransactionDetail from './pages/TransactionDetail';
import PaymentSuccess from './pages/PaymentSuccess';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/send-money"
              element={
                <PrivateRoute>
                  <SendMoney />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/recharge"
              element={
                <PrivateRoute>
                  <Recharge />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/pay-bills"
              element={
                <PrivateRoute>
                  <PayBills />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/add-money"
              element={
                <PrivateRoute>
                  <AddMoney />
                </PrivateRoute>
              }
            />
            <Route
              path="/transactions"
              element={
                <PrivateRoute>
                  <Transactions />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/transaction/:id"
              element={
                <PrivateRoute>
                  <TransactionDetail />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/payment-success"
              element={
                <PrivateRoute>
                  <PaymentSuccess />
                </PrivateRoute>
              }
            />
            
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
