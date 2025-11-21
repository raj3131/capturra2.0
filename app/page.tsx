import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import Categories from "./components/Categories";
import Footer from "./components/Footer";

export default function Home() {
    return (
        <main className="overflow-x-hidden">
            <Navbar />
            <Hero />
            <Welcome />
            <Categories />
            <Footer />
        </main>
    );
}
