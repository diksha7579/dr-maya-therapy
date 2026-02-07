export const metadata = {
  title: "Dr. Maya Reynolds | Therapy Services in New York",
  description:
    "Professional therapy services by Dr. Maya Reynolds, specializing in anxiety, couples counseling, and mindfulness coaching. Serving clients in New York.",
  keywords:
    "Therapy, Anxiety Counseling, Couples Counseling, Mindfulness, New York, Dr. Maya Reynolds",
};

import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#f5f2ed] text-gray-900 overflow-hidden scroll-smooth">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full bg-[#f5f2ed] shadow-md z-50">
        <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-8 py-3 md:py-4">
          {/* Brand / Name */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#0f4c5c] mb-2 md:mb-0">
            Dr. Maya Reynolds
          </h2>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center md:justify-end gap-4 md:gap-6 text-gray-800 font-medium">
            <a href="#About" className="hover:text-[#0f4c5c]">
              About
            </a>
            <a href="#Services" className="hover:text-[#0f4c5c]">
              Services
            </a>
            <a href="#Office" className="hover:text-[#0f4c5c]">
              Office
            </a>
            <a href="#FAQ" className="hover:text-[#0f4c5c]">
              FAQ
            </a>
          </nav>
        </div>
      </header>
      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 bg-gradient-to-br from-[#e6f2f1] to-[#f5f2ed] pt-24 gap-12">
        {/* Left Side - Image */}
        <div className="relative flex justify-center md:w-1/2">
          {/* Background Shape */}
          <div className="absolute -top-10 -left-10 w-72 h-72 bg-[#e6f2f1] rounded-full blur-2xl opacity-70"></div>

          {/* Hero Image */}
          <Image
            src="/images/therapy.jpg"
            alt="Calming therapy visual"
            width={600}
            height={1200}
            className="relative rounded-t-full rounded-b-lg shadow-lg object-cover"
          />
        </div>

        {/* Right Side - Content */}
        <div className="text-center md:text-left md:w-1/2 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Dr. Maya Reynolds – Therapy Services in New York
          </h1>

          <p className="mt-4 text-gray-700 max-w-xl">
            Specializing in anxiety, couples counseling, and mindfulness
            coaching for individuals and families.
          </p>

          <button
            className="mt-6 bg-[#0f4c5c] text-white px-8 py-4 rounded-full text-lg 
            hover:bg-[#0b3a45] hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Schedule Consultation
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slideUp">
            <h2 className="text-4xl font-bold mb-6 text-[#0f4c5c]">
              Meet Dr. Maya Reynolds
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              I’m a licensed clinical psychologist based in Santa Monica,
              specializing in anxiety, trauma, and burnout.
            </p>

            <p className="text-gray-700 leading-relaxed">
              My approach combines CBT, EMDR, mindfulness, and body-based
              techniques to help clients feel grounded and confident.
            </p>
          </div>

          <div className="relative rounded-2xl shadow-xl overflow-hidden animate-fadeIn min-h-[500px]">
            <Image
              src="/images/maya.jpg"
              alt="Dr. Maya Reynolds"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 px-6 bg-[#f0f7f6]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-14 text-[#0f4c5c]">
            Therapy Services
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Card */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              {/* Image */}
              <div className="mb-6">
                <Image
                  src="/images/panic.jpg"
                  alt="Anxiety & Panic"
                  width={300}
                  height={200}
                  className="rounded-lg mx-auto"
                />
              </div>

              {/* Heading */}

              <h3 className="text-2xl font-semibold mb-4">Anxiety & Panic</h3>
              <p className="text-gray-600 leading-relaxed">
                Learn practical tools to calm racing thoughts, manage worry, and
                regain emotional balance.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              {/* Image */}
              <div className="mb-6">
                <Image
                  src="/images/trauma.jpg"
                  alt="Anxiety & Panic"
                  width={300}
                  height={200}
                  className="rounded-lg mx-auto"
                />
              </div>
              {/* Heading */}
              <h3 className="text-2xl font-semibold mb-4">Trauma Recovery</h3>
              <p className="text-gray-600 leading-relaxed">
                Heal from past experiences using EMDR and trauma-informed
                therapy in a safe environment.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              {/* Image */}
              <div className="mb-6">
                <Image
                  src="/images/stress.jpg"
                  alt="Anxiety & Panic"
                  width={300}
                  height={200}
                  className="rounded-lg mx-auto"
                />
              </div>
              {/* Heading */}
              <h3 className="text-2xl font-semibold mb-4">Burnout & Stress</h3>
              <p className="text-gray-600 leading-relaxed">
                Reconnect with yourself and develop sustainable ways to manage
                pressure and perfectionism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICE */}
      <section className="py-28 px-8 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-slideUp space-y-8">
            <h1 className="text-5xl font-bold text-[#0f4c5c]">Our Office</h1>

            <p className="text-gray-700 leading-relaxed text-lg">
              Located in Santa Monica, our office offers a quiet, private, and
              calming space designed for emotional healing.
            </p>

            {/* Highlighted Quote */}
            <blockquote className="border-l-4 border-[#0f4c5c] pl-4 italic text-gray-600 text-lg">
              “A safe space where healing begins.”
            </blockquote>

            {/* Address with Icon */}
            <p className="flex items-center text-gray-700 text-lg">
              <span className="material-icons text-[#0f4c5c] mr-2">
                location_on
              </span>
              123th Street 45 W, Santa Monica, CA 90401
            </p>

            {/* Call-to-Action */}
            <button className="mt-6 bg-[#0f4c5c] text-white px-8 py-4 rounded-full hover:bg-[#0b3a45] transition-all duration-300 text-lg">
              Get Directions
            </button>
          </div>

          {/* Right Image Grid */}
          <div className="grid grid-cols-1 gap-8">
            <div className="relative h-[16rem] rounded-xl shadow-md overflow-hidden">
              <Image
                src="/images/office1.jpg"
                alt="Therapy Office"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[16rem] rounded-xl shadow-md overflow-hidden">
              <Image
                src="/images/office2.jpg"
                alt="Therapy Room"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ Section ===== */}
      <section className="py-12 space-y-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 pl-6 text-[#0f4c5c]">
          Frequently Asked Questions
        </h2>

        {/* FAQ Item */}
        <details className="group bg-gray-100 rounded-md p-4 transition-all duration-300">
          <summary className="flex items-center justify-between font-semibold cursor-pointer hover:text-[#0f4c5c]">
            <span className="flex items-center gap-2">
              {/* Consistent Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-[#0f4c5c]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-3 -3v6"
                />
              </svg>
              What types of therapy do you offer?
            </span>
            <span className="ml-2 text-[#0f4c5c] group-open:hidden">+</span>
            <span className="ml-2 text-[#0f4c5c] hidden group-open:inline">
              −
            </span>
          </summary>
          <p className="mt-2 text-gray-700">
            Dr. Maya Reynolds offers individual therapy for anxiety, couples
            counseling, and mindfulness coaching. All modalities are tailored to
            your unique needs.
          </p>
        </details>

        {/* FAQ Item */}
        <details className="group bg-gray-100 rounded-md p-4 transition-all duration-300">
          <summary className="flex items-center justify-between font-semibold cursor-pointer hover:text-[#0f4c5c]">
            <span className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-[#0f4c5c]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-3 -3v6"
                />
              </svg>
              Do you offer online sessions?
            </span>
            <span className="ml-2 text-[#0f4c5c] group-open:hidden">+</span>
            <span className="ml-2 text-[#0f4c5c] hidden group-open:inline">
              −
            </span>
          </summary>
          <p className="mt-2 text-gray-700">
            Yes, both in-person and online sessions are available, ensuring
            flexible access for clients in New York and beyond.
          </p>
        </details>

        {/* FAQ Item */}
        <details className="group bg-gray-100 rounded-md p-4 transition-all duration-300">
          <summary className="flex items-center justify-between font-semibold cursor-pointer hover:text-[#0f4c5c]">
            <span className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-[#0f4c5c]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-3 -3v6"
                />
              </svg>
              How can I book a session?
            </span>
            <span className="ml-2 text-[#0f4c5c] group-open:hidden">+</span>
            <span className="ml-2 text-[#0f4c5c] hidden group-open:inline">
              −
            </span>
          </summary>
          <p className="mt-2 text-gray-700">
            You can schedule an appointment directly through our website or
            contact Dr. Maya Reynolds via email or phone.
          </p>
        </details>

        {/* Call-to-Action */}
        <p className="text-center mt-12 text-xl md:text-2xl text-gray-800 font-semibold">
          Still have questions?{" "}
          <a
            href="#contact"
            className="text-[#0f4c5c] font-bold hover:underline hover:text-[#0b3a45] transition-colors duration-300"
          >
            Contact us
          </a>
        </p>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#0f4c5c] text-white text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Begin Your Healing Journey?
        </h2>

        <p className="text-lg mb-8 opacity-90">
          In-person and telehealth sessions available across California.
        </p>

        <button
          className="bg-white text-[#0f4c5c] px-8 py-4 rounded-full text-lg
        hover:scale-105 transition-all duration-300 font-semibold"
        >
          Contact Dr. Maya
        </button>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-[#0b3a45] text-white py-10 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Column 1: Branding */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Dr. Maya Reynolds</h3>
            <p className="text-gray-300">
              Licensed Clinical Psychologist • Santa Monica, CA
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="hover:underline">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:underline">
                  Services
                </a>
              </li>
              <li>
                <a href="#office" className="hover:underline">
                  Office
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:underline">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Contact</h4>
            <p className="text-gray-300">Email: info@drmaya.com</p>
            <p className="text-gray-300">Phone: (123) 456-7890</p>
            <p className="text-gray-300">
              123th Street 45 W, Santa Monica, CA 90401
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Dr. Maya Reynolds. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
