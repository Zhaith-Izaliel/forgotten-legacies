#!/usr/bin/env bash

SRC_DIR="src"
BUILD_DIR="build"
CONFIG_FILE="install.cfg"
INSTANCE=""

function load-config() {
  if [ -f "$CONFIG_FILE" ]; then
    source "./$CONFIG_FILE"
  fi
}

function install-mods() {
  pushd "$SRC_DIR/mods" || exit

  shopt -s nullglob
  local mods_file
  mods_file=(*.pw.toml)
  shopt -u nullglob

  for i in "${mods_file[@]}"; do
    local mod
    mod="$(basename -s ".pw.toml" "$i")"
    ferium add "$mod"
  done
  popd || exit
}

main() {
  load-config
  if [ "$1" = "-I" ]; then
    install-mods
  fi
  ferium upgrade
  pushd "$BUILD_DIR" || exit
  cp -r ./* "$INSTANCE"
  popd || exit
}

main "$@"
