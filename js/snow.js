/**
 * Winter Snowfall
 * config/season.js の SEASON_CONFIG.winter が true のとき、雪の結晶を降らせる
 */
(function () {
  var config = window.SEASON_CONFIG || {};
  if (!config.winter) return;

  document.documentElement.classList.add('winter');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  var glyphs = ['❄', '❅', '❆', '•'];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function makeSnow(target, count, opts) {
    if (!target) return;
    var layer = document.createElement('div');
    layer.className = 'snowfall' + (opts.className ? ' ' + opts.className : '');
    layer.setAttribute('aria-hidden', 'true');

    for (var i = 0; i < count; i++) {
      var flake = document.createElement('span');
      var glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
      var size = glyph === '•' ? rand(4, 9) : rand(opts.minSize, opts.maxSize);
      var duration = rand(opts.minDur, opts.maxDur);
      flake.className = 'snowflake';
      flake.textContent = glyph;
      flake.style.left = rand(0, 100) + '%';
      flake.style.fontSize = size + 'px';
      flake.style.opacity = rand(opts.minOpacity, opts.maxOpacity).toFixed(2);
      flake.style.animationDuration = duration + 's, ' + rand(3, 6).toFixed(1) + 's';
      flake.style.animationDelay = (-rand(0, duration)) + 's, ' + (-rand(0, 6)).toFixed(1) + 's';
      flake.style.setProperty('--sway', rand(15, 45).toFixed(0) + 'px');
      layer.appendChild(flake);
    }
    target.appendChild(layer);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var isMobile = window.innerWidth < 768;

    // ヒーロー：しっかり降る雪
    makeSnow(document.querySelector('.hero'), isMobile ? 28 : 55, {
      minSize: 10, maxSize: 24, minDur: 9, maxDur: 18, minOpacity: 0.55, maxOpacity: 0.95
    });

    // お店について・看板メニュー：控えめな雪
    var soft = {
      className: 'snowfall-soft',
      minSize: 10, maxSize: 20, minDur: 14, maxDur: 26, minOpacity: 0.35, maxOpacity: 0.7
    };
    makeSnow(document.querySelector('.about'), isMobile ? 10 : 18, soft);
    makeSnow(document.querySelector('.menu'), isMobile ? 10 : 18, soft);

    // コース（濃い背景）：白い雪
    makeSnow(document.querySelector('.course'), isMobile ? 14 : 26, {
      minSize: 8, maxSize: 18, minDur: 12, maxDur: 22, minOpacity: 0.25, maxOpacity: 0.6
    });
  });
})();
