/**
 * SpecVisualizationAdvancedEngine - Interactive radar and bar chart visualizations
 * for Spec Ledger phone comparison demo.
 * Supports multi-device overlays and animated transitions.
 * 
 * @module SpecVisualizationAdvancedEngine
 * @version 1.0.0
 * @date 2026-12-21
 */

export class SpecVisualizationAdvancedEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.devices = [];
    this.metrics = ['performance', 'battery', 'display', 'camera', 'storage'];
  }

  setDevices(devices) {
    this.devices = devices;
    this.render();
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (this.devices.length === 0) return;
    this.drawRadar();
  }

  drawRadar() {
    const cx = this.canvas.width / 2;
    const cy = this.canvas.height / 2;
    const radius = Math.min(cx, cy) * 0.7;
    const angleStep = (Math.PI * 2) / this.metrics.length;

    // Grid
    this.ctx.strokeStyle = '#333';
    for (let r = 0.2; r <= 1; r += 0.2) {
      this.ctx.beginPath();
      for (let i = 0; i <= this.metrics.length; i++) {
        const a = i * angleStep - Math.PI / 2;
        const x = cx + Math.cos(a) * radius * r;
        const y = cy + Math.sin(a) * radius * r;
        if (i === 0) this.ctx.moveTo(x, y);
        else this.ctx.lineTo(x, y);
      }
      this.ctx.stroke();
    }

    // Axes
    this.metrics.forEach((m, i) => {
      const a = i * angleStep - Math.PI / 2;
      this.ctx.beginPath();
      this.ctx.moveTo(cx, cy);
      this.ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
      this.ctx.stroke();
      this.ctx.fillStyle = '#fff';
      this.ctx.fillText(m, cx + Math.cos(a) * (radius + 20), cy + Math.sin(a) * (radius + 20));
    });

    // Devices
    const colors = ['#00FFFF', '#FF00FF', '#FFFF00', '#00FF00'];
    this.devices.forEach((dev, di) => {
      this.ctx.strokeStyle = colors[di % colors.length];
      this.ctx.beginPath();
      this.metrics.forEach((m, i) => {
        const val = (dev.specs[m] || 50) / 100;
        const a = i * angleStep - Math.PI / 2;
        const x = cx + Math.cos(a) * radius * val;
        const y = cy + Math.sin(a) * radius * val;
        if (i === 0) this.ctx.moveTo(x, y);
        else this.ctx.lineTo(x, y);
      });
      this.ctx.closePath();
      this.ctx.stroke();
    });
  }

  animateTo(newDevices, duration = 500) {
    const start = performance.now();
    const startDevices = JSON.parse(JSON.stringify(this.devices));
    const loop = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Simple lerp of specs
      const interpolated = newDevices.map((nd, i) => {
        const sd = startDevices[i] || { specs: {} };
        const specs = {};
        this.metrics.forEach(m => {
          specs[m] = (sd.specs[m] || 0) * (1 - t) + (nd.specs[m] || 0) * t;
        });
        return { ...nd, specs };
      });
      this.setDevices(interpolated);
      if (t < 1) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  exportImage() {
    return this.canvas.toDataURL('image/png');
  }
}

export class BarChartEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  render(data, labels) {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const barWidth = this.canvas.width / data.length * 0.6;
    const max = Math.max(...data, 1);
    data.forEach((val, i) => {
      const h = (val / max) * (this.canvas.height - 40);
      const x = i * (this.canvas.width / data.length) + 20;
      this.ctx.fillStyle = '#00FFFF';
      this.ctx.fillRect(x, this.canvas.height - h - 20, barWidth, h);
      this.ctx.fillStyle = '#fff';
      this.ctx.fillText(labels[i] || '', x, this.canvas.height - 5);
    });
  }
}

export const VizPresets = {
  demoDevices: [
    { name: 'Phone A', specs: { performance: 85, battery: 70, display: 90, camera: 80, storage: 75 } },
    { name: 'Phone B', specs: { performance: 70, battery: 85, display: 75, camera: 90, storage: 60 } }
  ]
};

console.log('SpecVisualizationAdvancedEngine loaded - UI-Demo-interactive daily addition 2026-12-21');
