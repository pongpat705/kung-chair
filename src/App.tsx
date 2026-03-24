import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import MerchantDashboard from './pages/MerchantDashboard';
import CustomerStorefront from './pages/CustomerStorefront';
import RiderDashboard from './pages/RiderDashboard';

function Home() {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center space-y-8 p-6">
      <h1 className="font-headline text-4xl font-extrabold text-on-surface">The Culinary Editorial</h1>
      <p className="text-on-surface-variant font-body">Select a portal to preview:</p>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        <Link
          to="/merchant"
          className="bg-surface-container-low p-4 rounded-xl flex items-center justify-between hover:bg-surface-container-high transition-colors"
        >
          <span className="font-bold text-on-surface">Merchant Dashboard</span>
          <span className="material-symbols-outlined text-primary">storefront</span>
        </Link>
        <Link
          to="/customer"
          className="bg-surface-container-low p-4 rounded-xl flex items-center justify-between hover:bg-surface-container-high transition-colors"
        >
          <span className="font-bold text-on-surface">Customer Storefront</span>
          <span className="material-symbols-outlined text-primary">restaurant</span>
        </Link>
        <Link
          to="/rider"
          className="bg-surface-container-low p-4 rounded-xl flex items-center justify-between hover:bg-surface-container-high transition-colors"
        >
          <span className="font-bold text-on-surface">Rider Dashboard</span>
          <span className="material-symbols-outlined text-primary">delivery_dining</span>
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/merchant" element={<MerchantDashboard />} />
        <Route path="/customer" element={<CustomerStorefront />} />
        <Route path="/rider" element={<RiderDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;