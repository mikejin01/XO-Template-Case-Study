/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CaseStudyTemplate from './components/CaseStudyTemplate';
import { mockCaseStudy } from './data/mockCaseStudy';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <CaseStudyTemplate data={mockCaseStudy} />
      </main>
      <Footer />
    </div>
  );
}
