# Chatbot Empresarial

Frontend application for the Chatbot Empresarial project.

## Project Setup

### Requirements

- Node.js (with npm or bun)
- Backend API running on http://localhost:8000

### Installation

Clone the repository and install dependencies:

```sh
git clone <YOUR_GIT_URL>
cd chatbot-front
npm install
```

### Development

Start the development server with hot module reloading:

```sh
npm run dev
```

The application will be available at http://localhost:8080

### Build

Build for production:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

### Testing

Run tests:

```sh
npm test
```

Watch mode for tests:

```sh
npm run test:watch
```

## Technologies

This project is built with:

- Vite - Next generation frontend tooling
- TypeScript - JavaScript with static typing
- React - UI framework
- shadcn-ui - Reusable components
- Tailwind CSS - Utility-first CSS framework

## Backend Connection

The frontend connects to a FastAPI backend at http://localhost:8000. Ensure CORS is properly configured on the backend to allow requests from http://localhost:8080

## Project Structure

- `src/` - Source code
- `src/components/` - React components
- `src/pages/` - Page components
- `src/lib/` - Utility functions and API configuration
- `src/hooks/` - Custom React hooks
- `public/` - Static assets
