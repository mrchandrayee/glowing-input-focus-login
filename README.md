# Glowing Input (On Focus) Effect — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/glowing-input-focus-login/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the supplied 17.7-second screen recording.

## Screen details
- Heading: **Glowing Input (On Focus) Effect**
- Dark #0d0d0d page background
- Centered dark login panel
- Email Address and Password fields
- Cyan `#00f0ff` borders with a glowing focus effect
- Floating labels that move above the field when focused or filled
- Cyan-to-blue gradient Login button
- Button hover scale and stronger glow
- Caption: `Comment "Login" for code`

## HTML visible in the editor — transcribed

```html
<div class="login-form">
  <form>
    <div class="input-group">
      <input type="email" required placeholder=" " />
      <label>Email Address</label>
    </div>

    <div class="input-group">
      <input type="password" required placeholder=" " />
      <label>Password</label>
    </div>

    <button>Login</button>
  </form>
</div>
```

## CSS visible in the editor — transcribed

```css
body {
  background: #0d0d0d;
  font-family: 'Segoe UI', sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}

.login-form {
  background: #111;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.1);
  width: 320px;
}

.input-group {
  position: relative;
  margin-bottom: 30px;
}

.input-group input {
  width: 100%;
  padding: 14px 12px;
  font-size: 16px;
  color: #fff;
  background: transparent;
  border: 2px solid #00f0ff;
  border-radius: 8px;
  outline: none;
  transition: box-shadow 0.3s ease;
}

.input-group input:focus {
  box-shadow: 0 0 10px #00f0ff;
}

.input-group label {
  position: absolute;
  top: 50%;
  left: 12px;
  transform: translateY(-50%);
  background: #111;
  color: #aaa;
  padding: 0 4px;
  transition: 0.3s ease;
  pointer-events: none;
}

.input-group input:focus + label,
.input-group input:not(:placeholder-shown) + label {
  top: -10px;
  font-size: 12px;
  color: #00f0ff;
}

button {
  width: 50%;
  padding: 14px;
  font-size: 16px;
  background: linear-gradient(90deg, #00f0ff, #00bfff);
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.3s ease;
  box-shadow: 0 0 10px #00f0ff66;
}

button:hover {
  transform: scale(1.05);
  box-shadow: 0 0 20px #00f0ffcc;
}
```

The screen recording visibly shows these rules. The initial CSS panel also shows the body rule with `height: 100vh`; the project uses `min-height: 100vh` plus responsive padding so the form remains usable on smaller screens.

## Features
- Floating labels for email and password
- Cyan border glow on input focus
- Filled-field labels remain floated
- Gradient login button with hover scale and stronger glow
- Required email/password validation by the browser
- Responsive layout

## Run
Extract the ZIP and open `index.html` in a modern browser. No npm install or build step is required.

## Files
- `index.html` — form markup
- `style.css` — dark theme, floating labels and cyan glow
- `script.js` — demo submit feedback
- `README.md` — transcribed source and instructions

## Source fidelity and security
The video visibly exposes the HTML structure and most of the CSS declarations; these are transcribed above. The original JavaScript source is not shown in the recording, so a small demo submit handler has been added. This project does not authenticate users or transmit passwords. Connect a secure backend authentication endpoint before production use.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
