import { NextResponse } from 'next/server'
import { searchBids } from './searchBids'

export async function POST(request) {
  try {
    const { query,topK } = await request.json()
    
    console.log("requested for ",topK)


    if (!query) {
      return NextResponse.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      )
    }

    const res = await searchBids(query,topK)
    const results = res["answer"] || []

    return NextResponse.json({ 
      success: true,
      data: results,
      count: results.length 
    })
    
  } catch (error) {
    console.error('Search API Error:', error)
    return NextResponse.json(
      { error: 'Failed to search bids', details: error.message },
      { status: 500 }
    )
  }
}

// Optional: Handle GET requests for testing
export async function GET() {
  return NextResponse.json({ 
    message: 'Use POST method with query parameter',
    example: { query: 'medical supplies' }
  })
}
