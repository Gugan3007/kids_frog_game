
# Fisherman Math Game 🐟

An interactive and animated math game for kids built with React, featuring water-themed animations and engaging gameplay!

![Fisherman Math Game](https://img.shields.io/badge/React-19.2.3-blue) ![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.18-38B2AC) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.26.2-0055FF)

## 🎮 Game Features

- **Math Questions**: Random addition and subtraction problems (numbers 1-10)
- **Interactive UI**: Smooth animations and water-themed effects
- **Score System**: Track correct answers with trophy icon
- **Lives System**: 3 lives with lifebuoy icon
- **Visual Feedback**:
  - ✅ Correct answers show fish animation and water splash
  - ❌ Wrong answers trigger shake animation
  - Smooth transitions between questions
- **Responsive Design**: Works on desktop and mobile devices
- **Keyboard Support**: Press Enter to submit answers

## 🚀 Technologies Used

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **Lucide React** - Beautiful icons
- **Vercel** - Deployment platform

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fisherman-math-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5174
   ```

### Build for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

## 🎨 Animation Features

- **Animated Waves**: Continuous ocean wave motion in background
- **Water Splash**: 💧🌊 effect on correct answers
- **Shake Effect**: Screen shake on wrong answers
- **Smooth Transitions**: Fade in/out for feedback messages
- **Hover Effects**: Interactive button animations
- **Scale Animations**: Score/lives pulse on changes

## 📱 Game Rules

1. Answer math questions by typing numbers
2. Press Enter or click "Check Answer"
3. Correct answers increase your score
4. Wrong answers decrease lives (start with 3)
5. Game continues until you run out of lives
6. New question appears after each answer

## 🚀 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow prompts** to link your Vercel account and deploy

The app will be automatically deployed and you'll get a live URL!

### Other Platforms

The built files in `dist/` can be deployed to:
- Netlify
- GitHub Pages
- Any static hosting service

## 📂 Project Structure

```
fisherman-math-game/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx          # Main game component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles & Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies & scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
└── README.md           # This file
```

## 🎯 Future Enhancements

- [ ] Sound effects for correct/wrong answers
- [ ] Different difficulty levels
- [ ] High score persistence
- [ ] More math operations (multiplication, division)
- [ ] Animated fish swimming across screen
- [ ] Achievement system
- [ ] Multiplayer mode

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Icons by [Lucide React](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

**Have fun learning math with the Fisherman Math Game! 🎣✨**
