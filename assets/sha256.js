/*
 * nvll Browser — incremental SHA-256 for in-browser download verification.
 * Small, dependency-free, and streaming so large installers never have to be
 * held in memory as a single buffer. Verified against Node's crypto module.
 */
(function (global) {
  "use strict";

  var K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  function Sha256() {
    this.state = new Uint32Array([
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ]);
    this.block = new Uint8Array(64);
    this.blockLength = 0;
    this.bytes = 0;
    this.w = new Uint32Array(64);
  }

  Sha256.prototype.update = function (data) {
    if (!(data instanceof Uint8Array)) {
      data = new Uint8Array(data);
    }
    var length = data.length;
    if (!length) return this;
    this.bytes += length;

    var offset = 0;
    if (this.blockLength) {
      var take = Math.min(64 - this.blockLength, length);
      this.block.set(data.subarray(0, take), this.blockLength);
      this.blockLength += take;
      offset = take;
      if (this.blockLength === 64) {
        this.process(this.block, 0);
        this.blockLength = 0;
      }
    }
    while (offset + 64 <= length) {
      this.process(data, offset);
      offset += 64;
    }
    if (offset < length) {
      this.block.set(data.subarray(offset), 0);
      this.blockLength = length - offset;
    }
    return this;
  };

  Sha256.prototype.process = function (data, offset) {
    var w = this.w;
    var h = this.state;
    var i, t;

    for (i = 0; i < 16; i++) {
      t = offset + i * 4;
      w[i] = ((data[t] << 24) | (data[t + 1] << 16) | (data[t + 2] << 8) | data[t + 3]) >>> 0;
    }
    for (i = 16; i < 64; i++) {
      var x = w[i - 15];
      var y = w[i - 2];
      var s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
      var s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
    for (i = 0; i < 64; i++) {
      var s1b = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      var ch = (e & f) ^ (~e & g);
      var t1 = (hh + s1b + ch + K[i] + w[i]) >>> 0;
      var s0b = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      var maj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (s0b + maj) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }

    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  };

  Sha256.prototype.digest = function () {
    var count = this.bytes;
    var high = Math.floor(count / 0x20000000);
    var low = (count << 3) >>> 0;
    var tail = this.blockLength < 56 ? 64 : 128;
    var pad = new Uint8Array(tail);
    pad.set(this.block.subarray(0, this.blockLength));
    pad[this.blockLength] = 0x80;
    var view = new DataView(pad.buffer);
    view.setUint32(tail - 8, high);
    view.setUint32(tail - 4, low);
    for (var offset = 0; offset < tail; offset += 64) {
      this.process(pad, offset);
    }
    var out = new Uint8Array(32);
    var outView = new DataView(out.buffer);
    for (var i = 0; i < 8; i++) {
      outView.setUint32(i * 4, this.state[i]);
    }
    return out;
  };

  Sha256.prototype.hex = function () {
    var bytes = this.digest();
    var out = "";
    for (var i = 0; i < bytes.length; i++) {
      out += (bytes[i] < 16 ? "0" : "") + bytes[i].toString(16);
    }
    return out;
  };

  global.NvllSha256 = Sha256;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = Sha256;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
