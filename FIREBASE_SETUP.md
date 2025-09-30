# Firebase Setup Instructions

To complete the setup of your expense tracker application, you need to configure Firebase Authentication using the API key method.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter a project name (e.g., "expense-tracker")
4. Choose whether to enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Authentication

1. In your Firebase project dashboard, click on "Authentication" in the left sidebar
2. Click "Get started"
3. Go to the "Sign-in method" tab
4. Click on "Email/Password" and enable it
5. Click "Save"

## Step 3: Get Firebase API Key

1. In your Firebase project dashboard, click on the gear icon (⚙️) next to "Project Overview"
2. Click "Project settings"
3. Scroll down to "Your apps" section
4. Click the web icon (</>) to add a web app
5. Enter an app nickname (e.g., "expense-tracker-web")
6. Click "Register app"
7. Copy the **API Key** from the configuration object (it's the `apiKey` field)

## Step 4: Set Up Environment Variables

1. Copy the `env.example` file to `.env` in your project root:
   ```bash
   cp env.example .env
   ```

2. Open the `.env` file and replace the placeholder with your actual Firebase API key:
   ```
   VITE_FIREBASE_API_KEY=your_actual_firebase_api_key_here
   ```

3. Make sure `.env` is in your `.gitignore` file to keep your API key secure

## Step 5: Test the Application

1. Run `npm run dev` to start the development server
2. Open your browser and navigate to the local development URL
3. Try registering with a test email and password
4. Check your Firebase Authentication console to see the registered user

## Security Note

Make sure to configure Firebase Security Rules for your project in the Firebase Console to protect your data.

## Troubleshooting

- If you get "Firebase: Error (auth/configuration-not-found)", make sure you've correctly copied all the configuration values
- If you get network errors, check your internet connection and Firebase project status
- Make sure Email/Password authentication is enabled in your Firebase project

## Next Steps

Once Firebase is configured, you can:
- Add login functionality
- Implement expense tracking features
- Add user profile management
- Set up database for storing expense data
