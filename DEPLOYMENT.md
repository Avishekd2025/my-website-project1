# Render Deployment Guide

This guide will walk you through deploying your Full-Stack application (Backend + Frontend separately) and MySQL Database to [Render](https://render.com).

## 1. Push Code to GitHub
Before starting, ensure your code is pushed to a GitHub repository:
1. Initialize git in your project: `git init`
2. Add all files: `git add .`
3. Commit your changes: `git commit -m "Initial commit for deployment"`
4. Push to a new GitHub repository.

## 2. Set Up MySQL Database on Render
1. Go to your Render Dashboard and click **New > PostgreSQL**. Wait, Render does not provide native managed MySQL for free.
*Alternative 1 (Recommended)*: Use [Aiven](https://aiven.io/mysql) or [TiDB](https://tidbcloud.com/) to get a free MySQL cluster.
*Alternative 2 (Render native)*: Render supports PostgreSQL natively. If you must use MySQL on Render, you need to deploy it using a **Private Service** with a MySQL Docker image.
Assuming you create a MySQL database on Aiven or TiDB Cloud (which is beginner-friendly and free):
2. Get the connection credentials:
   - **Host** (e.g., `gateway01.ap-southeast-1.prod.aws.tidbcloud.com`)
   - **Username** (e.g., `root`)
   - **Password**
   - **Database Name** (e.g., `lab_booking_system`)

## 3. Deploy Backend (Web Service)
1. In Render Dashboard, click **New > Web Service**.
2. Connect your GitHub repository.
3. Configure the service:
   - **Name**: `lab-booking-backend` (or similar)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Expand the **Advanced** section and add the following **Environment Variables**:
   - `DB_HOST`: (from your MySQL provider)
   - `DB_USER`: (from your MySQL provider)
   - `DB_PASSWORD`: (from your MySQL provider)
   - `DB_NAME`: (from your MySQL provider)
   - `JWT_SECRET`: (enter a random secure string)
5. Click **Create Web Service**. Render will automatically provision an SSL certificate (https).
6. Once deployed, copy your backend URL (e.g., `https://lab-booking-backend.onrender.com`).

## 4. Deploy Frontend (Static Site)
1. In Render Dashboard, click **New > Static Site**.
2. Connect the same GitHub repository.
3. Configure the site:
   - **Name**: `lab-booking-frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Expand the **Advanced** section and add the following **Environment Variable**:
   - `REACT_APP_API_URL`: Paste your backend URL here (e.g., `https://lab-booking-backend.onrender.com`) - **Do not add a trailing slash!**
5. Click **Create Static Site**. SSL is handled automatically.

## 5. Final Setup & Verification
1. **Frontend URL:** Your frontend will be available at `https://lab-booking-frontend.onrender.com`.
2. **Database Queries:** Go to your frontend URL, and try creating an account. The request will flow to your backend and successfully insert data into your remote MySQL database!

🎉 Congratulations! Your full-stack app is live.
