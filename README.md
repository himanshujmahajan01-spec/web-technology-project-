# Health Camp Registration Portal

A website that helps people find health camps run by hospitals and NGOs and register for them online. Many people miss these camps because they don't hear about them, and paper registration causes long queues. This project puts camp information and registration in one place.

**Live website:** https://YOUR-USERNAME.github.io/health-camp-registration-portal/

## Features
- **Home page:** banner slider, upcoming camps, featured services, health awareness, tips, camp highlights, photo gallery, testimonials, contact details and social links.
- **Camp listing:** search and filters by city, date, camp type and organizer, with upcoming and completed camps.
- **Camp details:** organizer, hospital or NGO, services, date, time, venue, Google Maps link, available seats, registration deadline, eligibility and required documents.
- **Camp categories:** 12 types, including General Health Check-up, Eye, Dental, Blood Donation, Diabetes, Heart, Women's Health, Child Health, Vaccination, Senior Citizen, Orthopedic and Physiotherapy.
- **Online registration:** a form with validation, optional document upload, a time slot, terms and conditions, and a confirmation with a registration number.
- **Smart registration rules:** registration is closed automatically for camps that are full, past the deadline or completed.
- **Installable PC app:** works as a web app (PWA) and also opens offline.

## Technologies used
- HTML for page structure
- CSS for design
- JavaScript for camp data, filters, form validation and page switching

## Project structure
| File | Purpose |
|---|---|
| `index.html` | Page layout and home page |
| `style.css` | Design |
| `data.js` | Camp data and categories |
| `home.js` | Banner slider and upcoming camps |
| `list.js` | Search and filters |
| `details.js` | Camp details and categories |
| `register.js` | Online registration |
| `main.js` | Common functions and start of the website |
| `manifest.json`, `sw.js` | Settings for installing the site as an app |
| `icon-192.png`, `icon-512.png` | App icons |

## How it works
1. The user opens the website and browses camps from the home page or the listing.
2. The user searches or filters, and opens a camp to see all its details.
3. If the camp is upcoming, has seats and the deadline has not passed, **Register Now** is active.
4. The user fills in the form. The website checks the name, age, mobile number, email and terms.
5. On success, seats go down by one and a registration number is shown.

## Team
| Part | Member | Work | Files |
|---|---|---|---|
| 1 | Rutuja | Home page and layout | `index.html`, `home.js` |
| 2 | Yashwant | Camp listing and filters | `list.js` |
| 3 | Himanshu | Camp details and categories | `details.js` |
| 4 | Tanushree | Online registration | `register.js` |
| 5 | Harsh | Data, design and common functions | `data.js`, `style.css`, `main.js` |

## How to run
1. Download or clone this repository.
2. Open `index.html` in a browser.

## Install as a PC app
Open the live website in Chrome or Edge, click the **Install** icon in the address bar, and the app opens in its own window.

## Limitations
- Data is stored in the code, so registrations are lost when the page is refreshed.
- Uploaded files are not saved.
- There is no login, admin panel, or email or SMS confirmation.

## Future scope
- MySQL or MongoDB database with a PHP or Node.js backend
- Admin panel for organizers to add camps and view registrations
- Email or SMS confirmation
- Embedded Google Maps
- Downloadable PDF registration slip with a QR code
- Reminders before the camp date
