import { NextResponse } from "next/server";

import { getLowestPrice, getHighestPrice, getAveragePrice, getEmailNotifType } from "@/lib/utils";
import { connectToDB } from "@/lib/mongoose";
import ProductModel from "@/lib/models/product.model";
import { scrapeAmazonProduct } from "@/lib/scraper";
import { generateEmailBody, sendEmail } from "@/lib/nodemailer";
import { Product } from "@/types";

export const maxDuration = 300; // This function can run for a maximum of 300 seconds
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    console.log('🔄 Starting cron job...');
    await connectToDB();

    const products = await ProductModel.find({});

    if (!products || products.length === 0) {
      console.log('❌ No products found in database');
      return NextResponse.json({
        message: "No products to process",
        data: []
      });
    }

    console.log(`📦 Found ${products.length} products to process`);

    // ======================== 1 SCRAPE LATEST PRODUCT DETAILS & UPDATE DB
    const updatedProducts = await Promise.all(
      products.map(async (currentProduct: Product) => {
        try {
          console.log(`🔍 Scraping product: ${currentProduct.title}`);

          // Scrape product
          const scrapedProduct = await scrapeAmazonProduct(currentProduct.url);

          if (!scrapedProduct) {
            console.log(`❌ Failed to scrape product: ${currentProduct.title}`);
            return null;
          }

          const updatedPriceHistory = [
            ...currentProduct.priceHistory,
            {
              price: scrapedProduct.currentPrice,
            },
          ];

          const product: Product = {
            ...scrapedProduct,
            title: scrapedProduct.title || currentProduct.title,
            description: scrapedProduct.description || currentProduct.description,
            priceHistory: updatedPriceHistory,
            lowestPrice: getLowestPrice(updatedPriceHistory),
            highestPrice: getHighestPrice(updatedPriceHistory),
            averagePrice: getAveragePrice(updatedPriceHistory),
          };

          // Update Products in DB
          const updatedProduct = await ProductModel.findOneAndUpdate(
            {
              url: product.url,
            },
            product,
            { new: true } // Return the updated document
          );

          if (!updatedProduct) {
            console.log(`❌ Failed to update product: ${currentProduct.title}`);
            return null;
          }

          // ======================== 2 CHECK EACH PRODUCT'S STATUS & SEND EMAIL ACCORDINGLY
          const scrapedProductWithDefaults: Product = {
            ...scrapedProduct,
            title: scrapedProduct.title || currentProduct.title,
            description: scrapedProduct.description || currentProduct.description,
            priceHistory: [],
            lowestPrice: scrapedProduct.currentPrice,
            highestPrice: scrapedProduct.currentPrice,
            averagePrice: scrapedProduct.currentPrice,
            isOutOfStock: scrapedProduct.isOutOfStock || false
          };

          const emailNotifType = getEmailNotifType(
            scrapedProductWithDefaults,
            currentProduct
          );

          console.log(`📧 Email notification type for ${currentProduct.title}: ${emailNotifType}`);

          if (emailNotifType && updatedProduct.users && updatedProduct.users.length > 0) {
            const productInfo = {
              title: updatedProduct.title,
              url: updatedProduct.url,
            };

            // Construct emailContent
            const emailContent = await generateEmailBody(productInfo, emailNotifType);

            // Get array of user emails
            const userEmails = updatedProduct.users.map((user: any) => user.email);

            console.log(`📬 Sending ${emailNotifType} email to ${userEmails.length} users for ${currentProduct.title}`);

            // Send email notification
            await sendEmail(emailContent, userEmails);

            console.log(`✅ Email sent successfully for ${currentProduct.title}`);
          } else {
            console.log(`ℹ️ No email sent for ${currentProduct.title} - No notification type or no users`);
          }

          return updatedProduct;
        } catch (error) {
          console.log(`❌ Error processing product ${currentProduct.title}:`, error);
          return null;
        }
      })
    );

    const successfulUpdates = updatedProducts.filter((p: Product | null): p is Product => p !== null);

    console.log(`✅ Cron job completed. Successfully processed ${successfulUpdates.length}/${products.length} products`);

    return NextResponse.json({
      message: "Cron job completed successfully",
      data: successfulUpdates,
    });
  } catch (error: any) {
    console.log('❌ Cron job failed:', error);
    return NextResponse.json({
      error: `Failed to process products: ${error.message}`
    }, { status: 500 });
  }
}
