'use strict';

/* CORVUS-114 3D model. Loads only when the visitor asks for it, so the page
   stays light (the GLB is about 3.6 MB). The static render stays on failure. */
const MODEL = {
  src: 'assets/models/corvus-114.glb',
  lib: 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js',
  alt: 'Interactive 3D model of the CORVUS-114 exploded assembly',
};

const btn = document.getElementById('mvbtn');
const box = document.getElementById('corvus-viewer');

if (btn && box && location.protocol.startsWith('http')) {
  btn.hidden = false;
  btn.addEventListener('click', () => {
    btn.disabled = true;
    btn.textContent = 'Loading the 3D model...';
    const still = box.innerHTML;
    const fail = () => { box.innerHTML = still; btn.textContent = 'The 3D model could not load.'; };

    const lib = document.createElement('script');
    lib.type = 'module';
    lib.src = MODEL.lib;
    lib.onerror = fail;
    document.head.appendChild(lib);

    const mv = document.createElement('model-viewer');
    const attrs = { src: MODEL.src, alt: MODEL.alt, 'camera-controls': '', 'touch-action': 'pan-y',
      'camera-orbit': '55deg 72deg auto', 'shadow-intensity': '0.6', loading: 'eager' };
    Object.entries(attrs).forEach(([k, v]) => mv.setAttribute(k, v));
    mv.addEventListener('load', () => { btn.textContent = 'Drag to rotate, scroll to zoom.'; });
    mv.addEventListener('error', fail);
    box.replaceChildren(mv);
  });
}
