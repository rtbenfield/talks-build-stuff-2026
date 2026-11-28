#!/bin/sh
# Downloads a Firecracker-compatible Linux kernel from the Firecracker CI
# artifact bucket (same source the official getting-started guide uses).
set -eu

cd "$(dirname "$0")/.."
mkdir -p .build

ARCH="$(uname -m)"
CI_BUILD="20261125-454a9e84e707-0"
KERNEL_VERSION="6.18.62"

if [ -f .build/vmlinux ]; then
  echo "kernel already present at .build/vmlinux — delete it to re-download"
  exit 0
fi

key="firecracker-ci/${CI_BUILD}/${ARCH}/vmlinux-${KERNEL_VERSION}"

echo "downloading ${key}"
curl -fL -o .build/vmlinux "https://s3.amazonaws.com/spec.ccfc.min/${key}"
echo "kernel saved to .build/vmlinux"
