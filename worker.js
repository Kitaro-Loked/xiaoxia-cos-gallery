addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>小夏のCOS Gallery - xiaoxia.2009731.xyz</title>
<link rel="icon" type="image/png" href="https://files.catbox.moe/25y4x5.png">
<link rel="apple-touch-icon" href="https://files.catbox.moe/25y4x5.png">
<meta name="theme-color" content="#FFB7C5">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700;900&display=swap" rel="stylesheet">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
:root {
  --primary: #FFB7C5;
  --primary-dark: #FF9AAE;
  --primary-light: #FFE4E9;
  --text-title: #1D1D1F;
  --text-body: #2C3E50;
  --text-muted: #909399;
  --bg: #F9FAFC;
  --bg-white: #FFFFFF;
  --shadow-sm: 0 4px 12px rgba(0,0,0,0.06);
  --shadow-md: 0 10px 30px rgba(0,0,0,0.08);
  --shadow-lg: 0 30px 60px rgba(0,0,0,0.12);
  --shadow-glow: 0 10px 30px rgba(255,183,197,0.35);
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 50px;
  --transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}
html { scroll-behavior: smooth; }
body {
  font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: var(--bg);
  color: var(--text-body);
  line-height: 1.6;
  overflow-x: hidden;
}
.particles {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}
.particle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.4;
  animation: float-particle 8s ease-in-out infinite;
}
@keyframes float-particle {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(20px, -30px) scale(1.1); }
  50% { transform: translate(-10px, -50px) scale(0.9); }
  75% { transform: translate(15px, -20px) scale(1.05); }
}
.navbar {
  position: fixed;
  top: 0; left: 0; width: 100%;
  z-index: 100;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: var(--transition);
}
.navbar.scrolled {
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(20px) saturate(180%);
  box-shadow: var(--shadow-sm);
  padding: 0.8rem 2rem;
}
.logo {
  font-size: 1.5rem;
  font-weight: 900;
  color: var(--text-title);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.logo-icon {
  width: 36px; height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--primary-light);
  box-shadow: 0 2px 8px rgba(255,183,197,0.3);
}
.logo-highlight { color: var(--primary-dark); }
.nav-links {
  display: flex;
  gap: 2.5rem;
  align-items: center;
}
.nav-link {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  position: relative;
  transition: var(--transition);
  padding: 0.3rem 0;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0;
  width: 0; height: 2px;
  background: var(--primary-dark);
  border-radius: 2px;
  transition: var(--transition);
}
.nav-link:hover { color: var(--primary-dark); }
.nav-link:hover::after { width: 100%; }
.bilibili-nav {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: white;
  padding: 0.6rem 1.5rem;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  box-shadow: var(--shadow-glow);
  transition: var(--transition);
}
.bilibili-nav:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 40px rgba(255,183,197,0.45);
}
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: linear-gradient(180deg, #FFF5F7 0%, #F9FAFC 60%, var(--bg) 100%);
  overflow: hidden;
  padding: 6rem 2rem 4rem;
}
.hero-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  animation: blob-pulse 6s ease-in-out infinite;
}
.hero-blob-1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, var(--primary-light), transparent);
  top: -100px; right: -100px;
  animation-delay: 0s;
}
.hero-blob-2 {
  width: 400px; height: 400px;
  background: radial-gradient(circle, #E8F4FF, transparent);
  bottom: -50px; left: -100px;
  animation-delay: 2s;
}
.hero-blob-3 {
  width: 300px; height: 300px;
  background: radial-gradient(circle, #FFF1EB, transparent);
  top: 40%; left: 60%;
  animation-delay: 4s;
}
@keyframes blob-pulse {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.15); opacity: 0.6; }
}
.hero-content {
  text-align: center;
  max-width: 800px;
  z-index: 1;
  position: relative;
}
.hero-greeting {
  font-size: 1rem;
  color: var(--text-muted);
  letter-spacing: 3px;
  margin-bottom: 1rem;
  font-weight: 400;
}
.hero-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 900;
  color: var(--text-title);
  line-height: 1.1;
  margin-bottom: 1rem;
  letter-spacing: -1px;
}
.hero-title .highlight { color: var(--primary-dark); }
.hero-subtitle {
  font-size: 1.2rem;
  color: var(--text-muted);
  margin-bottom: 2.5rem;
  font-weight: 400;
  letter-spacing: 1px;
}
.hero-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: white;
  padding: 1rem 2.5rem;
  border-radius: var(--radius-lg);
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 600;
  box-shadow: var(--shadow-glow);
  transition: var(--transition);
  border: none;
  cursor: pointer;
}
.hero-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 50px rgba(255,183,197,0.5);
}
.hero-btn svg { width: 24px; height: 24px; fill: currentColor; }
.stats-bar {
  display: flex;
  justify-content: center;
  gap: 4rem;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, #FDFBFB, #EBEDEE);
  position: relative;
  z-index: 1;
}
.stat-item { text-align: center; }
.stat-number {
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--primary-dark);
  line-height: 1;
}
.stat-label {
  font-size: 0.95rem;
  color: var(--text-muted);
  margin-top: 0.5rem;
  letter-spacing: 1px;
}
.gallery-section {
  padding: 5rem 2rem 3rem;
  position: relative;
  z-index: 1;
  background: linear-gradient(180deg, var(--bg) 0%, #FFF8FA 50%, var(--bg) 100%);
}
.section-header {
  text-align: center;
  margin-bottom: 4rem;
}
.section-tag {
  display: inline-block;
  padding: 0.4rem 1.2rem;
  background: var(--primary-light);
  color: var(--primary-dark);
  border-radius: var(--radius-lg);
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 1rem;
  letter-spacing: 1px;
}
.section-title {
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 900;
  color: var(--text-title);
  margin-bottom: 0.8rem;
}
.section-desc {
  font-size: 1.1rem;
  color: var(--text-muted);
  max-width: 500px;
  margin: 0 auto;
  line-height: 1.8;
}
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}
.gallery-card {
  background: var(--bg-white);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
  cursor: pointer;
  position: relative;
  border: 1px solid rgba(0,0,0,0.04);
}
.gallery-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-md);
  border: 2px solid transparent;
  transition: var(--transition);
  pointer-events: none;
  z-index: 2;
}
.gallery-card:hover::before { border-color: var(--primary-light); }
.gallery-card:hover {
  transform: translateY(-10px) scale(1.01);
  box-shadow: var(--shadow-lg);
}
.card-img-wrap {
  position: relative;
  overflow: hidden;
  aspect-ratio: 3/4;
}
.gallery-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
}
.gallery-card:hover img { transform: scale(1.08); }
.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.4) 100%);
  opacity: 0;
  transition: opacity 0.4s ease;
  display: flex;
  align-items: flex-end;
  padding: 1.5rem;
}
.gallery-card:hover .card-overlay { opacity: 1; }
.card-overlay span {
  color: white;
  font-weight: 700;
  font-size: 1.2rem;
  text-shadow: 0 2px 10px rgba(0,0,0,0.3);
}
.card-info {
  padding: 1.2rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.card-index {
  font-size: 0.85rem;
  color: var(--primary-dark);
  font-weight: 700;
  letter-spacing: 1px;
  background: var(--primary-light);
  padding: 0.3rem 0.8rem;
  border-radius: var(--radius-lg);
}
.card-tag { font-size: 0.8rem; color: var(--text-muted); }
.lightbox {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.9);
  z-index: 1000;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  backdrop-filter: blur(20px);
}
.lightbox.active { display: flex; }
.lightbox img {
  max-width: 90vw;
  max-height: 88vh;
  border-radius: var(--radius-md);
  box-shadow: 0 40px 80px rgba(0,0,0,0.4);
  object-fit: contain;
}
.lightbox-close {
  position: absolute;
  top: 1.5rem; right: 1.5rem;
  width: 48px; height: 48px;
  border-radius: 50%;
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.2);
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
  backdrop-filter: blur(10px);
}
.lightbox-close:hover {
  background: rgba(255,255,255,0.3);
  transform: rotate(90deg);
}
.lightbox-nav {
  position: absolute;
  top: 50%; transform: translateY(-50%);
  width: 56px; height: 56px;
  border-radius: 50%;
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.2);
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
  backdrop-filter: blur(10px);
}
.lightbox-nav:hover {
  background: rgba(255,255,255,0.3);
  transform: translateY(-50%) scale(1.1);
}
.lightbox-prev { left: 1.5rem; }
.lightbox-next { right: 1.5rem; }
.lightbox-counter {
  position: absolute;
  bottom: 1.5rem; left: 50%;
  transform: translateX(-50%);
  color: rgba(255,255,255,0.7);
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 2px;
  background: rgba(0,0,0,0.3);
  padding: 0.4rem 1rem;
  border-radius: var(--radius-lg);
  backdrop-filter: blur(10px);
}
footer {
  background: linear-gradient(135deg, #2C3E50, #1A1A1A);
  color: rgba(255,255,255,0.6);
  padding: 3rem 2rem;
  text-align: center;
  position: relative;
  z-index: 1;
}
.footer-logo {
  font-size: 1.5rem;
  font-weight: 900;
  color: white;
  margin-bottom: 0.5rem;
}
.footer-logo .highlight { color: var(--primary); }
.footer-links {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin: 1.5rem 0;
}
.footer-links a {
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease;
}
.footer-links a:hover { color: var(--primary); }
.footer-copy {
  font-size: 0.85rem;
  color: rgba(255,255,255,0.3);
  margin-top: 1rem;
}
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
@media (max-width: 768px) {
  .nav-links { display: none; }
  .hero { padding: 5rem 1.5rem 3rem; }
  .hero-title { font-size: 2.2rem; }
  .hero-subtitle { font-size: 1rem; }
  .stats-bar { gap: 2rem; flex-wrap: wrap; }
  .stat-number { font-size: 1.8rem; }
  .gallery-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 1rem; }
  .gallery-section { padding: 3rem 1rem; }
  .section-title { font-size: 1.8rem; }
  .lightbox-nav { width: 44px; height: 44px; font-size: 1.2rem; }
  .lightbox-prev { left: 0.5rem; }
  .lightbox-next { right: 0.5rem; }
}
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--primary-light); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--primary); }
</style>
</head>
<body>
<div class="particles" id="particles"></div>
<nav class="navbar" id="navbar">
  <a href="#" class="logo">
    <img class="logo-icon" src="https://files.catbox.moe/25y4x5.png" alt="小夏">
    <span>小夏<span class="logo-highlight">Gallery</span></span>
  </a>
  <div class="nav-links">
    <a href="#gallery" class="nav-link">作品</a>
    <a href="#stats" class="nav-link">统计</a>
    <a href="https://space.bilibili.com/35368646?spm_id_from=333.337.0.0" target="_blank" class="bilibili-nav">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.659.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.396.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.497.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373z"/></svg>
      B站主页
    </a>
  </div>
</nav>
<section class="hero">
  <div class="hero-blob hero-blob-1"></div>
  <div class="hero-blob hero-blob-2"></div>
  <div class="hero-blob hero-blob-3"></div>
  <div class="hero-content">
    <p class="hero-greeting">WELCOME TO MY COS GALLERY</p>
    <h1 class="hero-title">小夏の<span class="highlight">COS Gallery</span></h1>
    <p class="hero-subtitle">欢迎来到小夏的 COS 展示空间 ~ 每一套作品都是用心呈现</p>
    <a href="https://space.bilibili.com/35368646?spm_id_from=333.337.0.0" target="_blank" class="hero-btn">
      <svg viewBox="0 0 24 24"><path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.659.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.396.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.497.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373z"/></svg>
      访问 B站主页
    </a>
  </div>
</section>
<section class="stats-bar" id="stats">
  <div class="stat-item reveal">
    <div class="stat-number">27</div>
    <div class="stat-label">套 COS 作品</div>
  </div>
  <div class="stat-item reveal">
    <div class="stat-number">∞</div>
    <div class="stat-label">热爱与创作</div>
  </div>
  <div class="stat-item reveal">
    <div class="stat-number">100%</div>
    <div class="stat-label">用心呈现</div>
  </div>
</section>
<section class="gallery-section" id="gallery">
  <div class="section-header reveal">
    <span class="section-tag">✨ GALLERY</span>
    <h2 class="section-title">作品集</h2>
    <p class="section-desc">点击任意作品可放大查看，使用键盘 ← → 切换，ESC 退出</p>
  </div>
  <div class="gallery-grid" id="galleryGrid">
    <div class="gallery-card reveal" onclick="openLightbox(0)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/fd60oa.webp" alt="COS 1" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#01</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(1)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/wfxcfm.webp" alt="COS 2" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#02</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(2)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/tki4hh.webp" alt="COS 3" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#03</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(3)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/n0679m.webp" alt="COS 4" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#04</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(4)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/hbmpqz.webp" alt="COS 5" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#05</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(5)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/t58m11.webp" alt="COS 6" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#06</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(6)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/j7xuuo.webp" alt="COS 7" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#07</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(7)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/kfta2d.webp" alt="COS 8" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#08</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(8)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/8cxkyo.webp" alt="COS 9" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#09</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(9)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/6vhltw.webp" alt="COS 10" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#10</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(10)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/74czbr.webp" alt="COS 11" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#11</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(11)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/gwybmx.webp" alt="COS 12" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#12</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(12)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/gll1e0.webp" alt="COS 13" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#13</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(13)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/d0bjwi.webp" alt="COS 14" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#14</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(14)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/aa9qox.webp" alt="COS 15" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#15</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(15)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/wr6x9o.webp" alt="COS 16" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#16</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(16)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/r6r10f.webp" alt="COS 17" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#17</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(17)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/9rfjlh.webp" alt="COS 18" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#18</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(18)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/9d5ctn.webp" alt="COS 19" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#19</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(19)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/fpw5qh.webp" alt="COS 20" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#20</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(20)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/2wubbw.webp" alt="COS 21" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#21</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(21)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/vivef2.webp" alt="COS 22" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#22</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(22)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/mirx0r.webp" alt="COS 23" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#23</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(23)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/dxjm99.webp" alt="COS 24" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#24</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(24)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/n61fhm.webp" alt="COS 25" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#25</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(25)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/ow4b2d.webp" alt="COS 26" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#26</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
    <div class="gallery-card reveal" onclick="openLightbox(26)">
      <div class="card-img-wrap">
        <img src="https://files.catbox.moe/wmuoq4.webp" alt="COS 27" loading="lazy">
        <div class="card-overlay"><span>点击查看</span></div>
      </div>
      <div class="card-info">
        <span class="card-index">#27</span>
        <span class="card-tag">COS</span>
      </div>
    </div>
  </div>
</section>
<div class="lightbox" id="lightbox" onclick="closeLightbox(event)">
  <button class="lightbox-close" onclick="closeLightbox(event)">&times;</button>
  <button class="lightbox-nav lightbox-prev" onclick="changeImage(-1)">&#8249;</button>
  <img id="lightbox-img" src="" alt="">
  <button class="lightbox-nav lightbox-next" onclick="changeImage(1)">&#8250;</button>
  <div class="lightbox-counter" id="lightbox-counter">1 / 27</div>
</div>
<footer>
  <div class="footer-logo">小夏<span class="highlight">Gallery</span></div>
  <div class="footer-links">
    <a href="https://space.bilibili.com/35368646?spm_id_from=333.337.0.0" target="_blank">B站主页</a>
    <a href="#gallery">作品</a>
    <a href="#">回到顶部</a>
  </div>
  <div class="footer-copy">🌸 Made with love | xiaoxia.2009731.xyz 🌸</div>
</footer>
<script>
const images = ["https://files.catbox.moe/fd60oa.webp","https://files.catbox.moe/wfxcfm.webp","https://files.catbox.moe/tki4hh.webp","https://files.catbox.moe/n0679m.webp","https://files.catbox.moe/hbmpqz.webp","https://files.catbox.moe/t58m11.webp","https://files.catbox.moe/j7xuuo.webp","https://files.catbox.moe/kfta2d.webp","https://files.catbox.moe/8cxkyo.webp","https://files.catbox.moe/6vhltw.webp","https://files.catbox.moe/74czbr.webp","https://files.catbox.moe/gwybmx.webp","https://files.catbox.moe/gll1e0.webp","https://files.catbox.moe/d0bjwi.webp","https://files.catbox.moe/aa9qox.webp","https://files.catbox.moe/wr6x9o.webp","https://files.catbox.moe/r6r10f.webp","https://files.catbox.moe/9rfjlh.webp","https://files.catbox.moe/9d5ctn.webp","https://files.catbox.moe/fpw5qh.webp","https://files.catbox.moe/2wubbw.webp","https://files.catbox.moe/vivef2.webp","https://files.catbox.moe/mirx0r.webp","https://files.catbox.moe/dxjm99.webp","https://files.catbox.moe/n61fhm.webp","https://files.catbox.moe/ow4b2d.webp","https://files.catbox.moe/wmuoq4.webp"];
let currentIndex = 0;
function openLightbox(index) {
  currentIndex = index;
  document.getElementById('lightbox-img').src = images[index];
  document.getElementById('lightbox-counter').textContent = (index + 1) + ' / ' + images.length;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(e) {
  if (e.target.id === 'lightbox' || e.target.classList.contains('lightbox-close')) {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
  }
}
function changeImage(dir) {
  currentIndex = (currentIndex + dir + images.length) % images.length;
  document.getElementById('lightbox-img').src = images[currentIndex];
  document.getElementById('lightbox-counter').textContent = (currentIndex + 1) + ' / ' + images.length;
}
document.addEventListener('keydown', (e) => {
  if (!document.getElementById('lightbox').classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox({target: {id: 'lightbox'}});
  if (e.key === 'ArrowLeft') changeImage(-1);
  if (e.key === 'ArrowRight') changeImage(1);
});
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});
const particlesContainer = document.getElementById('particles');
const particleColors = ['#FFB7C5','#ACE0F9','#FFE4E9','#E8F4FF','#FFF1EB'];
for (let i = 0; i < 20; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 6 + 3;
  p.style.width = size + 'px';
  p.style.height = size + 'px';
  p.style.background = particleColors[Math.floor(Math.random() * particleColors.length)];
  p.style.left = Math.random() * 100 + '%';
  p.style.top = Math.random() * 100 + '%';
  p.style.animationDelay = Math.random() * 8 + 's';
  p.style.animationDuration = (Math.random() * 4 + 6) + 's';
  particlesContainer.appendChild(p);
}
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
const cards = document.querySelectorAll('.gallery-card');
cards.forEach((card, i) => { card.style.transitionDelay = (i * 0.05) + 's'; });
</script>
</body>
</html>`;
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'max-age=3600' }
  });
}