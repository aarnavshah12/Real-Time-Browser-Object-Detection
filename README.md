# Sentinel Cam

Sentinel Cam is a real-time computer vision web application built with React and Vite. It connects your local webcam to a remote Roboflow serverless infrastructure using WebRTC, processes the video frames through a custom machine learning workflow, and displays the annotated video stream directly in your browser with near-zero latency.

## Prerequisites

Before you begin, ensure you have the following installed:
*   [Node.js](https://nodejs.org/en/) (v18+ recommended)
*   A [Roboflow](https://roboflow.com/) account and an active workspace/workflow.

## Setup & Installation

**1. Navigate to the project directory**
If you aren't already in the folder, open your terminal and run:
```bash
cd sentinel-cam
```

**2. Install dependencies**
Install the required packages, including the Roboflow Inference SDK:
```bash
npm install
```

**3. Configure Environment Variables**
This project requires a Roboflow API Key to authenticate the WebRTC connection.
*   Create a file named `.env` in the root of the `sentinel-cam` directory.
*   Add your API key inside the `.env` file like this:
```env
VITE_ROBOFLOW_API_KEY=your_roboflow_api_key_here
```
*(Make sure to use an API key that has permissions for your target workspace/workflow)*

## Running the Application

To start the local Vite development server, run:
```bash
npm run dev
```

1. Look at your terminal output for the local server URL (usually `http://localhost:5173`).
2. Open that URL in your browser.
3. Click the **Start** button on the webpage.
4. **Important:** Your browser will prompt you for permission to access your webcam. Click "Allow" to enable the video feed.
5. The application will connect to Roboflow, and you will see the live ML-processed video stream on your screen!

## How it works

*   **Vite Proxy:** The `vite.config.js` is configured with a local proxy (`/roboflow-api`) to bypass strict CORS blocks when hitting Roboflow serverless endpoints from localhost.
*   **WebRTC Stream:** The `@roboflow/inference-sdk` securely manages a UDP-based streaming connection with Roboflow's GPU instances for real-time inference without browser-crashing frame delays.
