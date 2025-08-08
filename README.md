# Content Repurposing Tool

This is a simple web application that uses AI to repurpose a single piece of content into multiple formats for different social media platforms.

## Features

-   **Repurpose Content**: Paste a piece of text (e.g., a blog post) and get versions for Twitter, LinkedIn, Instagram, and more.
-   **Select Tone**: Choose a tone of voice for the repurposed content (e.g., Professional, Witty, Casual).
-   **Platform-Specific**: The output is tailored to the best practices of each selected social media platform.
-   **Easy to Use**: Simple and intuitive interface.

## Tech Stack

-   **Backend**: Flask (Python)
-   **Frontend**: HTML, Tailwind CSS, Vanilla JavaScript
-   **AI**: OpenAI GPT-4o

## Project Structure

```
.
├── backend/
│   ├── app.py          # Flask application
│   ├── requirements.txt  # Python dependencies
│   └── .env            # Environment variables (contains API key)
├── frontend/
│   ├── index.html      # Main HTML file
│   ├── script.js       # JavaScript for interactivity
│   └── style.css       # Custom styles
└── README.md
```

## Setup and Installation

### Prerequisites

-   Python 3.7+
-   An OpenAI API key

### Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Create a virtual environment:**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
    ```

3.  **Install the dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Set up your environment variables:**
    -   Rename the `.env` file to `.env`.
    -   Open the `.env` file and replace `"YOUR_OPENAI_API_KEY_HERE"` with your actual OpenAI API key.

### Running the Application

1.  **Start the Flask backend server:**
    -   Make sure you are in the `backend` directory with the virtual environment activated.
    ```bash
    flask run
    ```
    The backend will be running at `http://127.0.0.1:5000`.

2.  **Open the frontend:**
    -   Navigate to the `frontend` directory.
    -   Open the `index.html` file in your web browser. You can usually do this by double-clicking the file.

Now you can use the application to repurpose your content!
