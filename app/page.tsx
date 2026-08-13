import { Nav } from "@/components/Nav";
import { Hero } from "@/components/hero/Hero";
import { ValueProp } from "@/components/ValueProp";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <ValueProp />
    </main>
  );
}
