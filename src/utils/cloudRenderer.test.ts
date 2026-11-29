import test from 'node:test';
import assert from 'node:assert/strict';
import {
  billowFbm,
  CLOUD_LAYER_CONFIGS,
  renderCloudLayerPixels,
} from './cloudRenderer';

test('billowFbm is deterministic and stays within [0, 1]', () => {
  const a = billowFbm(1.75, 2.25, 137, 5);
  const b = billowFbm(1.75, 2.25, 137, 5);
  assert.equal(a, b);
  assert.ok(a >= 0 && a <= 1, `Expected billowFbm in [0, 1], got ${a}`);
});

test('renderCloudLayerPixels keeps top sky transparent and blends foreground bottom seamlessly into #FAF9FC', () => {
  const width = 120;
  const height = 40;
  const pixels = renderCloudLayerPixels(width, height, CLOUD_LAYER_CONFIGS.front);
  assert.equal(pixels.length, width * height * 4);

  // Top-center sky pixel must be completely transparent
  const topCenterIdx = Math.floor(width / 2) * 4;
  assert.equal(pixels[topCenterIdx + 3], 0);

  // Bottom row pixels must seamlessly match #FAF9FC (250, 249, 252) with full opacity
  const bottomMidIdx = ((height - 1) * width + Math.floor(width / 2)) * 4;
  assert.equal(pixels[bottomMidIdx], 250);
  assert.equal(pixels[bottomMidIdx + 1], 249);
  assert.equal(pixels[bottomMidIdx + 2], 252);
  assert.equal(pixels[bottomMidIdx + 3], 255);
});

test('back, mid, and front cloud layers produce distinct volumetric alpha silhouettes', () => {
  const width = 96;
  const height = 36;
  const back = renderCloudLayerPixels(width, height, CLOUD_LAYER_CONFIGS.back);
  const mid = renderCloudLayerPixels(width, height, CLOUD_LAYER_CONFIGS.mid);
  const front = renderCloudLayerPixels(width, height, CLOUD_LAYER_CONFIGS.front);

  const countVisible = (buf: Uint8ClampedArray) => {
    let n = 0;
    for (let i = 3; i < buf.length; i += 4) {
      if (buf[i] > 20) n++;
    }
    return n;
  };

  const backCount = countVisible(back);
  const midCount = countVisible(mid);
  const frontCount = countVisible(front);

  assert.ok(backCount > 200, 'Back cloud layer should render substantial cloud mass');
  assert.ok(midCount > 200, 'Mid cloud layer should render substantial cloud mass');
  assert.ok(frontCount > 200, 'Front cloud layer should render substantial cloud mass');
  assert.notEqual(backCount, frontCount, 'Back and front layers must have independent silhouettes');
});
