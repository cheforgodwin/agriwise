import Home from './pages/public/Home.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import Dashboard from './pages/user/Dashboard.jsx'
import InformationPage from './components/layout/InformationPage.jsx'
import CropCalendar from './pages/public/CropCalendar.jsx'
import PlantDiseases from './pages/public/PlantDiseases.jsx'
import Markets from './pages/public/Markets.jsx'
import FertilizerGuide from './pages/public/FertilizerGuide.jsx'
import AgroShops from './pages/public/AgroShops.jsx'
import Prices from './pages/public/Prices.jsx'

const informationRoutes = {
  '/seller/dashboard': 'sellerDashboard',
  '/buyer/dashboard': 'buyerDashboard',
  '/admin/dashboard': 'adminDashboard',
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/') return <Home />
  if (path === '/login') return <Login />
  if (path === '/register' || path === '/signup') return <Register />
  if (path === '/dashboard') return <Dashboard />
  if (path === '/crop-calendar') return <CropCalendar />
  if (path === '/plant-diseases') return <PlantDiseases />
  if (path === '/marketplace') return <Markets />
  if (path === '/fertilizer-guide') return <FertilizerGuide />
  if (path === '/agro-shops') return <AgroShops />
  if (path === '/prices') return <Prices />

  return <InformationPage pageKey={informationRoutes[path] || 'notFound'} />
}
