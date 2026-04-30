#!/usr/bin/env python3
"""Mix the Atlas showcase soundtrack from real audio assets.

This script does not synthesize UI sounds. It reads a cue manifest, places
licensed/recorded clips on the Remotion timeline, applies basic trims/fades,
and writes the final WAV used by the demo. If assets are missing, it writes
silence and reports which clips still need to be supplied.
"""

from __future__ import annotations

import json
import math
import shlex
import subprocess
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "src/motion/atlas/audio-cues.json"


def seconds(value: float | int) -> float:
    return float(value)


def gain_expr(gain_db: float | int | None) -> str:
    if gain_db is None:
        return "1"
    return f"{math.pow(10, float(gain_db) / 20):.6f}"


def run(command: list[str]) -> None:
    subprocess.run(command, cwd=ROOT, check=True)


def main() -> int:
    manifest = json.loads(MANIFEST.read_text())
    duration = seconds(manifest["durationSeconds"])
    sample_rate = int(manifest.get("sampleRate", 48_000))
    output = ROOT / manifest["output"]
    asset_dir = ROOT / manifest["assetsDir"]

    available = []
    missing = []
    for cue in manifest["cues"]:
        path = asset_dir / cue["asset"]
        if path.exists():
            available.append((cue, path))
        else:
            missing.append(cue)

    output.parent.mkdir(parents=True, exist_ok=True)

    if not available:
        run(
            [
                "ffmpeg",
                "-y",
                "-hide_banner",
                "-loglevel",
                "error",
                "-f",
                "lavfi",
                "-i",
                f"anullsrc=r={sample_rate}:cl=stereo",
                "-t",
                str(duration),
                "-c:a",
                "pcm_s16le",
                str(output),
            ]
        )
        print(f"wrote silent placeholder: {output.relative_to(ROOT)}")
    else:
        command = [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-f",
            "lavfi",
            "-i",
            f"anullsrc=r={sample_rate}:cl=stereo:d={duration}",
        ]
        for _, path in available:
            command.extend(["-i", str(path)])

        filters = ["[0:a]volume=0[silence]"]
        mix_inputs = ["[silence]"]
        for index, (cue, _) in enumerate(available, start=1):
            start_ms = int(round(seconds(cue["timeSeconds"]) * 1000))
            trim_start = seconds(cue.get("sourceStartSeconds", 0))
            cue_duration = cue.get("durationSeconds")
            fade_in = seconds(cue.get("fadeInSeconds", 0))
            fade_out = seconds(cue.get("fadeOutSeconds", 0))
            volume = gain_expr(cue.get("gainDb"))

            chain = [f"[{index}:a]"]
            chain.append(f"atrim=start={trim_start}")
            if cue_duration is not None:
                chain[-1] += f":duration={seconds(cue_duration)}"
            chain.append("asetpts=PTS-STARTPTS")
            chain.append("aformat=sample_rates=48000:channel_layouts=stereo")
            chain.append(f"volume={volume}")
            if fade_in > 0:
                chain.append(f"afade=t=in:st=0:d={fade_in}")
            if fade_out > 0 and cue_duration is not None:
                fade_start = max(0, seconds(cue_duration) - fade_out)
                chain.append(f"afade=t=out:st={fade_start}:d={fade_out}")
            chain.append(f"adelay={start_ms}|{start_ms}")
            chain.append(f"[cue{index}]")
            filters.append(",".join(chain))
            mix_inputs.append(f"[cue{index}]")

        filters.append(
            "".join(mix_inputs)
            + f"amix=inputs={len(mix_inputs)}:duration=longest:normalize=0,"
            + f"atrim=0:{duration},alimiter=limit=0.92[out]"
        )

        command.extend(["-filter_complex", ";".join(filters), "-map", "[out]", "-c:a", "pcm_s16le", str(output)])
        run(command)
        print(f"mixed {len(available)} cue(s): {output.relative_to(ROOT)}")

    if missing:
        print("\nmissing audio assets:")
        for cue in missing:
            print(f"- {cue['id']}: {asset_dir.relative_to(ROOT) / cue['asset']}")
        print("\nAdd real clips there, then run: npm run motion:audio")

    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except subprocess.CalledProcessError as error:
        print("audio mix failed:", " ".join(shlex.quote(part) for part in error.cmd), file=sys.stderr)
        raise
