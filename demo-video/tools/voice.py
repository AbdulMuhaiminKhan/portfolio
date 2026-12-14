"""Generate the voiceover wavs with Kokoro-82M (one of Voicebox's TTS engines).
Usage: python tools/voice.py <dir with kokoro.onnx + voices.bin>
Writes public/vo/{full,teaser}-{i}.wav, each sped up if needed to fit its segment."""
import json, os, subprocess, sys, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro

VOICE, SPEED, LEAD, TAIL = "am_michael", 1.08, 0.12, 0.25
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
lines = json.load(open(os.path.join(here, "vo_lines.json")))
durs = json.loads(subprocess.check_output(["node", "-e",
  "import('./src/timeline-data.mjs').then(m=>console.log(JSON.stringify({full:m.FULL.map(s=>s.dur),teaser:m.TEASER.map(s=>s.dur)})))"], cwd=root))
k = Kokoro(os.path.join(sys.argv[1], "kokoro.onnx"), os.path.join(sys.argv[1], "voices.bin"))
outdir = os.path.join(root, "public", "vo"); os.makedirs(outdir, exist_ok=True)
vo = {}
for cut in ("full", "teaser"):
    got_list = []
    for i, (text, dur) in enumerate(zip(lines[cut], durs[cut])):
        room = dur - LEAD - TAIL
        speed = SPEED
        a, sr = k.create(text, voice=VOICE, speed=speed, lang="en-us")
        if len(a) / sr > room:  # re-synthesise faster (natural prosody, no time-stretch artefacts)
            speed = min(1.25, speed * (len(a) / sr) / room)
            a, sr = k.create(text, voice=VOICE, speed=speed, lang="en-us")
        tmp = tempfile.mktemp(suffix=".wav"); sf.write(tmp, a, sr)
        out = os.path.join(outdir, f"{cut}-{i}.wav")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af",
            "silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000",
            "-ac", "2", out], check=True)
        os.remove(tmp)
        got = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]))
        got_list.append(got)
        print(f"{cut}-{i}: {got:.2f}s / seg {dur}s  speed {speed:.2f}")
    # place clips: at segment start + LEAD, or just after the previous clip if it ran long
    t, seg0, place = 0.0, 0.0, []
    for i, (got, dur) in enumerate(zip(got_list, durs[cut])):
        start = max(seg0 + LEAD, t + 0.08)
        place.append({"file": f"vo/{cut}-{i}.wav", "start": round(start, 3)})
        print(f"   {cut}-{i} at {start:.2f}s (segment {seg0:.0f}s, late {start - seg0 - LEAD:.2f}s)")
        t, seg0 = start + got, seg0 + dur
    assert t <= seg0, f"{cut} voice runs past the end ({t:.2f}s > {seg0}s)"
    vo[cut] = place
json.dump(vo, open(os.path.join(outdir, "vo.json"), "w"), indent=1)
