# Introduction to AI Image Enhancer

Welcome to the AI Image Enhancer project. This application leverages artificial intelligence to enhance user-uploaded images, providing improved quality and detail. This documentation aims to provide engineers with a comprehensive understanding of the project's architecture, components, and integration points, enabling them to contribute effectively and maintain the codebase.

## Project Overview

The AI Image Enhancer is a web-based application designed for simplicity and efficiency. Users can upload an image, and the system processes it through an AI model to generate an enhanced version. The core functionality is orchestrated through a React frontend and interacts with a backend API for image processing.

## Core Concepts

### Image Enhancement Pipeline

The enhancement process follows a defined pipeline:

1.  **User Upload:** The user selects an image via the frontend interface.
2.  **Frontend Processing:** The selected image is prepared for upload.
3.  **Backend API Interaction:** The frontend communicates with a backend API to initiate the enhancement process.
4.  **AI Model Inference:** The backend sends the image to an AI model for enhancement.
5.  **Result Retrieval:** The enhanced image data is returned to the frontend.
6.  **Display:** Both the original and enhanced images are displayed to the user.

### Frontend Architecture

The frontend is built using React and leverages Vite for development and build tooling. Key components include:

*   **`App.jsx`**: The root component that sets up the overall application layout and styling. It acts as a container for other components.
*   **`Home.jsx`**: Manages the state for the uploaded and enhanced images, and orchestrates the interaction between `ImageUpload` and `ImagePreview`.
*   **`ImageUpload.jsx`**: Provides the UI for users to select and upload images. It handles file input and triggers the `UploadImageHandler` prop.
*   **`ImagePreview.jsx`**: Displays both the original and the enhanced image. It also manages the loading state during the enhancement process.
*   **`Loader.jsx`**: A simple, reusable component to indicate that processing is underway.

### Backend API Integration

The frontend interacts with a backend API for the actual image enhancement. This integration is handled by the `enhancedImageApi.js` utility.

*   **`enhancedImageApi.js`**: This module encapsulates the logic for communicating with the backend. It handles:
    *   Uploading the image to the backend.
    *   Polling for the enhanced image results.
    *   Managing API keys and base URLs via environment variables (`VITE_API_KEY`, `VITE_BASE_URL`, `VITE_MAX_RETRIES`).

## Key Integration Points

### Frontend to Backend Communication

The `enhancedImageAPI` function in `src/utils/enhancedImageApi.js` is the primary integration point.

*   **`uploadImage(file)`**: This function takes a `File` object, formats it into `FormData`, and sends a POST request to the backend's `/api/tasks/visual/scale` endpoint. It requires an `X-API-KEY` header and expects a `task_id` in the response.
*   **`PollForEnhancedImage(taskId)`**: This function repeatedly calls `fetchEnhancedImage` to check the status of the enhancement task. It implements a retry mechanism based on `MAXIMUM_RETRIES` and a delay between polls.
*   **`fetchEnhancedImage(taskId)`**: This function makes a GET request to the backend's `/api/tasks/visual/scale/{taskId}` endpoint to retrieve the enhanced image data.

**Best Practice:** Ensure that the environment variables (`VITE_API_KEY`, `VITE_BASE_URL`, `VITE_MAX_RETRIES`) are correctly configured in your `.env` file for local development and deployment.

### State Management

The `Home.jsx` component utilizes React's `useState` hook to manage the following critical states:

*   **`uploadImage`**: Stores the URL of the user-uploaded image for preview.
*   **`enhancedImage`**: Stores the data of the enhanced image received from the API.
*   **`loading`**: A boolean flag to indicate whether the enhancement process is in progress.

This state is passed down as props to `ImageUpload` and `ImagePreview` components, facilitating data flow and UI updates.

## Workflow Example

Let's trace the flow when a user uploads an image:

1.  User interacts with the `ImageUpload` component.
2.  The `ShowImageHandler` in `ImageUpload.jsx` is triggered.
3.  The selected `file` is passed to the `UploadImageHandler` prop, which is `Home.jsx`'s `UploadImageHandler`.
4.  In `Home.jsx`:
    *   `setUploadImage` is called to display the original image preview.
    *   `setLoading(true)` is called to show the loading indicator.
    *   `enhancedImageAPI(file)` is invoked.
5.  `enhancedImageAPI` calls `uploadImage`, which sends the file to the backend.
6.  Upon successful upload, `uploadImage` returns a `taskId`.
7.  `enhancedImageAPI` then calls `PollForEnhancedImage` with the `taskId`.
8.  `PollForEnhancedImage` repeatedly calls `fetchEnhancedImage` until the task state indicates completion (state 4).
9.  Once complete, `fetchEnhancedImage` returns the enhanced image data.
10. `Home.jsx` receives the `enhancedImage` data and calls `setEnhancedImage`.
11. `setLoading(false)` is called, and `ImagePreview.jsx` updates to display the enhanced image.

```mermaid
flowchart LR
    A[User Uploads Image] --> B(ImageUpload Component)
    B --> C{UploadImageHandler}
    C --> D[Home Component State Update]
    D --> E(Set uploadImage, setLoading)
    E --> F[Call enhancedImageAPI]
    F --> G(uploadImage Function)
    G --> H[POST to Backend API]
    H --> I{Backend Processes Image}
    I --> J(PollForEnhancedImage Function)
    J --> K(fetchEnhancedImage Function)
    K --> L[GET from Backend API]
    L --> M{Image Enhancement Complete?}
    M -- Yes --> N[Return Enhanced Image Data]
    M -- No --> O[Wait & Retry]
    O --> K
    N --> P[Home Component State Update]
    P --> Q(Set enhancedImage, setLoading)
    Q --> R(ImagePreview Component)
    R --> S[Display Original & Enhanced Images]

    classDef frontend fill:#2D3748,stroke:#4A5568,stroke-width:2px,color:#E2E8F0
    classDef api fill:#1A202C,stroke:#2D3748,stroke-width:2px,color:#E2E8F0
    classDef backend fill:#1F2937,stroke:#374151,stroke-width:2px,color:#E2E8F0

    class A,B,R frontend
    class C,D,E,F,J,P,Q frontend
    class G,K api
    class H,I,L,M,N,O backend
```

# File Structure

This document outlines the directory and file organization of the `ai-image-enhancer` project. Understanding this structure is crucial for navigating the codebase, identifying components, and contributing effectively.

## Project Root

The root directory contains configuration files and the main entry point for the application.

*   `eslint.config.js`: Configuration for ESLint, a linter that helps maintain code quality and consistency. It defines rules and plugins for JavaScript and React code.
*   `index.html`: The main HTML file for the application. It serves as the entry point for the React application, with a `<div id="root"></div>` element where the React app is mounted. It also links to the main JavaScript entry point (`src/main.jsx`).

## `src/` Directory

The `src/` directory houses all the application's source code.

*   `App.css`: Global CSS styles for the application. Currently, it's empty, suggesting that styling is primarily handled by Tailwind CSS.
*   `App.jsx`: The root React component of the application. It sets up the overall layout, including the main heading and the integration of the `Home` component. It also includes a footer with attribution.
*   `index.css`: Contains global CSS imports. It specifically imports `tailwindcss`, indicating that Tailwind CSS is the primary styling framework.
*   `main.jsx`: The entry point for the React application. It uses `createRoot` from `react-dom/client` to render the `App` component within a `StrictMode` for development-time checks.

### `src/components/` Directory

This directory contains reusable UI components.

*   `Home.jsx`: A container component that orchestrates the user experience for image enhancement. It manages the state for the uploaded image, the enhanced image, and the loading status. It renders `ImageUpload` and `ImagePreview` components and handles the logic for calling the image enhancement API.
    *   **Integration Point:** This component is responsible for initiating the API call to `enhancedImageAPI` in `src/utils/enhancedImageApi.js`.
*   `ImagePreview.jsx`: Displays both the original and the enhanced images. It conditionally renders images based on the `uploaded`, `enhanced`, and `loading` props. It also includes a placeholder message when no image is available or when the enhancement is in progress.
    *   **Integration Point:** Receives `uploaded`, `enhanced`, and `loading` states from `Home.jsx`. It also uses the `Loader` component.
*   `ImageUpload.jsx`: Provides the UI for users to upload an image. It uses a `<label>` element with a hidden file input to allow drag-and-drop or click-to-upload functionality.
    *   **Integration Point:** Calls the `UploadImageHandler` prop passed down from `Home.jsx` when a file is selected.
*   `Loader.jsx`: A simple, animated loading spinner component. It's used to provide visual feedback to the user during the image enhancement process.
    *   **Integration Point:** Used by `ImagePreview.jsx` when `loading` is true.

### `src/utils/` Directory

This directory contains utility functions and API interaction logic.

*   `enhancedImageApi.js`: This module handles the communication with the AI image enhancement API.
    *   `enhancedImageAPI(file)`: The main function exposed by this module. It takes a `File` object, uploads it to the API, polls for the enhanced image, and returns the enhanced image data.
    *   `uploadImage(file)`: A private helper function that handles the initial image upload and returns a `taskId`.
    *   `PollForEnhancedImage(taskId, retries)`: A recursive function that repeatedly fetches the status of an enhancement task until it's complete or a retry limit is reached.
    *   `fetchEnhancedImage(taskId)`: A private helper function that fetches the enhanced image data for a given `taskId`.
    *   **Integration Point:** This module is called by `Home.jsx`. It relies on environment variables (`VITE_API_KEY`, `VITE_BASE_URL`, `VITE_MAX_RETRIES`) for API configuration.
    *   **Best Practice:** Uses `axios` for HTTP requests and implements a retry mechanism for polling, which is essential for handling asynchronous API operations.
    *   **Gotcha:** The API key and base URL are expected to be configured via environment variables (`.env` file). Ensure these are set correctly in the deployment environment.

## Directory Structure Summary

```
ai-image-enhancer/
├── eslint.config.js
├── index.html
├── src/
│   ├── App.css
│   ├── App.jsx
│   ├── components/
│   │   ├── Home.jsx
│   │   ├── ImagePreview.jsx
│   │   ├── ImageUpload.jsx
│   │   └── Loader.jsx
│   ├── index.css
│   ├── main.jsx
│   └── utils/
│       └── enhancedImageApi.js
└── ... (other project files like package.json, vite.config.js, etc.)
```

This structure promotes modularity and separation of concerns, making the codebase easier to understand, maintain, and scale.
