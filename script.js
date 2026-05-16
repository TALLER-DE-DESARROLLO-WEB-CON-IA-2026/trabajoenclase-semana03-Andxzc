/* ============================================================
   NEXUS — Futuristic Phone Catalog
   script.js
   ============================================================ */

// ===== PHONE DATA =====
const phoneData = {
  iphone16promax: {
    brand: 'APPLE',
    name: 'iPhone 16 Pro Max',
    tagline: '// EL CHIP MÁS RÁPIDO DEL MUNDO EN UN SMARTPHONE',
    price: 'S/ 6,999',
    verdict: 'El iPhone 16 Pro Max es la cúspide de la ingeniería de Apple. El chip A18 Pro de 3nm, combinado con el sistema de cámaras más avanzado de la historia de Apple, lo posiciona como el smartphone más poderoso para el ecosistema iOS.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>OLED Super Retina XDR ProMotion</strong>' },
        { key: 'Tamaño', val: '6.9 pulgadas' },
        { key: 'Resolución', val: '2868 × 1320 px — 460 ppi' },
        { key: 'Tasa refresco', val: '<strong>1Hz – 120Hz LTPO</strong>' },
        { key: 'Brillo pico', val: '<strong>2000 nits (HDR) / 4000 nits exterior</strong>' },
        { key: 'Protección', val: 'Ceramic Shield frontal' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Apple A18 Pro (3nm)</strong>' },
        { key: 'CPU', val: '6 núcleos (2P + 4E)' },
        { key: 'GPU', val: '6 núcleos — Ray Tracing en tiempo real' },
        { key: 'NPU', val: '<strong>16 núcleos — 35 TOPS</strong>' },
        { key: 'RAM', val: '8 GB LPDDR5X' },
        { key: 'Almacenamiento', val: '256 GB / 512 GB / 1 TB NVMe' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>48MP f/1.78 — Fusion 2nd Gen — OIS</strong>' },
        { key: 'Teleobjetivo', val: '12MP 5× f/2.8 — Tetra-prism' },
        { key: 'Ultra-angular', val: '48MP f/2.2 — 120° FOV' },
        { key: 'Video', val: '<strong>4K 120fps Dolby Vision — Apple Log</strong>' },
        { key: 'Selfie', val: '12MP — autofocus — TrueDepth' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '4685 mAh' },
        { key: 'Carga rápida', val: '<strong>45W USB-C (0→80% en 30 min)</strong>' },
        { key: 'Carga inalámbrica', val: '25W MagSafe / 15W Qi2' },
        { key: 'Autonomía', val: 'Hasta 33 horas de reproducción video' },
      ],
      'CONECTIVIDAD': [
        { key: '5G', val: '<strong>Sub-6GHz + mmWave</strong>' },
        { key: 'Wi-Fi', val: 'Wi-Fi 7 (802.11be)' },
        { key: 'Bluetooth', val: 'Bluetooth 5.3 + UWB' },
        { key: 'Satélite', val: 'SOS vía satélite — Roadside Assistance' },
        { key: 'NFC', val: 'Sí — Apple Pay' },
        { key: 'Puerto', val: 'USB-C (USB 3 — 10 Gbps)' },
      ],
    },
    image: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00f5ff"/><stop offset="100%" stop-color="#7b2fff"/></linearGradient></defs><rect x="22" y="14" width="156" height="372" rx="42" fill="url(#g)" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3"/><rect x="38" y="36" width="124" height="316" rx="30" fill="#071020"/><circle cx="100" cy="76" r="10" fill="#ffffff" opacity="0.7"/><rect x="80" y="324" width="40" height="8" rx="4" fill="#ffffff" opacity="0.35"/><circle cx="100" cy="210" r="30" fill="#0af"/></svg>`)}`,
    ratings: {
      performance: 98,
      camera: 96,
      battery: 91,
      connectivity: 95,
    }
  },

  iphone16pro: {
    brand: 'APPLE',
    name: 'iPhone 16 Pro',
    tagline: '// ELEGANCIA PRO CON DISEÑO COMPACTO Y POTENCIA EXTREMA',
    price: 'S/ 5,799',
    verdict: 'El iPhone 16 Pro ofrece el equilibrio perfecto entre rendimiento, cámaras avanzadas y tamaño cómodo. Ideal para quienes buscan una experiencia Pro de Apple con un formato más manejable.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>OLED Super Retina XDR ProMotion</strong>' },
        { key: 'Tamaño', val: '6.3 pulgadas' },
        { key: 'Resolución', val: '2796 × 1290 px — 482 ppi' },
        { key: 'Tasa refresco', val: '<strong>1Hz – 120Hz LTPO</strong>' },
        { key: 'Brillo pico', val: '<strong>2000 nits (HDR)</strong>' },
        { key: 'Protección', val: 'Ceramic Shield frontal' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Apple A18 Pro (3nm)</strong>' },
        { key: 'CPU', val: '6 núcleos (2P + 4E)' },
        { key: 'GPU', val: '6 núcleos — Ray Tracing en tiempo real' },
        { key: 'NPU', val: '<strong>16 núcleos — 35 TOPS</strong>' },
        { key: 'RAM', val: '8 GB LPDDR5X' },
        { key: 'Almacenamiento', val: '128 GB / 256 GB / 512 GB NVMe' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>48MP f/1.78 — Fusion 2nd Gen — OIS</strong>' },
        { key: 'Teleobjetivo', val: '12MP 3× f/2.8 — Tetra-prism' },
        { key: 'Ultra-angular', val: '48MP f/2.2 — 120° FOV' },
        { key: 'Video', val: '<strong>4K 120fps Dolby Vision — Apple Log</strong>' },
        { key: 'Selfie', val: '12MP — autofocus — TrueDepth' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '4352 mAh' },
        { key: 'Carga rápida', val: '<strong>45W USB-C (0→80% en 32 min)</strong>' },
        { key: 'Carga inalámbrica', val: '25W MagSafe / 15W Qi2' },
        { key: 'Autonomía', val: 'Hasta 31 horas de reproducción video' },
      ],
      'CONECTIVIDAD': [
        { key: '5G', val: '<strong>Sub-6GHz + mmWave</strong>' },
        { key: 'Wi-Fi', val: 'Wi-Fi 7 (802.11be)' },
        { key: 'Bluetooth', val: 'Bluetooth 5.3 + UWB' },
        { key: 'Satélite', val: 'SOS vía satélite — Roadside Assistance' },
        { key: 'NFC', val: 'Sí — Apple Pay' },
        { key: 'Puerto', val: 'USB-C (USB 3 — 10 Gbps)' },
      ],
    },
    image: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4dc9ff"/><stop offset="100%" stop-color="#7cc7ff"/></linearGradient></defs><rect x="22" y="14" width="156" height="372" rx="42" fill="url(#g)" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3"/><rect x="38" y="36" width="124" height="316" rx="30" fill="#081623"/><circle cx="100" cy="76" r="10" fill="#ffffff" opacity="0.7"/><rect x="80" y="324" width="40" height="8" rx="4" fill="#ffffff" opacity="0.35"/><circle cx="100" cy="210" r="30" fill="#63d2ff"/></svg>`)}`,
    ratings: {
      performance: 96,
      camera: 94,
      battery: 90,
      connectivity: 95,
    }
  },

  iphone17: {
    brand: 'APPLE',
    name: 'iPhone 17',
    tagline: '// IMAGINACIÓN PROGRESIVA — LA ERA DEL A19',
    price: 'S/ 6,299',
    verdict: 'El iPhone 17 trae nuevo diseño curvado, carga ultra rápida y la mejora definitiva en fotografía cinemática con AI en vivo.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>OLED Super Retina XDR ProMotion</strong>' },
        { key: 'Tamaño', val: '6.1 pulgadas' },
        { key: 'Resolución', val: '2556 × 1179 px — 458 ppi' },
        { key: 'Tasa refresco', val: '<strong>1Hz – 120Hz LTPO</strong>' },
        { key: 'Brillo pico', val: '<strong>2100 nits</strong>' },
        { key: 'Protección', val: 'Ceramic Shield frontal' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Apple A19 (2nm)</strong>' },
        { key: 'CPU', val: '8 núcleos — 2P + 6E' },
        { key: 'GPU', val: '7 núcleos — GPU ray tracing' },
        { key: 'NPU', val: '<strong>18 núcleos — 40 TOPS</strong>' },
        { key: 'RAM', val: '8 GB LPDDR5X' },
        { key: 'Almacenamiento', val: '128 GB / 256 GB / 512 GB' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>48MP f/1.6 — OIS + Photonic Engine</strong>' },
        { key: 'Teleobjetivo', val: '12MP 3× f/2.8 — OIS' },
        { key: 'Ultra-angular', val: '12MP f/2.4 — 120° FOV' },
        { key: 'Video', val: '<strong>4K 120fps Dolby Vision</strong>' },
        { key: 'Selfie', val: '12MP — autofocus — TrueDepth' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '3700 mAh' },
        { key: 'Carga rápida', val: '<strong>50W USB-C</strong>' },
        { key: 'Carga inalámbrica', val: '25W MagSafe' },
        { key: 'Autonomía', val: 'Hasta 28 horas de reproducción de video' },
      ],
      'CONECTIVIDAD': [
        { key: '5G', val: '<strong>Sub-6GHz + mmWave</strong>' },
        { key: 'Wi-Fi', val: 'Wi-Fi 7' },
        { key: 'Bluetooth', val: 'Bluetooth 5.4' },
        { key: 'Satélite', val: 'SOS vía satélite' },
        { key: 'Puerto', val: 'USB-C (USB 3.2)' },
      ],
    },
    image: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff5dcd"/><stop offset="100%" stop-color="#ff9500"/></linearGradient></defs><rect x="22" y="14" width="156" height="372" rx="42" fill="url(#g)" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3"/><rect x="38" y="36" width="124" height="316" rx="30" fill="#081024"/><circle cx="100" cy="76" r="10" fill="#ffffff" opacity="0.75"/><rect x="80" y="324" width="40" height="8" rx="4" fill="#ffffff" opacity="0.3"/><circle cx="100" cy="210" r="28" fill="#fe4f8d"/></svg>`)}`,
    ratings: {
      performance: 99,
      camera: 97,
      battery: 92,
      connectivity: 96,
    }
  },

  iphone16pro: {
    brand: 'APPLE',
    name: 'iPhone 16 Pro',
    tagline: '// ELEGANCIA PRO CON DISEÑO COMPACTO Y POTENCIA EXTREMA',
    price: 'S/ 5,799',
    verdict: 'El iPhone 16 Pro ofrece el equilibrio perfecto entre rendimiento, cámaras avanzadas y tamaño cómodo. Ideal para quienes buscan una experiencia Pro de Apple con un formato más manejable.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>OLED Super Retina XDR ProMotion</strong>' },
        { key: 'Tamaño', val: '6.3 pulgadas' },
        { key: 'Resolución', val: '2796 × 1290 px — 482 ppi' },
        { key: 'Tasa refresco', val: '<strong>1Hz – 120Hz LTPO</strong>' },
        { key: 'Brillo pico', val: '<strong>2000 nits (HDR)</strong>' },
        { key: 'Protección', val: 'Ceramic Shield frontal' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Apple A18 Pro (3nm)</strong>' },
        { key: 'CPU', val: '6 núcleos (2P + 4E)' },
        { key: 'GPU', val: '6 núcleos — Ray Tracing en tiempo real' },
        { key: 'NPU', val: '<strong>16 núcleos — 35 TOPS</strong>' },
        { key: 'RAM', val: '8 GB LPDDR5X' },
        { key: 'Almacenamiento', val: '128 GB / 256 GB / 512 GB NVMe' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>48MP f/1.78 — Fusion 2nd Gen — OIS</strong>' },
        { key: 'Teleobjetivo', val: '12MP 3× f/2.8 — Tetra-prism' },
        { key: 'Ultra-angular', val: '48MP f/2.2 — 120° FOV' },
        { key: 'Video', val: '<strong>4K 120fps Dolby Vision — Apple Log</strong>' },
        { key: 'Selfie', val: '12MP — autofocus — TrueDepth' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '4352 mAh' },
        { key: 'Carga rápida', val: '<strong>45W USB-C (0→80% en 32 min)</strong>' },
        { key: 'Carga inalámbrica', val: '25W MagSafe / 15W Qi2' },
        { key: 'Autonomía', val: 'Hasta 31 horas de reproducción video' },
      ],
      'CONECTIVIDAD': [
        { key: '5G', val: '<strong>Sub-6GHz + mmWave</strong>' },
        { key: 'Wi-Fi', val: 'Wi-Fi 7 (802.11be)' },
        { key: 'Bluetooth', val: 'Bluetooth 5.3 + UWB' },
        { key: 'Satélite', val: 'SOS vía satélite — Roadside Assistance' },
        { key: 'NFC', val: 'Sí — Apple Pay' },
        { key: 'Puerto', val: 'USB-C (USB 3 — 10 Gbps)' },
      ],
    },
    image: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4dc9ff"/><stop offset="100%" stop-color="#7cc7ff"/></linearGradient></defs><rect x="22" y="14" width="156" height="372" rx="42" fill="url(#g)" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3"/><rect x="38" y="36" width="124" height="316" rx="30" fill="#081623"/><circle cx="100" cy="76" r="10" fill="#ffffff" opacity="0.7"/><rect x="80" y="324" width="40" height="8" rx="4" fill="#ffffff" opacity="0.35"/><circle cx="100" cy="210" r="30" fill="#63d2ff"/></svg>`)}`,
    ratings: {
      performance: 96,
      camera: 94,
      battery: 90,
      connectivity: 95,
    }
  },

  iphone13: {
    brand: 'APPLE',
    name: 'iPhone 13',
    tagline: '// CLÁSICO, PODEROSO Y HECHO PARA TODO',
    price: 'S/ 3,499',
    verdict: 'El iPhone 13 sigue siendo un excelente balance entre diseño, batería y cámara. Perfecto para usuarios que buscan la experiencia iOS sólida por menos.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>OLED Super Retina XDR</strong>' },
        { key: 'Tamaño', val: '6.1 pulgadas' },
        { key: 'Resolución', val: '2532 × 1170 px — 460 ppi' },
        { key: 'Tasa refresco', val: '60Hz' },
        { key: 'Brillo pico', val: '1200 nits' },
        { key: 'Protección', val: 'Ceramic Shield' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Apple A15 Bionic</strong>' },
        { key: 'CPU', val: '6 núcleos' },
        { key: 'GPU', val: '4 núcleos' },
        { key: 'NPU', val: '16 núcleos' },
        { key: 'RAM', val: '4 GB' },
        { key: 'Almacenamiento', val: '128 GB / 256 GB / 512 GB' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>12MP f/1.6 — Dual OIS</strong>' },
        { key: 'Ultra-angular', val: '12MP f/2.4' },
        { key: 'Video', val: '<strong>4K Dolby Vision</strong>' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '3240 mAh' },
        { key: 'Carga rápida', val: '20W' },
        { key: 'Carga inalámbrica', val: '15W MagSafe' },
        { key: 'Autonomía', val: 'Hasta 19 horas de reproducción de video' },
      ],
      'CONECTIVIDAD': [
        { key: '5G', val: 'Sub-6GHz' },
        { key: 'Wi-Fi', val: 'Wi-Fi 6' },
        { key: 'Bluetooth', val: 'Bluetooth 5.0' },
        { key: 'NFC', val: 'Sí — Apple Pay' },
        { key: 'Puerto', val: 'Lightning' },
      ],
    },
    image: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff9500"/><stop offset="100%" stop-color="#ff4b52"/></linearGradient></defs><rect x="22" y="14" width="156" height="372" rx="42" fill="url(#g)" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3"/><rect x="38" y="36" width="124" height="316" rx="30" fill="#10131f"/><circle cx="100" cy="76" r="10" fill="#ffffff" opacity="0.75"/><rect x="80" y="324" width="40" height="8" rx="4" fill="#ffffff" opacity="0.35"/><circle cx="100" cy="210" r="28" fill="#ffd16f"/></svg>`)}`,
    ratings: {
      performance: 89,
      camera: 88,
      battery: 84,
      connectivity: 90,
    }
  },

  iphone9: {
    brand: 'APPLE',
    name: 'iPhone 9',
    tagline: '// CLÁSICO PARA USO DIARIO CON TODO LO NECESARIO',
    price: 'S/ 2,199',
    verdict: 'El iPhone 9 combina diseño compacto con rendimiento confiable. Ideal para usuarios que prefieren un teléfono fácil de usar sin renunciar a iOS.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>LCD Retina</strong>' },
        { key: 'Tamaño', val: '6.1 pulgadas' },
        { key: 'Resolución', val: '1792 × 828 px — 326 ppi' },
        { key: 'Tasa refresco', val: '60Hz' },
        { key: 'Brillo pico', val: '625 nits' },
        { key: 'Protección', val: 'Glass front / aluminum frame' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Apple A13 Bionic</strong>' },
        { key: 'CPU', val: '6 núcleos' },
        { key: 'GPU', val: '4 núcleos' },
        { key: 'NPU', val: '8 núcleos' },
        { key: 'RAM', val: '4 GB' },
        { key: 'Almacenamiento', val: '64 GB / 128 GB / 256 GB' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>12MP f/1.8 — OIS</strong>' },
        { key: 'Ultra-angular', val: 'No disponible' },
        { key: 'Video', val: '<strong>4K 60fps</strong>' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '3110 mAh' },
        { key: 'Carga rápida', val: '18W' },
        { key: 'Carga inalámbrica', val: '7.5W Qi' },
        { key: 'Autonomía', val: 'Hasta 17 horas de reproducción de video' },
      ],
      'CONECTIVIDAD': [
        { key: '4G', val: 'LTE Advanced' },
        { key: 'Wi-Fi', val: 'Wi-Fi 5' },
        { key: 'Bluetooth', val: 'Bluetooth 5.0' },
        { key: 'NFC', val: 'Sí — Apple Pay' },
        { key: 'Puerto', val: 'Lightning' },
      ],
    },
    image: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00ff88"/><stop offset="100%" stop-color="#00bfff"/></linearGradient></defs><rect x="22" y="14" width="156" height="372" rx="42" fill="url(#g)" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3"/><rect x="38" y="36" width="124" height="316" rx="30" fill="#071021"/><circle cx="100" cy="76" r="10" fill="#ffffff" opacity="0.75"/><rect x="80" y="324" width="40" height="8" rx="4" fill="#ffffff" opacity="0.35"/><circle cx="100" cy="210" r="24" fill="#6bf2e6"/></svg>`)}`,
    ratings: {
      performance: 78,
      camera: 75,
      battery: 80,
      connectivity: 85,
    }
  },

  s25ultra: {
    brand: 'SAMSUNG',
    name: 'Galaxy S25 Ultra',
    tagline: '// EL ANDROIDE MÁS PODEROSO DEL UNIVERSO — 200MP + AI',
    price: 'S/ 7,499',
    verdict: 'El Galaxy S25 Ultra redefine lo que un smartphone Android puede hacer. Con 200MP de resolución, zoom periscópico 10× y Galaxy AI integrada en cada función, es el dispositivo definitivo para productividad, fotografía y rendimiento extremo.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>Dynamic AMOLED 2X — QHD+</strong>' },
        { key: 'Tamaño', val: '6.9 pulgadas' },
        { key: 'Resolución', val: '3088 × 1440 px — 500 ppi' },
        { key: 'Tasa refresco', val: '<strong>1Hz – 120Hz LTPO4</strong>' },
        { key: 'Brillo pico', val: '<strong>2600 nits</strong>' },
        { key: 'Protección', val: 'Gorilla Glass Armor 2' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Snapdragon 8 Elite (3nm)</strong>' },
        { key: 'CPU', val: 'Oryon V2 — 3.53 GHz' },
        { key: 'GPU', val: 'Adreno 830' },
        { key: 'NPU', val: '<strong>Hexagon — 45 TOPS Galaxy AI</strong>' },
        { key: 'RAM', val: '<strong>12 GB LPDDR5X</strong>' },
        { key: 'Almacenamiento', val: '256 GB / 512 GB / 1 TB UFS 4.0' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>200MP f/1.7 — 1/1.3" — OIS</strong>' },
        { key: 'Teleobjetivo 1', val: '50MP 5× f/3.4 — OIS' },
        { key: 'Teleobjetivo 2', val: '10MP 3× f/2.4' },
        { key: 'Ultra-angular', val: '12MP f/2.2 — 120° FOV' },
        { key: 'Video', val: '<strong>8K 30fps — 4K 120fps</strong>' },
        { key: 'S-Pen', val: 'Integrado — 2.8ms latencia' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '5000 mAh' },
        { key: 'Carga rápida', val: '<strong>65W (0→100% en 32 min)</strong>' },
        { key: 'Carga inalámbrica', val: '25W Qi2 / 15W PowerShare inversa' },
        { key: 'Autonomía', val: 'Hasta 30 horas' },
      ],
      'CONECTIVIDAD': [
        { key: '5G', val: '<strong>Sub-6GHz + mmWave — WiFi 7</strong>' },
        { key: 'Wi-Fi', val: 'Wi-Fi 7 (802.11be)' },
        { key: 'Bluetooth', val: 'Bluetooth 5.3 + UWB' },
        { key: 'Satélite', val: 'Comunicación de emergencia' },
        { key: 'Puerto', val: 'USB-C (USB 3.2 — 20 Gbps)' },
      ],
    },
    image: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#94d2ff"/><stop offset="100%" stop-color="#0066ff"/></linearGradient></defs><rect x="22" y="14" width="156" height="372" rx="42" fill="url(#g)" stroke="#ffffff" stroke-opacity="0.12" stroke-width="3"/><rect x="38" y="36" width="124" height="316" rx="30" fill="#081020"/><circle cx="100" cy="76" r="10" fill="#ffffff" opacity="0.7"/><rect x="80" y="324" width="40" height="8" rx="4" fill="#ffffff" opacity="0.35"/><circle cx="100" cy="210" r="30" fill="#47d7ff"/></svg>`)}`,
    ratings: {
      performance: 98,
      camera: 96,
      battery: 92,
      connectivity: 95,
    }
  },

  pixel9pro: {
    brand: 'GOOGLE',
    name: 'Google Pixel 9 Pro',
    tagline: '// INTELIGENCIA ARTIFICIAL EN ESTADO PURO — GEMINI ON-DEVICE',
    price: 'S/ 4,999',
    verdict: 'El Pixel 9 Pro es la demostración de que Google domina la fotografía computacional. Gemini AI integrado a nivel sistema, siete años de actualizaciones garantizadas, y la mejor cámara nocturna del mercado lo hacen único en su clase.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>LTPO OLED — Super Actua Display</strong>' },
        { key: 'Tamaño', val: '6.3 pulgadas' },
        { key: 'Resolución', val: '2856 × 1280 px — 495 ppi' },
        { key: 'Tasa refresco', val: '<strong>1Hz – 120Hz LTPO</strong>' },
        { key: 'Brillo pico', val: '3000 nits exterior' },
        { key: 'Protección', val: 'Gorilla Glass Victus 2' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Google Tensor G4 (4nm)</strong>' },
        { key: 'CPU', val: '9 núcleos — ARM Cortex-X4' },
        { key: 'GPU', val: 'Immortalis-G715' },
        { key: 'NPU', val: '<strong>Gemini Nano 2 — on-device AI</strong>' },
        { key: 'RAM', val: '16 GB LPDDR5' },
        { key: 'Almacenamiento', val: '128 GB / 256 GB / 512 GB / 1 TB' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>50MP f/1.68 — 1/1.31" — OIS</strong>' },
        { key: 'Teleobjetivo', val: '48MP 5× f/2.8 — OIS' },
        { key: 'Ultra-angular', val: '48MP f/1.7 — Macro autofocus' },
        { key: 'IA fotográfica', val: '<strong>Magic Eraser — Best Take — Video Boost</strong>' },
        { key: 'Video', val: '4K 60fps — 1080p 240fps' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '5050 mAh' },
        { key: 'Carga rápida', val: '<strong>45W (0→50% en 20 min)</strong>' },
        { key: 'Carga inalámbrica', val: '23W Qi2' },
        { key: 'Autonomía', val: 'Hasta 31 horas' },
      ],
      'CONECTIVIDAD': [
        { key: '5G', val: '<strong>Sub-6GHz + mmWave</strong>' },
        { key: 'Wi-Fi', val: 'Wi-Fi 7' },
        { key: 'Bluetooth', val: 'Bluetooth 5.3 + UWB' },
        { key: 'Actualizaciones', val: '<strong>7 años — OS + Seguridad</strong>' },
        { key: 'Puerto', val: 'USB-C (USB 3.2)' },
      ],
    }
  },

  xiaomi15ultra: {
    brand: 'XIAOMI',
    name: 'Xiaomi 15 Ultra',
    tagline: '// LEICA MASTER PHOTOGRAPHY — 6000mAh — 90W WIRELESS',
    price: 'S/ 5,499',
    verdict: 'El Xiaomi 15 Ultra es el rey de la carga rápida y la fotografía Leica. Con 6000mAh de batería de silicio-carbono y carga inalámbrica de 90W, establece un nuevo estándar en autonomía. Las ópticas Leica con sensor de 1 pulgada rivalizan con cámaras compactas.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>LTPO4 AMOLED — 2K</strong>' },
        { key: 'Tamaño', val: '6.73 pulgadas' },
        { key: 'Resolución', val: '3200 × 1440 px — 522 ppi' },
        { key: 'Tasa refresco', val: '<strong>1Hz – 120Hz LTPO</strong>' },
        { key: 'Brillo pico', val: '3200 nits' },
        { key: 'Protección', val: 'Xiaomi Shield Glass' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Snapdragon 8 Elite (3nm)</strong>' },
        { key: 'RAM', val: '16 GB LPDDR5X' },
        { key: 'Almacenamiento', val: '256 GB / 512 GB / 1 TB UFS 4.0' },
        { key: 'GPU', val: 'Adreno 830' },
        { key: 'Enfriamiento', val: 'Vapor Chamber 5.000 mm²' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>200MP f/1.4 — 1" Leica — OIS</strong>' },
        { key: 'Teleobjetivo', val: '50MP 10× f/2.5 — Leica OIS' },
        { key: 'Ultra-angular', val: '50MP f/1.8 — Leica' },
        { key: 'Video', val: '<strong>8K 30fps — 4K 120fps</strong>' },
        { key: 'Apertura', val: 'Variable f/1.4 – f/4.0' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '<strong>6000 mAh — Silicio-Carbono</strong>' },
        { key: 'Carga cable', val: '<strong>100W — 0→100% en 19 min</strong>' },
        { key: 'Carga inalámbrica', val: '<strong>90W — récord mundial</strong>' },
        { key: 'Carga inversa', val: '30W' },
      ],
      'CONECTIVIDAD': [
        { key: '5G', val: 'Sub-6GHz + mmWave' },
        { key: 'Wi-Fi', val: 'Wi-Fi 7' },
        { key: 'Bluetooth', val: 'Bluetooth 5.4' },
        { key: 'Infrarrojos', val: 'Sí — control universal' },
        { key: 'Puerto', val: 'USB-C (USB 3.2)' },
      ],
    }
  },

  oneplus13: {
    brand: 'ONEPLUS',
    name: 'OnePlus 13',
    tagline: '// NEVER SETTLE — HASSELBLAD + 6000mAh + 100W',
    price: 'S/ 3,999',
    verdict: 'El OnePlus 13 ofrece rendimiento flagship a precio competitivo. Con Snapdragon 8 Elite, carga de 100W y colaboración Hasselblad, demuestra que no hay que sacrificar calidad por precio. La relación rendimiento/precio del mercado.',
    specs: {
      'PANTALLA': [
        { key: 'Tipo', val: '<strong>LTPO4 AMOLED — 2K ProXDR</strong>' },
        { key: 'Tamaño', val: '6.82 pulgadas' },
        { key: 'Resolución', val: '3168 × 1440 px — 510 ppi' },
        { key: 'Tasa refresco', val: '<strong>1Hz – 120Hz</strong>' },
        { key: 'Brillo pico', val: '4500 nits' },
        { key: 'Protección', val: 'Gorilla Glass Victus 2' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Snapdragon 8 Elite (3nm)</strong>' },
        { key: 'RAM', val: '12 GB / 16 GB LPDDR5X' },
        { key: 'Almacenamiento', val: '256 GB / 512 GB UFS 4.0' },
        { key: 'Enfriamiento', val: 'Cryo-Velocity Vapor Chamber' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '<strong>50MP f/1.6 — Hasselblad — OIS</strong>' },
        { key: 'Teleobjetivo', val: '50MP 3× f/2.6' },
        { key: 'Ultra-angular', val: '50MP f/2.0' },
        { key: 'Video', val: '4K 120fps — Hasselblad Pro Video' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '<strong>6000 mAh — Silicio-Carbono</strong>' },
        { key: 'Carga rápida', val: '<strong>100W SUPERVOOC (0→100% en 36 min)</strong>' },
        { key: 'Carga inalámbrica', val: '50W AirVOOC' },
        { key: 'Autonomía', val: 'Hasta 2 días de uso moderado' },
      ],
      'CONECTIVIDAD': [
        { key: '5G', val: 'Sub-6GHz' },
        { key: 'Wi-Fi', val: 'Wi-Fi 7' },
        { key: 'Bluetooth', val: 'Bluetooth 5.4' },
        { key: 'NFC', val: 'Sí' },
        { key: 'Alerta deslizante', val: 'Sí — 3 posiciones' },
      ],
    }
  },

  zfold6: {
    brand: 'SAMSUNG',
    name: 'Galaxy Z Fold 6',
    tagline: '// EL FUTURO SE DOBLA — TABLET + SMARTPHONE EN UNO',
    price: 'S/ 8,999',
    verdict: 'El Galaxy Z Fold 6 lleva los plegables a la madurez definitiva. Con bisagra reforzada, pantalla interior sin arrugas visibles y Galaxy AI optimizada para pantalla grande, es el dispositivo más versátil del mercado. Una tablet que cabe en el bolsillo.',
    specs: {
      'PANTALLA INTERIOR': [
        { key: 'Tipo', val: '<strong>Dynamic AMOLED 2X — QXGA+</strong>' },
        { key: 'Tamaño', val: '<strong>7.6 pulgadas desplegada</strong>' },
        { key: 'Resolución', val: '2160 × 1856 px' },
        { key: 'Tasa refresco', val: '<strong>1Hz – 120Hz</strong>' },
        { key: 'Brillo pico', val: '2600 nits' },
      ],
      'PANTALLA EXTERIOR': [
        { key: 'Tipo', val: 'Dynamic AMOLED 2X' },
        { key: 'Tamaño', val: '6.3 pulgadas' },
        { key: 'Resolución', val: '2376 × 968 px — 410 ppi' },
        { key: 'Tasa refresco', val: '48Hz – 120Hz' },
      ],
      'RENDIMIENTO': [
        { key: 'Procesador', val: '<strong>Snapdragon 8 Gen 3 (4nm)</strong>' },
        { key: 'RAM', val: '12 GB LPDDR5X' },
        { key: 'Almacenamiento', val: '256 GB / 512 GB / 1 TB UFS 4.0' },
        { key: 'Bisagra', val: '<strong>Flexlock — 200.000 pliegues</strong>' },
      ],
      'CÁMARAS': [
        { key: 'Principal', val: '50MP f/1.8 — OIS' },
        { key: 'Teleobjetivo', val: '10MP 3× f/2.4' },
        { key: 'Ultra-angular', val: '12MP f/2.2' },
        { key: 'Interior', val: '4MP Under-display' },
        { key: 'Exterior', val: '10MP selfie' },
      ],
      'BATERÍA': [
        { key: 'Capacidad', val: '4400 mAh (batería doble)' },
        { key: 'Carga rápida', val: '25W' },
        { key: 'Carga inalámbrica', val: '15W Qi2' },
        { key: 'Resistencia', val: '<strong>IPX8 — sumergible 1.5m</strong>' },
      ],
    }
  },
};

// ===== CUSTOM CURSOR =====
const cursor    = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    cursorTrail.style.left = e.clientX + 'px';
    cursorTrail.style.top  = e.clientY + 'px';
  }, 80);
});

document.querySelectorAll('a, button, .phone-card, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '20px';
    cursor.style.height = '20px';
    cursorTrail.style.width  = '50px';
    cursorTrail.style.height = '50px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '10px';
    cursor.style.height = '10px';
    cursorTrail.style.width  = '32px';
    cursorTrail.style.height = '32px';
  });
});

// ===== CANVAS BACKGROUND — GRID + DOTS =====
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas ? canvas.getContext('2d') : null;

function resizeCanvas() {
  if (!canvas || !ctx) return;
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let gridOffset = 0;

function drawGrid() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background gradient
  const grad = ctx.createRadialGradient(
    canvas.width / 2, canvas.height / 2, 0,
    canvas.width / 2, canvas.height / 2, canvas.width * 0.8
  );
  grad.addColorStop(0, 'rgba(0, 30, 60, 0.4)');
  grad.addColorStop(1, 'rgba(2, 4, 8, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Grid lines
  const spacing = 60;
  const offset  = gridOffset % spacing;
  ctx.strokeStyle = 'rgba(0, 245, 255, 0.04)';
  ctx.lineWidth   = 1;

  for (let x = -spacing + offset; x < canvas.width + spacing; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = -spacing + offset; y < canvas.height + spacing; y += spacing) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Glowing dots at intersections
  ctx.fillStyle = 'rgba(0, 245, 255, 0.12)';
  for (let x = offset; x < canvas.width; x += spacing) {
    for (let y = offset; y < canvas.height; y += spacing) {
      ctx.beginPath();
      ctx.arc(x, y, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  gridOffset += 0.3;
}

// Horizontal scan line
let scanY = 0;
function drawScan() {
  if (!ctx || !canvas) return;
  const scanGrad = ctx.createLinearGradient(0, scanY - 60, 0, scanY + 60);
  scanGrad.addColorStop(0, 'rgba(0, 245, 255, 0)');
  scanGrad.addColorStop(0.5, 'rgba(0, 245, 255, 0.04)');
  scanGrad.addColorStop(1, 'rgba(0, 245, 255, 0)');
  ctx.fillStyle = scanGrad;
  ctx.fillRect(0, scanY - 60, canvas.width, 120);
  scanY += 1.5;
  if (scanY > canvas.height) scanY = 0;
}

function animateCanvas() {
  if (!ctx || !canvas) return;
  drawGrid();
  drawScan();
  requestAnimationFrame(animateCanvas);
}
animateCanvas();

// ===== PARTICLES =====
const particlesContainer = document.getElementById('particles');

function createParticle() {
  if (!particlesContainer) return;
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.setProperty('--dur',   (6 + Math.random() * 10) + 's');
  p.style.setProperty('--delay', (Math.random() * 8) + 's');

  const colors = ['#00f5ff', '#0066ff', '#7c3aed', '#ff6b35'];
  p.style.background = colors[Math.floor(Math.random() * colors.length)];

  particlesContainer.appendChild(p);
  setTimeout(() => p.remove(), 20000);
}

setInterval(createParticle, 600);
for (let i = 0; i < 20; i++) createParticle();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target; clearInterval(timer); }
    else el.textContent = Math.floor(start);
  }, 16);
}

// ===== BENCHMARK BARS ANIMATION =====
function animateBars() {
  document.querySelectorAll('.bm-bar').forEach(bar => {
    bar.style.width = bar.dataset.width + '%';
  });
}

// ===== INTERSECTION OBSERVER =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    // Counter
    if (entry.target.classList.contains('counter')) {
      const target = parseInt(entry.target.dataset.target);
      animateCounter(entry.target, target);
    }

    // Benchmark bars
    if (entry.target.classList.contains('compare-banner')) {
      animateBars();
    }

    // Phone cards stagger
    if (entry.target.classList.contains('phones-grid')) {
      const cards = entry.target.querySelectorAll('.phone-card');
      cards.forEach((card, i) => {
        card.style.animationDelay = (i * 0.1) + 's';
        card.style.animationFillMode = 'both';
      });
    }

    // Tech cards
    if (entry.target.classList.contains('tech-grid')) {
      const cards = entry.target.querySelectorAll('.tech-card');
      cards.forEach((card, i) => {
        card.style.animation = `fadeInUp 0.5s ${i * 0.08}s ease both`;
      });
    }

    observer.unobserve(entry.target);
  });
}, { threshold: 0.2 });

document.querySelectorAll('.counter, .compare-banner, .phones-grid, .tech-grid').forEach(el => {
  observer.observe(el);
});

// ===== RENDER PHONES GRID =====
function renderPhonesGrid() {
  const phonesGrid = document.getElementById('phonesGrid');
  if (!phonesGrid) return;

  const applePhones = Object.entries(phoneData).filter(([_, data]) => data.brand === 'APPLE');
  
  phonesGrid.innerHTML = applePhones.map(([id, data]) => `
    <div class="phone-card" data-id="${id}" data-category="all" onclick="openModal('${id}')">
      <div class="card-image">
        ${data.image ? `<img src="${data.image}" alt="${data.name}" />` : '<div class="no-image">Sin imagen</div>'}
      </div>
      <div class="card-header">
        <h3 class="card-brand">${data.brand}</h3>
        <p class="card-name">${data.name}</p>
      </div>
      <div class="card-body">
        <p class="card-tagline">${data.tagline}</p>
        <div class="card-stats">
          <span class="stat-item">⚡ ${data.ratings?.performance || 0}%</span>
          <span class="stat-item">📷 ${data.ratings?.camera || 0}%</span>
          <span class="stat-item">🔋 ${data.ratings?.battery || 0}%</span>
        </div>
      </div>
      <div class="card-footer">
        <span class="card-price">${data.price}</span>
        <button class="card-btn">VER SPECS</button>
      </div>
    </div>
  `).join('');
}

renderPhonesGrid();

// ===== FILTER BUTTONS =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const cards  = document.querySelectorAll('.phone-card');

    cards.forEach((card, i) => {
      const match = filter === 'all' || card.dataset.category === filter;
      if (match) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        card.offsetHeight; // force reflow
        card.style.animation = `fadeInUp 0.4s ${i * 0.08}s ease both`;
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== MODAL =====
function buildModalContent(id) {
  const d = phoneData[id];
  if (!d) return '<p>Datos no disponibles.</p>';

  let specsHTML = '';
  for (const [groupName, rows] of Object.entries(d.specs)) {
    specsHTML += `
      <div class="specs-group">
        <div class="specs-group-title">// ${groupName}</div>
        <div class="specs-list">
          ${rows.map(r => `
            <div class="spec-row">
              <span class="spec-key">${r.key}</span>
              <span class="spec-val">${r.val}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="modal-divider"></div>
    `;
  }

  return `
    <div class="modal-brand">${d.brand}</div>
    <div class="modal-title">${d.name}</div>
    <div class="modal-tagline">${d.tagline}</div>
    <div class="modal-divider"></div>
    ${specsHTML}
    <div class="modal-price-big">${d.price}</div>
    <div class="modal-verdict">${d.verdict}</div>
  `;
}

function openModal(id) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  content.innerHTML = buildModalContent(id);
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Close with ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ===== SMOOTH SCROLL for nav links =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ===== CARD 3D TILT EFFECT =====
document.querySelectorAll('.phone-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect  = card.getBoundingClientRect();
    const x     = e.clientX - rect.left;
    const y     = e.clientY - rect.top;
    const centerX = rect.width  / 2;
    const centerY = rect.height / 2;
    const rotateX =  ((y - centerY) / centerY) * -6;
    const rotateY =  ((x - centerX) / centerX) *  6;
    card.style.transform = `translateY(-6px) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== GLITCH TEXT RANDOM TRIGGER =====
setInterval(() => {
  const glitch = document.querySelector('.glitch');
  if (glitch) {
    glitch.style.animation = 'none';
    glitch.offsetHeight;
    glitch.style.animation = '';
  }
}, 5000);

// ===== PAGE LOAD REVEAL =====
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});

function formatPreview(data) {
  if (!data) return '<div class="preview-empty">Selecciona un modelo para ver sus datos.</div>';
  return `
    ${data.image ? `<img src="${data.image}" alt="${data.name}" />` : ''}
    <div class="preview-brand">${data.brand}</div>
    <div class="preview-name">${data.name}</div>
    <div class="preview-price">${data.price}</div>
    <div class="preview-tagline">${data.tagline}</div>
  `;
}

function renderCompareChart(idA, idB) {
  const a = phoneData[idA];
  const b = phoneData[idB];
  const metricNames = ['performance', 'camera', 'battery', 'connectivity'];

  if (!a || !b) {
    compareChartSvg.innerHTML = '';
    compareLegend.innerHTML = '<div class="legend-item">Selecciona dos iPhones para ver la comparación circular.</div>';
    chartScoreA.textContent = '';
    chartScoreB.textContent = '';
    return;
  }

  const scoresA = metricNames.map(metric => a.ratings?.[metric] ?? 0);
  const scoresB = metricNames.map(metric => b.ratings?.[metric] ?? 0);
  const averageA = Math.round(scoresA.reduce((sum, value) => sum + value, 0) / scoresA.length);
  const averageB = Math.round(scoresB.reduce((sum, value) => sum + value, 0) / scoresB.length);

  const radiusA = 100;
  const radiusB = 80;
  const circumferenceA = 2 * Math.PI * radiusA;
  const circumferenceB = 2 * Math.PI * radiusB;
  const dashOffsetA = circumferenceA * (1 - averageA / 100);
  const dashOffsetB = circumferenceB * (1 - averageB / 100);

  compareChartSvg.innerHTML = `
    <circle class="chart-ring chart-ring-bg" cx="130" cy="130" r="${radiusA}" />
    <circle class="chart-ring chart-ring-bg inner" cx="130" cy="130" r="${radiusB}" />
    <circle class="chart-ring chart-ring-a" cx="130" cy="130" r="${radiusA}" stroke-dasharray="${circumferenceA}" stroke-dashoffset="${dashOffsetA}" />
    <circle class="chart-ring chart-ring-b inner" cx="130" cy="130" r="${radiusB}" stroke-dasharray="${circumferenceB}" stroke-dashoffset="${dashOffsetB}" />
  `;

  chartScoreA.textContent = `${averageA}% ${a.name}`;
  chartScoreB.textContent = `${averageB}% ${b.name}`;

  compareLegend.innerHTML = metricNames.map(metric => {
    const label = metric.charAt(0).toUpperCase() + metric.slice(1);
    return `
      <div class="legend-item">
        <span class="legend-dot"></span>
        <span>${label}: ${a.ratings?.[metric] ?? '—'} / ${b.ratings?.[metric] ?? '—'}</span>
      </div>
    `;
  }).join('');
}

function updateCompare() {
  const idA = compareSelect1.value;
  const idB = compareSelect2.value;
  preview1.innerHTML = formatPreview(phoneData[idA]);
  preview2.innerHTML = formatPreview(phoneData[idB]);
  renderCompareChart(idA, idB);
}

function populateCompareOptions() {
  const appleEntries = Object.entries(phoneData).filter(([_, data]) => data.brand === 'APPLE');
  const entries = appleEntries.length >= 2 ? appleEntries : Object.entries(phoneData);

  compareSelect1.innerHTML = '<option value="">— Seleccionar —</option>' +
    entries.map(([id, data]) => `<option value="${id}">${data.name}</option>`).join('');
  compareSelect2.innerHTML = compareSelect1.innerHTML;

  if (entries.length >= 2) {
    compareSelect1.value = entries[0][0];
    compareSelect2.value = entries[1][0];
  }

  updateCompare();
}

const compareSelect1 = document.getElementById('select1');
const compareSelect2 = document.getElementById('select2');
const preview1 = document.getElementById('preview1');
const preview2 = document.getElementById('preview2');
const compareChartSvg = document.getElementById('compareChartSvg');
const compareLegend = document.getElementById('compareLegend');
const chartScoreA = document.getElementById('chartScoreA');
const chartScoreB = document.getElementById('chartScoreB');

if (compareSelect1 && compareSelect2 && preview1 && preview2 && compareChartSvg && compareLegend && chartScoreA && chartScoreB) {
  compareSelect1.addEventListener('change', updateCompare);
  compareSelect2.addEventListener('change', updateCompare);
  populateCompareOptions();
}

console.log(`
%c[NEXUS] Sistema iniciado — v2.0.47
%cCatálogo de celulares futurista cargado correctamente.
`, 'color:#00f5ff;font-family:monospace;font-size:14px;font-weight:bold',
   'color:#6b9db8;font-family:monospace;font-size:11px');
