import MainBanner from '../../components/banner/MainBanner'
import { CardsGrid } from '../../components/cards/CardsGrid'
import { DoctorsSection } from '../../components/doctors/DoctorsSection'
import { AppointmentSection } from '../../components/appointment/AppointmentSection'
import { AboutSection } from '../../components/about/AboutSection'

export const HomePage = () => {
  return (
    <>
      <MainBanner />
      <CardsGrid />
      <DoctorsSection />
      <AppointmentSection />
      <AboutSection />
    </>
  )
}
