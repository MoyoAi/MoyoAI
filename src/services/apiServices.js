import axios from 'axios';

// The URL of your Flask backend
const API_URL = "http://127.0.0.1:5000/generate";  // Flask endpoint

/**
 * Sends a message to the backend API for MoyoAI and receives a response.
 * @param {string} input - The user's input message.
 * @param {Object} context - The context for the conversation session (e.g., previous messages).
 * @returns {Promise<string>} - A promise that resolves with the AI's response.
 */
export const sendMessageToAI = async (input, context) => {
  try {
    // Send a POST request to the backend API with the user input and conversation context
    const response = await axios.post(API_URL, {
      input_text: input,  // Pass the user's input as the input_text field
      context: context,   // Send the context for conversation history if needed
    });

    // Assuming the Flask response contains the AI's message under "response"
    return response.data.response; // The AI's response from the backend
  } catch (error) {
    // Error handling: log the error and throw a new error with a message
    console.error("Error communicating with AI:", error);
    throw new Error("Failed to get response from AI. Please try again later.");
  }
};

/**
 * Saves the conversation history to localStorage or backend.
 * @param {string} sessionId - The session ID to identify the conversation.
 * @param {Array} messages - The list of messages to save.
 * @returns {Promise<void>} - A promise that resolves when the conversation is saved.
 */
export const saveConversation = async (sessionId, messages) => {
  try {
    const data = JSON.stringify({ sessionId, messages });
    // Save conversation history to localStorage
    localStorage.setItem(`conversation-${sessionId}`, data);
    // Optionally, you can also send the conversation data to the backend to save it in a database
    // await axios.post('/save_conversation', { sessionId, messages });
  } catch (error) {
    console.error('Error in saveConversation:', error);
    throw new Error('Failed to save conversation');
  }
};

/**
 * Loads the conversation history from localStorage or backend.
 * @param {string} sessionId - The session ID to load the conversation for.
 * @returns {Promise<Array|null>} - A promise that resolves with the messages or null if not found.
 */
export const loadConversation = async (sessionId) => {
  try {
    const data = localStorage.getItem(`conversation-${sessionId}`);
    if (data) {
      const parsedData = JSON.parse(data);
      return parsedData.messages;
    } else {
      // If no conversation is found in localStorage, you could optionally fetch it from the backend
      // const response = await axios.get(`/load_conversation?sessionId=${sessionId}`);
      // if (response.ok) {
      //   return response.data.messages;
      // }
      return null; // No conversation found
    }
  } catch (error) {
    console.error('Error in loadConversation:', error);
    return null; // Return null if there's an error loading the conversation
  }
};
