#!/usr/bin/env bash

SRC_DIR="src"
BUILD_DIR="build"
INSTANCE=""

function load-config() {
  if [ -f "install.cfg" ]; then
    source "install.cfg"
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
  pushd "$BUILD_DIR" || exit

  rm -r "$INSTANCE/scripts"
  rm -r "$INSTANCE/config/openloader/data"
  rm -r "$INSTANCE/config/openloader/resources"

  cp -r ./* "$INSTANCE"
  popd || exit
  if [ "$1" != "-c" ]; then
    ferium upgrade
  fi
}

main "$@"
