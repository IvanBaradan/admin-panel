# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Monitor Panel

A modern React-based monitoring dashboard built with Vite.

## Features

- 📊 **Dashboard**: Real-time overview of system status and metrics
- 🖥️ **Monitors**: Manage and view all system monitors
- ⚙️ **Settings**: Configure panel preferences and notifications
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🚀 **Fast Build**: Powered by Vite for lightning-fast development

## Tech Stack

- **React 19** - Modern React with hooks
- **Vite 7** - Fast build tool and dev server
- **React Router** - Client-side routing
- **CSS3** - Modern styling with Grid and Flexbox

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository:
```
git clone https://github.com/yourusername/monitor-panel.git
cd monitor-panel

```

2. Install dependencies:
```
npm install

```

3. Start the development server:
```
npm run dev

```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run serve` - Serve production build (for deployment)

## Deployment

### Build for Production

```
npm run build

```

This creates a `dist` folder with optimized production files.

### Deploy to Static Hosting

The built files in the `dist` folder can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist` folder or connect your repo
- **GitHub Pages**: Use GitHub Actions to deploy
- **Any web server**: Upload the `dist` folder contents

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue on GitHub.
