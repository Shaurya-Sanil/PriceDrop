# 🚀 PriceDrop - Smart Amazon Price Tracker

Track Amazon product prices effortlessly and get instant email alerts when prices drop, items come back in stock, or discounts exceed 40%. Save money on every purchase with intelligent price monitoring.

![PriceDrop Demo](pricedrop.updates.vercel.app)

## ✨ Features

- **🔍 Smart Product Tracking**: Paste any Amazon product link and start tracking instantly
- **📧 Email Notifications**: Get alerts for price drops, stock changes, and major discounts
- **💰 Price History**: View historical price data and trends
- **🔎 Product Search**: Search through your tracked products easily
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **⚡ Real-time Updates**: Automatic price monitoring with Puppeteer
- **🎯 Smart Alerts**: Configurable notification thresholds (40% discount alerts)
- **❤️ Community Features**: Like the website and see what others are tracking

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, MongoDB
- **Web Scraping**: Puppeteer (Chrome automation)
- **Email Service**: Nodemailer with Gmail
- **Database**: MongoDB with Mongoose ODM
- **Deployment**: Vercel (recommended)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB database
- Gmail account (for email notifications)

### Installation

1. **Clone the repository**

   ```bash
   git clone
   cd pricedrop
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Copy `env.example` to `.env.local` and fill in your values:

   ```bash
   cp env.example .env.local
   ```

   Then edit `.env.local` with your actual credentials:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   EMAIL_PASSWORD=your_gmail_app_password
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 How to Use

### 1. Add a Product to Track

- Paste any Amazon product URL in the search bar
- Click "Search" to start tracking
- The product will be added to your tracking list

### 2. Monitor Prices

- View all tracked products on the homepage
- Search through your products using the search bar
- Click on any product to see detailed price history

### 3. Get Email Alerts

- Enter your email when prompted
- Receive notifications for:
  - Price drops
  - Items back in stock
  - Discounts over 40%

## 🔧 Configuration

### Email Notifications

Configure email settings in `lib/nodemailer/index.ts`:

- Update Gmail credentials
- Modify notification thresholds
- Customize email templates

### Price Monitoring

Adjust scraping settings in `lib/scraper/index.ts`:

- Change monitoring frequency
- Update selectors for different Amazon regions
- Modify price extraction logic

## 📁 Project Structure

```
pricedrop/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── products/          # Product pages
│   └── layout.tsx         # Root layout
├── components/            # React components
├── lib/                   # Utility functions
│   ├── actions/          # Server actions
│   ├── models/           # MongoDB models
│   ├── scraper/          # Web scraping logic
│   └── nodemailer/       # Email service
├── public/               # Static assets
└── types/                # TypeScript types
```

## 🙏 Acknowledgments

- Built by [Shaurya Sanil](https://shauryasanil.vercel.app)
- Inspired by the need to save money on online shopping
- Powered by Next.js and the amazing open-source community
- Project by JSMastery

## 📞 Support

- **Website**: pricedrop.updates.vercel.app
- **Email**: sanilshaurya06@gmail.com

---

⭐ **Star this repository if you found it helpful!**
