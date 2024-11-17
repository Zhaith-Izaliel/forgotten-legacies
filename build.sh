#!/usr/bin/env bash
SRC_DIR="src"
BUILD_DIR="build"

function build-modpack() {
  rm -rf "$BUILD_DIR"
  mkdir -p "$BUILD_DIR"
  cp -r -t "$BUILD_DIR" "$SRC_DIR/config" "$SRC_DIR/scripts"
}

build-modpack
