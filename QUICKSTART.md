# Quick Start Guide

## Prerequisites
Make sure you have Node.js installed (version 18 or higher).

To check if you have Node.js installed, open a terminal/command prompt and run:
```bash
node --version
npm --version
```

If not installed, download from: https://nodejs.org/

## Running the Project

### Step 1: Install Dependencies
Open a terminal in the project directory and run:
```bash
npm install
```

This will install all required packages (Next.js, React, React Icons, etc.)

### Step 2: Start Development Server
Once dependencies are installed, run:
```bash
npm run dev
```

### Step 3: Open in Browser
The server will start and you'll see output like:
```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000
```

Open your browser and navigate to: **http://localhost:3000**

## Available Scripts

- `npm run dev` - Start development server (hot reload enabled)
- `npm run build` - Build for production
- `npm start` - Start production server (run `npm run build` first)
- `npm run lint` - Run ESLint to check code quality

## Troubleshooting

### npm command not found
- Install Node.js from https://nodejs.org/
- Restart your terminal after installation
- On Windows, you may need to restart your computer

### Port 3000 already in use
- Change the port: `npm run dev -- -p 3001`
- Or stop the other application using port 3000

### Installation errors
- Make sure you have internet connection
- Try deleting `node_modules` folder and `package-lock.json` (if exists), then run `npm install` again
- Clear npm cache: `npm cache clean --force`

## Adding Product Images

Before running, you can add product images to `public/images/` directory:
- coconut-oil.jpg
- copra.jpg
- coconut-shell.jpg
- coconut-husk.jpg
- coconut-fiber.jpg
- virgin-coconut-oil.jpg
- desiccated-coconut.jpg
- coconut-milk-powder.jpg
- hero-coconut.jpg (for home page)
- about-coconut-farm.jpg (for about page)
- placeholder.jpg (fallback image)

The website will work without images, but product images will show as broken links until you add them.


