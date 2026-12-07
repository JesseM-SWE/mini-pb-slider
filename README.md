# Course Scheduler – V3

This is Version 3 of the Course Scheduler project.

## Prerequisites

Before running this project, make sure you have the following installed:

- Node.js
- npm (included with Node.js)
- Git (optional, if cloning the repository)

## Steps to Run This Project

### 1. Download or Clone the Project

Navigate to the GitHub repository and select the **MileStone-3** branch from the branch dropdown menu.

Click the green **Code** button, select **Download ZIP**, and extract the downloaded file.

Alternatively, you can clone the repository using Git:

```bash
git clone -b MileStone-3 <repository-url>
```

Replace `<repository-url>` with the GitHub repository URL.

Once downloaded, open the project in WebStorm or your preferred IDE.

### 2. Navigate to the Project Directory

Open a terminal in your IDE and make sure you are in the correct project directory.

```bash
cd course-schedular
```

**Note:** If you downloaded the ZIP file, your folder name may be different. Make sure you are in the directory containing the `package.json` file.

### 3. Install Project Dependencies

Run the following command to install all required project dependencies:

```bash
npm install
```

Once the installation is complete, a `node_modules` folder should appear in your project directory.

### 4. Start the Backend Server

Open a new terminal in your IDE and make sure you are in the project directory.

Run the following command:

```bash
npm run server
```

Keep this terminal open while the backend server is running.

### 5. Start the Authentication Server

Open a second terminal in your IDE and make sure you are in the project directory.

Run the following command:

```bash
npm run auth
```

Keep this terminal open while the authentication server is running.

### 6. Start the Frontend Server

Open a third terminal in your IDE and make sure you are in the project directory.

Run the following command:

```bash
npm run dev
```

Keep this terminal open while the frontend server is running.

### 7. Open the Application

Once all three servers are running successfully, copy the local URL displayed in the frontend terminal and open it in your web browser.

You should now be able to access and use Version 3 of the Course Scheduler application!

> **Important:** All three servers must remain running while you are using the application.

## Authors

This project was developed by Josh and Jesse.

## Acknowledgments

This project was built using a project template provided by our instructor, Mr. Lash.
