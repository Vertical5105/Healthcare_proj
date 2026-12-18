import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/header/Header'
import { MainSideBar } from './components/MainSideBar'
import { Footer } from './components/footer/Footer'
import { HomePage } from './pages/home/HomePage'
import { ServicesPage } from './pages/services/ServicesPage'
import { ServiceDetailPage } from './pages/services/ServiceDetailPage'
import { DoctorsPage } from './pages/doctors/DoctorsPage'
import { AppointmentPage } from './pages/appointment/AppointmentPage'
import { AboutPage } from './pages/about/AboutPage'
import { CabinetPage } from './pages/cabinet/CabinetPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  const { pathname } = useLocation()
  const isCabinet = pathname.startsWith('/cabinet')

  return (
    <>
      <ScrollToTop />
      {!isCabinet && <Header />}
      {!isCabinet && <MainSideBar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/appointment" element={<AppointmentPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/cabinet" element={<CabinetPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      {!isCabinet && <Footer />}
    </>
  )
}

export default App
