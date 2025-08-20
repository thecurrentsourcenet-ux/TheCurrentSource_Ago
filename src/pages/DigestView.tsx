import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { ArrowLeft, Loader2, Clock, ExternalLink } from 'lucide-react';
import SocialShare from '../components/SocialShare';
import EmailSignup from '../components/EmailSignup';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Article } from '../types';

// --- simple, no-deps linkifier ---
function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Basic matcher for http/https URLs; trims trailing punctuation.
const urlRegex = /\bhttps?:\/\/[^\s<>"')]+[^\s<>"'),.?!]/g;

function linkifyAndPreserve(text: string) {
  // Split by double newlines to identify paragraphs
  const paragraphs = text.split('\n\n').filter(p => p.trim());
  
  return paragraphs.map(paragraph => {
    // Process each paragraph
    const safe = escapeHtml(paragraph.trim());
    const linkified = safe.replace(urlRegex, (url) => {
      const href = url.startsWith("http") ? url : `https://${url}`;
      return `<a href="${href}" target="_blank" rel="noopener noreferrer nofollow">${url}</a>`;
    });
    // Replace single newlines with <br/> within paragraphs
    const withBreaks = linkified.replace(/\n/g, "<br/>");
    // Return processed content without wrapping in paragraph tags
    return withBreaks;
  }).join('<br/><br/>');
}

// Format multi-section articles with emoji headers
const formatMultiSectionArticle = (content: string) => {
  const sectionEmojis = ['🔋', '⚖️', '🏛️', '☀️', '🔄', '🏥', '⚡'];
  
  // Split content into lines and process them
  const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  const sections = [];
  let currentSection = null;
  
  for (const line of lines) {
    // Check if line starts with a section emoji
    const startsWithSectionEmoji = sectionEmojis.some(emoji => line.startsWith(emoji));
    
    // Clean the line by removing only leading section emoji and whitespace
    const cleanLine = startsWithSectionEmoji 
      ? line.replace(/^[🔋⚖️🏛️☀️🔄🏥⚡]\s*/, '').trim()
      : line.trim();
    
    // Skip empty lines after cleaning
    if (!cleanLine) continue;
    
    // Check if this line looks like a section header (starts with capital letter, reasonable length)
    const isLikelyHeader = startsWithSectionEmoji && /^[A-Z][^.]*[A-Za-z]$/.test(cleanLine) && cleanLine.length < 100;
    
    if (isLikelyHeader && !cleanLine.includes('Smart Grid Snapshot') && !cleanLine.includes('latest innovations')) {
      // Save previous section if exists
      if (currentSection) {
        sections.push(currentSection);
      }
      // Start new section
      currentSection = {
        title: cleanLine,
        content: []
      };
    } else if (currentSection) {
      // Add content to current section
      currentSection.content.push(cleanLine);
    } else if (line.includes('Smart Grid Snapshot') || line.includes('latest innovations')) {
      // This is intro content - we'll handle it separately
      continue;
    }
  }
  
  // Don't forget the last section
  if (currentSection) {
    sections.push(currentSection);
  }
  
  return sections.map((section, index) => {
    return (
      <div key={index} className="mb-10">
        <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
          {section.title}
        </h3>
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 border-l-4 border-electric">
          <p
            className="text-gray-700 leading-relaxed text-lg"
            dangerouslySetInnerHTML={{
              __html: linkifyAndPreserve(section.content.join('\n\n'))
            }}
          />
        </div>
      </div>
    );
  });
};

// Format regular articles as clean paragraphs
const formatRegularArticle = (content: string) => {
  const paragraphs = content.split('\n\n').filter(p => p.trim());
  
  return paragraphs.map((paragraph, index) => (
    <div key={index} className="mb-6">
      <p
        className="text-gray-700 leading-relaxed text-lg"
        dangerouslySetInnerHTML={{ __html: linkifyAndPreserve(paragraph.trim()) }}
      />
    </div>
  ));
};

export default function DigestView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('DigestView: Article ID from params:', id);
    
    if (!id) {
      console.log('DigestView: No article ID provided');
      setError('No article ID provided');
      setLoading(false);
      return;
    }

    fetchArticle();
  }, [id]);

  const fetchArticle = async () => {
    console.log('DigestView: Starting fetchArticle');
    console.log('DigestView: Supabase configured:', isSupabaseConfigured());
    console.log('DigestView: Supabase client null:', !supabase);
    
    if (!isSupabaseConfigured() || !supabase) {
      console.log('DigestView: Using sample data - Supabase not configured');
      // Fallback regular article when Supabase is not configured (tests formatRegularArticle)
      const sampleArticle: Article = {
        id: id || 'sample',
        title: 'Sample: Revolutionary Energy Storage Breakthrough (Sample - Supabase Not Configured)',
        content: `Scientists at leading research institutions have announced a groundbreaking advancement in energy storage technology that could fundamentally change how we store and use renewable energy. The new battery design combines advanced materials science with innovative engineering to achieve unprecedented energy density, faster charging times, and longer lifespan compared to current lithium-ion technologies.

Laboratory tests have demonstrated energy densities up to 300% higher than conventional batteries, with charging times reduced to minutes rather than hours. The technology uses sustainable materials and manufacturing processes, addressing both performance and environmental concerns.

Commercial applications are expected within the next three to five years, with potential impacts across electric vehicles, grid storage, and portable electronics. The breakthrough represents a significant step forward in making renewable energy more practical and accessible for widespread adoption.`,
        summary: 'Scientists have developed a new battery technology that could revolutionize energy storage with 300% higher energy density and faster charging times.',
        source_url: '#',
        image_url: 'https://images.unsplash.com/photo-1564281616392-43272c85a74e?auto=format&fit=crop&q=80',
        category: 'technology',
        region: 'global',
        published_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        ai_summary: null,
        source_name: 'Sample Source',
        author: 'Dr. Sample Author',
        read_time: 5,
        likes_count: 0,
        views_count: 0,
        is_premium: false,
        tags: ['Technology', 'Storage', 'Innovation', 'Research']
      };
      
      setArticle(sampleArticle);
      console.log('DigestView: Sample article content length:', sampleArticle.content.length);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      console.log('DigestView: Querying Supabase for article ID:', id);
      
      const { data, error: fetchError } = await supabase
        .from('articles')
        .select('*')
        .eq('id', id)
        .single();

      console.log('DigestView: Supabase query result - data:', data);
      console.log('DigestView: Supabase query result - error:', fetchError);

      if (fetchError) throw fetchError;
      
      setArticle(data);
      console.log('DigestView: Article content length from database:', data?.content?.length || 0);
      setError(null);
    } catch (err) {
      console.error('Error fetching article:', err);
      
      // Check if the error is due to missing table
      const errorMessage = err instanceof Error ? err.message : String(err);
      
      if (errorMessage.includes('relation "public.articles" does not exist') || errorMessage.includes('42P01')) {
        console.log('DigestView: Articles table does not exist');
        setError('MISSING_TABLE');
        
        // Fallback multi-section article when table doesn't exist (tests formatMultiSectionArticle)
        const sampleArticle: Article = {
          id: id || 'sample',
          title: 'Sample: Smart Grid Snapshot - July 2025 (Sample - Missing Table)',
          content: `🔋 Hydrogen Storage Simulation Advances Microgrid Design
A new open-source simulation tool is bringing green hydrogen into the spotlight for remote microgrid systems. Published on ScienceDirect, the model tracks both electrical and thermal energy flows, enabling researchers and engineers to design regenerative hydrogen-powered microgrids with greater accuracy.

⚖️ Energy Equity in Microgrid Planning
A recent study has applied Benders decomposition to optimize community microgrid planning with a focus on energy equity. The framework demonstrated improved outcomes for underserved populations, including better energy access, affordability, and resilience.

🏛️ Oregon Sets National Benchmark with Microgrid Legislation
Oregon has passed what is being called the most ambitious microgrid policy framework in the United States. The legislation simplifies the process for deploying community-based microgrids and supports grid resilience through local energy generation and storage.

☀️ Business Parks Go Solar with Smart Microgrids
The ESS Group has completed a new solar PV and battery storage project at Evegate Business Park. This commercial microgrid system reduces energy costs and boosts reliability for local businesses.`,
          summary: 'Sample multi-section article demonstrating smart grid developments including hydrogen storage, energy equity, legislation, and solar projects.',
          source_url: '#',
          image_url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80',
          category: 'technology',
          region: 'global',
          published_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ai_summary: null,
          source_name: 'Sample Source',
          author: 'Sample Author',
          read_time: 5,
          likes_count: 0,
          views_count: 0,
          is_premium: false,
          tags: ['Smart Grid', 'Microgrids', 'Technology', 'Sample']
        };
        
        setArticle(sampleArticle);
        console.log('DigestView: Sample multi-section article content length:', sampleArticle.content.length);
      } else if (errorMessage.includes('PGRST116')) {
        console.log('DigestView: Article not found (PGRST116)');
        setError('ARTICLE_NOT_FOUND');
      } else {
        console.log('DigestView: Generic fetch error:', errorMessage);
        setError(`FETCH_ERROR: ${errorMessage}`);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-electric mx-auto mb-4" />
          <p className="text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    const getErrorContent = () => {
      switch (error) {
        case 'MISSING_TABLE':
          return {
            title: 'Database Table Missing',
            message: 'The articles table does not exist in your Supabase database.',
            advice: 'Run the Supabase migrations to create the articles table: supabase db push'
          };
        case 'ARTICLE_NOT_FOUND':
          return {
            title: 'Article Not Found',
            message: `No article found with ID: ${id}`,
            advice: 'Try a different article ID or check if the article exists in your database.'
          };
        default:
          if (error?.startsWith('FETCH_ERROR:')) {
            return {
              title: 'Database Error',
              message: error.replace('FETCH_ERROR: ', ''),
              advice: 'Check your Supabase configuration and database connection.'
            };
          }
          return {
            title: 'Article Not Available',
            message: error || "The article you're looking for doesn't exist.",
            advice: 'Check your .env file for correct Supabase configuration.'
          };
      }
    };

    const errorContent = getErrorContent();

    return (
      <div className="max-w-4xl mx-auto py-12 text-center">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-8 mx-auto"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Timeline
        </button>
        
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-amber-800 mb-4">
            {errorContent.title}
          </h1>
          <p className="text-amber-700 mb-4">
            {errorContent.message}
          </p>
          <div className="bg-amber-100 rounded-lg p-4">
            <p className="text-sm text-amber-800 font-medium mb-2">💡 How to fix this:</p>
            <p className="text-sm text-amber-700">{errorContent.advice}</p>
          </div>
        </div>
        
        <div className="text-sm text-gray-500 space-y-1">
          <p>Debug Info:</p>
          <p>Article ID: {id}</p>
          <p>Supabase Configured: {isSupabaseConfigured() ? 'Yes' : 'No'}</p>
          <p>Error Type: {error || 'Unknown'}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{article.title} - TheCurrentSource</title>
        <meta name="description" content={article.summary} />
        <meta name="keywords" content={article.tags?.join(', ') || 'energy news'} />
        <link rel="canonical" href={`https://thecurrentsource.net/digest/${article.id}`} />
        
        {/* Open Graph */}
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.summary} />
        <meta property="og:url" content={`https://thecurrentsource.net/digest/${article.id}`} />
        <meta property="og:type" content="article" />
        {article.image_url && <meta property="og:image" content={article.image_url} />}
        
        {/* Twitter */}
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.summary} />
        {article.image_url && <meta name="twitter:image" content={article.image_url} />}
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            "headline": article.title,
            "description": article.summary,
            "datePublished": article.published_at,
            "dateModified": article.updated_at,
            "author": {
              "@type": article.author ? "Person" : "Organization",
              "name": article.author || "TheCurrentSource"
            },
            "publisher": {
              "@type": "Organization",
              "name": "TheCurrentSource"
            },
            "url": `https://thecurrentsource.net/digest/${article.id}`,
            "image": article.image_url,
            "keywords": article.tags?.join(', ')
          })}
        </script>
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-8 hover:translate-x-1 transition-transform"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Timeline
        </button>

        <article itemScope itemType="https://schema.org/NewsArticle">
          {article.image_url && (
            <div className="mb-8">
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full h-64 object-cover rounded-lg shadow-sm"
                itemProp="image"
              />
            </div>
          )}
          
          <header className="mb-8">
            <time 
              className="text-sm text-electric font-medium"
              dateTime={article.published_at}
              itemProp="datePublished"
            >
              {format(new Date(article.published_at), 'MMMM d, yyyy')}
            </time>
            <h1 className="text-3xl font-bold text-gray-800 mt-2 mb-4" itemProp="headline">
              {article.title}
            </h1>
            
            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {article.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-electric-50 text-electric-700"
                    itemProp="keywords"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
            
            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
              {article.source_name && (
                <span itemProp="publisher" itemScope itemType="https://schema.org/Organization">
                  <span itemProp="name">Source: {article.source_name}</span>
                </span>
              )}
              {article.author && (
                <span itemProp="author" itemScope itemType="https://schema.org/Person">
                  <span itemProp="name">By {article.author}</span>
                </span>
              )}
              {article.read_time && (
                <span className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {article.read_time} min read
                </span>
              )}
            </div>
            
            <SocialShare
              url={window.location.href}
              title={article.title}
              description={article.summary}
            />
          </header>

          <div className="prose prose-lg max-w-none mb-8" itemProp="articleBody">
            {(() => {
              const content = article.content;
              
              // Handle different article formats uniformly
              if (content.includes('🔋') || content.includes('⚖️') || content.includes('🏛️')) {
                // This is a multi-section article (like Smart Grid Snapshot)
                return formatMultiSectionArticle(content);
              } else {
                // This is a regular article - format as clean paragraphs
                return formatRegularArticle(content);
              }
            })()}
          </div>

          {article.source_url && article.source_url !== '#' && (
            <div className="flex flex-wrap gap-2 mb-4">
              <a
                href={article.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-electric text-white rounded-lg hover:bg-electric-600 transition-colors"
                itemProp="url"
              >
                Read Original Article
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </div>
          )}
          
          <meta itemProp="dateModified" content={article.updated_at} />
        </article>

        <EmailSignup />
      </div>
    </>
  );
}