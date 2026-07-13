import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import TableOrdering from './pages/TableOrdering.jsx';
import QRTableLanding from './pages/QRTableLanding.jsx';
import OrderSuccess from './pages/OrderSuccess.jsx';
import MyOrders from './pages/MyOrders.jsx';
import ViewReceipt from './pages/ViewReceipt.jsx';
import Reorder from './pages/Reorder.jsx';
import GetHelp from './pages/GetHelp.jsx';
import MyAddresses from './pages/MyAddresses.jsx';
import Profile from './pages/Profile.jsx';
import Logout from './pages/Logout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import BookTable from './pages/BookTable.jsx';
import MyBookings from './pages/MyBookings.jsx';
import AboutUs from './pages/AboutUs.jsx';
import Contact from './pages/Contact.jsx';
import Terms from './pages/Terms.jsx';
import Privacy from './pages/Privacy.jsx';
import Refund from './pages/Refund.jsx';
import Shipping from './pages/Shipping.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/table" element={<TableOrdering />} />
        <Route path="/qr/:tableId" element={<QRTableLanding />} />
        <Route path="/qr" element={<QRTableLanding />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/orders/:id/receipt" element={<ViewReceipt />} />
        <Route path="/orders/:id/reorder" element={<Reorder />} />
        <Route path="/orders/:id/help" element={<GetHelp />} />
        <Route path="/addresses" element={<MyAddresses />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/book-table" element={<BookTable />} />
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/refund" element={<Refund />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
