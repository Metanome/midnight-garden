# Midnight Garden

An interactive, animated garden simulation built with React and pure CSS. Watch flowers sway, butterflies flutter, and fireflies glow under a starlit sky — or click the moon to bring the sun and transform the scene into a bright summer day.

![Midnight Garden Preview](https://via.placeholder.com/800x400?text=Add+Screenshot+Here)

## Features

- **Day/Night Cycle** – Click the celestial body to toggle between a peaceful night and a sunny day
- **Procedural Generation** – Every visit creates a unique garden with randomized flowers, insects, and stars
- **Animated Ecosystem**
  - 32 flowers (Daisies, Roses, Tulips, Dahlias, Poms) with bloom and sway animations
  - Butterflies, Dragonflies, and Ladybugs with distinct flight patterns
  - Fireflies that glow and float at night
  - Comets streaking across the night sky
  - Drifting clouds during the day
- **Pure CSS Animations** – No animation libraries; all motion is hand-crafted CSS

## Tech Stack

- **React 19** – Component-based UI
- **TypeScript** – Type-safe development
- **Vite** – Lightning-fast dev server and build
- **CSS3** – Animations, gradients, and custom properties

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/midnight-garden.git
cd midnight-garden

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/       # React components (Flower, Butterfly, Sky, etc.)
├── contexts/         # ThemeContext for Day/Night state
├── styles/
│   ├── Global.css    # CSS variables and base styles
│   └── components/   # Component-specific styles
└── utils/            # Helper functions (random.ts)
```

## Customization

- **Colors**: Edit CSS variables in `src/styles/Global.css`
- **Flower Count**: Adjust the loop in `src/components/FlowerBed.tsx`
- **Animation Speeds**: Modify `--sway-duration`, `--flight-duration` etc. in component styles

## License

This project is licensed under the GNU General Public License v3.0. See the [LICENSE](LICENSE) file for details.
