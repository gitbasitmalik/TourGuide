# TourGuide - Personalized Tour Platform

A React application built with Vite for creating and booking personalized tours.

## Features

- Browse available tours
- View tour details
- Book tours
- User authentication (login/signup)
- Become a tour guide application
- Responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Routing**: React Router DOM
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the application:

```bash
cd frontend
npm run build
```

Preview the production build:

```bash
cd frontend
npm run preview
```

### Linting

Run the linter:

```bash
cd frontend
npm run lint
```

## Project Structure

```
TourGuide/
├── frontend/           # Frontend application
│   ├── src/           # Source code
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/     # Page components
│   │   ├── lib/       # Utility functions
│   │   ├── App.tsx    # Main application component
│   │   ├── main.tsx   # Application entry point
│   │   └── index.css  # Global styles
│   ├── public/        # Static assets
│   ├── package.json   # Dependencies and scripts
│   └── ...           # Configuration files
├── README.md          # Project documentation
└── .gitignore         # Git ignore rules
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This project is licensed under the MIT License.
