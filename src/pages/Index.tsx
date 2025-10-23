import Navbar from "@/components/Navbar";
import HeroExchange from "@/components/HeroExchange";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="inicio">
        <HeroExchange />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
