import { useState } from 'react';
import { MonthCode } from './data/calendarData';
import { TourPackageItem } from './data/toursCatalogue';
import { useScrollReveal } from './hooks/useScrollReveal';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { BrandIntroduction } from './components/BrandIntroduction';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ExclusivePackages } from './components/ExclusivePackages';
import { TopDestinations } from './components/TopDestinations';
import { WhenWhereExplorer } from './components/WhenWhereExplorer';
import { PopularArticles } from './components/PopularArticles';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FinalEnquiry } from './components/FinalEnquiry';
import { SiteFooter } from './components/SiteFooter';
import { ItineraryModal } from './components/ItineraryModal';
import { PlannerModal, PlannerMode } from './components/PlannerModal';
import { SearchModal } from './components/SearchModal';
import { AirplaneTransition } from './components/AirplaneTransition';

export function App() {
  useScrollReveal();

  const [calendarMonth, setCalendarMonth] = useState<MonthCode>('Dec');
  const [calendarCountry, setCalendarCountry] = useState<string>('All');

  const [inspectedTour, setInspectedTour] = useState<TourPackageItem | null>(null);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [plannerMode, setPlannerMode] = useState<PlannerMode>('planner');
  const [plannerTour, setPlannerTour] = useState<TourPackageItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const openPlanner = (mode: PlannerMode = 'planner', tour: TourPackageItem | null = null) => {
    setPlannerMode(mode);
    setPlannerTour(tour);
    setPlannerOpen(true);
  };

  const handleSelectDestination = (country: string, preferredMonth?: MonthCode) => {
    if (preferredMonth) {
      setCalendarMonth(preferredMonth);
    }
    setCalendarCountry(country);
    document.getElementById('when-where')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="scroll-progress-bar" aria-hidden="true" />

      <SiteHeader
        onOpenSearch={() => setSearchOpen(true)}
        onOpenPlanner={() => openPlanner('planner', null)}
        onSelectContinent={() =>
          document.getElementById('top-destinations')?.scrollIntoView({ behavior: 'smooth' })
        }
        onSelectExperience={() => setSearchOpen(true)}
      />

      <main id="main-content">
        <HeroSection onPlanJourney={() => openPlanner('planner', null)} />

        <BrandIntroduction onPlanJourney={() => openPlanner('planner', null)} />

        <WhyChooseUs />

        <ExclusivePackages
          onInspectTour={(tour) => setInspectedTour(tour)}
          onEnquireTour={(tour) => openPlanner('planner', tour)}
        />

        <TopDestinations
          onSelectDestination={handleSelectDestination}
          onSelectExperience={() => setSearchOpen(true)}
        />

        <WhenWhereExplorer
          selectedMonth={calendarMonth}
          selectedCountry={calendarCountry}
          onMonthChange={setCalendarMonth}
          onCountryChange={setCalendarCountry}
          onInspectTour={(tour) => setInspectedTour(tour)}
        />

        <PopularArticles />

        <TestimonialsSection />

        <FinalEnquiry onPlanJourney={() => openPlanner('planner', null)} />
      </main>

      <SiteFooter
        onOpenQuickContact={() => openPlanner('quick', null)}
        onSelectCountry={(country) => handleSelectDestination(country)}
      />

      <ItineraryModal
        tour={inspectedTour}
        onClose={() => setInspectedTour(null)}
        onEnquire={(tour) => openPlanner('planner', tour)}
      />

      <PlannerModal
        isOpen={plannerOpen}
        mode={plannerMode}
        preselectedTour={plannerTour}
        onClose={() => setPlannerOpen(false)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onInspectTour={(tour) => setInspectedTour(tour)}
      />

      <AirplaneTransition />
    </>
  );
}

export default App;
