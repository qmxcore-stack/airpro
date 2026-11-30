/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header, Hero } from "./components/Hero";
import { Trust } from "./components/Trust";
import { ServicesInfo } from "./components/ServicesInfo";
import { Pricing } from "./components/Pricing";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-900 text-center">
      <Header />
      <main className="text-center">
        <Hero />
        <Trust />
        <ServicesInfo />
        <Pricing />
        <Contact />
      </main>
    </div>
  );
}
