/**
 * Rose Milk – Scroll-controlled canvas animation
 * GSAP ScrollTrigger | scrub:true | pin:true | pinSpacing:true
 * Scroll distance = 40 frames × 60px = 2400px
 */

(function () {

  var FRAME_COUNT   = 40;
  var SCROLL_TRAVEL = FRAME_COUNT * 60; // 2400 px

  var canvas, ctx, images, loadedCount, currentIdx, gsapReady;

  function pad(n) {
    return String(n).padStart(3, '0');
  }

  /* ── Size canvas to fill the section ───────────── */
  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  /* ── Draw a frame, cover-fitted ─────────────────── */
  function drawFrame(idx) {
    if (idx < 0)               idx = 0;
    if (idx >= FRAME_COUNT)    idx = FRAME_COUNT - 1;
    currentIdx = idx;

    var img = images[idx];
    if (!img || !img.complete || !img.naturalWidth) return;

    var cw = canvas.width;
    var ch = canvas.height;
    var ir = img.naturalWidth / img.naturalHeight;
    var cr = cw / ch;
    var dw, dh, dx, dy;

    if (cr > ir) {
      dw = cw;      dh = cw / ir;
      dx = 0;       dy = (ch - dh) / 2;
    } else {
      dh = ch;      dw = ch * ir;
      dy = 0;       dx = (cw - dw) / 2;
    }

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  /* ── Set up GSAP ScrollTrigger ───────────────────── */
  function setupGSAP() {
    if (gsapReady) return; // only run once
    gsapReady = true;

    gsap.registerPlugin(ScrollTrigger);

    var proxy = { f: 0 };

    gsap.to(proxy, {
      f    : FRAME_COUNT - 1,
      ease : 'none',
      onUpdate : function () {
        drawFrame(Math.round(proxy.f));
      },
      scrollTrigger : {
        trigger      : '#anim-section',
        start        : 'top top',
        end          : '+=' + SCROLL_TRAVEL,
        scrub        : true,
        pin          : true,
        pinSpacing   : true,
        anticipatePin: 1,
        onLeave      : function () {
          // canvas fades out after user scrolls past
          canvas.style.opacity = '0';
        },
        onEnterBack  : function () {
          canvas.style.opacity = '1';
          drawFrame(currentIdx);
        }
      }
    });

    window.addEventListener('resize', function () {
      resizeCanvas();
      drawFrame(currentIdx);
    });
  }

  /* ── Called when EACH frame image loads ─────────── */
  function onFrameLoad(idx) {
    loadedCount++;

    // Show frame 0 as soon as it arrives – no blank wait
    if (idx === 0) {
      resizeCanvas();
      canvas.style.opacity = '1';
      drawFrame(0);
    }

    // Once ALL frames are ready, start GSAP
    if (loadedCount === FRAME_COUNT) {
      setupGSAP();
    }
  }

  /* ── Bootstrap ──────────────────────────────────── */
  function init() {
    canvas     = document.getElementById('animation-canvas');
    ctx        = canvas.getContext('2d');
    images     = new Array(FRAME_COUNT);
    loadedCount = 0;
    currentIdx  = 0;
    gsapReady   = false;

    for (var i = 0; i < FRAME_COUNT; i++) {
      (function (idx) {
        var img = new Image();
        img.onload  = function () { onFrameLoad(idx); };
        img.onerror = function () {
          console.warn('Frame failed to load:', img.src);
          loadedCount++;
          if (loadedCount === FRAME_COUNT) setupGSAP();
        };
        img.src = 'frames/ezgif-frame-' + pad(idx + 1) + '.jpg';
        images[idx] = img;
      })(i);
    }
  }

  // Run immediately – don't wait for window.load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
