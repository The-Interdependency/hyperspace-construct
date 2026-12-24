/*
 * HC binary envelope, most-significant bit first:
 * left operation (4), payload (8n), radius depth (8), right operation (4).
 * The file boundary supplies the payload length. Operation nibbles are data,
 * not delimiter patterns; every value from 0 through 15 is preserved.
 * This layer assigns no payload format, operation semantics, or geometry axes.
 */
// === CONTRACTS ===
// id: gnl_envelope_roundtrip
//   summary: Preserve both operation nibbles, every payload byte and the one radius-depth byte through exact packing and unpacking.
// id: gnl_envelope_ownership
//   summary: Encode and decode return fresh byte arrays without modifying or retaining the caller's byte array.
// id: gnl_radius_depth
//   summary: Radius depth zero is full scale and each unsigned-byte increment halves that scale.
// === END CONTRACTS ===
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.HCGnlBits = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function unsigned(value, maximum, name) {
    if (!Number.isInteger(value) || value < 0 || value > maximum) {
      throw new RangeError(name + ' must be an integer from 0 through ' + maximum + '.');
    }
    return value;
  }

  function byteArray(value, name) {
    if (!(value instanceof Uint8Array)) {
      throw new TypeError(name + ' must be a Uint8Array.');
    }
    return value;
  }

  /** Pack a complete file envelope; an empty payload still occupies two bytes. */
  function encode(record) {
    if (record === null || typeof record !== 'object' || Array.isArray(record)) {
      throw new TypeError('An envelope record is required.');
    }
    const left = unsigned(record.left, 15, 'Left operation');
    const right = unsigned(record.right, 15, 'Right operation');
    const depth = unsigned(record.radius, 255, 'Radius depth');
    const payload = byteArray(record.payload, 'Payload');
    const result = new Uint8Array(payload.length + 2);
    result[0] = left << 4;
    for (let i = 0; i < payload.length; i += 1) {
      result[i] |= payload[i] >>> 4;
      result[i + 1] = (payload[i] & 15) << 4;
    }
    result[payload.length] |= depth >>> 4;
    result[payload.length + 1] = ((depth & 15) << 4) | right;
    return result;
  }

  /**
   * Unpack one complete file. The envelope alone cannot detect removal of an
   * entire payload byte; validating the payload's structure belongs to its codec.
   */
  function decode(bytes) {
    byteArray(bytes, 'Envelope');
    if (bytes.length < 2) throw new RangeError('An envelope requires at least two bytes.');
    const size = bytes.length - 2;
    const payload = new Uint8Array(size);
    for (let i = 0; i < size; i += 1) {
      payload[i] = ((bytes[i] & 15) << 4) | (bytes[i + 1] >>> 4);
    }
    return {
      left: bytes[0] >>> 4,
      payload,
      radius: ((bytes[size] & 15) << 4) | (bytes[size + 1] >>> 4),
      right: bytes[size + 1] & 15
    };
  }

  /** The integer depth is the exact scale descriptor; scale equals 2 ** -depth. */
  function radius(depth) {
    unsigned(depth, 255, 'Radius depth');
    return Object.freeze({ depth, scale: 2 ** -depth });
  }

  return Object.freeze({ encode, decode, radius });
});
