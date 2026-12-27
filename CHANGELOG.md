# Changelog

## [0.11.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.10.0...pi-vimify-v0.11.0) (2026-12-24)


### Features

* **search:** support `gn` and `gN` match selection ([eeea761](https://github.com/Bekaboo/pi-vimify/commit/eeea7613dc1e13d4827a9e0a260f245629597a1b))


### Bug Fixes

* **prompt:** install editor decoration without deferring ([b5f1764](https://github.com/Bekaboo/pi-vimify/commit/b5f176447e3d4721bb721f2638191c5a878bf522))

## [0.10.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.9.0...pi-vimify-v0.10.0) (2026-12-16)


### Features

* **keys:** add `closeInsertEnd` (`A`) and `closeInsertStart` (`I`) in transcript ([12ffc6c](https://github.com/Bekaboo/pi-vimify/commit/12ffc6c8a3ccd9abb79ef1813c7ecd5295bddc73))
* **prompt:** delete leading indent by shiftwidth with `deleteBackward` ([16355ef](https://github.com/Bekaboo/pi-vimify/commit/16355ef0a58c5cbc93593ae20c593d52d636bdaa))

## [0.9.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.8.1...pi-vimify-v0.9.0) (2026-12-13)


### Features

* **events:** emit `vimify:ModeChanged` on `pi.events` ([52ca182](https://github.com/Bekaboo/pi-vimify/commit/52ca1826fcc9bc3f5a4a0be1c351678f2cac893e))

## [0.8.1](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.8.0...pi-vimify-v0.8.1) (2026-12-12)


### Bug Fixes

* **prompt:** `X` (`deleteCharBackward`) deletes the char under cursor ([c75c391](https://github.com/Bekaboo/pi-vimify/commit/c75c3912bd02d03fca60c589c8b1d0467181fe74))

## [0.8.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.7.0...pi-vimify-v0.8.0) (2026-12-12)


### Features

* **config:** bind `backspace` and `ctrl+h` to `left` ([bf2dedb](https://github.com/Bekaboo/pi-vimify/commit/bf2dedb3a949ea914a16f94224e2b086a6a9aab2))
* **prompt:** add `submit` and `followUp` actions; map `enter` key properly ([dfe6e97](https://github.com/Bekaboo/pi-vimify/commit/dfe6e97763ce3fbad9ad182a8d9a9b9d4195d672))

## [0.7.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.6.2...pi-vimify-v0.7.0) (2026-12-12)


### Features

* **config:** add `cursor` option to change cursor shape for modes ([1b79617](https://github.com/Bekaboo/pi-vimify/commit/1b79617126b4d4f6e80d0d11a0c5ca6380aa0a73)), closes [#7](https://github.com/Bekaboo/pi-vimify/issues/7)
* **config:** add `vimify.opts.smartindent` ([8eb6fb4](https://github.com/Bekaboo/pi-vimify/commit/8eb6fb494ad79e6989be08a625c5cbbd7638a209))
* **config:** let `vimify.opts.cursor` omit modes; add `default` shape ([974dba2](https://github.com/Bekaboo/pi-vimify/commit/974dba2eeca2124dd68a750acfa141b21bd7e937))

## [0.6.2](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.6.1...pi-vimify-v0.6.2) (2026-12-10)


### Bug Fixes

* make `gx` find a link label after wide CJK characters ([0efd4ca](https://github.com/Bekaboo/pi-vimify/commit/0efd4caaa61ee65af57e99724202640ee4b58f67))
* put a visual-block yank and delete back as a block ([0ec7bb1](https://github.com/Bekaboo/pi-vimify/commit/0ec7bb1123e465a65cfd4b2214ea8e1d310589dd))

## [0.6.1](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.6.0...pi-vimify-v0.6.1) (2026-12-09)


### Bug Fixes

* **fold:** fold extension custom message blocks ([2af2174](https://github.com/Bekaboo/pi-vimify/commit/2af2174714735a7afe866fe1f450ec1baf416427))
* **search:** multi-char paste or IME commit does not reach `/`/`?` search box ([f073808](https://github.com/Bekaboo/pi-vimify/commit/f0738088ca3aa5d3d39a6e045ce734cf8b7c1c4f))

## [0.6.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.5.0...pi-vimify-v0.6.0) (2026-12-08)


### Features

* **prompt:** support mapping key sequences in insert mode ([5bf3971](https://github.com/Bekaboo/pi-vimify/commit/5bf3971ce168ce86c6cf4fd0f13d138a92583f7e))

## [0.5.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.4.0...pi-vimify-v0.5.0) (2026-12-08)


### Features

* **config:** add `closeInsertAfter` action on `a` ([493ad04](https://github.com/Bekaboo/pi-vimify/commit/493ad0495826e13d647134827a36a6fb9f5b543e))
* **config:** add `vimify.opts.smartcase` ([20d4433](https://github.com/Bekaboo/pi-vimify/commit/20d443380cb8ce7ae58c0e89b4619f1e1e54eaee))
* move the cursor to the zone a click lands in ([6b4cbd8](https://github.com/Bekaboo/pi-vimify/commit/6b4cbd8055434a5553549334c22be0f28cedd266))
* **prompt:** make `escape` and `ctrl+[` configurable in insert mode ([b5a8bc9](https://github.com/Bekaboo/pi-vimify/commit/b5a8bc95b42d639c3896f09a91d6334d5e475df5))

## [0.4.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.3.0...pi-vimify-v0.4.0) (2026-12-07)


### Features

* **config:** add `interrupt` action and bind `ctrl+c` to it in normal mode ([303ee01](https://github.com/Bekaboo/pi-vimify/commit/303ee01c5849d5bf53cc648cc10adb9fcda46927))
* **prompt:** bind `ctrl+c` to `cancel` to leave insert mode ([7082763](https://github.com/Bekaboo/pi-vimify/commit/70827636f61dbe117f6cb53e9092e3f5c6259228))

## [0.3.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.2.0...pi-vimify-v0.3.0) (2026-12-07)


### Features

* **config:** add `vimify.opts.autowrap` ([e44c020](https://github.com/Bekaboo/pi-vimify/commit/e44c02085e78421965a5a5b25f07b7661ddac4f2))
* **reflow:** make reflow markdown-aware ([993cfa9](https://github.com/Bekaboo/pi-vimify/commit/993cfa94b730021a5f51c528c87eb22b4b57de8f))

## [0.2.0](https://github.com/Bekaboo/pi-vimify/compare/pi-vimify-v0.1.0...pi-vimify-v0.2.0) (2026-12-06)


### ⚠ BREAKING CHANGES

* drop custom action and text object registration
* **config:** drop the `ctrl+q` and `q` default bindings
* **config:** nest key maps under `vimify.keys` by zone and mode

### Features

* **config:** add `vimify.textwidth` for `gq` and `gw` ([aa70acf](https://github.com/Bekaboo/pi-vimify/commit/aa70acfd7a83e2b43b71d5966e6e0a6aab0c74b0))
* **config:** drop the `ctrl+q` and `q` default bindings ([b786c68](https://github.com/Bekaboo/pi-vimify/commit/b786c68f6ac754b6bfebd2de60fe64cceed9b546))
* **config:** nest key maps under `vimify.keys` by zone and mode ([2a76bbe](https://github.com/Bekaboo/pi-vimify/commit/2a76bbee8a93c04493e931a0ff0b4541ba825702))
* **search:** add `g*` and `g#` for partial word search ([42d3c1a](https://github.com/Bekaboo/pi-vimify/commit/42d3c1a29feeac19de6a4a5e81b14501ea0eef50))


### Code Refactoring

* drop custom action and text object registration ([6a755bd](https://github.com/Bekaboo/pi-vimify/commit/6a755bde21af1935b29f0dbc133d48377ab692ae))
