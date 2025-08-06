"use server"

import axios from 'axios';
import * as cheerio from 'cheerio';
import { extractCurrency, extractDescription, extractPrice } from '../utils';

// --- Puppeteer-based scraper ---
import puppeteer from 'puppeteer';

export async function scrapeAmazonProduct(url: string) {
  if (!url) return;
  let browser;
  try {
    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'domcontentloaded' });

    // Wait for product title to load
    await page.waitForSelector('#productTitle');

    // Scrape data using Puppeteer page.evaluate
    const data = await page.evaluate(() => {
      const extractText = (selector: string) => {
        const el = document.querySelector(selector);
        return el ? el.textContent?.trim() : '';
      };
      const extractAttr = (selector: string, attr: string) => {
        const el = document.querySelector(selector);
        return el ? el.getAttribute(attr) : '';
      };
      const extractBullets = (selector: string) => {
        const el = document.querySelector(selector);
        if (!el) return '';
        return Array.from(el.querySelectorAll('li')).map(li => li.textContent?.trim() || '').filter(Boolean).join('\n');
      };
      const extractExpander = (selector: string) => {
        const el = document.querySelector(selector);
        return el ? el.textContent?.trim() : '';
      };
      // Images
      let images = extractAttr('#imgBlkFront', 'data-a-dynamic-image') || extractAttr('#landingImage', 'data-a-dynamic-image') || '{}';
      let imageUrls: string[] = [];
      try {
        imageUrls = Object.keys(JSON.parse(images));
      } catch {}
      // Prices
      const priceSelectors = [
        '.priceToPay span.a-price-whole',
        '.a.size.base.a-color-price',
        '.a-button-selected .a-color-base',
      ];
      let currentPrice = '';
      for (const sel of priceSelectors) {
        const val = extractText(sel);
        if (val) { currentPrice = val; break; }
      }
      const origPriceSelectors = [
        '#priceblock_ourprice',
        '.a-price.a-text-price span.a-offscreen',
        '#listPrice',
        '#priceblock_dealprice',
        '.a-size-base.a-color-price',
      ];
      let originalPrice = '';
      for (const sel of origPriceSelectors) {
        const val = extractText(sel);
        if (val) { originalPrice = val; break; }
      }
      // Currency
      const currency = extractText('.a-price-symbol') || '$';
      // Discount
      const discountRate = extractText('.savingsPercentage')?.replace(/[-%]/g, "") || '';
      // Out of stock
      const outOfStock = extractText('#availability span')?.toLowerCase() === 'currently unavailable';
      // Description
      let description = extractText('#productDescription');
      if (!description) {
        description = extractBullets('#feature-bullets');
      }
      if (!description) {
        description = extractExpander('.a-expander-content');
      }
      // Title
      const title = extractText('#productTitle');
      return {
        url: window.location.href,
        currency,
        image: (imageUrls?.length ?? 0) > 0 ? imageUrls[0] : '',
        title,
        currentPrice: Number(currentPrice.replace(/[^\d.]/g, '')) || Number(originalPrice.replace(/[^\d.]/g, '')),
        originalPrice: Number(originalPrice.replace(/[^\d.]/g, '')) || Number(currentPrice.replace(/[^\d.]/g, '')),
        priceHistory: [],
        discountRate: Number(discountRate),
        category: 'category',
        reviewsCount: 100,
        stars: 4.5,
        isOutOfStock: outOfStock,
        description,
        lowestPrice: Number(currentPrice.replace(/[^\d.]/g, '')) || Number(originalPrice.replace(/[^\d.]/g, '')),
        highestPrice: Number(originalPrice.replace(/[^\d.]/g, '')) || Number(currentPrice.replace(/[^\d.]/g, '')),
        averagePrice: Number(currentPrice.replace(/[^\d.]/g, '')) || Number(originalPrice.replace(/[^\d.]/g, '')),
      };
    });
    return data;
  } catch (error) {
    console.log(error);
  } finally {
    if (browser) await browser.close();
  }
}

// --- End Puppeteer-based scraper ---