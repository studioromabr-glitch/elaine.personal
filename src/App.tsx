import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Specialties } from "./components/Specialties";
import { AboutPortfolio } from "./components/AboutPortfolio";
import { ContactLocation } from "./components/ContactLocation";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#3E4A36]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Specialties />
        <AboutPortfolio />
        <ContactLocation />
      </main>
      <Footer />
    </div>
  );
}

export default App;
