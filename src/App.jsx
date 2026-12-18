import { Header } from './components/header/Header'
import { CardsGrid } from './components/cards/CardsGrid'
import { DoctorsSection } from './components/doctors/DoctorsSection'
import { AppointmentSection } from './components/appointment/AppointmentSection'
import { AboutSection } from './components/about/AboutSection'
import { Footer } from './components/footer/Footer'
import { MainSideBar } from './components/MainSideBar'
import MainBanner from './components/banner/MainBanner.jsx'

function App() {

  	return (
		<>
			<Header />
			<MainSideBar />
			<MainBanner />
			<CardsGrid />
			<DoctorsSection />
			<AppointmentSection />
			<AboutSection />
			<Footer />
		</>
	)
}

export default App
