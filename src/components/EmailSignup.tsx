import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Clock, BookOpen, ChevronRight, Mail } from 'lucide-react';

export default function EmailSignup() {
  return (
    <div id="newsletter" className="bg-gradient-to-br from-electric-50 to-teal-50 rounded-lg p-6 border border-electric-100" data-email-signup>
      <div className="flex items-center gap-3 mb-4">
        <Mail className="h-6 w-6 text-electric" />
        <h3 className="text-xl font-semibold text-gray-800">
          Subscribe to Our Newsletter
        </h3>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-start gap-3">
          <Clock className="h-5 w-5 text-electric mt-0.5" />
          <div>
            <h4 className="font-medium text-gray-800">Weekly Digest</h4>
            <p className="text-gray-600 text-sm">Get the week's most important energy news delivered to your inbox</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <BookOpen className="h-5 w-5 text-electric mt-0.5" />
          <div>
            <h4 className="font-medium text-gray-800">Comprehensive Coverage</h4>
            <p className="text-gray-600 text-sm">News from all energy sectors organized in one easy-to-read format</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Zap className="h-5 w-5 text-electric mt-0.5" />
          <div>
            <h4 className="font-medium text-gray-800">Always Free</h4>
            <p className="text-gray-600 text-sm">No cost, no hidden fees - just valuable energy information</p>
          </div>
        </div>
      </div>
      
      <div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div id="mc_embed_shell">
            <div id="mc_embed_signup">
              <form 
                action="https://gmail.us22.list-manage.com/subscribe/post?u=a655408a1d3c6b2169d9ee551&id=0cc545a8de&f_id=00bbc2e1f0" 
                method="post" 
                id="mc-embedded-subscribe-form" 
                name="mc-embedded-subscribe-form" 
                className="validate space-y-4" 
                target="_self" 
                noValidate=""
              >
                <div id="mc_embed_signup_scroll" className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Subscribe to Newsletter</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      <span className="text-electric">*</span> indicates required
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="mce-EMAIL" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address <span className="text-electric">*</span>
                      </label>
                      <input 
                        type="email" 
                        name="EMAIL" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric focus:border-electric" 
                        id="mce-EMAIL" 
                        required="" 
                        defaultValue="" 
                        placeholder="your@email.com"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="mce-FNAME" className="block text-sm font-medium text-gray-700 mb-1">
                          First Name
                        </label>
                        <input 
                          type="text" 
                          name="FNAME" 
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric focus:border-electric" 
                          id="mce-FNAME" 
                          defaultValue="" 
                          placeholder="John"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="mce-LNAME" className="block text-sm font-medium text-gray-700 mb-1">
                          Last Name
                        </label>
                        <input 
                          type="text" 
                          name="LNAME" 
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric focus:border-electric" 
                          id="mce-LNAME" 
                          defaultValue="" 
                          placeholder="Doe"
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
                  
                  <div className="pt-2">
                    <button
                      type="submit"
                      name="subscribe"
                      id="mc-embedded-subscribe"
                      className="w-full bg-electric text-white px-6 py-3 rounded-lg hover:bg-electric-600 transition-colors font-medium flex items-center justify-center gap-2"
                    >
                      <Mail className="h-4 w-4" />
                      Subscribe to Newsletter
                    </button>
                    
                    <div className="mt-4 text-center">
                      <a 
                        href="http://eepurl.com/jj1wbI" 
                        title="Mailchimp - email marketing made easy and fun"
                        className="inline-block opacity-60 hover:opacity-80 transition-opacity"
                      >
                        <img 
                          className="mx-auto" 
                          src="https://digitalasset.intuit.com/render/content/dam/intuit/mc-fe/en_us/images/intuit-mc-rewards-text-dark.svg" 
                          alt="Intuit Mailchimp" 
                          style={{width: '180px', height: '32px'}} 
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
    </div>
  );
}