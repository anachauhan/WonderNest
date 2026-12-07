# WonderNest 🌍
### Discover Places. Explore Stays. Share Experiences.

WonderNest is a full-stack travel listing web application that allows users to explore destinations, discover places to stay, and share their experiences through reviews and ratings.

The platform provides features for creating and managing travel listings, searching destinations, filtering properties by category, uploading images, and viewing locations on interactive maps.

## Live Link
- [WonderNest](https://wondernest-4w5r.onrender.com)

## ✨ Features

- **User Authentication:** Register and log in securely using Passport.js.
- **Explore Listings:** Browse different travel destinations and accommodation options.
- **Create Listings:** Authenticated users can create their own travel listings.
- **Manage Listings:** Edit and delete listings owned by the logged-in user.
- **Search Destinations:** Search listings by title, location, and country.
- **Category Filters:** Explore listings through categories such as mountains, castles, farms, pools, and more.
- **Reviews & Ratings:** Share experiences and rate different listings.
- **Image Uploads:** Upload listing images using Cloudinary.
- **Interactive Maps:** Display listing locations using Mapbox.
- **Session Management:** Maintain user sessions with MongoDB and connect-mongo.
- **Responsive Design:** User-friendly interface for desktop and mobile devices.

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- EJS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Authentication & Security**
- Passport.js
- Passport-Local
- Express-Session
- Connect-Mongo
- Joi (Data Validation)

**Third-Party Services**
- Cloudinary (Image Storage)
- Mapbox (Interactive Maps)

## 📁 Project Structure

```text
WonderNest/
│
├── models/             # Mongoose models
├── routes/             # Express routes
├── controllers/        # Application logic
├── views/              # EJS templates
├── public/             # CSS, JavaScript and static files
├── utils/              # Utility functions
├── init/               # Sample data and database initialization
├── middleware.js       # Custom middleware
├── app.js              # Main application entry point
├── schema.js            # Joi validation schemas
├── package.json
└── .env                 # Environment variables
```

## ⚙️ Installation & Setup

Follow these steps to run WonderNest locally.

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/wandernest.git
```

**2. Navigate to the project directory**

```bash
cd wandernest
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory and add the following:

```env
ATLASDB_URL=your_mongodb_atlas_connection_string
SECRET=your_session_secret
MAP_TOKEN=your_mapbox_access_token

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Replace the placeholder values with your actual credentials.

**5. Start the application**

```bash
node app.js
```

Open your browser and visit:

```text
http://localhost:8080
```

*Make sure your application uses port 8080, or update the URL according to your configured port.*

## 🔐 Environment Variables

WonderNest uses environment variables to keep sensitive credentials separate from the source code.

| Variable | Purpose |
|---|---|
| `ATLASDB_URL` | MongoDB Atlas connection |
| `SECRET` | Express session secret |
| `MAP_TOKEN` | Mapbox access token |
| `CLOUD_NAME` | Cloudinary cloud name |
| `CLOUD_API_KEY` | Cloudinary API key |
| `CLOUD_API_SECRET` | Cloudinary API secret |

**Important:** Never commit your `.env` file or expose your API credentials publicly.

## 🚀 Future Improvements

- Advanced search and sorting options
- Wishlist functionality
- Improved destination recommendations
- Enhanced user profile management
- Booking functionality

## 👩‍💻 Author

**Ananya Chauhan**

- GitHub: [@anachauhan](https://github.com/anachauhan)

---

If you find this project interesting, consider giving the repository a ⭐.

**WonderNest — Your next destination starts here!**
