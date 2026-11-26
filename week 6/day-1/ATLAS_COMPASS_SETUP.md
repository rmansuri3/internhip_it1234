# Task 1: MongoDB Atlas & Compass Connection Guide

1. **Create MongoDB Atlas Account & Cluster**:
   - Visit `https://www.mongodb.com/atlas` and sign up / log in.
   - Click **Build a Database** → choose the **M0 Free** shared cluster → click **Create Deployment**.
2. **Configure Database User**:
   - Under **Security → Database Access**, click **Add New Database User**.
   - Choose **Password** authentication, enter a username and strong password, set role to **Read and write to any database**, and click **Add User**.
3. **Allow Network Access from Anywhere**:
   - Under **Security → Network Access**, click **Add IP Address**.
   - Click **Allow Access from Anywhere** (`0.0.0.0/0`) and confirm.
4. **Connect Using MongoDB Compass**:
   - Go to **Database → Connect → Compass**.
   - Copy the connection string:
     `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`
   - Open **MongoDB Compass**, paste the URI (replacing `<username>` and `<password>`), and click **Connect**.
