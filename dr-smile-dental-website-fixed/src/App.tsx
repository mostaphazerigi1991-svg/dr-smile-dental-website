import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import TreatmentEstimator from './components/TreatmentEstimator';
import SmileGallery from './components/SmileGallery';
import DoctorsSection from './components/DoctorsSection';
import BookingSection from './components/BookingSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import { DENTAL_SERVICES } from './data/dentalData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(DENTAL_SERVICES[0].title);
  const [selectedDoctor, setSelectedDoctor] = useState<string>('أي طبيب متاح');
  const [bookingNotes, setBookingNotes] = useState<string>('');

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
  };

  const handleBookDoctor = (doctorName: string, defaultService: string) => {
    setSelectedDoctor(doctorName);
    setSelectedService(defaultService);
  };

  const handleApplyPlanToBooking = (planSummary: string) => {
    setSelectedService('كشف واستشارة شاملة');
    setBookingNotes(planSummary);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Services onSelectService={handleSelectService} />
        <TreatmentEstimator onApplyPlanToBooking={handleApplyPlanToBooking} />
        <SmileGallery />
        <DoctorsSection onBookDoctor={handleBookDoctor} />
        <BookingSection
          preselectedService={selectedService}
          preselectedDoctor={selectedDoctor}
          preselectedNotes={bookingNotes}
        />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
