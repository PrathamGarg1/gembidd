'use client';
import { Metadata } from 'next'
import { AuroraBackground } from "@/components/custom/aurora-background"
import { SearchBar } from "@/components/custom/search-bar"
import { BidCard } from "@/components/custom/bid-card"
import { useState } from 'react'



// Client Component

export default function Home() {
  const [bids, setBids] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = async (query, topK) => {
    setLoading(true)
    setHasSearched(true)
    setError(null)
    setSearchQuery(query)
    
    try {
      // Show loading state with a slight delay for better UX
      const searchPromise = new Promise(resolve => setTimeout(resolve, 500));
      
      const [_, searchResponse] = await Promise.all([
        searchPromise,
        fetch('/api/search-bids', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, topK }),
        })
      ]);

      const result = await searchResponse.json()

      if (!searchResponse.ok) {
        throw new Error(result.error || 'Search failed')
      }

      // Track successful searches (can be used for analytics)
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'search', {
          search_term: query,
          result_count: result.data?.length || 0
        });
      }

      setBids(result.data || [])
    } catch (error) {
      console.error('Search failed:', error)
      setError(error.message)
      setBids([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <AuroraBackground className="min-h-screen h-auto">
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-8 min-h-screen">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              GEM Bidding Platform
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              AI-Powered Search for Government e-Marketplace Bids. Find the most relevant tenders with our advanced semantic search technology.
            </p>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Developed by IITians for precise and efficient bid searching
            </p>
          </div>

          <div className="mb-16">
            <SearchBar 
              onSearch={handleSearch} 
              loading={loading}
              placeholder="Search for bids (e.g., medical supplies, construction, IT services)"
              className="mb-8"
            />
            {hasSearched && !loading && searchQuery && (
              <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                Showing results for: <span className="font-medium text-gray-700 dark:text-gray-200">&quot;{searchQuery}&quot;</span>
              </div>
            )}
          </div>

          {loading && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto"></div>
              <p className="text-lg text-gray-600 dark:text-gray-300 mt-4">Searching for bids...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-8 mb-8">
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mx-auto max-w-md">
                <p className="font-semibold">Search Error</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          )}

          {hasSearched && !loading && (
            <div className="space-y-6">
              {bids.length > 0 ? (
                <>
                  <div className="text-center">
                    <h2 className="text-2xl font-semibold mb-2">Search Results</h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Found {bids.length} matching {bids.length === 1 ? 'bid' : 'bids'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {bids.map((bid, index) => (
                      <BidCard 
                        key={`${bid.bid_id}-${index}`}
                        bid={bid}
                        index={index}
                        searchQuery={searchQuery}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <div className="max-w-md mx-auto">
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                      No bids found for <span className="font-semibold">{searchQuery}</span>.
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 mb-6">
                      Try these search tips:
                    </p>
                    <ul className="text-left max-w-xs mx-auto space-y-2 text-gray-600 dark:text-gray-300">
                      <li className="flex items-center">
                        <span className="mr-2">•</span>
                        <span>Use more general keywords</span>
                      </li>
                      <li className="flex items-center">
                        <span className="mr-2">•</span>
                        <span>Check your spelling</span>
                      </li>
                      <li className="flex items-center">
                        <span className="mr-2">•</span>
                        <span>Try different combinations</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </AuroraBackground>
    </div>
  )
}
