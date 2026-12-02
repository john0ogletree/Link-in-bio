#!/usr/bin/env python3
"""Rebuild favicon.ico (the /favicon.ico fallback for jao.life) from the mark.

Why this exists: jao.life declares an SVG icon, but old cached HTML and a few
clients still request /favicon.ico, which needs a raster file. This regenerates
that file from the same geometry as icons.jao.life/favicon.svg, so the two never
drift.

Usage (from the repository root):
    python3 tools/make-favicon.py                  # writes ./favicon.ico
    python3 tools/make-favicon.py --out build/x.ico
    python3 tools/make-favicon.py --png-dir build  # also dump the sizes as PNG

Standard library only: the mark is a rounded square, a ring and a dot, so it is
drawn analytically with supersampling. ICO entries carry PNG payloads, which
every browser that asks for /favicon.ico understands.
"""

import argparse
import os
import struct
import zlib

SS = 8  # supersampling factor per axis
SIZES = (16, 32, 48)  # 48 is what Chromium/Windows pick on high-DPI tabs

# Colours and geometry mirror favicon.svg in john0ogletree/Icons.
BG = (0x0B, 0x0F, 0x19)
RING = (0x38, 0xBD, 0xF8)
DOT = (0xF3, 0xF5, 0xF8)

RECT_R = 14.0 / 64.0
RING_R = 19.0 / 64.0
RING_W = 7.7 / 64.0
DOT_R = 5.4 / 64.0


def inside_rounded_rect(x, y, r):
    """True if unit point (x, y) in [0,1]^2 falls inside the rounded square."""
    cx = min(max(x, r), 1.0 - r)
    cy = min(max(y, r), 1.0 - r)
    return (x - cx) ** 2 + (y - cy) ** 2 <= r * r


def render_rgba(size):
    """Return RGBA rows for one size, averaging SS x SS samples per pixel."""
    rows = []
    n = size * SS
    samples = float(SS * SS)
    for py in range(size):
        row = bytearray()
        for px in range(size):
            ar = ag = ab = covered = 0.0
            for sy in range(SS):
                y = (py * SS + sy + 0.5) / n
                for sx in range(SS):
                    x = (px * SS + sx + 0.5) / n
                    if not inside_rounded_rect(x, y, RECT_R):
                        continue
                    dx = x - 0.5
                    dy = y - 0.5
                    d = (dx * dx + dy * dy) ** 0.5
                    if d <= DOT_R:
                        r, g, b = DOT
                    elif abs(d - RING_R) <= RING_W / 2:
                        r, g, b = RING
                    else:
                        r, g, b = BG
                    ar += r
                    ag += g
                    ab += b
                    covered += 1.0
            if covered == 0:
                row += bytes((0, 0, 0, 0))
            else:
                row += bytes(
                    (
                        round(ar / covered),
                        round(ag / covered),
                        round(ab / covered),
                        round(255 * covered / samples),
                    )
                )
        rows.append(bytes(row))
    return rows


def encode_png(size):
    rows = render_rgba(size)
    raw = b"".join(b"\x00" + r for r in rows)

    def chunk(tag, data):
        return (
            struct.pack(">I", len(data))
            + tag
            + data
            + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
        )

    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + chunk(b"IDAT", zlib.compress(raw, 9))
        + chunk(b"IEND", b"")
    )


def build_ico(pngs):
    """Pack (size, png_bytes) pairs into an ICO container."""
    count = len(pngs)
    header = struct.pack("<HHH", 0, 1, count)
    offset = 6 + 16 * count
    entries = b""
    payload = b""
    for size, data in pngs:
        entries += struct.pack(
            "<BBBBHHII",
            size if size < 256 else 0,
            size if size < 256 else 0,
            0,  # palette colours
            0,  # reserved
            1,  # colour planes
            32,  # bits per pixel
            len(data),
            offset,
        )
        offset += len(data)
        payload += data
    return header + entries + payload


def main():
    parser = argparse.ArgumentParser(description="Rebuild favicon.ico from the jao.life mark.")
    parser.add_argument("--out", default="favicon.ico", help="ICO path to write (default: ./favicon.ico)")
    parser.add_argument("--png-dir", default=None, help="also write the individual sizes as PNG here")
    args = parser.parse_args()

    if args.png_dir:
        os.makedirs(args.png_dir, exist_ok=True)

    pngs = []
    for size in SIZES:
        data = encode_png(size)
        pngs.append((size, data))
        if args.png_dir:
            path = os.path.join(args.png_dir, "favicon-%d.png" % size)
            with open(path, "wb") as fh:
                fh.write(data)

    out_dir = os.path.dirname(os.path.abspath(args.out))
    if out_dir and not os.path.isdir(out_dir):
        os.makedirs(out_dir, exist_ok=True)

    blob = build_ico(pngs)
    with open(args.out, "wb") as fh:
        fh.write(blob)

    print("wrote %s (%d bytes)" % (args.out, len(blob)))
    print("sizes: " + ", ".join("%dx%d %dB" % (s, s, len(d)) for s, d in pngs))


if __name__ == "__main__":
    main()
