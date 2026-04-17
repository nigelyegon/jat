import Hero from "@/components/hero";
import Footer from "@/components/footer";
import ImageTabs from "@/components/image-tabs";

export default function Home() {

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">

        {/* Hero Section */}
        <Hero />
        {/* Image Tabs Section */}
        <ImageTabs />
        {/* Footer section */}
        <Footer />
        {/* Footer Bottom section */}


      </main>

    </div>);
}
