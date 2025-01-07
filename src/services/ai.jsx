// /src/services/ai.jsx
import React, { useState } from 'react';

// Correctly export as a named export
export const sendMessageToAI = async (inputText) => {
  try {
    const response = await fetch('http://127.0.0.1:3000/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ input_text: inputText }),
    });

    if (!response.ok) throw new Error('Network response was not ok');

    const data = await response.json();
    return data.response;  // return the response
  } catch (error) {
    console.error('Error communicating with MoyoAI:', error);
    throw new Error('Unable to get a response from the AI.');
  }
};
