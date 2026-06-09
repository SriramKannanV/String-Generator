# 🔑 StrGen // Modern Random String Generator

A clean, responsive, and performance-optimized utility web application built to generate custom random strings and secure passwords. This project was developed as a core internship task to master state synchronization, dynamic side effects, and custom UI components in React.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B736FF?style=for-the-badge&logo=vite&logoColor=FFD622)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## ✨ Features

- **Interactive Customization:** Dynamically adjust character length (6 to 32 characters) using a custom-styled range slider.
- **Granular Controls:** Multi-option checkboxes to seamlessly include Uppercase letters, Lowercase letters, Numbers, and Special Symbols.
- **Smart Generation Engine:** Implements a logical "Gatekeeper State" ensuring manual trigger functionality on first load, turning into a live reactive generator upon initialization.
- **Persistent Preferences:** Automatically saves and syncs user dark/light mode preferences across browser reloads using `localStorage`.
- **Global Context Architecture:** Utilizes React Context API to propagate string state data seamlessly through the component tree without prop drilling.

---

## 🛠️ Tech Stack & Architecture

- **Frontend Core:** React.js (Functional Components)
- **Build System:** Vite (Fast Refresh & Optimized Bundling)
- **Styling Pipeline:** Tailwind CSS (Class-based Dark Mode variants & Webkit pseudo-element custom component architecture)
- **Iconography:** Lucide React

### 🧠 Deep Dive: React Hooks Utilized

1. **`useState`**: Manages granular form control checkbox object arrays, numeric string lengths, and active component UI states.
2. **`useCallback`**: Memoizes the computational string mutation loop engine, ensuring the function reference remains stable across re-renders unless tracking dependencies change.
3. **`useEffect`**: Monitors state dependency arrays (`controls`, `length`) to accurately re-trigger side effects without generating memory leaks or unintended infinite loops.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed on your machine.

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git](https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git)
   cd YOUR_REPOSITORY_NAME
   ```
