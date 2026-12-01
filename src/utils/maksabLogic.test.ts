import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGeneralWhatsAppMessage,
  buildServiceWhatsAppMessage,
  calculateScrollState,
  computeEcosystemSnapProgress,
  computeHookScrollTakeover,
  computeSignaturePatternProximity,
  formatWhatsAppDirectUrl,
  getGccCityTime,
  shouldPlayHookSequence,
} from './maksabLogic';

test('WhatsApp message builders produce exact EN and AR messages', () => {
  assert.equal(
    buildGeneralWhatsAppMessage('en'),
    'Hello MAKSAB, I want to start a project.'
  );
  assert.equal(
    buildGeneralWhatsAppMessage('ar'),
    'مرحباً مكسب، أرغب في بدء مشروع.'
  );

  assert.equal(
    buildServiceWhatsAppMessage('Web Development', 'en'),
    'Hello MAKSAB, I want to inquire about: Web Development.'
  );
  assert.ok(
    buildServiceWhatsAppMessage('تطوير المواقع', 'ar').includes('تطوير المواقع')
  );
});

test('formatWhatsAppDirectUrl uses exact number 201090711831 and encodes text', () => {
  assert.equal(formatWhatsAppDirectUrl(), 'https://wa.me/201090711831');

  const url = formatWhatsAppDirectUrl(buildGeneralWhatsAppMessage('en'));
  assert.ok(url.startsWith('https://wa.me/201090711831?text='));
  assert.equal(
    decodeURIComponent(url.split('?text=')[1]),
    'Hello MAKSAB, I want to start a project.'
  );

  const arUrl = formatWhatsAppDirectUrl(buildGeneralWhatsAppMessage('ar'));
  assert.ok(arUrl.startsWith('https://wa.me/201090711831?text='));
  assert.equal(
    decodeURIComponent(arUrl.split('?text=')[1]),
    'مرحباً مكسب، أرغب في بدء مشروع.'
  );
});

test('getGccCityTime returns HH:MM formatted time for GCC timezones', () => {
  const fixedDate = new Date('2026-11-20T12:00:00Z');
  assert.equal(getGccCityTime('Asia/Riyadh', fixedDate), '15:00');
  assert.equal(getGccCityTime('Asia/Dubai', fixedDate), '16:00');
});

test('calculateScrollState clamps progress and maps 14 section indices cleanly', () => {
  assert.deepEqual(calculateScrollState(0, 7200, 900, 14), {
    progress: 0,
    activeIndex: 1,
    totalSections: 14,
  });
  assert.deepEqual(calculateScrollState(6300, 7200, 900, 14), {
    progress: 1,
    activeIndex: 14,
    totalSections: 14,
  });
});

test('computeEcosystemSnapProgress activates tiles progressively on scroll', () => {
  const start = computeEcosystemSnapProgress(0);
  assert.equal(start.snappedCount, 0);
  assert.equal(start.headlineVisible, false);

  const end = computeEcosystemSnapProgress(1);
  assert.equal(end.snappedCount, 6);
  assert.equal(end.headlineVisible, true);
});

test('computeSignaturePatternProximity activates M pattern cells within radius only', () => {
  const hit = computeSignaturePatternProximity(120, 120, 120, 120, 180);
  assert.equal(hit.active, true);
  assert.equal(hit.intensity, 1);

  const miss = computeSignaturePatternProximity(500, 500, 120, 120, 180);
  assert.equal(miss.active, false);
  assert.equal(miss.intensity, 0);
  assert.equal(miss.rotateDeg, 0);
});

test('computeHookScrollTakeover cleanly stages 0-40%, 40-80%, and 80-100% phases', () => {
  const atStart = computeHookScrollTakeover(0);
  assert.equal(atStart.phase1DriftRatio, 0);
  assert.equal(atStart.stickerOpacity, 1);
  assert.equal(atStart.mUnlockRatio, 0);
  assert.equal(atStart.yellowWashRatio, 0);

  const at40 = computeHookScrollTakeover(0.4);
  assert.equal(at40.phase1DriftRatio, 1);
  assert.equal(at40.stickerOpacity, 0);
  assert.equal(at40.mUnlockRatio, 0);

  const at60 = computeHookScrollTakeover(0.6);
  assert.equal(at60.mUnlockRatio, 0.5);
  assert.ok(at60.portraitDarken > 0.2);

  const at100 = computeHookScrollTakeover(1);
  assert.equal(at100.mUnlockRatio, 1);
  assert.equal(at100.yellowWashRatio, 1);
});

test('shouldPlayHookSequence plays only once per session unless reduced motion or autostart', () => {
  assert.equal(shouldPlayHookSequence(false, false, false), true);
  assert.equal(shouldPlayHookSequence(true, false, false), false);
  assert.equal(shouldPlayHookSequence(false, true, false), false);
  assert.equal(shouldPlayHookSequence(false, false, true), false);
});
