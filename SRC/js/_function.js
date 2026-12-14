new WOW().init();


var Stars = {
  canvas: null,
  context: null,
  circleArray: [],
  colorArray: [
                '#FFFFFF',
                '#FFFFFF',
                '#FFFFFF',
                '#F1D5AB',
                '#F1D5AB',
                '#F1D5AB',
                '#8BB3C3',
                '#8BB3C3',
                '#8BB3C3',
                '#DAD3C1',
                '#D4B6B0',
                '#71878D',
                '#213B3D',
                '#D7967A',
                '#0A95DC'
              ],

  radius: 0.5,

  //  INIT
  init: function () {
    this.canvas = document.getElementById('stars');
    //this.canvas.width = window.innerWidth;
    this.canvas.width = document.getElementById('container-main').offsetWidth;
    this.canvas.height = window.innerHeight;
    this.canvas.style.display = 'block';
    this.context = this.canvas.getContext('2d');

    window.addEventListener('resize', this.resize);

    this.prepare();
    this.animate();
  },

  //  CIRCLE
  Circle: function (x, y, dx, dy, radius, fill) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius;

    this.draw = function () {
      Stars.context.beginPath();
      Stars.context.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
      Stars.context.fillStyle = fill;
      Stars.context.fill();
    };

    this.update = function () {
      if (this.x + this.radius > Stars.canvas.width || this.x - this.radius < 0) this.dx = -this.dx;
      if (this.y + this.radius > Stars.canvas.height || this.y - this.radius < 0) this.dy = -this.dy;

      this.x += this.dx;
      this.y += this.dy;

      this.draw();
    };
  },

  //  PREPARE
  prepare: function () {
    this.circleArray = [];

    for (var i = 0; i < 3000; i++) {
      var radius = Stars.radius;
      var x = Math.random() * (this.canvas.width - radius * 2) + radius;
      var y = Math.random() * (this.canvas.height - radius * 2) + radius;
      var dx = (Math.random() - 0.5) * 0.4;
      var dy = (Math.random() - 0.5) * 0.4;
      var fill = this.colorArray[Math.floor(Math.random() * this.colorArray.length)];

      this.circleArray.push(new this.Circle(x, y, dx, dy, radius, fill));
    }
  },

  //  ANIMATE
  animate: function () {
    requestAnimationFrame(Stars.animate);
    Stars.context.clearRect(0, 0, Stars.canvas.width, Stars.canvas.height);

    for (var i = 0; i < Stars.circleArray.length; i++) {
      var circle = Stars.circleArray[i];
      circle.update();
    }
  },

  //  RESIZE
  resize: function () {
    Stars.canvas.width = document.getElementById('container-main').offsetWidth;
    Stars.canvas.height = window.innerHeight;
  }
};

Stars.init();

function addGlassRefraction(glass) {
  const filterId = 'glass-cursor-refraction';
  const refraction = `url("#${filterId}") blur(1.5px) saturate(1.35) brightness(1.14)`;
  if (!CSS.supports('backdrop-filter', refraction)) return;

  const map = document.createElement('canvas');
  const resolution = 256;
  map.width = map.height = resolution;
  const context = map.getContext('2d');
  if (!context) return;

  const image = context.createImageData(resolution, resolution);
  const radius = resolution / 2;
  for (let y = 0; y < resolution; y++) {
    for (let x = 0; x < resolution; x++) {
      const dx = (x + 0.5 - radius) / radius;
      const dy = (y + 0.5 - radius) / radius;
      const distance = Math.min(Math.hypot(dx, dy), 1);
      // Sample toward the center to magnify the background, bending it more at the rim.
      const strength = 0.22 + 0.12 * distance ** 4;
      const pixel = (y * resolution + x) * 4;
      image.data[pixel] = 255 * (0.5 - dx * strength);
      image.data[pixel + 1] = 255 * (0.5 - dy * strength);
      image.data[pixel + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML = `
    <filter id="${filterId}" x="0%" y="0%" width="100%" height="100%"
      primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
      <feImage href="${map.toDataURL()}" x="0" y="0" width="1" height="1"
        preserveAspectRatio="none" result="displacement" />
      <feDisplacementMap in="SourceGraphic" in2="displacement" scale="0.6"
        xChannelSelector="R" yChannelSelector="G" result="refracted" />
      <feComposite in="refracted" in2="SourceGraphic" operator="arithmetic" k2="0.85" k3="0.15" />
    </filter>
  `;
  document.body.appendChild(svg);
  glass.style.backdropFilter = refraction;
}

function initGlassCursor(section) {
  const glass = document.createElement('span');
  glass.className = 'glass-cursor';
  glass.setAttribute('aria-hidden', 'true');
  glass.hidden = true;
  section.appendChild(glass);
  addGlassRefraction(glass);

  function hideGlass() {
    glass.hidden = true;
  }

  section.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') {
      hideGlass();
      return;
    }

    const bounds = section.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    glass.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    glass.hidden = false;
  });

  section.addEventListener('pointerleave', hideGlass);
  section.addEventListener('pointercancel', hideGlass);
  window.addEventListener('blur', hideGlass);
  window.addEventListener('scroll', hideGlass, { capture: true, passive: true });
}

initGlassCursor(document.getElementById('container-main'));



(function () {
  var dialog = document.getElementById('modal-info');
  if (!dialog) return;

  var body = dialog.querySelector('.modal-info__body');
  var visit = dialog.querySelector('.modal-info__visit');
  var pressedBackdrop = false;
  var closeAnimation = null;

  document.getElementById('container-projects').addEventListener('click', function (event) {
    var trigger = event.target.closest('.project-info[data-project-info]');
    if (!trigger || dialog.open) return;

    var description = document.getElementById(trigger.dataset.projectInfo);
    var project = trigger.closest('.tile-project').querySelector('.project-link[href]');
    if (!description || !project) return;

    body.replaceChildren(description.content.cloneNode(true));
    visit.href = project.href;
    visit.target = project.target;
    visit.setAttribute('aria-label', project.target === '_blank' ? 'Open project (opens in a new tab)' : 'Open project');
    dialog.showModal();
    body.scrollTop = 0;
  });

  function isBackdrop(event) {
    if (event.target !== dialog) return false;
    var bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX >= bounds.right ||
      event.clientY < bounds.top || event.clientY >= bounds.bottom;
  }

  function closeDialog() {
    if (!dialog.open || closeAnimation) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close();
      return;
    }

    closeAnimation = dialog.animate(
      { opacity: [getComputedStyle(dialog).opacity, 0] },
      { duration: 500, easing: 'ease-out', fill: 'forwards' }
    );
    closeAnimation.onfinish = function () {
      dialog.close();
      closeAnimation.cancel();
      closeAnimation = null;
    };
  }

  dialog.addEventListener('pointerdown', function (event) {
    pressedBackdrop = isBackdrop(event);
  });

  dialog.addEventListener('click', function (event) {
    var clickedBackdrop = isBackdrop(event);
    var clickedVisit = visit.contains(event.target);
    var closeOnContentTap = getComputedStyle(dialog).getPropertyValue('--modal-info-close-on-content-tap').trim() === '1';

    if ((pressedBackdrop && clickedBackdrop) ||
        (closeOnContentTap && !clickedBackdrop && !clickedVisit) ||
        (!closeOnContentTap && clickedVisit)) {
      closeDialog();
    }

    pressedBackdrop = false;
  });

  dialog.addEventListener('cancel', function (event) {
    event.preventDefault();
    closeDialog();
  });
}());

