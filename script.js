(function () {
  "use strict";

  // December 25, 2026 at 12:00 AM Pacific Standard Time (UTC-8).
  var CHRISTMAS_START_MS = Date.parse("2026-12-25T00:00:00-08:00");

  var daysEl = document.getElementById("days");
  var hoursEl = document.getElementById("hours");
  var minutesEl = document.getElementById("minutes");
  var secondsEl = document.getElementById("seconds");
  var timerEl = document.getElementById("timer");
  var christmasDayEl = document.getElementById("christmas-day");
  var celebrationEl = document.getElementById("celebration");
  var playBtn = document.getElementById("music-play");
  var muteBtn = document.getElementById("music-mute");
  var audio = document.getElementById("christmas-audio");

  var countdownTimer = null;
  var celebrated = false;

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function getRemaining() {
    return CHRISTMAS_START_MS - Date.now();
  }

  function renderCountdown() {
    var remaining = getRemaining();

    if (remaining <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      showChristmasDay();
      return;
    }

    var totalSeconds = Math.floor(remaining / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  function showChristmasDay() {
    timerEl.hidden = true;
    christmasDayEl.hidden = false;
    christmasDayEl.classList.add("is-visible");
    if (!celebrated) {
      celebrated = true;
      startCelebration();
    }
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }

  function startCountdown() {
    renderCountdown();
    countdownTimer = setInterval(renderCountdown, 1000);
  }

  function createLights() {
    var holder = document.getElementById("top-lights");
    var colors = ["#ff3b3b", "#3dff6a", "#ffd84a", "#4aa3ff", "#ff7ad9", "#fff4a8"];
    var count = window.innerWidth < 500 ? 14 : 22;
    holder.innerHTML = "";
    for (var i = 0; i < count; i += 1) {
      var bulb = document.createElement("span");
      bulb.className = "bulb";
      bulb.style.color = colors[i % colors.length];
      bulb.style.background = colors[i % colors.length];
      bulb.style.animationDelay = (i * 0.12) + "s";
      holder.appendChild(bulb);
    }
  }

  function createSparkles() {
    var layer = document.getElementById("sparkle-layer");
    var count = window.innerWidth < 500 ? 16 : 28;
    layer.innerHTML = "";
    for (var i = 0; i < count; i += 1) {
      var star = document.createElement("span");
      star.className = "sparkle";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 70 + "%";
      star.style.animationDelay = (Math.random() * 2.4) + "s";
      star.style.animationDuration = (1.8 + Math.random() * 1.8) + "s";
      layer.appendChild(star);
    }
  }

  function startSnow() {
    var canvas = document.getElementById("snow-canvas");
    var ctx = canvas.getContext("2d");
    var flakes = [];
    var running = true;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function makeFlakes() {
      var count = Math.min(140, Math.floor(window.innerWidth / 6));
      flakes = [];
      for (var i = 0; i < count; i += 1) {
        flakes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: 1.2 + Math.random() * 3.2,
          s: 0.4 + Math.random() * 1.4,
          d: Math.random() * Math.PI * 2
        });
      }
    }

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      for (var i = 0; i < flakes.length; i += 1) {
        var flake = flakes[i];
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
        flake.y += flake.s;
        flake.x += Math.sin(flake.d) * 0.6;
        flake.d += 0.01;
        if (flake.y > canvas.height + 4) {
          flake.y = -4;
          flake.x = Math.random() * canvas.width;
        }
      }
      requestAnimationFrame(draw);
    }

    resize();
    makeFlakes();
    draw();

    window.addEventListener("resize", function () {
      resize();
      makeFlakes();
    });
  }

  function startCelebration() {
    celebrationEl.hidden = false;
    celebrationEl.classList.add("is-active");

    var canvas = document.getElementById("celebration-canvas");
    var ctx = canvas.getContext("2d");
    var pieces = [];
    var colors = ["#ff2f3a", "#1fbf4a", "#ffd24a", "#ffffff", "#4aa3ff", "#ff7ad9"];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();

    for (var i = 0; i < 160; i += 1) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: 6 + Math.random() * 8,
        h: 8 + Math.random() * 10,
        c: colors[i % colors.length],
        v: 2 + Math.random() * 3.5,
        r: Math.random() * Math.PI,
        s: (Math.random() - 0.5) * 0.2
      });
    }

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < pieces.length; i += 1) {
        var p = pieces[i];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
        p.y += p.v;
        p.r += p.s;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
      }
      requestAnimationFrame(frame);
    }

    frame();
    window.addEventListener("resize", resize);
  }

  function setupMusic() {
    playBtn.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().then(function () {
          playBtn.setAttribute("aria-pressed", "true");
          playBtn.setAttribute("aria-label", "Pause Christmas music");
          playBtn.querySelector(".icon-btn__glyph").textContent = "❚❚";
          playBtn.querySelector(".icon-btn__label").textContent = "Pause";
        }).catch(function () {
          playBtn.setAttribute("aria-label", "Play Christmas music");
        });
      } else {
        audio.pause();
        playBtn.setAttribute("aria-pressed", "false");
        playBtn.setAttribute("aria-label", "Play Christmas music");
        playBtn.querySelector(".icon-btn__glyph").textContent = "▶";
        playBtn.querySelector(".icon-btn__label").textContent = "Play";
      }
    });

    muteBtn.addEventListener("click", function () {
      audio.muted = !audio.muted;
      muteBtn.setAttribute("aria-pressed", audio.muted ? "true" : "false");
      muteBtn.setAttribute("aria-label", audio.muted ? "Unmute Christmas music" : "Mute Christmas music");
      muteBtn.querySelector(".icon-btn__label").textContent = audio.muted ? "Unmute" : "Mute";
    });
  }

  createLights();
  createSparkles();
  startSnow();
  setupMusic();
  startCountdown();

  window.addEventListener("resize", function () {
    createLights();
  });
})();
