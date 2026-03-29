# Airline Management System

## Overview

The Airline Management System (UI-Only) is a front-end prototype of an airline management application built using HTML, CSS, and JavaScript. This project demonstrates a structured multi-page workflow including login, registration, and a home dashboard interface. This version focuses purely on user interface design and client-side validation. It does not include backend authentication, database connectivity, or persistent storage. The project is designed to be easily extendable for future backend integration.

------------------------------------------------------------------------

## Features

-   Login-first workflow (entry point: `login.html`)
-   User registration form with client-side validation
-   Home dashboard UI after successful login or registration
-   Clean and consistent page-specific styling
-   Page-to-page navigation and redirection
-   Modular file structure for scalability
-   Easily extendable for backend and database integration

------------------------------------------------------------------------

## Project Structure

All files are contained inside:

```
Airline_Management_System/
├──airline-management-system-ui/
    ├── login.html 
    ├── register.html 
    ├── home.html 
    ├── login.css 
    ├── register.css 
    ├── home.css 
    └── register.js
└── README.md

```
------------------------------------------------------------------------

## Page Flow

### 1. login.html

-   First entry point of the application
-   Users enter email and password
-   Includes link to registration page for new users

### 2. register.html

-   User registration form (name, email, password)
-   Uses `register.js` for input validation
-   On successful validation, redirects to:
    -   `home.html` or
    -   back to `login.html`

### 3. home.html

-   Landing page / dashboard UI
-   Represents post-authentication interface

------------------------------------------------------------------------

## File Descriptions

-   login.html --- Login interface and navigation to registration page
-   register.html --- Registration interface with validation script integration
-   home.html --- Home/dashboard layout
-   login.css --- Styling for login page
-   register.css --- Styling for registration page
-   home.css --- Styling for home page
-   register.js --- Client-side form validation and redirection logic

------------------------------------------------------------------------

## How to Run Locally

### Open Directly in Browser

1.  Clone the repository:

git clone
https://github.com/`<your-username>`{=html}/`<repository-name>`{=html}.git
cd airline-management-system-ui

2.  Open `login.html` directly in your browser.

------------------------------------------------------------------------

## Technologies Used

-   HTML5
-   CSS3
-   JavaScript (Vanilla JS)

------------------------------------------------------------------------

## Limitations

-   No backend authentication
-   No database integration
-   No session management
-   No persistent user storage

This is a front-end prototype intended for UI demonstration purposes.

------------------------------------------------------------------------

## Future Improvements

-   Backend authentication integration (Node.js / Django / Flask)
-   Database connectivity (MySQL / MongoDB / PostgreSQL)
-   Session handling and secure login
-   Flight management dashboard
-   Booking and ticket management modules
-   Admin panel integration

------------------------------------------------------------------------
