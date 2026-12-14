
@import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

:root {
  --sky: #95D2EC;
  --purple: #4E2A84;
  --pink: #F8C8D0;
  --lilac: #CFA8FF;
  --cream: #FFF9F5;
  --white: #FFFFFF;
  --text: #4E2A84;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: 'Quicksand', sans-serif;
  color: var(--text);
  background: linear-gradient(145deg, var(--sky), var(--lilac), var(--pink));
}

button {
  font: inherit;
  cursor: pointer;
  border: none;
  color: var(--purple);
  transition: transform .2s ease, box-shadow .2s ease;
}

button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px #4e2a8425;
}

button:focus-visible {
  outline: 3px solid var(--purple);
  outline-offset: 4px;
}

#game {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.screen {
  display: none;
  min-height: 100vh;
  padding: 24px;
  align-items: center;
  justify-content: center;
}

.screen.active {
  display: flex;
}

.language-card,
.cover-frame {
  width: min(100%, 760px);
  padding: clamp(28px, 6vw, 65px);
  text-align: center;
  background: #fff9f5ee;
  border: 3px solid white;
  border-radius: 34px;
  box-shadow: 0 15px 45px #4e2a8420;
  outline: 2px dashed var(--lilac);
  outline-offset: -13px;
}

.cover-frame h1,
.language-card h1 {
  font-family: 'Playfair Display', serif;
  color: var(--purple);
  font-size: clamp(30px, 6vw, 54px);
  line-height: 1.2;
}

.cover-frame p {
  color: #7959a6;
  letter-spacing: 2px;
  font-weight: 700;
}

.cover-decoration,
.decorative-stars {
  color: #bd8ce8;
  font-size: 30px;
  margin-bottom: 20px;
}

.language-buttons,
.language-buttons button {
  display: flex;
  gap: 14px;
}

.language-buttons {
  justify-content: center;
  flex-wrap: wrap;
}

.language-buttons button,
.main-button,
.secondary-button,
#game-footer button {
  border-radius: 30px;
  padding: 13px 24px;
  background: white;
  border: 2px solid var(--lilac);
  font-weight: 700;
}

.main-button {
  background: var(--pink);
  border-color: white;
  margin: 20px 0;
}

.secondary-button {
  background: var(--sky);
}

#hud {
  width: min(100%, 1100px);
  margin: 20px auto 12px;
  padding: 15px 22px;
  background: #fff9f5eF;
  border-radius: 22px;
}

#hud > div:first-child {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.progress-track {
  height: 10px;
  border-radius: 20px;
  overflow: hidden;
  background: #eadcf7;
}

#progress-fill {
  width: 0;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--pink), var(--lilac), var(--sky));
  transition: width .5s ease;
}

#game-screen {
  flex: 1;
  width: min(100% - 30px, 1100px);
  min-height: 500px;
  margin: 0 auto 20px;
  padding: 25px;
  border: 3px solid white;
  border-radius: 30px;
  background: linear-gradient(160deg, #fff9f5, #f5eaff);
  box-shadow: 0 12px 35px #4e2a841c;
  position: relative;
  overflow: hidden;
}

#scene {
  min-height: 450px;
  text-align: center;
}

#scene h1,
#scene h2 {
  font-family: 'Playfair Display', serif;
  color: var(--purple);
}

#scene p {
  line-height: 1.7;
}

#scene button {
  margin: 8px;
  padding: 13px 20px;
  border-radius: 18px;
  background: white;
  border: 2px solid var(--lilac);
  font-weight: 700;
}

.scene-card {
  max-width: 700px;
  margin: 25px auto;
  padding: 25px;
  background: white;
  border: 2px solid var(--pink);
  border-radius: 25px;
}

.scene-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 15px;
  max-width: 700px;
  margin: 25px auto;
}

.scene-options button {
  min-height: 90px;
  background: #fff;
}

.scene-options button.correct {
  background: #e5f7ed;
  border-color: #9bcdb1;
}

#game-footer {
  width: min(100% - 30px, 1100px);
  margin: 0 auto 20px;
  padding: 15px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
  background: #fff9f5ed;
  border-radius: 22px;
}

#inventory-items {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
}

#inventory-items span {
  padding: 8px 12px;
  border-radius: 15px;
  background: #f1e5ff;
  font-size: 13px;
}

.popup {
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: #30204480;
}

.popup.hidden,
.hidden {
  display: none !important;
}

.popup-content {
  position: relative;
  width: min(100%, 500px);
  padding: 35px 25px;
  text-align: center;
  background: var(--cream);
  border: 3px solid white;
  border-radius: 28px;
  box-shadow: 0 15px 50px #24133340;
}

.close-button {
  position: absolute;
  top: 10px;
  right: 15px;
  background: transparent;
  font-size: 28px;
}

#toast {
  position: absolute;
  bottom: 15px;
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  max-width: 90%;
  padding: 12px 20px;
  border-radius: 20px;
  background: var(--purple);
  color: white;
  opacity: 0;
  pointer-events: none;
  transition: opacity .25s ease;
}

#toast.show {
  opacity: 1;
}

html[dir="rtl"] {
  direction: rtl;
}

html[dir="rtl"] #hud > div:first-child {
  flex-direction: row-reverse;
}

@media (max-width: 600px) {
  .screen {
    padding: 14px;
  }

  #game-screen {
    min-height: 420px;
    padding: 15px;
  }

  #scene {
    min-height: 390px;
  }

  #game-footer {
    gap: 7px;
  }

  #game-footer button {
    padding: 10px 13px;
    font-size: 12px;
  }
}
