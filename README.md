# TechMintLab Website Clone

A modern, responsive website clone of TechMintLab built with React.js and Tailwind CSS. This project demonstrates proficiency in frontend development, component architecture, and responsive design.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Component-Based Architecture**: Modular React components for maintainable code
- **Navigation**: Smooth navigation between Home and Portfolio pages using React Router
- **Interactive Elements**: Hover effects, form interactions, and dynamic content
- **Accessibility**: Proper semantic HTML and keyboard navigation support

## 📋 Pages

### Home Page

- Hero section with call-to-action buttons
- Services showcase with 6 different service categories
- About section with company information and statistics
- Contact form with company details
- Responsive navigation and footer

### Portfolio Page

- Project showcase with filtering capabilities
- Interactive project cards with hover effects
- Technology stack tags for each project
- Statistics section highlighting company achievements
- Call-to-action section for new projects

## 🛠️ Tech Stack

- **React.js**: Frontend framework with functional components
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for styling
- **React Router**: Client-side routing for navigation
- **Responsive Design**: Mobile-first approach with breakpoints

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd techmint-clone
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header component
│   └── Footer.jsx          # Footer component
├── pages/
│   ├── Home.jsx            # Home page component
│   └── Portfolio.jsx       # Portfolio page component
├── App.jsx                 # Main app component with routing
├── main.jsx               # Application entry point
├── index.css              # Global styles and Tailwind imports
└── App.css                # App-specific styles
```

## 🎨 Design Features

- **Color Scheme**: Professional blue and purple gradient theme
- **Typography**: Inter font family for modern readability
- **Icons**: SVG icons for crisp, scalable graphics
- **Animations**: Smooth transitions and hover effects
- **Layout**: CSS Grid and Flexbox for responsive layouts

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Netlify Deployment

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Configure build settings if needed

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with default settings

## 📄 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🎯 Key Components

### Header Component

- Responsive navigation menu
- Mobile hamburger menu
- Active page highlighting
- Smooth transitions

### Footer Component

- Company information
- Social media links
- Quick links and services
- Copyright information

### Home Page

- Hero section with gradient background
- Services grid with icons
- About section with statistics
- Contact form and information

### Portfolio Page

- Project filtering system
- Interactive project cards
- Technology stack display
- Statistics and CTA sections

## 🔧 Customization

### Colors

Modify the color scheme by updating Tailwind classes in the components. The main colors used are:

- Primary: Blue (`blue-600`, `blue-700`)
- Secondary: Purple (`purple-600`, `purple-700`)
- Accent: Yellow (`yellow-400`, `yellow-300`)

### Content

Update the content by modifying the text and data in the respective component files:

- `src/pages/Home.jsx` - Home page content
- `src/pages/Portfolio.jsx` - Portfolio projects and data
- `src/components/Header.jsx` - Navigation items
- `src/components/Footer.jsx` - Footer content

## 📞 Contact

For any questions or support, please contact:

- Email: info@techmintlab.com
- Phone: +1 (555) 123-4567

## 📄 License

This project is created for demonstration purposes as part of a technical assignment.

---

**Note**: This is a clone project created for educational and demonstration purposes. All images are sourced from Unsplash and are used for placeholder purposes only.
