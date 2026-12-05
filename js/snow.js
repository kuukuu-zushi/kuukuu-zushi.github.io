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

  // '\uFE0E' を付けて、iPhoneで青い絵文字にならず文字の結晶として表示する
  var glyphs = ['\u2744\uFE0E', '\u2745', '\u2746'];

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
      var size = rand(opts.minSize, opts.maxSize);
      var duration = rand(opts.minDur, opts.maxDur);
      var inner = document.createElement('span');
      var fallDelay = -rand(0, duration);
      var swayDur = rand(7, 11);
      flake.className = 'snowflake';
      inner.className = 'snowflake-inner';
      inner.textContent = glyph;
      flake.style.left = rand(0, 100) + '%';
      flake.style.fontSize = size + 'px';
      flake.style.opacity = rand(opts.minOpacity, opts.maxOpacity).toFixed(2);
      flake.style.animationDuration = duration + 's';
      flake.style.animationDelay = fallDelay + 's';
      inner.style.animationDuration = swayDur.toFixed(1) + 's';
      inner.style.animationDelay = (-rand(0, 11)).toFixed(1) + 's';
      inner.style.setProperty('--sway', rand(20, 50).toFixed(0) + 'px');
      flake.appendChild(inner);
      layer.appendChild(flake);
    }
    target.appendChild(layer);
    layers.push(layer);
    setFall(layer);
  }

  // 落下距離（px）を各セクションの高さに合わせる
  var layers = [];
  function setFall(layer) {
    layer.style.setProperty('--fall', (layer.offsetHeight + 80) + 'px');
  }
  function updateFall() {
    for (var i = 0; i < layers.length; i++) setFall(layers[i]);
  }
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateFall, 200);
  });
  window.addEventListener('load', updateFall);

  document.addEventListener('DOMContentLoaded', function () {
    var isMobile = window.innerWidth < 768;

    // 大人っぽく落ち着いた雪：大きめの結晶が、少しだけ、ゆっくり降る
    // ヒーロー
    makeSnow(document.querySelector('.hero'), isMobile ? 7 : 12, {
      minSize: 18, maxSize: 32, minDur: 20, maxDur: 32, minOpacity: 0.45, maxOpacity: 0.8
    });

    // お店について・看板メニュー：ごく控えめ
    var soft = {
      className: 'snowfall-soft',
      minSize: 16, maxSize: 26, minDur: 26, maxDur: 40, minOpacity: 0.3, maxOpacity: 0.5
    };
    makeSnow(document.querySelector('.about'), isMobile ? 3 : 5, soft);
    makeSnow(document.querySelector('.menu'), isMobile ? 3 : 5, soft);

    // コース（濃い背景）
    makeSnow(document.querySelector('.course'), isMobile ? 4 : 7, {
      minSize: 16, maxSize: 26, minDur: 24, maxDur: 38, minOpacity: 0.15, maxOpacity: 0.35
    });
  });
})();
