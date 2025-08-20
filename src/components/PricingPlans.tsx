import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Mail, Zap, Clock, BookOpen, Globe, ChevronRight } from 'lucide-react';

export default function PricingPlans() {
  return (
    <>
      <Helmet>
        <title>Subscribe to Newsletter - TheCurrentSource</title>
        <meta name="description" content="Subscribe to TheCurrentSource weekly newsletter for comprehensive energy news from all sectors. Free, organized, and delivered to your inbox." />
        <meta name="keywords" content="energy newsletter, subscribe, weekly digest, energy news, renewable energy updates" />
        <link rel="canonical" href="https://thecurrentsource.net/pricing" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Subscribe to Newsletter - TheCurrentSource" />
        <meta property="og:description" content="Get weekly energy news from all sectors delivered to your inbox. Free forever." />
        <meta property="og:url" content="https://thecurrentsource.net/pricing" />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:title" content="Subscribe to Newsletter - TheCurrentSource" />
        <meta name="twitter:description" content="Get weekly energy news from all sectors delivered to your inbox. Free forever." />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-electric-100 p-4 rounded-full">
              <Mail className="h-12 w-12 text-electric" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Subscribe to Our Newsletter
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay informed with comprehensive energy news from all sectors, 
            organized and delivered weekly to your inbox.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Benefits Section */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-electric-100 p-3 rounded-lg flex-shrink-0">
                  <Clock className="h-6 w-6 text-electric" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Weekly Digest</h3>
                  <p className="text-gray-600">
                    Get the week's most important energy news delivered to your inbox
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-electric-100 p-3 rounded-lg flex-shrink-0">
                  <Globe className="h-6 w-6 text-electric" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Comprehensive Coverage</h3>
                  <p className="text-gray-600">
                    News from all energy sectors organized in one easy-to-read format
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-electric-100 p-3 rounded-lg flex-shrink-0">
                  <Zap className="h-6 w-6 text-electric" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Always Free</h3>
                  <p className="text-gray-600">
                    No cost, no hidden fees - just valuable energy information
                  </p>
                </div>
              </div>
            </div>

            {/* What You'll Get */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-electric" />
                What You'll Get:
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Latest developments in renewable energy</li>
                <li>• Policy updates and regulatory changes</li>
                <li>• Market insights and investment news</li>
                <li>• Technology breakthroughs and innovations</li>
                <li>• Industry analysis from trusted sources</li>
                <li>• Regional energy developments worldwide</li>
              </ul>
            </div>
          </div>

          {/* Subscription Form */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
            <div id="mc_embed_shell">
              <div id="mc_embed_signup">
                <form 
                  action="https://gmail.us22.list-manage.com/subscribe/post?u=a655408a1d3c6b2169d9ee551&id=0cc545a8de&f_id=00bbc2e1f0" 
                  method="post" 
                  id="mc-embedded-subscribe-form" 
                  name="mc-embedded-subscribe-form" 
                  className="validate space-y-6" 
                  target="_self" 
                  noValidate=""
                >
                  <div id="mc_embed_signup_scroll" className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">Start Your Subscription</h3>
                      <p className="text-gray-600 mb-4">
                        <span className="text-electric">*</span> indicates required field
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="mce-EMAIL" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address <span className="text-electric">*</span>
                        </label>
                        <input 
                          type="email" 
                          name="EMAIL" 
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric focus:border-electric text-lg" 
                          id="mce-EMAIL" 
                          required="" 
                          defaultValue="" 
                          placeholder="Enter your email address"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="mce-FNAME" className="block text-sm font-medium text-gray-700 mb-2">
                            First Name
                          </label>
                          <input 
                            type="text" 
                            name="FNAME" 
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric focus:border-electric" 
                            id="mce-FNAME" 
                            defaultValue="" 
                            placeholder="First name"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="mce-LNAME" className="block text-sm font-medium text-gray-700 mb-2">
                            Last Name
                          </label>
                          <input 
                            type="text" 
                            name="LNAME" 
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric focus:border-electric" 
                            id="mce-LNAME" 
                            defaultValue="" 
                            placeholder="Last name"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div id="mce-responses" className="clear foot">
                      <div className="response" id="mce-error-response" style={{display: 'none'}}></div>
                      <div className="response" id="mce-success-response" style={{display: 'none'}}></div>
                    </div>
                    
                    <div aria-hidden="true" style={{position: 'absolute', left: '-5000px'}}>
                      {/* real people should not fill this in and expect good things - do not remove this or risk form bot signups */}
                      <input type="text" name="b_a655408a1d3c6b2169d9ee551_0cc545a8de" tabIndex="-1" defaultValue="" />
                    </div>
                    
                    <div className="pt-4">
                      <button
                        type="submit"
                        name="subscribe"
                        id="mc-embedded-subscribe"
                        className="w-full bg-electric text-white px-8 py-4 rounded-lg hover:bg-electric-600 transition-colors font-semibold text-lg flex items-center justify-center gap-3"
                      >
                        <Mail className="h-5 w-5" />
                        Subscribe to Newsletter
                        <ChevronRight className="h-5 w-5" />
                      </button>
                      
                      <div className="mt-6 text-center">
                        <p className="text-sm text-gray-500 mb-3">Powered by</p>
                        <a 
                          href="http://eepurl.com/jj1wbI" 
                          title="Mailchimp - email marketing made easy and fun"
                          className="inline-block opacity-60 hover:opacity-80 transition-opacity"
                        >
                          <img 
                            className="mx-auto" 
                            src="https://digitalasset.intuit.com/render/content/dam/intuit/mc-fe/en_us/images/intuit-mc-rewards-text-dark.svg" 
                            alt="Intuit Mailchimp" 
                            style={{width: '200px', height: '36px'}} 
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Why Choose TheCurrentSource?</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
              <div>
                <strong className="text-gray-800">Comprehensive</strong><br />
                We monitor 100+ sources across all energy sectors
              </div>
              <div>
                <strong className="text-gray-800">Organized</strong><br />
                Information categorized and easy to navigate
              </div>
              <div>
                <strong className="text-gray-800">Reliable</strong><br />
                Consistent weekly delivery, no spam
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}