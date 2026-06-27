# Meeting Memory Layer

A system that automatically records Google Meet calls, transcribes them, and extracts AI action items.

## 📁 Project Structure

This project is split into 3 main folders:

* **`/extension` (The Microphone)**
  * A Chrome Extension that sits in your browser.
  * Records audio directly from your Google Meet tabs.
  * Sends the recorded audio file to the backend.

* **`/backend` (The Brain)**
  * A Node.js server running on port 3000.
  * Uses **Deepgram** to turn the audio file into text.
  * Uses **OpenAI** to read the text and write a summary + action items.
  * Saves the meeting details into **MongoDB** (for the dashboard).
  * Saves "vector embeddings" (for AI search) into **Supabase**.

* **`/frontend` (The Dashboard)**
  * A React app running on port 5173.
  * Fetches the saved meetings from the backend.
  * Displays them in a nice dark-mode UI.

## 🔄 How Data Flows

1. **Record:** You click "Start Recording" in the Chrome Extension during a meeting.
2. **Upload:** You stop recording, and the audio is sent to the Backend.
3. **AI Magic:** The Backend talks to Deepgram and OpenAI to generate text and summaries.
4. **Save:** The Backend saves all this data to MongoDB and Supabase.
5. **View:** You open the Frontend in your browser to read your meeting summaries.
