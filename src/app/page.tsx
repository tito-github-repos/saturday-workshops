import HeroSection from "@/app/components/HeroSection";
import GetInTouch from "./components/contact";
import CoursesOffered from "./components/CoursesOffered";
import FormBooking from "./components/formbooking";
import MentalCalisthenics from "./components/MentalCalisthenics";
import MathsGrandTour from "./components/MathsGrandTour";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MathsGrandTour />
      <CoursesOffered />
      <MentalCalisthenics />
      <div id="appointment-form">
        <FormBooking />
      </div>
      <GetInTouch />
    </>
  );
}