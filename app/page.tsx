import Beneficios from "@/components/Beneficios";
import Cover from "@/components/Cover";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Sabores from "@/components/Sabores";
import SixPack from "@/components/SixPack";
import Slogan from "@/components/Slogan";

export default function Home() {
  return (
    <>
      <Cover />
      <Slogan />
      <Beneficios />
      <Hero />
      <Sabores />
      <SixPack />
      <Footer />
    </>
  );
}
