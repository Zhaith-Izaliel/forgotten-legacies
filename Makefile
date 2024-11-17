BUILD_DIR ?= "build"

install-config: build
	./install.sh -c

install: build
	./install.sh

build:
	./build.sh

install-mods: build
	./install.sh -I

.PHONY: clean build

clean:
	$(RM) -r $(BUILD_DIR)
