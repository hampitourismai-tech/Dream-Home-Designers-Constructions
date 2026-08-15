/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { Stats } from './components/Stats';
import { FAQ } from './components/FAQ';
import { FreeSiteVisit } from './components/FreeSiteVisit';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';
import { MobileBottomBar } from './components/MobileBottomBar';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-blue text-white flex flex-col font-sans pb-[68px] md:pb-0">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Projects />
        <Process />
        <Stats />
        <Testimonials />
        <FAQ />
        <FreeSiteVisit />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
      <MobileBottomBar />
    </div>
  );
}
