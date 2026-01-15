import HeroCarousel from "@/components/HeroCarousel"
import Searchbar from "@/components/Searchbar"
import Image from "next/image"
import { getAllProducts } from "@/lib/actions"
import ProductCard from "@/components/ProductCard"
import TrackedProductsSearch from "@/components/TrackedProductsSearch"

const Home = async () => {
  const allProducts = await getAllProducts() || [];
  const plainProducts = allProducts.map(product => JSON.parse(JSON.stringify(product)));

  return (
    <>
      <section className="px-6 md:px-20 py-24">
        <div className="flex max-xl:flex-col gap-16">
          <div className="flex flex-col justify-center">
            <p className="small-text">
              Smart Shopping Starts Here:
              <Image
                src="/assets/icons/arrow-right.svg"
                alt="arrow-right"
                width={16}
                height={16}
              />
            </p>

            <h1 className="head-text">
              Never miss a
              <span className="text-primary"> PriceDrop</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Paste any Amazon product link and PriceDrop will track its price for you. Get instant email alerts when prices drop, items come back in stock, or discounts exceed 40%. Save money on every purchase.
            </p>

            <div className="mt-8">
              <Searchbar />
            </div>
          </div>

          <HeroCarousel />
        </div>
      </section>

      <section className="trending-section" id="tracked-products">
        <h2 className="section-text">Currently Tracking Products</h2>

        <TrackedProductsSearch products={plainProducts} />
      </section>
    </>
  )
}

export default Home
