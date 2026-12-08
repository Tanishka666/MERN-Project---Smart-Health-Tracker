# Smart Health Tracker

## Overview

Smart Health Tracker is a full-stack MERN application designed to help users monitor and manage their daily health metrics through an interactive dashboard. It allows users to record vital health information, track daily activities, analyze weekly trends, and generate downloadable health reports.

The application provides a centralized platform for tracking health-related information and understanding personal health patterns through data visualization and summaries.

## Features

### 1. User Authentication
- User Registration and Login
- Password Hashing using bcryptjs
- Password Validation
- Basic Client-Side Session Handling

### 2. Health Monitoring
- Heart Rate Tracking
- Oxygen Level Monitoring
- Body Temperature Tracking
- Respiratory Rate Monitoring
- Daily Health Data Recording

### 3. Sleep Analysis
- Sleep Hours Tracking
- Dream Quality Monitoring
- Morning Freshness Assessment
- Late-Night Meal Tracking
- Screen-Free Time Recording

### 4. Activity Tracking
- Daily Step Count Monitoring
- Calories Burned Tracking
- Walking Mood Analysis
- Terrain Type Selection
- Footwear Tracking

### 5. Stress Management
- Mood Tracking
- Energy Level Monitoring
- Workload Trigger Analysis
- Physical Activity Assessment

### 6. Analytics and Visualization
- Interactive Health Dashboard
- Weekly Health Summaries
- Health Trend Charts
- Visual Representation of Recorded Data
- Health Risk Level Indicators

### 7. Report Generation
- Downloadable Health Reports
- PDF Report Generation
- Weekly Health Summary Reports

### 8. Profile Management
- User Profile Information
- User-Linked Health Records

## Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- RESTful APIs
- bcryptjs for Password Hashing

### Database
- MongoDB
- Mongoose

### Data Visualization and Reporting
- Chart Libraries
- jsPDF for PDF Report Generation

## Project Structure

```text
Smart-Health-Tracker/
│
├── Backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
├── Database/
│   └── init.js
│
├── Project-images/
│
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB installed and running locally
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Tanishka666/MERN-Project---Smart-Health-Tracker.git
cd MERN-Project---Smart-Health-Tracker
```

### 2. Backend Setup

```bash
cd Backend
npm install
node server.js
```

The backend server runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm start
```

The frontend runs at:

```text
http://localhost:3000
```

### 4. MongoDB Setup

Ensure MongoDB is installed and running locally.

The backend connects to the MongoDB database:

```text
mongodb://127.0.0.1:27017/healthdb
```

## Application Workflow

1. Users register or log in to the application.
2. Passwords are hashed before being stored in MongoDB.
3. Users enter their daily health information.
4. Health records are stored in MongoDB.
5. The dashboard displays recorded health metrics and visualizations.
6. Weekly analytics help users understand trends in their recorded data.
7. Users can generate and download PDF health reports.

## Key Highlights

- Full-Stack MERN Application
- Password Hashing using bcryptjs
- Health Monitoring Dashboard
- Daily Health and Activity Tracking
- Sleep and Stress Tracking
- Weekly Analytics and Visualizations
- PDF Report Generation
- RESTful API Architecture
- Responsive User Interface

## Future Enhancements

- JWT-Based Authentication and Authorization
- Email Notifications
- Password Recovery
- Health Prediction Models
- Mobile Application Support
- Cloud Deployment
- Advanced Health Analytics

## Disclaimer

Smart Health Tracker is a personal health tracking application intended for recording and visualizing health-related information. It is not a substitute for professional medical advice, diagnosis, or treatment.

## Author

**Tanishka Gandhi**

Third Year B.Tech Student  
Interested in Data Science and Full-Stack Development
