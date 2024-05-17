BUILD_DIR ?= ./build
SRCS_DIR ?= ./src
DATAPACKS_SRCS ?= ./src/datapacks
MKDIR_P ?= mkdir -p

DATAPACKS := $(shell find $(DATAPACKS_SRCS) -mindepth 1 -maxdepth 1 -type d)

build: build-datapacks	


build-datapacks: 
	$(MKDIR_P) $(BUILD_DIR)/kubejs/data
	cd $? && zip -r $(BUILD_DIR)/kubejs/data/ .

install:
	
	
.PHONY: clean

clean:
	$(RM) -r $(BUILD_DIR)
