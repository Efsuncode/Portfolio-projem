import Header from "./component/Header";
import Hero from "./component/Hero";
import Content from "./component/Content";
import Footer from "./component/Footer";
import Stars from "./component/Stars";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Stars />
      <div className="relative z-10 flex-1 flex flex-col w-full">
        <Header />
        <main className="flex-1 w-full">
          <Hero />
          <Content />
        </main>
        <Footer />
      </div>
    </div>
  );
}
