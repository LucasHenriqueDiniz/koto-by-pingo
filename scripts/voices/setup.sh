#!/bin/sh
# Everything the voices need, in .voices/ (never in git): about 2.5 GB. Linux x86-64 with Python 3.13; no GPU.
# The models are of one revision, and each file is checked: models.txt has "<sha256> <file> <path on Hugging Face>".
set -eu
here=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$here/../../.voices/tmp" && cd "$here/../../.voices"
export TMPDIR="$PWD/tmp" PIP_DISABLE_PIP_VERSION_CHECK=1 PIP_NO_CACHE_DIR=1
[ -x venv/bin/python ] || python3 -m venv venv
venv/bin/pip install -q --index-url https://download.pytorch.org/whl/cpu torch==2.16.0
venv/bin/pip install -q -r "$here/requirements.txt"
venv/bin/pip install -q --no-deps --ignore-requires-python kokoro==0.9.4
while read -r sum file from; do
  [ -s "models/$file" ] && continue
  mkdir -p "$(dirname "models/$file")"
  curl -sfL --retry 3 -o "models/$file.part" "https://huggingface.co/$from"
  echo "$sum  models/$file.part" | sha256sum -c --quiet
  mv "models/$file.part" "models/$file"
done < "$here/models.txt"
rm -rf tmp && mkdir tmp
du -sh venv models
