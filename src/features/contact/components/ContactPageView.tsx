import { ContactDeskForm } from "./ContactDeskForm";
import { ContactHeroSection } from "./ContactHeroSection";
import { ContactInfoSidebar } from "./ContactInfoSidebar";

export function ContactPageView() {
  return (
    <div className="bg-surface-subtle">
      <ContactHeroSection />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <ContactDeskForm />
          </div>
          <div className="lg:col-span-5">
            <ContactInfoSidebar />
          </div>
        </div>
      </section>
    </div>
  );
}
