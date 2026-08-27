import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ServicesSlider from "@/components/ServicesSlider";
import About from "@/components/About";
import Services from "@/components/Services";
import ContactForm from "@/components/ContactForm";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";
import { ensureSeedData } from "@/lib/seed";

export const dynamic = "force-dynamic";

async function getServices() {
  try {
    await ensureSeedData();
    await connectDB();
    const services = await Service.find({ active: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(services));
  } catch (error) {
    console.error("Home services load failed:", error);
    return [];
  }
}

export default async function Home() {
  const services = await getServices();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSlider services={services} />
        <About />
        <Services services={services} />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
