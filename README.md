# 🏛️ TimeVault – Ancient Era Explorer

> *"Step through the gates of time. Explore civilizations that shaped the world."*

TimeVault is an AI-powered educational web application that transforms the study of ancient civilizations into an immersive digital museum. Explore Ancient India, Egypt, Greece, and Rome through interactive content, compare civilizations, discover famous historical figures and innovations, test your knowledge with quizzes, and interact with an AI historian chatbot — all within a premium ancient-themed interface.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏛️ **Civilization Explorer** | Deep-dive into Ancient India, Egypt, Greece, and Rome with rich content across history, religion, culture, architecture, and inventions |
| ⚖️ **Civilization Comparison** | Compare two civilizations side-by-side across key categories |
| 👑 **Hall of Legends** | Meet the most iconic figures of the ancient world — emperors, philosophers, warriors, and inventors |
| 💡 **Ancient Innovations** | Discover the inventions and ideas that changed humanity forever |
| 🧠 **Interactive Trial (Quiz)** | Test your knowledge with dynamically generated quizzes across all four civilizations |
| 🤖 **AI Historian Chatbot** | Ask questions and get answers from an AI-powered ancient historian |
| 📱 **Fully Responsive** | Seamlessly works across desktop, tablet, and mobile devices |
| 🎨 **Premium Ancient UI** | Immersive ancient-inspired design with rich textures, typography, and color themes |

---

## 🗂️ Project Structure

```
TimeVault/
├── index.html                  # Main entry point
├── assets/
│   ├── css/
│   │   └── style.css           # Global styles & ancient theme
│   ├── js/
│   │   ├── main.js             # App logic & navigation
│   │   ├── quiz.js             # Interactive Trial engine
│   │   └── chatbot.js          # AI Historian chatbot integration
│   └── images/                 # Civilization imagery & icons
├── data/
│   ├── ancient-india.json      # India civilization data
│   ├── ancient-egypt.json      # Egypt civilization data
│   ├── ancient-greece.json     # Greece civilization data
│   └── ancient-rome.json       # Rome civilization data
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- An Anthropic API key (for the AI Historian Chatbot)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/timevault.git
   cd timevault
   ```

2. **Add your API key**

   Open `assets/js/chatbot.js` and replace the placeholder with your Anthropic API key:
   ```js
   const API_KEY = "your-anthropic-api-key-here";
   ```

3. **Run the app**

   Simply open `index.html` in your browser — no build step or server required.

   Or serve it locally with:
   ```bash
   npx serve .
   ```
   Then visit `http://localhost:3000`

---

## 🤖 AI Historian Chatbot

The chatbot is powered by the **Anthropic Claude API** and is prompted to respond as an ancient historian with deep knowledge of all four civilizations. Ask it anything:

- *"Who was more powerful — Caesar or Alexander?"*
- *"How did the Egyptians build the pyramids?"*
- *"What did ancient Indians contribute to mathematics?"*
- *"Compare the religions of Greece and Rome."*

> **Note:** You need a valid [Anthropic API key](https://www.anthropic.com/) to use the chatbot feature.

---

## 📜 Data Sources

TimeVault is powered by structured JSON data files for each civilization, containing:

- `overview` — Introduction to the civilization
- `history` — Key historical periods and events
- `religion` — Beliefs, gods, and spiritual practices
- `culture` — Society, arts, and daily life
- `architecture` — Monuments and engineering feats
- `inventions` — Discoveries and innovations
- `famous_people` — Iconic historical figures with roles and achievements
- `fun_facts` — Surprising and engaging trivia
- `faqs` — Commonly asked questions with detailed answers

---

## 🎨 Design System

TimeVault uses a unified global design language inspired by ancient stone, gold, and candlelight — consistent across all four civilizations.

### 🎨 Color Palette

| Token | Hex | Usage |
|---|---|---|
| **Background** | `#1a1508` | Deep dark brown — main page background |
| **Surface** | `#2a1f0e` | Slightly lighter dark — navbar & card surfaces |
| **Gold Primary** | `#c9a84c` | Logo, headings, active nav links, buttons |
| **Gold Hover** | `#e8c96d` | Button hover, link hover states |
| **Text Primary** | `#f5e6c8` | Body text — warm parchment white |
| **Text Muted** | `#a08060` | Subheadings, captions, secondary text |
| **Border / Accent** | `#8b6914` | Decorative borders, box corners, dividers |

### 🔤 Typography

| Element | Style |
|---|---|
| **Logo** | All-caps, bold, wide letter-spacing — `TIMEVAULT` |
| **Hero Title** | Large spaced caps — `T I M E V A U L T` |
| **Tagline** | Italic small-caps serif — *"Explore the Great Civilizations..."* |
| **Nav Links** | Spaced uppercase serif |
| **Labels** | Tracked uppercase — `EST. 3000 BCE – 476 CE` |
| **Font Family** | Serif (e.g. Cinzel / Playfair Display / IM Fell English) |

### 🖼️ UI Components

- **Hero Box** — Centered golden border frame with corner ornaments (`╔ ╗ ╚ ╝` style), housing the title and tagline
- **Navbar** — Dark surface bar with gold logo left, spaced nav links right; active link underlined in gold
- **CTA Button** — Solid gold background (`#c9a84c`), dark text, wide letter-spacing, no border-radius (rectangular, museum-placard style)
- **Background** — Deep near-black dark brown with a faint ancient texture or faded map/ruin motif overlay

### ✨ Design Principles

- **No bright whites or saturated colors** — all tones are warm, aged, and muted
- **Gold is the only accent** — used sparingly to highlight hierarchy
- **Rectangular, not rounded** — buttons, cards, and frames use sharp corners to evoke stone tablets and museum exhibits
- **Spacing is generous** — large letter-spacing and padding reflect monumental inscriptions
- **Atmosphere over decoration** — every element reinforces the feeling of stepping into an ancient museum

---

## 🧠 Quiz System

The Interactive Trial generates questions from the JSON data across categories:

- Historical events & timelines
- Famous people & their achievements
- Cultural practices & beliefs
- Architectural wonders
- Inventions & discoveries

Scores are tracked per session with feedback after each answer.

---

## 🛠️ Built With

- **HTML5 / CSS3 / Vanilla JavaScript** — Core frontend
- **Claude API (Anthropic)** — AI Historian Chatbot
- **JSON** — Structured civilization data
- **Google Fonts** — Ancient-inspired typography

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

Please ensure your code is clean, well-commented, and consistent with the existing style.

---

## 👩‍💻 Author

**Hetvi** — Semester 5 IT Student, Government Polytechnic Palanpur

> *Built with curiosity, caffeine, and a love for ancient history.* ☕🏺

---

## 🌟 Acknowledgements

- Inspired by the timeless legacies of Ancient India, Egypt, Greece, and Rome
- Designed for learners, history enthusiasts, and curious minds everywhere

---

<p align="center">
  <i>⚔️ Forged in code. Inspired by antiquity. ⚔️</i>
</p>
