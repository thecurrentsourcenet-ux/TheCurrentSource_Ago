import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Loader2, Filter, X } from 'lucide-react';
import NewsCard from '../components/NewsCard';
import EmailSignup from '../components/EmailSignup';
import IntelligentNavigationBot from '../components/IntelligentNavigationBot';
import YouTubeShortsSection from '../components/YouTubeShortsSection';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Article, NewsArticle } from '../types';
import { articleToNewsArticle } from '../types';

import CategoryNav from '../components/CategoryNav';

export default function Timeline() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const fetchCategories = async () => {
    if (!isSupabaseConfigured() || !supabase) {
      // Fallback categories when Supabase is not configured
      setCategories(['technology', 'markets', 'policy', 'wind', 'solar']);
      return;
    }

    try {
      const { data, error: fetchError } = await supabase
        .from('articles')
        .select('category')
        .order('category');

      if (fetchError) throw fetchError;

      // Extract unique categories
      const uniqueCategories = [...new Set(data?.map(item => item.category) || [])];
      setCategories(uniqueCategories);
    } catch (err) {
      console.error('Error fetching categories:', err);
      // Fallback categories on error
      setCategories(['technology', 'markets', 'policy', 'wind', 'solar']);
    }
  };

  const fetchArticles = async () => {
    if (!isSupabaseConfigured() || !supabase) {
      // Fallback to sample data when Supabase is not configured
      const sampleData: NewsArticle[] = [
        {
          id: 'sample-1',
          date: '2024-12-15T10:00:00Z',
          title: 'Sample: Revolutionary Energy Storage Breakthrough',
          description: 'Scientists have developed a new battery technology that could revolutionize energy storage.',
          imageUrl: 'https://images.unsplash.com/photo-1564281616392-43272c85a74e?auto=format&fit=crop&q=80',
          category: 'technology',
          source: 'Sample Source',
          url: '#',
          readTime: 5,
          tags: ['Technology', 'Storage', 'Innovation']
        },
        {
          id: 'sample-2',
          date: '2024-12-10T10:00:00Z',
          title: 'Sample: Global Renewable Energy Investment Reaches Record High',
          description: 'Investment in renewable energy projects has reached unprecedented levels this year.',
          imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80',
          category: 'markets',
          source: 'Sample Source',
          url: '#',
          readTime: 7,
          tags: ['Investment', 'Renewable', 'Global']
        }
      ];
      
      setArticles(sampleData);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const { data, error: fetchError } = await supabase
        .from('articles')
        .select('*')
        .order('published_at', { ascending: false });

      if (fetchError) throw fetchError;

      const timelineEntries = (data || []).map(articleToNewsArticle);
      setArticles(timelineEntries);
      setError(null);
      
    } catch (err) {
      console.error('Error fetching articles:', err);
      setError(`Failed to load articles: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchArticles();
    
    // Handle anchor scrolling when navigating from other pages
    const handleAnchorScroll = () => {
      const hash = window.location.hash;
      if (hash === '#newsletter') {
        setTimeout(() => {
          const newsletterElement = document.getElementById('newsletter');
          if (newsletterElement) {
            newsletterElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 500); // Small delay to ensure page is fully loaded
      }
    };
    
    handleAnchorScroll();
  }, []);

  // Filter articles based on selected category
  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const clearFilter = () => {
    setSelectedCategory('all');
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "TheCurrentSource Energy News Timeline",
    "description": "Latest energy news and developments from around the world",
    "url": "https://thecurrentsource.net/"
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-electric mx-auto mb-4" />
          <p className="text-gray-600">Loading energy news...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Energy News Timeline - TheCurrentSource</title>
        <meta name="description" content="Stay updated with the latest energy news and developments from around the world. Comprehensive coverage of renewable energy, policy updates, and market insights." />
        <meta name="keywords" content="energy news, renewable energy, energy timeline, energy updates, clean energy news, energy policy, energy markets" />
        <link rel="canonical" href="https://thecurrentsource.net/" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <nav aria-label="Category navigation">
            <CategoryNav />
          </nav>
          <div className="mt-8">
            <EmailSignup />
          </div>
        </aside>
        <main className="lg:col-span-3">
          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Filter className="h-5 w-5 text-electric" />
              <h3 className="text-lg font-semibold text-gray-800">Filter by Category</h3>
              {selectedCategory !== 'all' && (
                <button
                  onClick={clearFilter}
                  className="flex items-center gap-1 text-sm text-gray-600 hover:text-electric transition-colors"
                >
                  <X className="h-4 w-4" />
                  Clear filter
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleCategoryChange('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-electric text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Categories ({articles.length})
              </button>
              {categories.map((category) => {
                const categoryCount = articles.filter(article => article.category === category).length;
                return (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize ${
                      selectedCategory === category
                        ? 'bg-electric text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category} ({categoryCount})
                  </button>
                );
              })}
            </div>
          </div>

          {error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center mb-8">
              <p className="text-red-600">{error}</p>
              <button
                onClick={() => fetchArticles()}
                className="mt-2 text-red-700 hover:text-red-900 underline"
              >
                Try again
              </button>
            </div>
          ) : filteredArticles.length === 0 && !loading ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                {selectedCategory === 'all' ? 'No articles found' : `No articles found in "${selectedCategory}" category`}
              </h2>
              <p className="text-gray-500">
                {selectedCategory === 'all' ? 'No articles available' : 'Try selecting a different category or clear the filter'}
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              <section className="animate-fadeIn">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                  {selectedCategory === 'all' ? 'Latest News' : `Latest ${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} News`}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {filteredArticles.slice(0, 3).map((entry) => (
                    <div key={entry.id} className="transform hover:scale-[1.02] transition-transform duration-300">
                      <NewsCard article={entry} />
                    </div>
                  ))}
                </div>
              </section>

              {/* YouTube Shorts Section - positioned after Latest News */}
              <section className="animate-fadeIn">
                <YouTubeShortsSection />
              </section>

              {filteredArticles.length > 3 && (
                <section className="animate-fadeIn">
                  <h2 className="text-2xl font-bold mb-6 text-gray-800">
                    {selectedCategory === 'all' ? 'All Articles' : `More ${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Articles`}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredArticles.slice(3).map((entry) => (
                      <div key={entry.id} className="transform hover:scale-[1.02] transition-transform duration-300">
                        <NewsCard article={entry} />
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </main>
      </div>

      <IntelligentNavigationBot />
    </>
  );
}