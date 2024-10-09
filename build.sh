#!/usr/bin/env bash
TMP_DIR="/tmp/forgotten-legacies"
SRC_DIR="src"
BUILD_DIR="build"

function zip-datapacks() {
  local datapacks
  datapacks=$(find "$SRC_DIR/datapacks" -maxdepth 1 -mindepth 1 -type d)

  mkdir -p "$TMP_DIR/datapacks"

  for i in $datapacks; do
    local datapack_name
    datapack_name=$(basename "$i")
    pushd "$i" || exit
    zip -r "$TMP_DIR/datapacks/${datapack_name}.zip" "."
    popd || exit
    cp "$TMP_DIR/datapacks/$datapack_name.zip" "$BUILD_DIR/kubejs/data"
  done

  rm -r "$TMP_DIR"
}

function build-modpack() {
  rm -rf "$BUILD_DIR"
  mkdir -p "$BUILD_DIR"
  mkdir -p "$BUILD_DIR/kubejs/data"
  cp -r -t "$BUILD_DIR" "$SRC_DIR/config" "$SRC_DIR/kubejs"
  zip-datapacks
}

build-modpack
