"use client"
import { useState, useEffect, useRef } from "react"
import { Search, Loader2, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const SearchBar = ({ onSearch, loading, placeholder, className, onSuggestionClick }) => {
  const [query, setQuery] = useState("")
  const [resultCount, setResultCount] = useState(10)
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const searchRef = useRef(null)

  const popularSearches = [
    "Medical equipment tenders",
    "Construction materials latest bids",
    "IT services government contracts",
    "Office supplies procurement"
  ]

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim(), resultCount)
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion)
    onSearch(suggestion, resultCount)
    setShowSuggestions(false)
  }

  const handleInputFocus = () => {
    setShowSuggestions(true)
  }
  return (
    <div className="w-full max-w-4xl mx-auto relative" ref={searchRef}>
      <form onSubmit={handleSubmit} className={cn("relative w-full", className)}>
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <div className="relative flex flex-col md:flex-row items-stretch bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="relative flex-1 flex items-center">
              <div className="absolute left-3 text-blue-500">
                <Search className="w-5 h-5" />
              </div>
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={handleInputFocus}
                placeholder={placeholder || "Search for bids (e.g., medical supplies, construction, IT services)"}
                className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent pl-10 pr-4 py-6 text-lg"
                disabled={loading}
              />
            </div>
            
            <div className="flex items-center border-t md:border-t-0 md:border-l border-gray-200 dark:border-gray-700">
              <label htmlFor="resultCount" className="px-3 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                Results:
              </label>
              <select
                id="resultCount"
                value={resultCount}
                onChange={(e) => setResultCount(Number(e.target.value))}
                className="bg-transparent border-0 py-2 pr-8 pl-2 text-sm focus:ring-0 focus:outline-none"
                disabled={loading}
              >
                {[5, 10, 20, 50, 100].map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </div>
            
            <Button
              type="submit"
              size="lg"
              disabled={loading || !query.trim()}
              className="rounded-none md:rounded-r-md m-0 min-w-[120px] h-14 md:h-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
            >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Searching...
            </>
          ) : (
            <>
              <Search className="w-5 h-5 mr-2" />
              Find Bids
            </>
          )}
        </Button>
          </div>
        </div>
      </form>

      {/* AI Search Suggestions */}
      {showSuggestions && (
        <div className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700">
          <div className="p-3 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <Sparkles className="w-4 h-4 mr-2 text-blue-500" />
              <span>AI-Powered Suggestions</span>
            </div>
          </div>
          <div className="py-1">
            {popularSearches.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left px-4 py-2.5 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
 