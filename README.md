# Cervello

> A full-stack travel and hospitality platform for discovering and booking hotels, dining experiences, and wellness sessions.

## Overview

Cervello is a web-based travel and hospitality platform designed to bring multiple premium experiences into a single booking journey.

Users can explore hotels, browse available rooms and amenities, make hotel reservations, discover restaurants and reserve dining experiences, and book wellness or spa sessions.

The application is built using Node.js and Express with EJS for server-side rendering and MongoDB for persistent data storage.

---

## Key Features

### Hotel Discovery

* Browse hotel experiences
* View detailed hotel information
* Explore hotel image galleries
* View amenities and property features
* Browse available room types
* View room capacity, bed type, pricing, and amenities
* View hotel ratings and reviews
* Access hotel policies and additional property information

### Hotel Booking

Users can complete a hotel reservation by:

* Selecting a hotel
* Choosing a room type
* Selecting check-in and check-out dates
* Selecting a bed option
* Providing guest details
* Reviewing pricing information

The application stores booking records including:

* Hotel and room selection
* Check-in and check-out dates
* Guest information
* Number of nights
* Price per night
* Taxes and service fees
* Total booking amount

For payment form data, the application stores only the **last four digits of the card number** rather than the complete card number.

### Dining Experiences

* Browse available restaurants
* View restaurant details
* Select reservation date and time
* Choose the number of guests
* Provide guest contact details
* Confirm restaurant reservations

Restaurant reservation data is stored in MongoDB and linked to the selected restaurant.

### Wellness and Spa Booking

Users can book wellness sessions by providing:

* Name
* Email
* Phone number
* Preferred session duration
* Additional requirements or messages

The spa booking model includes server-side validation for names, email addresses, phone numbers, session duration, and message length.

### User Authentication

* User registration
* User login
* Password confirmation
* Password strength validation
* Password hashing using bcrypt
* Session-based authentication
* Protected booking routes
* Automatic redirect back to protected pages after login
* Logout functionality

---

## Application Architecture

Cervello follows a server-side MVC-style architecture.

```text
                        ┌──────────────────┐
                        │      User        │
                        │   Browser / UI   │
                        └────────┬─────────┘
                                 │
                                 ▼
                        ┌──────────────────┐
                        │   Express.js     │
                        │  Application     │
                        └────────┬─────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              │                  │                  │
              ▼                  ▼                  ▼
       ┌────────────┐      ┌────────────┐    ┌─────────────┐
       │   Routes   │      │ Middleware │    │ Controllers │
       └──────┬─────┘      └────────────┘    └──────┬──────┘
              │                                     │
              └──────────────────┬──────────────────┘
                                 │
                                 ▼
                        ┌──────────────────┐
                        │  Mongoose Models │
                        └────────┬─────────┘
                                 │
                                 ▼
                        ┌──────────────────┐
                        │     MongoDB      │
                        └──────────────────┘
```

---

## Booking Flow

### Hotel Reservation

```text
Browse Hotels
      │
      ▼
View Hotel Details
      │
      ▼
Select Room
      │
      ▼
Login Required
      │
      ▼
Enter Guest Details
      │
      ▼
Review Booking & Pricing
      │
      ▼
Create Booking Record
      │
      ▼
Store in MongoDB
```

### Dining Reservation

```text
Browse Restaurants
       │
       ▼
View Restaurant
       │
       ▼
Select Date, Time & Guests
       │
       ▼
Enter Contact Details
       │
       ▼
Confirm Reservation
       │
       ▼
Store Booking in MongoDB
```

---

## Tech Stack

### Backend

* Node.js
* Express.js

### Frontend

* EJS
* JavaScript
* HTML
* CSS

### Database

* MongoDB
* Mongoose

### Authentication

* Express Session
* bcryptjs

### Additional Tools

* dotenv
* Morgan
* CORS
* Nodemon

---

## Data Models

The application uses separate MongoDB collections for its core entities.

```text
User
 │
 ├── Authentication
 │
 └── Session Access

Hotel
 │
 ├── Location
 ├── Ratings & Reviews
 ├── Amenities
 ├── Features
 ├── Rooms
 └── Policies

Booking
 │
 ├── Hotel
 ├── Room
 ├── Dates
 ├── Guest Details
 ├── Payment Summary
 └── Price Details

Restaurant
 │
 └── Restaurant Information

RestaurantBooking
 │
 ├── Restaurant
 ├── Guests
 ├── Date & Time
 └── Contact Details

SpaBooking
 │
 ├── Customer Information
 ├── Session Duration
 └── Additional Requirements
```

---

## Project Structure

```text
Cervello/
│
├── controllers/
│   └── auth.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── userModel.js
│   ├── hotelModel.js
│   ├── bookingModels.js
│   ├── restaurantModel.js
│   ├── restaurantBookingModel.js
│   └── spaBooking.js
│
├── routes/
│   ├── pages.js
│   └── auth.js
│
├── views/
│   └── EJS templates
│
├── public/
│   ├── css/
│   ├── javascript/
│   └── images/
│
├── app.js
├── seed.js
├── seedRestaurants.js
└── package.json
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js
* MongoDB
* npm

### Clone the Repository

```bash
git clone https://github.com/Rhythm-gaur-28/Cervello.git
cd Cervello
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
```

### Start the Application

```bash
npm start
```

The application runs on:

```text
http://localhost:4000
```

---

## Database Seeding

The project includes scripts for populating the database with initial hotel and restaurant data.

```text
seed.js
seedRestaurants.js
```

Run the appropriate seed script after configuring your MongoDB connection.

---

## Screenshots

<img width="1920" height="4091" alt="image" src="https://github.com/user-attachments/assets/ff07c704-17da-4a70-b4a5-fb07b2588f0b" />
<img width="1920" height="4811" alt="image" src="https://github.com/user-attachments/assets/205c1933-aed4-46d7-a92d-d9a332a31f24" />
<img width="1920" height="4259" alt="image" src="https://github.com/user-attachments/assets/b7e87511-1af2-432e-b21b-36dd3f2667c4" />
<img width="1920" height="4656" alt="image" src="https://github.com/user-attachments/assets/5ef3072b-5b3f-4e55-bf56-35ebcd5a9a75" />
<img width="1920" height="3965" alt="image" src="https://github.com/user-attachments/assets/01b3a21c-f68d-4516-aaee-eeb53a8fd1ce" />
<img width="1914" height="946" alt="image" src="https://github.com/user-attachments/assets/26b7dcea-d8f5-4d5c-8070-83c3cb2395f1" />
<img width="1920" height="1218" alt="image" src="https://github.com/user-attachments/assets/c8dde757-fe99-435b-a9a6-9f4cd35563cc" />


* Landing page
* Hotel discovery
* Hotel details
* Room selection
* Booking flow
* Dining discovery
* Restaurant reservation
* Spa booking
* Login and registration

---

## Future Improvements

Potential future enhancements include:

* Integration with a secure third-party payment gateway
* User booking history and dashboard
* Hotel and restaurant search/filtering
* Booking cancellation and modification
* Email booking confirmations
* Availability management
* Admin dashboard
* Reviews submitted by authenticated users
* API documentation
* Automated testing

---

## Live Demo

[View Cervello Live](https://github.com/Rhythm-gaur-28/Cervello)

---

## Author

**Rhythm Gaur**

* GitHub: [Rhythm Gaur on GitHub](https://github.com/Rhythm-gaur-28?utm_source=chatgpt.com)

---

## License

This project is intended for educational and portfolio purposes.
