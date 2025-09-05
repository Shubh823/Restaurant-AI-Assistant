# Restaurant AI Assistant

A simple AI-powered restaurant chatbot built with **Node.js** and **LangChain**. This chatbot can answer questions about the restaurant menu (breakfast, lunch, dinner) and other user queries.

---

## Features

- AI-powered chatbot using Google Gemini via LangChain
- Dynamic menu fetching using structured tools
- Simple and clean frontend chat interface
- Fully asynchronous API for chat handling

---

## Technologies Used

- **Backend:** Node.js, Express, LangChain, Google Generative AI
- **Frontend:** HTML, CSS, JavaScript
- **Tools:** DynamicStructuredTool (LangChain), ChatGoogleGenerativeAI
- **Other:** dotenv for environment variables, path for file handling

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Shubh823/RestaurantAIAssistant.git
cd RestaurantAIAssistant
npm install
GEMINI_API_KEY=your_google_api_key
node server.js

```
RestaurantAIAssistant/
│
├─ public/
│   └─ index.html          # Frontend chat interface
│
├─ lib/
│   ├─ prisma.js
│   └─ checkUser.js
│
├─ prisma/                 # Database related files (if used)
├─ server.js               # Main backend server
├─ package.json
├─ package-lock.json
└─ .env                    # Environment variables
