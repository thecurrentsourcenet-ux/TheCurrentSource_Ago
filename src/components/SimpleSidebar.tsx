import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Clock, Globe, ChevronRight } from 'lucide-react';

export default function SimpleSidebar() {
  return (
    <div className="space-y-6">
      {/* What We Do Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          What We Do
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          TheCurrentSource gathers energy news from multiple sources and organizes it into one comprehensive weekly digest. Save time by getting all your energy information in one place.
        </p>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Globe className="h-5 w-5 text-electric mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-gray-800 text-sm">Comprehensive Coverage</h4>
              <p className="text-gray-600 text-xs">Monitor energy news from multiple sources across all sectors</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-electric mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-gray-800 text-sm">Weekly Digest</h4>
              <p className="text-gray-600 text-xs">Regular updates delivered to your inbox, saving research time</p>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="bg-gradient-to-br from-electric-50 to-teal-50 rounded-lg border border-electric-100 p-6">
        <div className="text-center">
          <Mail className="h-8 w-8 text-electric mx-auto mb-3" />
          <h3 className="font-semibold text-gray-800 mb-2">
            Stay Informed
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Get our free weekly digest
          </p>
          <Link
            to="/pricing"
            className="inline-flex items-center justify-center gap-2 w-full bg-electric text-white px-4 py-3 rounded-lg hover:bg-electric-600 transition-colors text-sm font-medium group"
          >
            <Mail className="h-4 w-4" />
            <span>Subscribe to Newsletter</span>
            <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Quick Links
        </h3>
        <div className="space-y-3">
          <Link 
            to="/category/technical/production"
            className="block text-gray-600 hover:text-electric transition-colors text-sm"
          >
            Technical Guides
          </Link>
          <Link 
            to="/category/legislation/us"
            className="block text-gray-600 hover:text-electric transition-colors text-sm"
          >
            US Energy Policy
          </Link>
          <Link 
            to="/about"
            className="block text-gray-600 hover:text-electric transition-colors text-sm"
          >
            About Us
          </Link>
        </div>
      </div>
    </div>
  );
}