"use client"

import { scrapeAndStoreProduct } from '@/lib/actions';
import { FormEvent, useState } from 'react'

const isValidAmazonProductURL = (url: string) => {
  try {
    const parsedURL = new URL(url);
    const hostname = parsedURL.hostname;

    if(
      hostname.includes('amazon.com') || 
      hostname.includes ('amazon.') || 
      hostname.endsWith('amazon')
    ) {
      return true;
    }
  } catch (error) {
    return false;
  }

  return false;
}

const Searchbar = () => {
  const [searchPrompt, setSearchPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showScrollPopup, setShowScrollPopup] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isValidLink = isValidAmazonProductURL(searchPrompt);

    if(!isValidLink) return alert('Please provide a valid Amazon link')

    try {
      setIsLoading(true);

      // Scrape the product page
      const product = await scrapeAndStoreProduct(searchPrompt);
      
      // Clear the input
      setSearchPrompt('');
      
      // Show popup to tell user to scroll down
      setShowScrollPopup(true);
      setTimeout(() => setShowScrollPopup(false), 3500);
    } catch (error) {
      console.error('Failed to track product:', error);
      alert('Could not track this product right now. Please check the link and try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {showScrollPopup && (
        <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 bg-blue-500 text-white px-6 py-3 rounded-xl shadow-lg text-lg font-semibold animate-fade-in">
          Product tracked! Scroll down to see your tracked products.
        </div>
      )}
      <form 
        className="flex flex-wrap gap-4 mt-12" 
        onSubmit={handleSubmit}
      >
        <input 
          type="text"
          value={searchPrompt}
          onChange={(e) => setSearchPrompt(e.target.value)}
          placeholder="Enter product link"
          className="searchbar-input"
        />

        <button 
          type="submit" 
          className="searchbar-btn"
          disabled={searchPrompt === ''}
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>
    </>
  )
}

export default Searchbar