import Appointment from "../components/Home/Appointment.jsx";

// The landing page is the booking form only. About Us, Treatments and FAQ are
// separate routes; contact details live in the footer.
export default function Home() {
  return <Appointment />;
}
