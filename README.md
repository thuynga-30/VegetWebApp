# GREENFARMER – FULL STACK AGRICULTURAL E-COMMERCE MOBILE APPLICATION

## 1. Introduction

GreenFarmer is a full-stack agricultural e-commerce application developed to connect farmers, sellers, and consumers through a digital platform.

The application provides an online marketplace where users can explore agricultural products, place orders, make payments, and trace product origins through QR codes.

GreenFarmer also integrates Google Gemini AI to provide intelligent product recommendations and Socket.IO to support real-time data synchronization.

The system consists of a mobile frontend developed with React Native and Expo, and a backend developed with NestJS, TypeORM, and MySQL.

## 2. Features

### 2.1. User Management
- User registration and login.
- JWT-based authentication and authorization.
- Support for three user roles: Admin, Seller, and Buyer.
- Manage user account information.
- Secure password hashing using Bcrypt.

### 2.2. Buyer Features
- Browse and search for agricultural products.
- Filter products by category, farm, location, and trust level.
- View detailed product information.
- Scan QR codes to trace product origins and production information.
- Add products to the shopping cart.
- Place and manage orders.
- Make payments using Cash on Delivery (COD) or VNPay.
- Track order status.

### 2.3. Seller Features
- Manage farm information.
- Create and manage agricultural products.
- Manage production batches.
- Record cultivation activities and production logs.
- Submit farm and production information for administrative approval.
- Manage customer orders and update order status.

### 2.4. Admin Features
- Manage user accounts.
- Manage product categories.
- Review and approve or reject farm information.
- Review and approve or reject production batches.
- Manage and monitor system data.

### 2.5. AI Chatbot and Product Recommendations
- Integrate Google Gemini AI as an intelligent chatbot.
- Answer questions related to agricultural products and food preparation.
- Analyze user messages to identify relevant ingredients and search terms.
- Search for matching products directly from the MySQL database.
- Display relevant product recommendations alongside AI responses.

### 2.6. Real-time Data Synchronization
- Integrate Socket.IO for real-time communication.
- Receive updates when relevant application data changes.
- Synchronize information related to orders, shopping carts, product stock, approvals, and farms.
- Automatically refresh relevant data without requiring users to manually reload the application.

### 2.7. Payment Integration
- Support Cash on Delivery (COD).
- Integrate the VNPay payment gateway.
- Generate payment URLs for orders.
- Verify VNPay transaction signatures.
- Update payment status after receiving valid payment results.

## 3. Technology Stack

### 3.1. Frontend Libraries
- React Native
- Expo SDK 58
- React 19
- TypeScript
- Expo Router
- Axios
- React Native Async Storage
- Socket.IO Client
- Expo Camera
- Expo Image Picker
- React Native SVG
- React Native QR Code SVG
- Lucide React Native

### 3.2. Backend Libraries
- Node.js
- NestJS
- TypeScript
- TypeORM
- MySQL
- JWT Authentication
- Bcrypt
- Socket.IO
- Google Gemini API
- Cloudinary
- Multer

### 3.3. Payment Gateway
- VNPay

## 4. Testing Instructions

To test the application:

### 4.1. For Android Users
1. Install Expo Go on your Android smartphone.
2. Make sure your smartphone and development computer are connected to the same Wi-Fi network.
3. Start the backend server.
4. Start the frontend development server.
5. Scan the QR code displayed in the terminal or browser using Expo Go.
6. Open the GreenFarmer application.
<p align="center">
  <img src="./assets/android.png" alt="GreenFarmer QR Code" width="250"/>
</p>

## 5. Backend Setup

### 5.1. Requirements

Make sure the following software is installed:

- Node.js
- npm
- MySQL Server
- MySQL Workbench (optional)

### 5.2. Database Setup

1. Start MySQL Server.
2. Open MySQL Workbench or another MySQL management tool.
3. Create a database for GreenFarmer.
4. Import the project's database SQL file, if provided.
5. Configure the database connection in the backend `.env` file.

**Important:** The backend uses TypeORM with `synchronize: false`. The database schema must be prepared before starting the backend.

### 5.3. Environment Variables

Create a `.env` file in the backend directory and configure the following variables:

```env
# Server
PORT=3000

# MySQL Database
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_DATABASE=your_database_name

# JWT Authentication
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.8-flash

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# VNPay
VNP_TMN_CODE=your_vnpay_terminal_code
VNP_HASH_SECRET=your_vnpay_hash_secret
VNP_URL=your_vnpay_payment_url
VNP_RETURN_URL=your_vnpay_return_url
VNP_API_URL=your_vnpay_api_url
```

**Notes:**
- Replace the example values with your actual configuration.
- Obtain the Gemini API key from Google AI Studio.
- Configure Cloudinary credentials to enable image uploads.
- Configure VNPay credentials according to your VNPay account and testing environment.
- Keep all API keys, passwords, and sensitive credentials private.
- Do not commit the real `.env` file to a public GitHub repository.

### 5.4. Install Backend Dependencies

Navigate to the backend directory:

```bash
cd Vegetweb
npm install
```

### 5.5. Start the Backend

Run the following command:

```bash
npm run start:dev
```

The backend server will run at:

```text
http://localhost:3000
```

## 6. Frontend Setup

### 6.1. Requirements
- Node.js
- npm
- Expo Go installed on an Android or iOS device

### 6.2. Configure API Connection

Create a `.env` file in the frontend directory.

Configure the API connection as follows:

```env
EXPO_PUBLIC_API_PORT=3000

# Native Android / iOS
EXPO_PUBLIC_API_URL_NATIVE=http://YOUR_COMPUTER_IPV4:3000

# Web
EXPO_PUBLIC_API_URL_WEB=http://YOUR_COMPUTER_IPV4:3000
```

Replace `YOUR_COMPUTER_IPV4` with the IPv4 address of the computer running the backend.

To find the IPv4 address, open Command Prompt or PowerShell and run:

```bash
ipconfig
```

**Important:**
- Use the computer's IPv4 address instead of `localhost` when testing on a physical mobile device.
- Make sure the mobile device and computer are connected to the same Wi-Fi network.
- Ensure that the backend server is running and accessible.
- If the frontend uses HTTPS, the API endpoint must also support HTTPS or use an appropriate HTTPS proxy to avoid mixed-content restrictions.

### 6.3. Install Frontend Dependencies

Navigate to the frontend directory:

```bash
cd VegetWebApp
npm install
```

### 6.4. Start the Frontend

Start the Expo development server:

```bash
npx expo start
```

To clear the Metro cache and start using a LAN connection:

```bash
npx expo start --clear --lan
```

Other available commands:

```bash
npm run android
npm run ios
npm run web
npm run typecheck
```

### 6.5. Testing on Mobile Devices

After starting the frontend:

1. Wait for the Expo development server to display the QR code.
2. Open Expo Go on your mobile device.
3. Scan the QR code.
4. Wait for the application to load.
5. Log in using an available account to access the corresponding user features.

## 7. API and Real-time Communication

The backend provides RESTful APIs for the following modules:

- Authentication and user management.
- Products and categories.
- Farms and production batches.
- Cultivation logs and approvals.
- Shopping carts and orders.
- Payment processing.
- Image uploads.
- AI chatbot.

GreenFarmer uses Socket.IO for real-time communication.

The communication process works as follows:

1. The frontend establishes a Socket.IO connection with the backend.
2. The user's JWT token is used to authenticate the connection.
3. The backend verifies the token and places the user into the appropriate user and role rooms.
4. When a successful API request changes relevant data, the backend determines the corresponding real-time event.
5. The backend emits a `data:changed` event to the appropriate rooms.
6. The frontend receives the event and refreshes the relevant data.

The main real-time topics include:

- `orders`
- `cart`
- `stock`
- `approvals`
- `farms`

## 8. AI Integration

GreenFarmer integrates Google Gemini AI through the backend.

The AI chatbot processing flow:

1. The user sends a message through the frontend.
2. The frontend sends the message to the backend API.
3. The backend sends the request to Google Gemini AI.
4. Gemini analyzes the message and generates a response, including relevant ingredients and search terms.
5. The backend uses these terms to search for matching products in the MySQL database.
6. The frontend displays the AI response and relevant product recommendations.

Product recommendations are retrieved from the actual application database. Gemini does not directly create product records, prices, or product IDs.

## 9. User Manual

### 9.1. Backend

1. Install Node.js and MySQL Server.
2. Create the GreenFarmer database.
3. Configure the database username and password.
4. Configure the backend `.env` file.
5. Install backend dependencies using `npm install`.
6. Start the backend using `npm run start:dev`.
7. Verify that the backend is running on port `3000`.

### 9.2. Frontend

1. Install Node.js and Expo Go.
2. Configure the frontend `.env` file with the correct backend IPv4 address.
3. Install frontend dependencies using `npm install`.
4. Start the application using `npx expo start --clear --lan`.
5. Scan the QR code using Expo Go.
6. Log in to the application.
7. Use the application according to the assigned role: Buyer, Seller, or Admin.


**GreenFarmer – Connecting Farmers and Consumers Through Technology.**