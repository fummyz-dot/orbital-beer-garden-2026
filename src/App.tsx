import { useCallback, useState } from "react";
import { Campaign } from "./components/Campaign";
import { Concept } from "./components/Concept";
import { ExperienceFlow } from "./components/ExperienceFlow";
import { ExtraVehicularTerrace } from "./components/ExtraVehicularTerrace";
import { Faq } from "./components/Faq";
import { Features } from "./components/Features";
import { FoodDrink } from "./components/FoodDrink";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Information } from "./components/Information";
import { News } from "./components/News";
import { OperationStatus } from "./components/OperationStatus";
import { Plans } from "./components/Plans";
import { ReservationModal } from "./components/ReservationModal";

export default function App() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const openReservation = useCallback(() => setReservationOpen(true), []);
  const closeReservation = useCallback(() => setReservationOpen(false), []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        メインコンテンツへ移動
      </a>
      <Header onReservation={openReservation} />
      <main id="main-content">
        <Hero onReservation={openReservation} />
        <OperationStatus />
        <News />
        <Concept />
        <Features />
        <ExtraVehicularTerrace />
        <ExperienceFlow />
        <Plans onReservation={openReservation} />
        <FoodDrink />
        <Campaign onReservation={openReservation} />
        <Faq />
        <Information />
      </main>
      <Footer onReservation={openReservation} />
      <ReservationModal open={reservationOpen} onClose={closeReservation} />
    </>
  );
}
