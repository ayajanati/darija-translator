# Darija Translator

An LLM-powered translation platform that translates text from English into Moroccan Arabic (Darija), using Google Gemini through a Java RESTful web service.

The platform provides multiple client applications, allowing users to access the translation service from different environments.

## Features

- English-to-Moroccan-Darija translation using Google Gemini.
- RESTful API developed with Java and Jakarta REST.
- Basic Authentication using Jakarta Security.
- Chrome extension with context-menu integration and side panel.
- Read-aloud functionality using Chrome Text-to-Speech.
- PHP web client.
- Python desktop client.
- React Native mobile application.

## Architecture

The system follows a client-server architecture.

All client applications communicate with a centralized Java REST API. The backend handles authentication, translation requests, and communication with the Gemini API.

## Technologies

| Component        | Technologies                             |
| ---------------- | ---------------------------------------- |
| Backend          | Java, Maven, Jakarta EE 10, Jakarta REST |
| Authentication   | Jakarta Security, Basic Authentication   |
| LLM              | Google Gemini API                        |
| Chrome Extension | JavaScript, HTML, CSS, Manifest V3       |
| PHP Client       | PHP, cURL                                |
| Python Client    | Python, Tkinter, Requests                |
| Mobile Client    | React Native, Expo                       |
| Version Control  | Git, GitHub                              |

## Project Structure

```text
Darija-Translator/
├── backend/
├── chrome-extension/
├── php-client/
├── python-client/
├── mobile-app/
├── docs/
├── README.md
├── .gitignore
└── .env.example
```

## Prerequisites

- JDK 21
- Maven
- Jakarta EE 10-compatible application server
- Google Gemini API key
- PHP with cURL enabled
- Python 3
- Node.js and npm
- Expo-compatible mobile development environment
- Google Chrome

## Backend Configuration

Configure the following environment variables:

- GEMINI_API_KEY
- TRANSLATOR_USERNAME
- TRANSLATOR_PASSWORD

Build the Maven project:

```bash
cd backend
mvn clean package
```

Deploy the generated WAR file to a compatible Jakarta EE application server.

## REST API

**Endpoint**

```http
POST /darija-translator/rest/api/translate
```

**Authentication:** Basic Authentication

**Request:**

```json
{
  "text": "Hello, how are you?"
}
```

**Successful response:**

```json
{
  "originalText": "Hello, how are you?",
  "translatedText": "..."
}
```

## Client Applications

### Chrome Extension

Load the `chrome-extension` directory through Chrome's Extensions page using Developer mode and Load unpacked.

Select text on a webpage, right-click, and choose Translate to Darija.

### PHP Client

Configure the backend URL and authentication environment variables, then start the PHP development server.

### Python Client

Install the required dependencies and launch the desktop application.

### React Native Mobile Client

Install dependencies and start the Expo development server.

## UML Documentation

The `docs/architecture` directory contains the system's UML diagrams:

- Class Diagram
- Deployment Diagram
- Sequence Diagram

## Security

Credentials and the Gemini API key must be configured outside the source code.

Use HTTPS for deployed environments.

## Author

Aya EL JANATI

## Repository

[https://github.com/ayajanati/darija-translator](https://github.com/ayajanati/darija-translator)
