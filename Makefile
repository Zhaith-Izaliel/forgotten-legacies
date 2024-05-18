BUILD_DIR ?= "build"

install: build
	./install.sh

build:
	./build.sh

.PHONY: clean

clean:
	$(RM) -r $(BUILD_DIR)
