import { motion } from "framer-motion";
import { Briefcase, Users, DollarSign } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Quadrius Consulting</h1>
          <nav className="space-x-6">
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#industries" className="hover:text-blue-600">Industries</a>
            <a href="#pricing" className="hover:text-blue-600">Pricing</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-5xl font-extrabold text-gray-800">
          Empowering Businesses with People & Technology
        </motion.h2>
        <p className="mt-6 text-lg text-gray-600">
          Quadrius Consulting helps organizations with staffing, Workday integrations, and scalable business solutions.
        </p>
        <a href="#contact" className="mt-8 inline-block px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">
          Get Started
        </a>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
          <Briefcase className="h-10 w-10 text-blue-600" />
          <h3 className="mt-4 font-bold text-xl">Workday Consulting</h3>
          <p className="mt-2 text-gray-600">Expert guidance on integrations, HCM, and Finance modules to streamline your operations.</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
          <Users className="h-10 w-10 text-blue-600" />
          <h3 className="mt-4 font-bold text-xl">Staffing Solutions</h3>
          <p className="mt-2 text-gray-600">We provide top tech talent to meet your project and long-term staffing needs.</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
          <DollarSign className="h-10 w-10 text-blue-600" />
          <h3 className="mt-4 font-bold text-xl">Ad-hoc Integrations</h3>
          <p className="mt-2 text-gray-600">One-off, fixed-price integrations at $2,000 each for quick, reliable solutions.</p>
        </div>
      </section>

      <section id="pricing" className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">Pricing</h2>
          <p className="mt-4 text-gray-600">Flexible models to suit your business needs.</p>
          <div className="mt-10 grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg">
              <h3 className="text-xl font-bold">Hourly</h3>
              <p className="mt-2">From <span className="font-semibold">$75/hr</span></p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg">
              <h3 className="text-xl font-bold">Project-Based</h3>
              <p className="mt-2">Custom fixed price</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow hover:shadow-lg">
              <h3 className="text-xl font-bold">Ad-hoc Integration</h3>
              <p className="mt-2">Flat <span className="font-semibold">$2,000</span></p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold">Get in Touch</h2>
        <p className="mt-4 text-gray-600">Reach out to discuss your staffing or integration needs.</p>
        <a href="mailto:contact@quadrius.com" className="mt-8 inline-block px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">
          Email Us
        </a>
      </section>

      <footer className="bg-white py-6 text-center text-gray-500 border-t mt-10">
        © {new Date().getFullYear()} Quadrius Consulting. All rights reserved.
      </footer>
    </div>
  );
}