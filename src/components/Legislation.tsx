import React, { useEffect, useState } from 'react';
import { Scale, BookOpen, ChevronRight } from 'lucide-react';
import { countries } from '../data/categories';

interface LegislationProps {
  countryId?: string;
}

export default function Legislation({ countryId }: LegislationProps) {
  const [activeSection, setActiveSection] = useState<string | null>(countryId || null);

  useEffect(() => {
    if (countryId) {
      setActiveSection(countryId);
      const element = document.getElementById(countryId);
      if (element) {
        const offset = element.offsetTop - 100;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    }
  }, [countryId]);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Sources Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-sm border border-blue-100 p-8 mb-12">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="h-8 w-8 text-blue-600" />
          <h2 className="text-2xl font-semibold text-gray-800">Information Sources</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-gray-800 mb-3">European Union</h3>
            <p className="text-gray-600 mb-4">Clean Hydrogen Partnership Observatory</p>
            <a 
              href="https://observatory.clean-hydrogen.europa.eu"
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 group"
            >
              View Report
              <ChevronRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-gray-800 mb-3">International Energy Agency</h3>
            <p className="text-gray-600 mb-4">Global Hydrogen Review</p>
            <a 
              href="https://www.iea.org/reports/global-hydrogen-review-2023"
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 group"
            >
              Read Review
              <ChevronRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-gray-800 mb-3">Renewable Energy Institute</h3>
            <p className="text-gray-600 mb-4">Global Policy Analysis</p>
            <a 
              href="https://www.renewable-ei.org"
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 group"
            >
              View Analysis
              <ChevronRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Quick Navigation if no country is selected */}
      {!countryId && (
        <nav className="mb-8 sticky top-0 bg-white z-10 border-b border-gray-100 py-4">
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {countries.map((country) => (
              <button
                key={country.id}
                onClick={() => {
                  const element = document.getElementById(country.id);
                  if (element) {
                    const offset = element.offsetTop - 100;
                    window.scrollTo({ top: offset, behavior: 'smooth' });
                    setActiveSection(country.id);
                  }
                }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all
                  ${activeSection === country.id 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'hover:bg-gray-100'}`}
              >
                <Scale className="h-4 w-4" />
                <span>{country.name}</span>
              </button>
            ))}
          </div>
        </nav>
      )}

      <div className="space-y-16">
        {(!countryId || countryId === 'eu') && (
          <section id="eu" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Scale className="h-6 w-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">European Union</h2>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">FuelEU Maritime Regulation</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Key Targets</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li>2% reduction in carbon intensity by 2025</li>
                      <li>80% reduction by 2050</li>
                      <li>2% sub-quota for Renewable Fuels of Non-Biological Origin (RFNBOs) by 2034</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Sustainable Aviation Fuels (SAF)</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Progressive Targets</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li>6% SAF share by 2030</li>
                      <li>70% SAF share by 2050</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Included Fuels</h4>
                    <p className="text-gray-600">Biofuels, hydrogen, and synthetic fuels</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Renewable Energy Directive III (RED III)</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Focus Areas</h4>
                    <p className="text-gray-600">Enhanced standards for low-carbon hydrogen production and cross-sector implementation</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {(!countryId || countryId === 'jp') && (
          <section id="jp" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Scale className="h-6 w-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Japan</h2>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Hydrogen Society Promotion Act</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Emission Standards</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li>70% reduction compared to gray hydrogen and ammonia</li>
                      <li>Well-to-Gate emissions scope for hydrogen and ammonia</li>
                      <li>Full supply chain coverage for synthetic fuels</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Price Gap Support System</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Support Duration</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li>15-year initial support period</li>
                      <li>Possible 10-year extension</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Concerns</h4>
                    <p className="text-gray-600">Potential limitations on cost reduction incentives and market entry barriers</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {(!countryId || countryId === 'us') && (
          <section id="us" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Scale className="h-6 w-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">United States</h2>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Tax Incentive System</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Progressive Incentives</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li>$0.60/kg-H2 for emissions of 0.45 kg-CO2e/kg-H2</li>
                      <li>$0.12/kg-H2 for emissions of 4.0 kg-CO2e/kg-H2</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Legislation</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Major Initiatives</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li>Inflation Reduction Act</li>
                      <li>Bipartisan Infrastructure Law</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Focus Areas</h4>
                    <p className="text-gray-600">Economic growth, energy security, and clean energy technology deployment</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {(!countryId || countryId === 'de') && (
          <section id="de" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Scale className="h-6 w-6 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Germany</h2>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Production Standards</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Key Requirements</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li>Near-zero CO2 emissions from production</li>
                      <li>Mandatory guarantee of origin</li>
                      <li>Focus on renewable electricity usage</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Support Mechanisms</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Contract for Difference (CfD)</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li>Competitive bidding system</li>
                      <li>Price gap minimization mechanism</li>
                      <li>Focus on long-term subsidy reduction</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Policies</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Strategic Initiatives</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600">
                      <li>National Hydrogen Strategy</li>
                      <li>Power-to-X (PtX) Transport Initiative</li>
                      <li>PtL Roadmap</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}