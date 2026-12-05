.PHONY: check fix test pack

check:
	npm run --silent check

fix:
	npm run --silent fix

test:
	npm run --silent test

pack:
	npm pack --dry-run
