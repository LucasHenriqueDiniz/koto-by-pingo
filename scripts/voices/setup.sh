#!/bin/sh
# Everything the voices need, in .voices/ (never in git): about 2.5 GB. Linux x86-64 with Python 3.13; no GPU.
set -eu
cd "$(dirname "$0")/../.."
mkdir -p .voices/tmp .voices/models && cd .voices
export TMPDIR="$PWD/tmp" PIP_DISABLE_PIP_VERSION_CHECK=1 PIP_NO_CACHE_DIR=1
[ -x venv/bin/python ] || python3 -m venv venv
venv/bin/pip install -q --index-url https://download.pytorch.org/whl/cpu torch
venv/bin/pip install -q 'piper-tts[ja]==1.9.2' transformers huggingface_hub loguru praat-parselmouth sherpa-onnx onnx lameenc soundfile
venv/bin/pip install -q --no-deps kokoro==0.9.4
get() { [ -s "models/$1" ] || { curl -sfL --retry 3 -o "models/$1.part" "$2" && mv "models/$1.part" "models/$1"; }; }
hf=https://huggingface.co
get kokoro.pth "$hf/hexgrad/Kokoro-82M/resolve/main/kokoro-v1_0.pth"
get kokoro.json "$hf/hexgrad/Kokoro-82M/resolve/main/config.json"
for v in jf_alpha jf_gongitsune jf_nezumi jf_tebukuro jm_kumo; do get "$v.pt" "$hf/hexgrad/Kokoro-82M/resolve/main/voices/$v.pt"; done
get piper.onnx "$hf/rhasspy/piper-voices/resolve/main/ja/ja_JP/kokoro/medium/ja_JP-kokoro-medium.onnx"
get piper.onnx.json "$hf/rhasspy/piper-voices/resolve/main/ja/ja_JP/kokoro/medium/ja_JP-kokoro-medium.onnx.json"
# What listens to the recordings: phonemes (HuBERT, Apache-2.0) and words (ReazonSpeech, Apache-2.0).
venv/bin/hf download prj-beatrice/japanese-hubert-base-phoneme-ctc-v4 --local-dir models/hubert --exclude '*.bin' --quiet
venv/bin/hf download csukuangfj/reazonspeech-k2-v2 --local-dir models/reazon --include '*int8*' tokens.txt --quiet
rm -rf tmp && mkdir tmp
du -sh venv models && ls models models/hubert models/reazon
