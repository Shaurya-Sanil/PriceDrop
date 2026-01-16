"use server"

import { revalidatePath } from "next/cache";
import Product from "../models/product.model";
import { connectToDB } from "../mongoose";
import { scrapeAmazonProduct } from "../scraper";
import { getAveragePrice, getHighestPrice, getLowestPrice } from "../utils";
import { User, Product as ProductType } from "@/types";
import { generateEmailBody, sendEmail } from "../nodemailer";

export async function scrapeAndStoreProduct(productUrl: string) {
  if (!productUrl) return;

  try {
    await connectToDB();

    const scrapedProduct = await scrapeAmazonProduct(productUrl);

    if (!scrapedProduct) return;

    let product = scrapedProduct;

    const existingProduct = await Product.findOne({ url: scrapedProduct.url });

    if (existingProduct) {
      const updatedPriceHistory: any = [
        ...existingProduct.priceHistory,
        { price: scrapedProduct.currentPrice }
      ]

      product = {
        ...scrapedProduct,
        priceHistory: updatedPriceHistory,
        lowestPrice: getLowestPrice(updatedPriceHistory),
        highestPrice: getHighestPrice(updatedPriceHistory),
        averagePrice: getAveragePrice(updatedPriceHistory),
      }
    }

    const newProduct = await Product.findOneAndUpdate(
      { url: scrapedProduct.url },
      product,
      { upsert: true, new: true }
    );

    revalidatePath(`/products/${newProduct._id}`);
  } catch (error: any) {
    throw new Error(`Failed to create/update product: ${error.message}`)
  }
}

export async function getProductById(productId: string): Promise<ProductType | null> {
  try {
    await connectToDB();

    const product = await Product.findOne({ _id: productId });

    if (!product) return null;

    return product;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function getAllProducts(): Promise<ProductType[]> {
  try {
    await connectToDB();

    const products = await Product.find();

    return products || [];
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getSimilarProducts(productId: string): Promise<ProductType[]> {
  try {
    await connectToDB();

    const currentProduct = await Product.findById(productId);

    if (!currentProduct) return [];

    const similarProducts = await Product.find({
      _id: { $ne: productId },
    }).limit(3);

    return similarProducts || [];
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function addUserEmailToProduct(productId: string, userEmail: string) {
  try {
    const product = await Product.findById(productId);

    if (!product) {
      console.log('Product not found');
      return;
    }

    const userExists = product.users.some((user: User) => user.email === userEmail);

    if (!userExists) {
      product.users.push({ email: userEmail });

      await product.save();

      const productInfo = {
        title: product.title,
        url: product.url,
      };

      try {
        const emailContent = await generateEmailBody(productInfo, "WELCOME");
        await sendEmail(emailContent, [userEmail]);
        console.log('Welcome email sent successfully to:', userEmail);
      } catch (emailError) {
        console.log('Failed to send welcome email:', emailError);
        // Don't throw here - we still want to save the user even if email fails
      }
    } else {
      console.log('User already exists for this product');
    }
  } catch (error) {
    console.log('Error in addUserEmailToProduct:', error);
    throw error;
  }
}