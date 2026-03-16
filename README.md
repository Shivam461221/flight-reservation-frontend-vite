# ✈️ Flight Reservation Frontend

A modern **React + Vite** frontend for the Flight Reservation System. It supports user registration, login, flight search, booking, check-in, PDF ticket download, and a full admin panel — all connected to the Spring Boot backend via JWT-secured REST APIs.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 6 | Build tool & dev server |
| React Router DOM v7 | Client-side routing |
| Redux Toolkit + React Redux | Global state management (auth/user) |
| Axios | HTTP client for API calls |
| React Toastify | Toast notifications |
| Boxicons | Icon library |
| Bootstrap (via CDN/CSS) | Styling & layout |

---

## 📁 Project Structure

```
src/
├── Components/
│   ├── Home.jsx                 # Landing page
│   ├── Header.jsx               # Navigation bar (role-aware)
│   ├── Footer.jsx               # Footer
│   ├── Register.jsx             # User registration form
│   ├── Login.jsx                # User login form
│   ├── Profile.jsx              # View user profile
│   ├── Update.jsx               # Edit user profile
│   ├── ChangePassword.jsx       # Change password form
│   ├── ForgotPassword.jsx       # Forgot password (sends email)
│   ├── ResetPassword.jsx        # Reset password via token
│   ├── FlightSearch.jsx         # Search & list available flights
│   ├── Booking.jsx              # Booking confirmation page
│   ├── BookingList.jsx          # View all user bookings + download ticket
│   ├── CheckIn.jsx              # Check-in login page
│   ├── CheckInDashboard.jsx     # Check-in dashboard
│   ├── CheckInDone.jsx          # Check-in success page
│   ├── Admin.jsx                # Admin panel (Add Admin / View Admins)
│   ├── AdminProfile.jsx         # Admin profile page
│   ├── AdminAuthenticate.jsx    # Route guard for admin-only pages
│   ├── Authenticate.jsx         # Route guard for logged-in users
│   ├── AddFlight.jsx            # Admin: Add a new flight
│   ├── AddRoute.jsx             # Admin: Add a new route
│   ├── AddAdmin.jsx             # Admin: Register another admin
│   ├── ViewadminList.jsx        # Admin: View all admins
│   ├── ViewFlightsList.jsx      # Admin: View & manage all flights
│   ├── Flights.jsx              # Admin: Flights management panel
│   ├── Payment.jsx              # Payment page (UI placeholder)
│   └── Contact.jsx              # Contact page
├── Redux-config/
│   ├── UserSlice.jsx            # Redux slice: user auth state
│   └── store.jsx                # Redux store configuration
├── api.jsx                      # Axios instance with base URL
├── App.jsx                      # Root component with all routes
└── main.jsx                     # React entry point
```

---

## ⚙️ Setup & Configuration

### 1. Clone the Repository

```bash
git clone https://github.com/Shivam461221/flight-reservation-frontend-vite.git
cd flight-reservation-frontend-vite
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variable

Create a `.env` file in the root of the project:

```env
VITE_API_URL=http://localhost:8080
```

> This tells the Axios client where your Spring Boot backend is running.  
> Change the URL if your backend is deployed elsewhere (e.g. `https://your-backend.com`).

### 4. Start the Development Server

```bash
npm run dev
```

The app runs at: **`http://localhost:5173`**

---

## 🏗️ Build for Production

```bash
npm run build
```

Built files will be in the `dist/` folder.

```bash
npm run preview   # Preview the production build locally
```

---

## 🔐 Authentication & Role-Based Access

User auth state (token, id, roles) is stored in **Redux** and used across the app.

After login, the JWT token is attached to every protected API call:
```
Authorization: Bearer <token>
```

### Route Guards

| Guard Component | Purpose |
|---|---|
| `<Authenticate>` | Allows only logged-in users. Redirects to `/login` if not authenticated. |
| `<AdminAuthenticate>` | Allows only users with `ROLE_ADMIN`. Redirects if not an admin. |

### Navigation (Header)

The navbar changes dynamically based on login state and role:

| State | Links Shown |
|---|---|
| Not logged in | Home, Login, Register, Contact |
| Logged in (User) | Profile, Search Flights, Your Bookings, Logout |
| Logged in (Admin) | Admin Profile, Flights, Admin Panel, Your Bookings, Logout |

---

## 🗺️ All Pages & Routes

| Route | Component | Access | Description |
|---|---|---|---|
| `/` | `Home` | Public | Landing page with Search & Check-in buttons |
| `/register` | `Register` | Public | New user registration form |
| `/login` | `Login` | Public | Login form with Forgot Password link |
| `/forgot-password` | `ForgotPassword` | Public | Enter email to receive reset link |
| `/reset-password` | `ResetPassword` | Public | Reset password using email token |
| `/contact` | `Contact` | Public | Contact information page |
| `/check-in` | `CheckIn` | Public | Login page specifically for check-in flow |
| `/profile` | `Profile` | 🔒 User | View logged-in user's profile details |
| `/update-profile` | `Update` | 🔒 User | Edit profile information |
| `/change-password` | `ChangePassword` | 🔒 User | Change current password |
| `/search-flights` | `FlightSearch` | 🔒 User | Search flights by origin, destination & date |
| `/booking` | `Booking` | 🔒 User | Review & confirm a flight booking |
| `/my-bookings` | `BookingList` | 🔒 User | View all bookings & download PDF ticket |
| `/checkin-dashboard` | `CheckInDashboard` | 🔒 User | Check-in for a booked flight |
| `/checkin-done` | `CheckInDone` | 🔒 User | Check-in success confirmation |
| `/payment` | `Payment` | Public | Payment page (UI placeholder) |
| `/admin-profile` | `AdminProfile` | 🔒 Admin | Admin's own profile page |
| `/admin` | `Admin` | 🔒 Admin | Admin panel (Add Admin / View Admins) |
| `/add-admin` | `AddAdmin` | 🔒 Admin | Register a new admin account |
| `/view-admins` | `ViewadminList` | 🔒 Admin | List of all admin users |
| `/flight` | `Flights` | 🔒 Admin | Flights management panel |
| `/add-flight` | `AddFlight` | 🔒 Admin | Add a new flight |
| `/view-flightlist` | `ViewFlightsList` | 🔒 Admin | View, edit & delete all flights |

---

## 🖥️ Feature Walkthrough

### 👤 For Regular Users

#### Register
- Go to `/register`
- Fill in: Username, Password, Email, Contact Number, Gender, Age
- On success → redirected to `/login`

#### Login
- Go to `/login`
- Enter credentials → JWT token is saved in Redux store
- Admins → redirected to `/admin-profile`
- Users → redirected to `/profile`

#### Search & Book a Flight
1. Go to `/search-flights`
2. Enter **Origin**, **Destination**, and **Departure Date**
3. Click **Search** → matching flights appear with random prices (₹3,500–₹18,500)
4. Click **Book Flight** → redirected to `/booking`
5. Review details (seat number auto-assigned) → click **Book Flight** to confirm
6. On success → redirected to `/my-bookings`

#### View Bookings & Download Ticket
- Go to `/my-bookings`
- All bookings are listed with flight details
- Click **Download Ticket** to get a PDF (disabled for past flights)

#### Profile Management
- View profile at `/profile`
- Edit info at `/update-profile`
- Change password at `/change-password`
- Forgot password flow starts at `/forgot-password`

#### Online Check-In
1. Go to `/check-in` from the Home page
2. Login with credentials
3. Manage check-in at `/checkin-dashboard`
4. Completion shown at `/checkin-done`

---

### 🛡️ For Admins

> Login with `admin` / `admin123` (default credentials from the backend).

#### Admin Panel (`/admin`)
- **Add Admin** → navigates to `/add-admin` to register a new admin
- **View Admins** → navigates to `/view-admins` to see all admin accounts

#### Flight Management (`/flight`)
- **Add Flight** (`/add-flight`) — enter flight number, origin, destination, date, and time
- **View Flights** (`/view-flightlist`) — see all flights, with options to edit or delete

---

## 🌐 API Integration

All API calls are made through a centralized Axios instance in `src/api.jsx`:

```javascript
const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api`,
});
```

The `VITE_API_URL` environment variable controls where the frontend points. Set it in `.env`:

```env
VITE_API_URL=http://localhost:8080
```

### Key API Calls by Feature

| Feature | Method | Endpoint |
|---|---|---|
| Register | POST | `/api/users/register?isAdmin=false` |
| Login | POST | `/api/users/login` |
| Get user profile | GET | `/api/users/{id}` |
| Update profile | PUT | `/api/users/update/{id}` |
| Change password | POST | `/api/users/change-password` |
| Forgot password | POST | `/api/auth/forgot-password?email=...` |
| Reset password | POST | `/api/auth/reset-password?token=...&newPassword=...` |
| Search flights | GET | `/api/flights/search?origin=&destination=&departureDate=` |
| Book a flight | POST | `/api/bookings/book?flightId=&seatNumber=` |
| Get user bookings | GET | `/api/bookings/user/{userId}` |
| Download PDF ticket | GET | `/api/bookings/download-ticket/{bookingId}` |
| Add flight (admin) | POST | `/api/flights/create` |
| View all flights (admin) | GET | `/api/flights/all` |
| Delete flight (admin) | DELETE | `/api/flights/delete/{id}` |
| Add route (admin) | POST | `/api/routes` |

---

## 🗃️ Redux State

Managed in `src/Redux-config/UserSlice.jsx`:

```javascript
// Initial state
{
  isLoggedIn: false,
  id: null,
  token: null,
  roles: [],
  email: null,
  username: null,
}
```

| Action | Description |
|---|---|
| `setUser({ id, token, roles })` | Called on successful login — stores auth info |
| `signOut()` | Called on logout — clears all auth state |

> ⚠️ **Note:** Redux state is stored in memory only. Refreshing the page will log the user out. To persist login across page refreshes, consider adding `redux-persist` to the project.

---

## 📦 Available Scripts

| Script | Command | Description |
|---|---|---|
| Dev server | `npm run dev` | Start development server at `localhost:5173` |
| Build | `npm run build` | Create production build in `dist/` |
| Preview | `npm run preview` | Preview the production build locally |
| Lint | `npm run lint` | Run ESLint checks |

---

## 🔗 Backend Repository

This frontend requires the Spring Boot backend to be running.

👉 [Flight Reservation Backend](https://github.com/Shivam461221/fligh-reservation-backend)

---

## 👨‍💻 Author

**Shivam**  
GitHub: [@Shivam461221](https://github.com/Shivam461221)
