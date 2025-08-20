import React from "react";
import { Helmet } from "react-helmet-async";
import EmailSignup from "../components/EmailSignup";
import QuickLinks from "../components/QuickLinks";
import WeeklyDigest from "../components/WeeklyDigest";
import YouTubeShortsSection from "../components/YouTubeShortsSection";
import Layout from "../components/Layout";
import AdUnit from "../components/AdUnit";

const sampleDigest = {
  startDate: new Date(2024, 2, 10),
  endDate: new Date(2024, 2, 16),
  introduction:
    "This week's digest covers major breakthroughs in energy technology, new policy developments, and innovative solutions that could reshape the industry.",
  newsItems: [
    {
      headline: "New Catalyst Doubles Production Efficiency",
      url: "#",
      summary:
        "Researchers have developed a novel catalyst that significantly improves the efficiency of clean energy production.",
      whyItMatters:
        "This breakthrough could substantially reduce production costs, making clean energy more competitive with traditional sources.",
      tags: ["Research", "Innovation", "Technology"],
    },
    {
      headline: "EU Announces €3B Clean Energy Infrastructure Fund",
      url: "#",
      summary:
        "The European Union has unveiled a major funding initiative to develop clean energy infrastructure across member states.",
      whyItMatters:
        "This investment signals strong governmental support for energy transition and could accelerate industry growth.",
      tags: ["Policy", "Infrastructure", "Europe"],
    },
    {
      headline: "Revolutionary Storage Solution Unveiled",
      url: "#",
      summary:
        "A startup has developed a new energy storage technology that increases capacity while reducing costs.",
      whyItMatters:
        "Improved storage solutions are crucial for widespread renewable energy adoption in transportation and industry.",
      tags: ["Storage", "Technology", "Startup"],
    },
  ],
};

export default function Home() {
  return (
    <>
      <Helmet>
        <title>TheCurrentSource - Plugged Into Energy News</title>
        <meta
          name="description"
          content="Stay ahead with TheCurrentSource - Your trusted source for energy news and analysis. Get expert insights, market intelligence, and comprehensive coverage of the energy sector."
        />
        <meta
          name="keywords"
          content="energy news, renewable energy, energy analysis, energy markets, clean energy, energy insights"
        />
        <link rel="canonical" href="https://thecurrentsource.net/home" />

        {/* Open Graph */}
        <meta property="og:title" content="TheCurrentSource - Plugged Into Energy News" />
        <meta
          property="og:description"
          content="Stay ahead with TheCurrentSource - Your trusted source for energy news and analysis."
        />
        <meta property="og:url" content="https://thecurrentsource.net/home" />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:title" content="TheCurrentSource - Plugged Into Energy News" />
        <meta
          name="twitter:description"
          content="Stay ahead with TheCurrentSource - Your trusted source for energy news and analysis."
        />
      </Helmet>

      <Layout>
        <div className="space-y-8">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-electric-50 to-white py-16 rounded-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                The Current<span className="text-electric">Source</span>
              </h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Powering informed decisions with comprehensive energy news, market analysis, and industry insights.
              </p>
            </div>
          </section>

          {/* Quick Links */}
          <QuickLinks />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Weekly Digest */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Latest Weekly Digest</h2>
                <WeeklyDigest {...sampleDigest} />
              </div>

              {/* YouTube Shorts Section */}
              <div className="mt-12">
                <YouTubeShortsSection />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">The Pulse of Energy Innovation</h2>
                <p className="text-gray-600 leading-relaxed">
                  Your weekly source for the latest developments in energy technology, featuring curated news,
                  expert analysis, and industry insights.
                </p>
              </div>

              {/* Ad */}
              <AdUnit />

              {/* Newsletter Signup */}
              <EmailSignup />
            </aside>
          </div>
        </div>
      </Layout>
    </>
  );
}