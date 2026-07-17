import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Features from './components/Features';
import Doctors from './components/Doctors';
import PriceList from './components/PriceList';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

export default function App() {
  const [preselectedDoctorId, setPreselectedDoctorId] = useState('');
  const [preselectedServiceId, setPreselectedServiceId] = useState('');

  // Smooth scroll helper
  const scrollToBooking = () => {
    const element = document.querySelector('#booking-section');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleSelectService = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    setPreselectedDoctorId(''); // Clear doctor to prevent clash unless matched
    setTimeout(() => {
      scrollToBooking();
    }, 50);
  };

  const handleSelectDoctor = (doctorId: string) => {
    setPreselectedDoctorId(doctorId);
    setPreselectedServiceId(''); // Clear service to let form auto-assign
    setTimeout(() => {
      scrollToBooking();
    }, 50);
  };

  const handleResetSelections = () => {
    setPreselectedDoctorId('');
    setPreselectedServiceId('');
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col justify-between selection:bg-brand-teal/20 selection:text-brand-teal-dark">
      {/* Top Header Navigation */}
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onBookClick={scrollToBooking} />

        {/* Services & Directions List */}
        <Services onSelectServiceForBooking={handleSelectService} />

        {/* Clinic Features and Strengths */}
        <Features />

        {/* Clinicians & Specialists Showcase */}
        <Doctors onSelectDoctorForBooking={handleSelectDoctor} />

        {/* Live Searchable Price List */}
        <PriceList onSelectServiceForBooking={handleSelectService} />

        {/* Appointment Booking Module */}
        <BookingForm
          preselectedDoctorId={preselectedDoctorId}
          preselectedServiceId={preselectedServiceId}
          resetSelections={handleResetSelections}
        />
      </main>

      {/* Footer and Contacts */}
      <Footer />
    </div>
  );
}
