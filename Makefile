BUILD_DIR ?= "build"

install: build
	./install.sh

build:
	./build.sh

install-mods: build
	./install.sh -I

.PHONY: clean build

clean:
	$(RM) -r $(BUILD_DIR)
