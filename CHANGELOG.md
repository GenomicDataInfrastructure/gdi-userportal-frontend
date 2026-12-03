<!--
SPDX-FileCopyrightText: 2025 PNED G.I.E.

SPDX-License-Identifier: CC-BY-4.0
-->

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v1.7.7] - 2026-07-06
## [v1.7.24] - 2026-12-03

### Added
- feat: allow re-requesting access to datasets already granted (#1304) by @Habib-Ahmad in 93a92563


### Changed
- chore: automate accessibility, linting and formatting checks (#1303) by @aslam-mohammed-vp in 44ff0bd9


## [v1.7.22] - 2026-10-24

### Changed
- ci: ignore npm's bundled undici CVE-2026-109869 for 30 days by @Bruno Pacheco in 2d631fe5
- revert: keep npm, npx and corepack in the runner image by @Bruno Pacheco in 980517f2
## [v1.7.21] - 2026-10-24

### Added
- feat: preserve custodian, analytics and distribution availability in HealthDCAT-AP export and dataset page by @Emiliana in 6f70dd16
-  feat: index modalities and tasks and add retrieval flow by @Rania Hamdani in 9ff5de78
- feat: add AI model details page and enhance code by @Rania Hamdani in cea0d9d7
- fix: gate AI Model UI on provider support, not just the feature flag by @Rania Hamdani in dbe12792
- feat: add an AI model provider and extend opensearch to store AI models by @Rania Hamdani in 8e63abc8
- feat: restricted functionality to apply for datasets for users without Researcher Status and T&C visas (#1247) by @aslam-mohammed-vp in 6cf2f80e
- feat: enhance accessibility by adding labels to form elements and improving focusable element checks by @Haris Zenovic in cc30eef6
- feat: add button for file upload with accessibility attributes by @Haris Zenovic in 52978a71
- feat: enhance accessibility features and tests by @Haris Zenovic in f7f8cd39


### Changed
- chore(deps): update oras-project/setup-oras digest to 1c05fec by @Renovate Bot in cb124ac7
- chore: updated dataset search page messages (#1248) by @aslam-mohammed-vp in c6d86a7d
- chore(deps): update oras-project/setup-oras digest to 9a53c63 by @Renovate Bot in b160d97d
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1791925304 (#1246) by @LNDS-Sysadmins in e5b06317
- Added acceptance test suite in documentation (#1244) by @aslam-mohammed-vp in f3b7d230
- chore(deps): bump shell-quote from 1.10.0 to 1.12.0 in /documentation (#1233) by @dependabot[bot] in aa136dc4
- chore(deps): bump dompurify from 3.4.13 to 3.4.16 in /documentation (#1225) by @dependabot[bot] in 35c3adf0
- chore(deps): bump brace-expansion from 5.0.6 to 5.0.12 in /documentation (#1213) by @dependabot[bot] in 502d2c8c
- chore(deps): bump axios from 1.18.0 to 1.20.0 (#1216) by @dependabot[bot] in a32c8868
- chore(deps): update actions/upload-artifact action to v7.0.2 by @Renovate Bot in 639ec8b0
- chore(deps): update oras-project/setup-oras digest to 9bf3b00 by @Renovate Bot in 6070f9b6
- ART-30074 added acceptance test coverage (#1222) by @aslam-mohammed-vp in 6beb951d
- chore(deps): update oras-project/setup-oras digest to 35de7d5 by @Renovate Bot in 3c33c430
- test: update about section link assertion for multilingual routing by @Haris Zenovic in 12922694
- chore(deps): bump @grpc/grpc-js from 1.14.4 to 1.14.5 (#1217) by @dependabot[bot] in 2065de1c
- chore(deps): bump nanoid from 3.3.16 to 3.3.19 (#1203) by @dependabot[bot] in c281ba24
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1790838229 (#1218) by @LNDS-Sysadmins in baf27afd
- ART-30039 prevented duplicate application for datasets user already have access (#1219) by @aslam-mohammed-vp in e7749d23
- chore(deps): update dependency eslint-config-next to v16.3.8 by @Renovate Bot in 7f033836
- chore(deps): update oras-project/setup-oras digest to 005458a by @Renovate Bot in 637e5f1f
- chore(deps): update dependency eslint-config-next to v16.3.7 by @Renovate Bot in a4433f9e
- chore(deps): update oras-project/setup-oras digest to 9f241ed by @Renovate Bot in d3c15364
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1790168883 (#1208) by @LNDS-Sysadmins in c0a24a4c
- chore(deps): update docker/build-push-action action to v7.4.0 (#1194) by @LNDS-Sysadmins in 5ffebadf
- chore(deps): update astral-sh/setup-uv action to v10.2.0 (#1192) by @LNDS-Sysadmins in 24f85786
- chore(deps): bump postcss from 8.5.6 to 8.5.28 in /documentation (#1190) by @dependabot[bot] in 9cc8ca9e
- chore(deps): update dependency eslint-config-next to v16.3.6 by @Renovate Bot in c40e7b84
- chore(deps): update oras-project/setup-oras digest to 931fc54 by @Renovate Bot in a7a6b410
- doc: update CHANGELOG.md for v1.7.17 by @LNDS-Sysadmins in 0b89f6f2


### Fixed
- fix: also drop corepack from the runner image by @Bruno Pacheco in 943357ca
- fix: drop bundled npm from runner image; static if for zizmor by @Bruno Pacheco in 4b42969f
- fix(deps): next 16.4.3, undici 8.12.2; disable release e2e by @Bruno Pacheco in 99d55303
- fix: enforce accept-encoding per axios request; amd64 platform in compose by @Bruno Pacheco in 56666fc2
- fix: Node 24.22.1 base image, no Brotli and verified TLS (CVE-2026-111497) by @Bruno Pacheco in 30b4e45d
- fix: accessibility improvements, tests and automated test run optimizations (#1254) by @aslam-mohammed-vp in 459917fe
- fix: sourcery by @Emiliana in 5c17e015
- fix: test issue by @Rania Hamdani in e584f07a
- fix: task not tasks by @Rania Hamdani in d0f12f96
- fix: add local index by @Rania Hamdani in 58c9f376
- fix: sonar issues by @Rania Hamdani in dd6c55b2
- fix: accessibity tests by @Rania Hamdani in d80eb0b5
- fix: format by @Rania Hamdani in 6d0d7c03
- fix(deps): update react monorepo to v19.3.1 by @Renovate Bot in 3a653072
- fix: updated sharp to fix high severity issue (#1242) by @aslam-mohammed-vp in 71f43b06
- ART-30167 fix:DDS API contract change for Agent, DatasetSearchQueryFacet (#1239) by @aslam-mohammed-vp in 22f4b51c
- fix: comply with HealthDCAT-AP v8 CSVW rules (#1238) by @Habib-Ahmad in 88777920
- ART-30039 fixed access granted status for dataset cards (#1237) by @aslam-mohammed-vp in 755b8d1c
- fix: rename parameter in resetMock function for clarity by @Haris Zenovic in d318e348
- fix(deps): update dependency next to v16.3.8 by @Renovate Bot in 30aabf27
- fix(deps): update dependency next to v16.3.7 by @Renovate Bot in 93d39868
- ART-29822 fixed Add To Basket Button alignment and size for desktop and mobile (#1209) by @aslam-mohammed-vp in 67a5f598
- fix(deps): update dependency next to v16.3.6 by @Renovate Bot in 4a35a51b


## [v1.7.17] - 2026-09-15

### Added
- feat: enhance RDF serialization with activity tracking and dataset provenance by @Haris Zenovic in 666fb448
- feat: add content type handling for harvest requests and responses by @Haris Zenovic in c623030a


### Changed
- chore(deps): update oras-project/setup-oras digest to f629924 by @Renovate Bot in 598ab52e
- chore(deps): update dependency eslint-config-next to v16.3.5 by @Renovate Bot in 84fe83f1
- ART-29022 enabled configuration for trusted visa issuers and validation of visa against these issuers (#1191) by @aslam-mohammed-vp in 0aa20588
- chore(deps): update react monorepo to v19.3.0 (#1185) by @LNDS-Sysadmins in b0dfc1fb
- chore(deps): bump js-yaml (#1184) by @dependabot[bot] in d59a5f34
- chore(deps): bump joi from 17.13.3 to 17.13.7 in /documentation (#1183) by @dependabot[bot] in ae2a4f5f
- chore(deps): bump svgo from 3.3.4 to 3.3.5 in /documentation (#1182) by @dependabot[bot] in 2d19d486
- chore(deps): bump js-yaml from 3.14.2 to 3.15.2 in /documentation (#1178) by @dependabot[bot] in f1545765
- chore(deps): bump colord from 2.9.3 to 2.10.0 in /documentation (#1188) by @dependabot[bot] in f6547f54
- chore(deps): bump undici (#1177) by @dependabot[bot] in 59fb0366
- chore(deps): bump browserslist from 4.28.1 to 4.28.9 in /documentation (#1176) by @dependabot[bot] in b4a19ae5
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1789008058 (#1186) by @LNDS-Sysadmins in 73bc7092
- chore(deps): update oras-project/setup-oras digest to ccb7116 by @Renovate Bot in abf0430e
- chore(deps): update oras-project/setup-oras digest to 52b6f72 by @Renovate Bot in ab9e876b
- chore(deps): bump postcss-selector-parser in /documentation (#1168) by @dependabot[bot] in 19dbb0db
- chore(deps-dev): bump browserslist from 4.28.1 to 4.28.8 (#1169) by @dependabot[bot] in e992e932
- chore(deps): bump fast-uri from 3.1.2 to 3.1.7 in /documentation (#1170) by @dependabot[bot] in c758a0f3
- chore(deps): bump @xmldom/xmldom from 0.8.13 to 0.8.15 (#1172) by @dependabot[bot] in 9c96bc04
- chore(deps-dev): bump fast-uri from 3.1.5 to 3.1.7 (#1171) by @dependabot[bot] in ebecefca
- chore(deps-dev): bump @humanfs/node from 0.16.7 to 0.16.8 (#1173) by @dependabot[bot] in c7ad6de6
- ART-20535 restrict Beacon queries on ResearcherStatus and T&C acceptance (#1166) by @aslam-mohammed-vp in 3937546f
- chore(deps): update dependency @types/react-dom to v19.2.7 by @Renovate Bot in 2cf69e32
- chore(deps): update actions/deploy-pages action to v5.0.1 by @Renovate Bot in 2bd4e5f3
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1788215677 (#1165) by @LNDS-Sysadmins in 5eb7fa71
- chore: update changelog for v1.7.16 (#1162) by @github-actions[bot] in 8bfe1542
- chore(deps): update dependency eslint-config-next to v16.3.4 by @Renovate Bot in 0e5bf362
- chore(deps): update oras-project/setup-oras digest to 39b47eb by @Renovate Bot in a017126f
- Docs/art 26736 allele freq enhancements (#1153) by @Rose Pasigna in e7a83833


### Fixed
- fix(deps): update dependency next to v16.3.5 by @Renovate Bot in 447ae2d2
- fixed build failure due to sharp version 0.35.3 vulnerability (#1187) by @aslam-mohammed-vp in b130fea9
- fix(discovery): harvest HealthDCAT-AP data dictionaries (#1175) by @Inderpal Singh in e3815b07
- fix(deps): update opentelemetry-js monorepo (#1164) by @LNDS-Sysadmins in c11d28bd
- ART-20535 message text fix (#1174) by @aslam-mohammed-vp in 3b5a0420
- fix(deps): update dependency next to v16.3.4 by @Renovate Bot in 0b325c9b
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.80.0 (#1163) by @LNDS-Sysadmins in e30906fe


### Removed
- ART-29019 login and other checks removed for allel freq search (#1181) by @aslam-mohammed-vp in 6a8f1848


## [v1.7.16] - 2026-08-28

### Added
- feat(services): ART-28609 add GDI Service Catalogue page (#1159) by @aslam-mohammed-vp in 9af3735a
- feat: add distribution status and fix distribution under dev harvesting by @Rania Hamdani in b8d142c1
- feat: add harvester logs and shacl validtion for the rdf by @Rania Hamdani in 75453ddb
- ART-27608: Remove entitlements feature flag and make GA4GH Passport path the default by @Mohammed Aslam Vattaparambil in e3b3e5c2
- feat: enhance search functionnality by @Rania Hamdani in 9f0ff608
- feat: add license, rights and applicable legislation to distribution by @Rania Hamdani in a3c848d6
- feat: display full labels in health categories by @Rania Hamdani in 907bd2fa
- feat(ga4gh): ART-27610 validate visa JWT signatures against jku public keys by @Mohammed Aslam Vattaparambil in 20b1dff0
- feat(ga4gh): ART-27610 validate visa JWT signatures against jku public keys by @Mohammed Aslam Vattaparambil in 3eefa5c0
- feat(ga4gh): ART-27610 validate visa JWT signatures against jku public keys by @Mohammed Aslam Vattaparambil in 0f3dd19b
- feat(ga4gh): ART-27610 validate visa JWT signatures against jku public keys by @Mohammed Aslam Vattaparambil in 57b8025e
- feat(ga4gh): ART-27610 validate visa JWT signatures against jku public keys by @Mohammed Aslam Vattaparambil in aba9340f


### Changed
- doc: update CHANGELOG.md for v1.7.15 (#1135) by @github-actions[bot] in 2f88426f
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1787708478 (#1160) by @LNDS-Sysadmins in 4b204919
- chore(deps): update dependency eslint-config-next to v16.3.3 by @Renovate Bot in ec20e540
- chore(deps): update dependency @types/react-dom to v19.2.5 by @Renovate Bot in c013668b
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1787019036 by @Renovate Bot in 8ae780b0
- chore(deps): update astral-sh/setup-uv action to v10 by @Renovate Bot in 04f47aee
- chore(deps): update dependency eslint-config-next to v16.3.2 by @Renovate Bot in ec05f913
- ART-28477: update error messages related to passports and entitlements by @Mohammed Aslam Vattaparambil in fae3193a
- chore(deps): update dependency eslint-config-next to v16.3.1 by @Renovate Bot in 43d236ff
- Add GA4GH coverage tests by @copilot-swe-agent[bot] in 443435e6
- Fix frontend test workflow regressions by @copilot-swe-agent[bot] in 6981ebac
- ART-27614 enabled e2e tests and addressed review comments by @Mohammed Aslam Vattaparambil in 398fbc82
- ART-27614: Add e2e tests for GA4GH Passport entitlements flow by @Mohammed Aslam Vattaparambil in 55f37c86
- add: licenses by @Rania Hamdani in 3b1e4394
- ART-28441 addressed review comments by @Mohammed Aslam Vattaparambil in 4516e4e1
- ART-28441 added GDI documentation link by @Mohammed Aslam Vattaparambil in 48c455b6
- chore(deps): update oras-project/setup-oras digest to 47a14f7 by @Renovate Bot in 33d2b511
- chore(deps): bump nanoid from 3.3.11 to 3.3.18 in /documentation by @dependabot[bot] in 9b42560c
- ART-27613 user messages updated as per feedback by @Mohammed Aslam Vattaparambil in 0bb130be
- ART-27613 cleanup by @Mohammed Aslam Vattaparambil in 197d097a
- ART-27613 error messages for user by @Mohammed Aslam Vattaparambil in 35fc20d4
- ART-27613 addressed review comments by @Mohammed Aslam Vattaparambil in 2b5bc0ea
- ART-27613 error handling for GA4GH visa validation pipeline by @Mohammed Aslam Vattaparambil in e45d3313
- chore(deps): bump dompurify from 3.4.12 to 3.4.13 in /documentation by @dependabot[bot] in 4628a6ba
- doc: update CHANGELOG.md for v1.7.14 by @LNDS-Sysadmins in 7344aeb7
- chore(deps): bump mermaid from 11.15.0 to 11.16.1 in /documentation by @dependabot[bot] in 6908a388
- chore(deps-dev): bump fast-uri from 3.1.2 to 3.1.5 by @dependabot[bot] in 3a7e74e2


### Fixed
- chore: added harvester fix by @Haris Zenovic in ac2682e5
- fix(deps): update dependency next to v16.3.3 by @Renovate Bot in 2cb3c9b8
- fix: use a single collection to capture both dataset as well as distribution errors by @Rania Hamdani in 6394fda6
- fix: formatting by @Rania Hamdani in 63d18aef
- fix: add tests for cide coverage by @Rania Hamdani in 487d928d
- fix: formatting by @Rania Hamdani in 6dbf6990
- fix(deps): update dependency next to v16.3.2 by @Renovate Bot in 1ad43d16
- fix(deps): update dependency next to v16.3.1 by @Renovate Bot in 53807096
- ART-28441 documentation link fix by @Mohammed Aslam Vattaparambil in 091d70c5
- ART-27614 test failure fix by @Mohammed Aslam Vattaparambil in 8620b69d
- ART-27614 format fix by @Mohammed Aslam Vattaparambil in f09969f9
- Validate Sonar coverage fix by @copilot-swe-agent[bot] in 1d386838
- fix: correct E2E test failures - wrong locators and invalid mock data by @copilot-swe-agent[bot] in b023223e
- ART-27614 format fix by @Mohammed Aslam Vattaparambil in 70f0bc52
- ART-28441 documentation link fix by @Mohammed Aslam Vattaparambil in a5dfacfe
- fix: format by @Rania Hamdani in eb4be434
- fix: dataset with missing fields by @Rania Hamdani in 5e0cc249
- ART-28460-dataset fixed discovery.yml by @Mohammed Aslam Vattaparambil in f15b2f5d
- fix: modify the chip component to accept href and re-use it for applicable legislation by @Rania Hamdani in 1fb0454e
- fix: no need to check if it is a url by @Rania Hamdani in 5e042164
- fix: applicable legislation link by @Rania Hamdani in 2a535d1c
- ART-27613 fixed spacing issue for info message by @Mohammed Aslam Vattaparambil in d69dfeba
- ART-27613 fixed sonarqube failure by @Mohammed Aslam Vattaparambil in 8c676b67
- ART-27613 fixed sonarqube failure by @Mohammed Aslam Vattaparambil in 258f102f
- ART-27613 format fix by @Mohammed Aslam Vattaparambil in 025df008
- fix: encode URI to prevent broken link by @Rania Hamdani in b91b8e70
- fix: add publisher info and sort info in coverage by @Rania Hamdani in 16895e46
- fix: add test by @Rania Hamdani in ba2871d8
- fix: fix version notes and add provenance to dataset details by @Rania Hamdani in 6c59bb2b
- fix: show the available comforms to value by @Rania Hamdani in cbdb155e


## [v1.7.15] - 2026-08-10

### Added
- feat: remove unused functions from applicationStatus.ts by @Haris Zenovic in 80c7491e
- feat: improve date sorting in getChangeRequestDate function by @Haris Zenovic in 59602472
- feat: add tests for harvesting APIs and update sonar exclusions by @Haris Zenovic in e0f53b93
- feat: remove no-data-dict.rdf file from the project by @Haris Zenovic in 2a1091be
- feat: update ListedApplicationListItem type to include catalogs and translation status by @Haris Zenovic in beec9eb3
- feat: remove synchronization with national dispatcher from harvesting APIs by @Haris Zenovic in e6c75104
- feat: add support for harvesting from local RDF files by @Haris Zenovic in 144f382f


### Changed
- chore(deps): update oras-project/setup-oras digest to 0d9191f by @Renovate Bot in a23dd5d3
## [v1.7.14] - 2026-08-07

### Added
- feat: enhance notifications handling with snapshot versioning and improved polling mechanism by @Haris Zenovic in c2e80ca0
- feat: add NotificationRow component for displaying notifications by @Haris Zenovic in b29ad3d8
- feat(ga4gh): implement GA4GH Passport/Visa-based entitlement listing … (#1111) by @aslam-mohammed-vp in faa8c4ed
- feat: add notification component using no operation notificatoin provider by @Rania Hamdani in 044ab35b


### Changed
- Initial plan by @copilot-swe-agent[bot] in e6abe165
- ART-28209 fx for allele freq filters by @Mohammed Aslam Vattaparambil in e00b007e
- chore: add jest-environment-jsdom dependency and create manual mock for next-intl by @Haris Zenovic in e28a3105
- ART-27612 added unit tests by @Mohammed Aslam Vattaparambil in d71432ce
- ART-27612 addressed review comments by @Mohammed Aslam Vattaparambil in 07986d67
- ART-27612 add source and by labels to entitlement cards by @Mohammed Aslam Vattaparambil in a33112e4
- chore(deps): update oras-project/setup-oras digest to 4fb5323 by @Renovate Bot in 071d1e44
- chore(deps): update react monorepo by @Renovate Bot in 7ac8f1e1
- chore(deps): update package-lock.json with new dependencies (#1116) by @Kacem Bechka in 88a20d14
- chore(deps): update sharp and related dependencies in package-lock.json (#1115) by @Kacem Bechka in de7a9d21
- chore(deps): update docker/login-action action to v4.6.0 (#1112) by @LNDS-Sysadmins in e7468134
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1785358548 (#1114) by @LNDS-Sysadmins in edf8f725
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1785287462 (#1110) by @LNDS-Sysadmins in d75af0f6
- chore(deps): update docker/login-action action to v4.5.2 (#1105) by @LNDS-Sysadmins in b77387c4
- improve unit tests for build by @Alessandro in c5eadccb
- move the split out from front end by @Alessandro in a00e889b
- chore(deps): update dependency eslint-config-next to v16.2.12 by @Renovate Bot in 740aa72a
- chore(deps): bump shell-quote from 1.8.4 to 1.10.0 in /documentation (#1104) by @dependabot[bot] in d0648c66
- chore(deps-dev): bump postcss from 8.5.12 to 8.5.18 (#1108) by @dependabot[bot] in 8a7a492a
- chore(deps): update dependency postcss to v8.5.12 [security] by @Renovate Bot in 4194b7fa
- chore(deps): update dependency eslint-config-next to v16.2.11 by @Renovate Bot in eb923bcc
- chore(deps): bump next from 16.2.10 to 16.2.11 (#1102) by @dependabot[bot] in 0da8d60f
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1784731381 (#1101) by @LNDS-Sysadmins in a757027e
- chore(deps): update actions/checkout action to v7.0.1 by @Renovate Bot in 8c6e7204
- add unit test for contact point by @Alessandro in 0fbf2b5d
- add the logic to harvest hasStructuredData and encode it to the rdf by @Alessandro in ca39b5ce
- chore(deps): bump webpack-dev-server in /documentation (#1093) by @dependabot[bot] in 53e2bdb9
- chore(deps): bump body-parser from 1.20.5 to 1.20.6 in /documentation (#1096) by @dependabot[bot] in c1be83a3
- chore(deps): bump websocket-driver from 0.7.4 to 0.7.5 in /documentation (#1071) by @dependabot[bot] in 9519828d
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1784637411 (#1087) by @LNDS-Sysadmins in a48e03c2
- chore(deps): bump immutable from 5.1.5 to 5.1.9 (#1089) by @dependabot[bot] in 7570bac0
- chore(deps-dev): bump fast-uri from 3.1.2 to 3.1.4 (#1090) by @dependabot[bot] in 29e9849a
- chore(deps): bump dompurify from 3.4.11 to 3.4.12 in /documentation (#1092) by @dependabot[bot] in f9ef25a0
- chore(deps): bump svgo from 3.3.3 to 3.3.4 in /documentation (#1091) by @dependabot[bot] in 7d1eec46
- doc: update CHANGELOG.md for v1.7.13 (#1079) by @github-actions[bot] in 2644eb3c
- doc: update CHANGELOG.md for v1.7.12 (#1072) by @github-actions[bot] in 5c22668b
- chore(deps): bump shell-quote from 1.8.4 to 1.10.0 (#1080) by @dependabot[bot] in ba8f6068
- chore(deps): update astral-sh/setup-uv action to v9 (#1086) by @LNDS-Sysadmins in 91b8825f
- Remove access rights RDF/XML rewrite by @Inderpal Singh in 904b7c7c
- chore(deps): update oras-project/setup-oras digest to 2334fe8 by @Renovate Bot in da9ddf71


### Fixed
- fix: upgrade undici to 8.10.0 to fix CVE-2026-13697 HIGH vulnerability by @copilot-swe-agent[bot] in 183efb22
- fix: formatting by @Rania Hamdani in 06cdddd7
- fix: formatting by @Rania Hamdani in f5a708ac
- fix: prevent dds failure by @Rania Hamdani in 057a97bc
- fix: support multiple dataset types by @Rania Hamdani in b72a3290
- fix(deps): update dependency axios to v1.18.0 [security] (#1117) by @LNDS-Sysadmins in 88a575af
- fix(deps): update dependency next-auth to v4.24.15 [security] by @Renovate Bot in 1f9662b9
- fix: search by keywords by @Rania Hamdani in 4725e12d
- fix(deps): update react monorepo to v19.2.8 by @Renovate Bot in b4395e71
- fix: add harvesting, rendering and rdf export of wasGeneratedBy from MDC by @Alessandro in fef4b81a
- fix(deps): update dependency next to v16.2.12 by @Renovate Bot in f16108ac
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.79.0 (#1107) by @LNDS-Sysadmins in 4f1d3661
- fix(deps): update dependency next-auth to v4.24.15 [security] by @Renovate Bot in 5db094f4
- fix: UI by @Rania Hamdani in 673c5f98
- fix code duplication by @Alessandro in 78d6f497
- fix: add applicable legislation in distribution by @Alessandro in 4c2f886e
- fix the hdab structure making as an instance of foaf:agent by @Alessandro in a4126fad
- fix: encode format as instance of MediaTypeOrExtent by @Alessandro in 103a8636
- fix pipeline failure by @Alessandro in e99ca545
- fix: encode linguistic as instance of LinguisticSystem by @Alessandro in f5be5904
- fix(deps): update dependency axios to v1.18.0 [security] (#1078) by @LNDS-Sysadmins in 6c57b6c2
- fix(deps): update opentelemetry-js monorepo (#1085) by @LNDS-Sysadmins in c7d6864e
- fix: max and min typical age non negative and conforms to as Standard by @Alessandro in cfe9e034
- fix: media type to be encoded with an instance of MediaType by @Alessandro in 859745bf
- fix: applicable legislation should be filled with an instance of LegalResource by @Alessandro in c42ab0eb
- fix: fill accrualPeriodicity with an instance of Frquency by @Alessandro in dc6dcb11
- fix: remove the rewriteCodeSystem to rely on rfflib by @Alessandro in a7f57969
- fix: sonar security test by @Rania Hamdani in 6d7700d3
- fix: make accessRight value an instance of RightStatements according to healthdcat by @Alessandro in c6c948b4


### Removed
- ART-28209 removed unused code by @Mohammed Aslam Vattaparambil in 8f1e5152


## [v1.7.13] - 2026-07-21

### Changed
- refactor code to consider translations by @Emiliana in 0fbb0dc2


### Fixed
- correct fix by @Emiliana in f8dbfcaa
- fix: make number of recors as non negative integer by @Alessandro in a993677f
- fix: make numberOfUniqueIndivuduals in rdf encoded as non negative integer by @Alessandro in f6e97310
- fix: footer link redirects to ext website by @Emiliana in c26bec22
- fix: fix text sentence undert the title and in the about of homepage by @Emiliana in 2ad2209c
## [v1.7.12] - 2026-07-20

### Added
- feat: add applications options menu by @Rania Hamdani in 79536ec7


### Changed
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1784131207 (#1070) by @LNDS-Sysadmins in 4feb819a
- chore(deps): update actions/cache digest to 3edfce9 by @Renovate Bot in b73d940b
- chore(deps): update sonarsource/sonarqube-scan-action action to v8.2.1 by @Renovate Bot in b39c7894
- doc: update CHANGELOG.md for v1.7.11 (#1067) by @github-actions[bot] in f3113fc6


### Fixed
- fix: correct dataset page title, tooltip clipping, and scroll-to-top on navigation by @Emiliana in f8cb4499


## [v1.7.11] - 2026-07-14

### Added
- feat: use dataset helpText for property tooltips with i18n fallback by @Mohammed Aslam Vattaparambil in c9ab79a2


### Changed
- chore(deps): update actions/setup-node action to v7 (#1066) by @LNDS-Sysadmins in 63ce2f91
- chore(deps): update oras-project/setup-oras digest to 32907e5 by @Renovate Bot in 3bb2f914
- ART-27431 reverted inseries description helpText by @Mohammed Aslam Vattaparambil in 1579853d
- ART-27431 reverted series description helpText by @Mohammed Aslam Vattaparambil in 119f54f6
- doc: update CHANGELOG.md for v1.7.10 (#1062) by @github-actions[bot] in 7fc054fb


### Fixed
- ART-27431 lint fix by @Mohammed Aslam Vattaparambil in be814d0a


## [v1.7.10] - 2026-07-09

### Added
- feat: allow the harvester to harvest turtle format too by @Alessandro in 9f71cc8f
- feat:ART-27431 info icon color changed by @Mohammed Aslam Vattaparambil in 50e5b303
- feat:ART-27431 filter helper text tooltip by @Mohammed Aslam Vattaparambil in e520342f


### Changed
- Add local-index keyword filter (#1061) by @Inderpal Singh in ff1b344c
- doc: update CHANGELOG.md for v1.7.9 (#1059) by @github-actions[bot] in c8724431


## [v1.7.9] - 2026-07-09

### Changed
- doc: update CHANGELOG.md for v1.7.8 (#1058) by @github-actions[bot] in 0f3c43ea


### Fixed
- fix(deps): update opentelemetry-js monorepo (minor) (#1048) by @LNDS-Sysadmins in a0a2ec39


## [v1.7.8] - 2026-07-09

### Changed
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1783399083 (#1053) by @LNDS-Sysadmins in 8b10502f
- doc: update CHANGELOG.md for v1.7.7 (#1052) by @github-actions[bot] in 4de900a5
- doc: update CHANGELOG.md for v1.7.2 (#983) by @github-actions[bot] in 1ea12002
- refactor(GVariantsSearchBar): update sex and countryOfBirth defaults to "All" and improve country filter options; enhance GVariantsTableUtils to promote aggregate totals (#1057) by @Kacem Bechka in b16b0e4a
- chore(deps): update astral-sh/setup-uv action to v8.3.2 by @Renovate Bot in 0c116629
- chore(deps): update astral-sh/setup-uv action to v8.3.1 by @Renovate Bot in 91fc818a
- chore(deps): update oras-project/setup-oras digest to 6f3b32c by @Renovate Bot in ca7a7f37



### Added
- feat: Extract distribution descriptions for local-index datasets (#1047) by @Inderpal Singh in 023e44e0


### Changed
- chore(deps): update docker/login-action action to v4.4.0 (#1050) by @LNDS-Sysadmins in 546d685d
- chore(deps): update astral-sh/setup-uv action to v8.3.0 (#1051) by @LNDS-Sysadmins in 434d8890
- Docs/art 25614/enhance sys admin guide (#994) by @Rose Pasigna in 3d51b66a
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1782826354 (#1041) by @LNDS-Sysadmins in b18b2372
- doc: update CHANGELOG.md for v1.7.6 (#1043) by @github-actions[bot] in fd424ea8
- chore(deps): update docker/build-push-action action to v7.3.0 (#1044) by @LNDS-Sysadmins in e8183ec6
- chore(deps): update docker/login-action action to v4.3.0 (#1045) by @LNDS-Sysadmins in 2972ff63
- chore(deps): update docker/metadata-action action to v6.2.0 (#1046) by @LNDS-Sysadmins in 7712ba0d
- chore(deps): update dependency eslint-config-next to v16.2.10 by @Renovate Bot in fdf6ef04


### Fixed
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.78.0 (#1049) by @LNDS-Sysadmins in 8acdfa7b
- fix(deps): update dependency next to v16.2.10 by @Renovate Bot in 86a71616


## [v1.7.6] - 2026-07-01

### Added
- feat(i18n): localize dataset detail page and metadata UI (#1032) by @Inderpal Singh in 4cd0bf9c


### Changed
- Fix ORT job: pin Docker image to 89.2.0 to avoid broken latest (#1034) by @Copilot in ff855dac
- chore(deps): update oras-project/setup-oras digest to fb503f0 by @Renovate Bot in e8179f17
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1782410493 (#1035) by @LNDS-Sysadmins in 5914d21a
- chore(deps): update actions/cache digest to 55cc834 by @Renovate Bot in 7ef92e2d
- chore(deps): bump webpack-dev-server in /documentation (#1026) by @dependabot[bot] in 819a0711
- chore(deps): update dependency protobufjs to v8 (#1029) by @LNDS-Sysadmins in caebd0b0
- doc: update CHANGELOG.md for v1.7.5 (#1031) by @github-actions[bot] in b1912a58


### Fixed
- fix: pin ORT image in release and vuln scan (#1042) by @Inderpal Singh in 2358ac4f
- fix: gate health dataset metadata by @Inderpal Singh in 7bb79972
- fix: hide empty local-index filters by @Inderpal Singh in 90cba547
- fix: return local-index filters in search by @Inderpal Singh in 78dc9144
- fix: format by @Rania Hamdani in 7ef4ea61
- fix: add french translations by @Rania Hamdani in 7815bcac
- fix: e2e (#1033) by @Inderpal Singh in 35a9c391


## [v1.7.5] - 2026-06-24

### Added
- feat: add locale-prefixed i18n with next-intl (#1024) by @Inderpal Singh in 8a1f11a2
- feat: enhance variant handling in GVariants components (#1010) by @Kacem Bechka in b23bd32b


### Changed
- chore(deps): update actions/checkout action to v7 (#1020) by @LNDS-Sysadmins in 30a591a3
- chore(deps): bump undici (#1021) by @dependabot[bot] in edbc0b11
- chore(deps): bump dompurify from 3.4.10 to 3.4.11 in /documentation (#1022) by @dependabot[bot] in 77277d0a
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1782220748 (#1025) by @LNDS-Sysadmins in 50082b6e
- chore(deps): update oras-project/setup-oras digest to 4aa197c by @Renovate Bot in 9021f3ec
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1781562225 (#1017) by @LNDS-Sysadmins in b991e2b8
- chore(deps): bump ws in /documentation (#1018) by @dependabot[bot] in a93bb3b6
- chore(deps): bump launch-editor from 2.12.0 to 2.14.1 in /documentation (#1019) by @dependabot[bot] in 4e029bf0
- chore(deps): bump @grpc/grpc-js from 1.14.3 to 1.14.4 (#1012) by @dependabot[bot] in 820b860c
- chore(deps): bump shell-quote from 1.8.3 to 1.8.4 in /documentation (#1014) by @dependabot[bot] in b8c8a1f9
- chore(deps): bump form-data from 4.0.5 to 4.0.6 (#1015) by @dependabot[bot] in 03b6b52e
- chore(deps): bump dompurify from 3.4.0 to 3.4.10 in /documentation (#1016) by @dependabot[bot] in c93e8be2
- chore(deps): update oras-project/setup-oras digest to 82faa22 by @Renovate Bot in 7705307e
- chore(deps): update oras-project/setup-oras digest to f8710a5 by @Renovate Bot in 57629573
- chore(deps): bump shell-quote from 1.8.3 to 1.8.4 (#1008) by @dependabot[bot] in 04341983
- chore(deps): update dependency eslint-config-next to v16.2.9 by @Renovate Bot in 5e0ed16b
- doc: update CHANGELOG.md for v1.7.4 (#1007) by @github-actions[bot] in 560ccd2f


### Fixed
- fix: e2e test (#1030) by @Inderpal Singh in 836e49d4
- fix: override protobufjs vulnerability (#1027) by @Inderpal Singh in acaec268
- fix: translation (#1028) by @RaniaHamdani2 in a25c9263
- fix(deps): update opentelemetry-js monorepo (#1011) by @LNDS-Sysadmins in 62b681ed
- fix(deps): update dependency undici to v8.5.0 [security] (#1023) by @LNDS-Sysadmins in d6aec7af
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.77.0 (#1013) by @LNDS-Sysadmins in e974ccc6
- fix(deps): update dependency sharp to ^0.35.0 (#1009) by @LNDS-Sysadmins in f5cb963f
- fix(deps): update dependency next to v16.2.9 by @Renovate Bot in 2eaf5627


## [v1.7.4] - 2026-06-10

### Added
- feat: add summary feature to GVariantsTable and AlleleFrequencyPage (#1004) by @Kacem Bechka in 565416cb


### Changed
- chore(deps): update astral-sh/setup-uv action to v8.2.0 (#1000) by @LNDS-Sysadmins in 1ae0bd27
- chore(deps): update sonarsource/sonarqube-scan-action action to v8.2.0 (#1006) by @LNDS-Sysadmins in faf6f93d
- chore(deps): update oras-project/setup-oras digest to ce8d0d5 by @Renovate Bot in 8fd24ede
- doc: update CHANGELOG.md for v1.7.3 (#1002) by @github-actions[bot] in 9f419500
- chore(deps): update dependency @types/react to v19.2.17 by @Renovate Bot in 5fa4ab23


### Fixed
- fix: sonar (#1005) by @Kacem Bechka in bf012f05


## [v1.7.3] - 2026-06-04

### Added
- fix: enable all variant search feature in environment configuration (#996) by @Kacem Bechka in 2e5838d1
- feat: add support for enabling all variant search (#995) by @Kacem Bechka in e217d63f
- feat: enhance GVariantsSearchBar and GVariantsTable with dataset type functionality (#986) by @Kacem Bechka in 08f65364


### Changed
- chore(deps): update @playwright/test and related dependencies to version 1.60.0 (#1001) by @Kacem Bechka in cb439484
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v1779831333 (#999) by @LNDS-Sysadmins in 83671afc
- chore(deps): update react monorepo by @Renovate Bot in fa693110
- chore(deps): update actions/checkout action to v6.0.3 by @Renovate Bot in 3d7b60d6
- chore(deps): update dependency eslint-config-next to v16.2.7 by @Renovate Bot in 2ce62083
- chore(deps): update oras-project/setup-oras digest to ae76689 by @Renovate Bot in 1f006b76
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.8-1779831271 by @Renovate Bot in 80eef982
- chore(deps): bump brace-expansion from 5.0.5 to 5.0.6 in /documentation (#984) by @dependabot[bot] in 0d58ca77
- chore(deps): update sonarsource/sonarqube-scan-action action to v8.1.0 (#987) by @LNDS-Sysadmins in 9715ec32
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.8-1779719601 (#988) by @LNDS-Sysadmins in 6c5979bf
- chore(deps): bump webpack-dev-server in /documentation (#989) by @dependabot[bot] in bbd6ef32
- chore(deps): update docker/build-push-action action to v7.2.0 (#990) by @LNDS-Sysadmins in d36dec62
- chore(deps): update docker/login-action action to v4.2.0 (#991) by @LNDS-Sysadmins in b2ffbfce
- chore(deps): update docker/metadata-action action to v6.1.0 (#992) by @LNDS-Sysadmins in 3d756bed
- chore(deps): bump qs and express in /documentation (#993) by @dependabot[bot] in 84408907
- chore(deps): update oras-project/setup-oras digest to 94695ea by @Renovate Bot in 7bb1bc6d
- chore(deps): update dependency @types/react to v19.2.15 by @Renovate Bot in a2211811
- chore(deps): update oras-project/setup-oras digest to f0d18da by @Renovate Bot in d9031840


### Fixed
- fix(deps): update dependency next to v16.2.7 by @Renovate Bot in be3dd8b2
- fix(deps): update dependency axios to v1.16.0 [security] (#998) by @LNDS-Sysadmins in ec39934f
- fix(deps): update dependency npm-run-all2 to v9 (#985) by @LNDS-Sysadmins in a6250fa7
- fix(deps): update opentelemetry-js monorepo to ^0.218.0 (#980) by @LNDS-Sysadmins in d9159720

## [v1.7.2] - 2026-05-18

### Added
- feat: enhance GVariantsSearchBar and GVariantsTable for improved user experience (#982) by @Kacem Bechka in e680e013
- feat: enhance GVariantsTable with dataset actions and improve data handling (#978) by @Kacem Bechka in 83842ce1


### Changed
- chore(deps): bump protobufjs, @opentelemetry/auto-instrumentations-node, @opentelemetry/exporter-logs-otlp-http, @opentelemetry/exporter-metrics-otlp-proto, @opentelemetry/exporter-trace-otlp-http and @opentelemetry/sdk-node (#981) by @dependabot[bot] in 099cb573
- chore(deps): bump @protobufjs/utf8 from 1.1.0 to 1.1.1 (#977) by @dependabot[bot] in ddef9bcf
- chore(deps): bump mermaid from 11.12.3 to 11.15.0 in /documentation (#976) by @dependabot[bot] in cc1bf0fd
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1778604972 by @Renovate Bot in d1200c3a
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1778504592 by @Renovate Bot in 9bb2578f
- chore(deps): update oras-project/setup-oras digest to 9dd04ea by @Renovate Bot in 0d293003
- doc: update CHANGELOG.md for v1.7.1 (#975) by @github-actions[bot] in 036a0bcc


### Fixed
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.75.0 (#966) by @LNDS-Sysadmins in 0e7ef312


## [v1.7.1] - 2026-05-11

### Added
- feat:add a check to show health related fields only if the dataset has health in theme by @Alessandro in 52d79a87
- feat(discovery): add default operators for filters in DdsDiscoveryProvider (#968) by @Kacem Bechka in 46e32967
- feat: add support for 'append' mode in harvest API and update tests by @Haris Zenovic in fd73f653
- feat: add support for append mode in harvest worker and update related configurations by @Haris Zenovic in 1d3f45e8


### Changed
- refactor: streamline DatasetMetadata component layout and improve coverage section rendering (#974) by @Kacem Bechka in a3e77011
- chore(deps): bump minimatch and serve-handler in /documentation (#965) by @dependabot[bot] in 68f9de06
- chore(deps): bump fast-uri from 3.1.0 to 3.1.2 in /documentation (#971) by @dependabot[bot] in 15c906e7
- chore(deps-dev): bump fast-uri from 3.1.0 to 3.1.2 (#972) by @dependabot[bot] in 01e0da7e
- chore(deps): bump @babel/plugin-transform-modules-systemjs (#973) by @dependabot[bot] in 87625ddb
- add a hasHealthTheme check on other fields and does a cleanup by @Alessandro in 122975c9
- chore(deps): update dependency eslint-config-next to v16.2.6 by @Renovate Bot in c9e653ea
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1778116980 by @Renovate Bot in cf2d9a12
- chore(deps): update dependency eslint-config-next to v16.2.5 by @Renovate Bot in 0393523c
- chore(deps): update oras-project/setup-oras digest to d98226f by @Renovate Bot in 01e36bca
- chore(deps): bump lodash-es and langium in /documentation (#963) by @dependabot[bot] in 387b35a2
- chore(deps): update oss-review-toolkit/ort-ci-github-action digest to 086d928 by @Renovate Bot in 12a549ce
- Remove Azure Web App deploy step from main.yml by @copilot-swe-agent[bot] in 5d0d8ed6
- doc: update CHANGELOG.md for v1.7.0 by @LNDS-Sysadmins in 9fb93aad
- update link for healthdcat release by @Rose Pasigna in cf799097
- docs: update metadata field extension references by @Hans-christian in 36e6e21d
- docs: update CKAN API endpoint references by @Hans-christian in e9e7460a
- docs: align CKAN setup versions by @Hans-christian in 268bc0aa
- docs: add CKAN harvest test data workflow by @Hans-christian in 1e17bfc6
- docs: update developer guide platform notes by @Hans-christian in 69e4ba5e
- Update CKAN - Catalogue Manager guide - Hans feedback by @Rose Pasigna in f8858fae


### Fixed
- fix(deps): update opentelemetry-js monorepo to ^0.217.0 (#967) by @LNDS-Sysadmins in a6294259
- fix(deps): update dependency next to v16.2.6 by @Renovate Bot in db41fed1
- fix(deps): update react monorepo to v19.2.6 by @Renovate Bot in e8a9a2c0
- fix(deps): update dependency axios to v1.15.2 [security] by @Renovate Bot in 262ed58f
- fix: apply prettier formatting to catalogue managers guide docs by @copilot-swe-agent[bot] in 594f550b
- fix prettier by @Hans-christian in 129f2e26
- docs: fix SeMPyRO HealthDCAT-AP example by @Hans-christian in 647152ba


## [v1.7.0] - 2026-05-05

### Changed
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1777884007 by @Renovate Bot in 306cebc3
- chore(deps): bump lodash-es and @traqula/chevrotain (#959) by @dependabot[bot] in 29f1a8b1
- chore(deps): update sonarsource/sonarqube-scan-action action to v8 (#956) by @LNDS-Sysadmins in 58f5fa12
- chore(deps): update sonarsource/sonarqube-scan-action action to v7.2.1 (#955) by @LNDS-Sysadmins in ee17e84f
- doc: update CHANGELOG.md for v1.6.14 (#954) by @github-actions[bot] in a4abe36a


### Fixed
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.74.0 (#957) by @LNDS-Sysadmins in 629842e1
- fix(deps): update opentelemetry-js monorepo to ^0.216.0 (#958) by @LNDS-Sysadmins in b8abdfd4
- fix(deps): update opentelemetry-js monorepo to v2.7.1 by @Renovate Bot in 8b7f0dd9


## [v1.6.14] - 2026-04-28

### Added
- feat(discovery): allow nullable fields in dataset schema for description and ID by @Kacem Bechka in 9d388e94
- feat(discovery): enhance dataset search response and filtering capabilities (#952) by @Kacem Bechka in 14d846a6


### Changed
- chore(deps): update dependency prettier-plugin-tailwindcss to ^0.8.0 (#951) by @LNDS-Sysadmins in 9b87e89c
- doc: update CHANGELOG.md for v1.6.13 (#950) by @github-actions[bot] in 5e4784e5
- chore(deps): update oras-project/setup-oras digest to 36a6ade by @Renovate Bot in 26695d8c


## [v1.6.13] - 2026-04-27

### Added
- feat(datasets): add temporal coverage fields and enhance UI representation (#947) by @Kacem Bechka in 67b91160
- feat(discovery): enhance dataset series support in API and UI (#943) by @Kacem Bechka in f8410410
- feat(helpdesk): implement contact us feature with Zammad integration (#937) by @Kacem Bechka in 79f20c2d
- feat(discovery): add secret-protected harvest worker (#935) by @Inderpal Singh in aa177eb3
- remove implement-authentication page by @Rose Pasigna in 0e9348e8


### Changed
- chore: enable ORT job in GitHub Actions workflow and adjust job dependencies (#949) by @Kacem Bechka in bb821932
- chore: update configuration and dependencies (#948) by @Kacem Bechka in 21f5b823
- chore(deps): update dependency eslint-config-next to v16.2.4 (#931) by @LNDS-Sysadmins in db65d2f2
- chore(deps-dev): bump postcss from 8.5.6 to 8.5.10 (#946) by @dependabot[bot] in bf287e8d
- update repo link by @Rose Pasigna in 7eccd558
- Fix code style formatting issues by @Rose Pasigna in 8f19d8ab
- chore(deps): bump @xmldom/xmldom from 0.8.12 to 0.8.13 (#941) by @dependabot[bot] in 6e3c60b9
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1776863710 by @Renovate Bot in 922edbf8
- chore(deps): update aquasecurity/trivy-action action to v0.36.0 (#939) by @LNDS-Sysadmins in e55b5dcb
- chore(deps): update actions/setup-node action to v6.4.0 (#934) by @LNDS-Sysadmins in a09c0917
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1776687733 by @Renovate Bot in d266a47f
- apply style guide by @Rose Pasigna in 4e326b0a
- apply style guide by @Rose Pasigna in fa8af4bb
- revise service api reference to show openAPI docs asccess isntead of links by @Rose Pasigna in 1f2af72c
- revise service api reference to show openAPI docs asccess isntead of links by @Rose Pasigna in 6c727272
- revise migrations page based on feedback by @Rose Pasigna in 6d7671c9
- chore(deps): update oras-project/setup-oras digest to ee85e73 by @Renovate Bot in ed0d409e
- doc: update CHANGELOG.md for v1.6.12 (#930) by @github-actions[bot] in 2e811bf8
- update add-api-endpoint and update-documentation by @Rose Pasigna in b6dcf08d
- update git workflow intro by @Rose Pasigna in 636f3f43
- update publish a release page - GitHub actions flow by @Rose Pasigna in 0e63c834
- add missing extensions repo by @Rose Pasigna in d85369e5


### Fixed
- fix(harvest): limit tls dispatcher to https requests (#944) by @Inderpal Singh in 09517d80
- fix(harvest): use undici fetch with harvest dispatcher on Node 24 (#942) by @Inderpal Singh in 06773658
- fix(docker): include undici in frontend runtime image for harvest worker (#940) by @Inderpal Singh in 2a83b94a
- fix(deps): update dependency undici to v8 (#936) by @LNDS-Sysadmins in cc9ebb60
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.73.0 (#932) by @LNDS-Sysadmins in 778a2368
- fix(deps): update opentelemetry-js monorepo (#933) by @LNDS-Sysadmins in 2ee295d8
- fix(deps): update dependency next to v16.2.4 by @Renovate Bot in 04608885
- fix minor items from Brunos feedback by @Rose Pasigna in a2390009
- docs: ART-23909 Restructure developer guide, add setup/testing guides, fix links by @Rose Pasigna in 324ff8bf
- docs: ART-23909 Restructure developer guide, add setup/testing guides, fix links by @Rose Pasigna in ea379b40
- docs: ART-23909 Restructure developer guide, add setup/testing guides, fix links by @Rose Pasigna in addeb4d2


## [v1.6.12] - 2026-04-17

### Added
- feat: Add dataset series count and implement DataSeriesAccordion component (#929) by @Kacem Bechka in 3775eef7
- feat: Generate Data Dictionary in RDF export (#926) by @Inderpal Singh in a4d11fb8
- feat: make about content shown as html by @Alessandro in 17f8e953
- feat: add dataset series filter to search functionality and update tests and documentation (#921) by @Kacem Bechka in bc518798
- feat: Harvest data dictionaries from rdf and save it in local store (#919) by @Inderpal Singh in d54523c5
- feat: add harvest and dowload of documentation by @Alessandro in 632da473


### Changed
- chore(deps): bump protobufjs from 7.5.4 to 7.5.5 (#927) by @dependabot[bot] in c597b012
- chore(deps): update astral-sh/setup-uv action to v8.1.0 (#928) by @LNDS-Sysadmins in 19951e4a
- chore(deps): update oras-project/setup-oras digest to 0036b2c by @Renovate Bot in 63f1f809
- chore(deps): update actions/cache digest to 27d5ce7 by @Renovate Bot in 2cadb468
- chore(deps): update dependency typescript to v6 (#869) by @LNDS-Sysadmins in 9cb02f1c
- chore(deps): bump dompurify from 3.3.2 to 3.4.0 in /documentation (#924) by @dependabot[bot] in 68e7372d
- chore(deps): update actions/upload-pages-artifact action to v5 (#909) by @LNDS-Sysadmins in 3db5aebd
- chore: update modify discovery.yml to change URL type to array (#923) by @Kacem Bechka in 1dbbbade
- chore(deps): bump follow-redirects in /documentation (#922) by @dependabot[bot] in 1aded2e7
- Remove useless validation check by @Alessandro in 13eb60ea
- chore(deps): bump follow-redirects from 1.15.11 to 1.16.0 (#914) by @dependabot[bot] in 074fcf7b
- doc: update CHANGELOG.md for v1.6.11 (#918) by @github-actions[bot] in 65d9c79d


### Fixed
- fix security issue by @Alessandro in 126df7c8
- fix format by @Alessandro in 3a457fd4
- fix download by @Alessandro in 0993fa07
- fix format by @Alessandro in 3d5892ea
- format fix by @Alessandro in 72c90588


### Removed
- remove baseIRI as isn't necessary concatenate by @Alessandro in 01789e3d


## [v1.6.11] - 2026-04-14

### Added
- feature: Pin Trivy to a specific version (#912) by @lnds-ak in 515ce07


### Changed
- chore: update workflow configurations to optimize deployment speed (#917) by @Kacem Bechka in 811c814
- chore: update Node.js base image version in Dockerfile (#916) by @Kacem Bechka in aa59369
- chore: update workflow configurations to optimize deployment speed (#915) by @Kacem Bechka in 9dedb7a
- chore: update discovery.yaml and enhance test workflow (#913) by @Kacem Bechka in 0e0c951
- doc: update CHANGELOG.md for v1.6.10 (#911) by @github-actions[bot] in a2b83fd



## [v1.6.10] - 2026-04-13

### Added

- feat: Update OpenAPI schema to enhance dataset representation (#910) by @Kacem Bechka in b97f115
- feat: Add provenance (#904) by @Inderpal Singh in 2d4bfd3
- feat: harvest field isReferencedBy by @Alessandro in fb9d65a

### Changed

- chore(deps): update actions/upload-artifact action to v7.0.1 by @Renovate Bot in 2c7b19d
- chore(deps): update docker/build-push-action action to v7.1.0 (#908) by @LNDS-Sysadmins in 668bd51
- chore(deps): bump axios from 1.13.5 to 1.15.0 (#906) by @dependabot[bot] in 2a13f25
- Fix unit tests by @Alessandro in 8c5f596
- Fix code value and sys rdf by @Alessandro in e4e4ac1
- Fix export has purpose (#902) by @Alessandro in 1c15985

### Fixed

- fix(deps): update react monorepo to v19.2.5 by @Renovate Bot in 94bc270
- fix(deps): update dependency next to v16.2.3 by @Renovate Bot in ef51991
- fix: redefinition error by @Alessandro in a31216e
- fix: replace eng with en by @Alessandro in 4a251ed
- fix format by @Alessandro in 08b7689

## [v1.6.8] - 2026-03-06

### Added

- feat(discovery local-index): harvest/index id, identifier, catalogue (#832) by @Inderpal Singh in a4122a0
- feat(discovery-harvest): add OIDC-protected DCAT harvesting with generic client-credentials config (#831) by @Inderpal Singh in 542a846
- feat(discovery): add DCAT local-index harvesting with Elasticsearch adapter and (dev harvest endpoint (#830) by @Inderpal Singh in b8534d1

### Changed

- chore(deps): update docker/metadata-action action to v6 by @Renovate Bot in e321c69
- chore(deps): update docker/build-push-action action to v7 by @Renovate Bot in bdb8cd6
- refactor(discovery): introduce configurable provider layer, keep DDS default (#829) by @Inderpal Singh in b454ba5
- doc: update CHANGELOG.md for v1.6.7 by @LNDS-Sysadmins in dd6084c

## [v1.6.7] - 2026-03-05

### Changed

- chore: add norway to allele frequency browser by @Bruno Pacheco in 49bcdd2
- chore(deps): bump svgo from 3.3.2 to 3.3.3 by @dependabot[bot] in 2819e49
- chore(deps): bump svgo from 3.3.2 to 3.3.3 in /documentation by @dependabot[bot] in 39aac02
- doc: update CHANGELOG.md for v1.6.6 by @LNDS-Sysadmins in 3c853ce

### Fixed

- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.71.0 by @Renovate Bot in 2e8f6f6

## [v1.6.6] - 2026-03-04

### Changed

- chore: remove URI from Links & References by @Bruno Pacheco in 94c7a6d
- doc: update CHANGELOG.md for v1.6.5 by @LNDS-Sysadmins in 2d6e816

### Fixed

- fix(deps): update opentelemetry-js monorepo by @Renovate Bot in 335c61b

## [v1.6.5] - 2026-03-04

### Changed

- doc: update CHANGELOG.md for v1.6.4 by @LNDS-Sysadmins in 00e4e53

### Fixed

- fix: map media type to key-label type by @Bruno Pacheco in f4e1673

## [v1.6.4] - 2026-03-04

### Changed

- chore: add new genome ref by @Bruno Pacheco in fac841e
- chore(deps): update actions/setup-node action to v6.3.0 (#815) by @LNDS-Sysadmins in 7cac003
- chore(deps): update docker/login-action action to v4 by @Renovate Bot in d711092
- chore(deps): update aquasecurity/trivy-action action to v0.34.2 by @Renovate Bot in 8fddd4f
- chore(deps): update actions/upload-artifact action to v7 by @Renovate Bot in 17f8c6a
- chore(deps): update azure/webapps-deploy action to v3.0.7 by @Renovate Bot in 902ffcd
- doc: update CHANGELOG.md for v1.6.3 by @LNDS-Sysadmins in ca7e43e

### Fixed

- fix typo by @Rania Hamdani in 22fddcc

## [v1.6.3] - 2026-02-25

### Changed

- chore(deps): bump ajv (#810) by @dependabot[bot] in 1018494
- chore(deps): update aquasecurity/trivy-action action to v0.34.1 by @Renovate Bot in 79e972a
- chore(deps): bump lodash-es and mermaid in /documentation (#809) by @dependabot[bot] in 837dc77
- chore(deps): bump ajv in /documentation (#808) by @dependabot[bot] in c6dc85d
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1771388816 by @Renovate Bot in a4505b1
- chore(deps): update dependency eslint to v10 (#785) by @LNDS-Sysadmins in 2366f50
- chore(deps): update dependency brace-expansion to v5 (#800) by @LNDS-Sysadmins in 35f1443
- chore(deps): bump qs from 6.14.1 to 6.14.2 in /documentation (#806) by @dependabot[bot] in 6e88a58
- doc: update CHANGELOG.md for v1.6.2 (#805) by @github-actions[bot] in 4ab04c5

### Fixed

- fix: put back 02ef2e3e8260974e28a6db83a28e40c6e9f2e08a (#811) by @Inderpal Singh in 1782cd4
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.70.0 (#807) by @LNDS-Sysadmins in cf8d170
- fix(deps): update opentelemetry-js monorepo to v2.5.1 by @Renovate Bot in 9d1a711

## [v1.6.1] - 2026-02-09

### Added

- feat: Reduce dependency of E2E tests to backend components during development (#787) by @Kacem Bechka in 369e3c1
- feat: make favicon configurable by @Rania Hamdani in 02ef2e3
- feat: add Beacon Network toggle for optional dataset search (#717) by @Inderpal Singh in 9bf6730

### Changed

- chore(deps): update dependency @types/react to v19.2.13 by @Renovate Bot in 863e2d9
- refactor: remove continue-on-error from Trivy scanner in workflows and clean up documentation formatting (#784) by @Kacem Bechka in 9f49fe1
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1770222364 by @Renovate Bot in 25c911f
- chore(deps): update dependency @types/react to v19.2.11 by @Renovate Bot in 0d3d4b1
- replace homepage icons by @Rose Pasigna in 06a75f0
- Regenerate search index after merging main by @Rose Pasigna in 9985c9c
- refine signin and welcome pages by @Rose Pasigna in 33d29f9
- add external dataset howto by @Rose Pasigna in b9487b3
- chore: update Trivy vulnerability scanner to continue on error for base image vulnerabilities for 1 week (#783) by @Kacem Bechka in 7acb943
- chore(deps): update docker/login-action action to v3.7.0 (#780) by @LNDS-Sysadmins in 605385d
- chore(deps): update dependency eslint-config-next to v16.1.6 by @Renovate Bot in 22052cd
- chore(deps): bump next from 16.1.4 to 16.1.5 (#779) by @dependabot[bot] in 08ef140
- doc: update CHANGELOG.md for v1.6.0 (#776) by @github-actions[bot] in 0d29b08
- update how to export metadata by @Rose Pasigna in 55f797e
- replaced screenshots-batch1 by @Rose Pasigna in 6fdce93
- aligned color theme with new branding by @Rose Pasigna in 3f6d244

### Fixed

- fix: update version increment logic in release workflow (#788) by @Kacem Bechka in d608f06
- fix alt text by @Rose Pasigna in 69c2486
- fix for sonar review: suggestion: Reduce duplication of hard-coded brand colors by reusing the CSS custom properties. by @Rose Pasigna in 3832514
- fix icon size by @Rose Pasigna in 6bbbe9d
- fix home page links and banner by @Rose Pasigna in 4906939
- fix: Dataset Pages is throwing an unexpected exception (#782) by @Kacem Bechka in 54df9ae
- fix(deps): update dependency next to v16.1.5 [security] by @Renovate Bot in 6a5bc26
- chore(deps): update react monorepo (patch) (#778) by @LNDS-Sysadmins in f2ff14d
- fix(deps): update opentelemetry-js monorepo (minor) (#769) by @LNDS-Sysadmins in 6206faf
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.69.0 (#768) by @LNDS-Sysadmins in 5b70787

## [v1.6.2] - 2026-02-13

### Added

- feat: add home notice feature with configurable title and message (#804) by @Kacem Bechka in 8c75b8d
- feat: revert the message by @Rania Hamdani in 8b96964
- feat: make variant and ref genome optional by @Rania Hamdani in 7fb3acb
- feat: replace beacon network with inidvidual data by @Rania Hamdani in cb37c8f
- feat: remove cohort filter by @Rania Hamdani in f626a3b
- feat: sourcery comments by @Rania Hamdani in 92187ea
- feat: add beacon safe fail by @Rania Hamdani in 20e95e6

### Changed

- chore(deps): update aquasecurity/trivy-action action to v0.34.0 (#801) by @LNDS-Sysadmins in 6cbb367
- chore(deps): bump qs from 6.14.1 to 6.14.2 (#803) by @dependabot[bot] in 56f399c
- chore(deps): update docker/build-push-action action to v6.19.2 by @Renovate Bot in 5ff9fc0
- chore(deps): update dependency @types/react to v19.2.14 by @Renovate Bot in c2ba79f
- chore(deps): update docker/build-push-action action to v6.19.1 by @Renovate Bot in 31984c7
- chore(deps): bump axios from 1.13.2 to 1.13.5 by @dependabot[bot] in 21cd8ab
- chore: update CHANGELOG.md for v1.6.1 and improve version increment logic in release workflow (#794) by @Kacem Bechka in 274ce2b
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1770309041 by @Renovate Bot in a1ed8af
- docs/ART-20682/Complete catalogue managers guide content by @Rose Pasigna in d898a61
- docs: complete catalogue managers guide content by @Rose Pasigna in 7047c95
- doc: update CHANGELOG.md for v1.6.1 (#789) by @github-actions[bot] in 0f8a7c9

### Fixed

- fix(deps): update opentelemetry-js monorepo to ^0.212.0 (#802) by @LNDS-Sysadmins in 0dd1265
- fix; replace variant example by @Rania Hamdani in b2accbe
- fix: load dataset in the same tab by @Rania Hamdani in 1de0d1c
- fix typos by @Rose Pasigna in 4169bd3
- fix typos caught by copilot by @Rose Pasigna in 3a21d55

### Removed

- remove output txt file by @Rose Pasigna in 7a4b3e9

## [v1.6.0] - 2026-01-26

### Added

- feat: Enhance DatasetMetadata component with tooltips and compatibility checks by @nolliia in b5914e3
- feat: add Healthdcat-ap fields in dataset details page (#761) by @Kacem Bechka in 606ec35
- feat: remove population.dataset and use datasetId by @Rania Hamdani in 4ac9752
- feat: Add Genome of Europe filters and allele frequency search by @Rania Hamdani in 5398362
- feat: adress sourery comments by @Rania Hamdani in 5205986
- feat: add license for added logos by @Rania Hamdani in bfeca97
- feat: add effects for cards to match 1+mg website by @Rania Hamdani in b63c586
- feat: change UI colors, fonts, css to natch 1+MG by @Rania Hamdani in dfce42f
- feat: change color palette, logo and background by @Rania Hamdani in b1f6817
- feat: enhance conforms to label code by @Rania Hamdani in c41c835
- feat: enhance code quality by @Rania Hamdani in 265b636
- feat: the users have an option in the dataset search page to be redirected to the access url of the dataset by @Rania Hamdani in 93c3b9b
- feat: return conformsto value from dataset details API by @Rania Hamdani in 7108c48
- feat: check external dataset in dataset search page by @Rania Hamdani in 908910b
- feat: remove add to basket button for external datasets by @Rania Hamdani in d50d3a1
- feat: add logic and UI for external datasets by @Rania Hamdani in 9cb8be0

### Changed

- Update/packagelock (#775) by @Kacem Bechka in 49ac12e
- update packa-lock.json (#774) by @Kacem Bechka in 6f5bfcf
- chore(deps): update base image in Dockerfile to nodejs-24-minimal version 9.7-1769057030 (#771) by @Kacem Bechka in 391279b
- chore(deps): update actions/setup-node action to v6.2.0 (#767) by @LNDS-Sysadmins in cd80f33
- [Snyk] Upgrade @opentelemetry/auto-instrumentations-node from 0.67.2 to 0.67.3 (#757) by @RaniaHamdani2 in 3bfeb0b
- chore(deps): bump lodash from 4.17.21 to 4.17.23 (#770) by @dependabot[bot] in 8d3c639
- chore(deps): update actions/checkout action to v6.0.2 by @Renovate Bot in d38aa39
- ART-21977: Fix lint and type-check errors by @Inderpal Singh in 92ba2b3
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1767673702 by @Renovate Bot in 1d224d2
- chore(deps): update dependency eslint-config-next to v16.1.1 by @Renovate Bot in 228c355
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-24-minimal docker tag to v9.7-1766364136 by @Renovate Bot in 832c8be
- Update src/app/datasets/DatasetCard.tsx by @RaniaHamdani2 in 540c293
- chore(deps): update dependency eslint-config-next to v16.1.0 by @Renovate Bot in f2132ff
- ART-20575: Update legal terms and conditions document by @Rania Hamdani in e381e08
- refactor: dataset helpers by @Rania Hamdani in deaa2a0
- chore: revert frontend files exclusion from sonarqube analysis by @Rania Hamdani in c2df842
- chore: exclude proxy.ts from sonarqube analysis by @Rania Hamdani in db12b6b
- chore: exclude datasetHelpers from sonarqube analysis by @Rania Hamdani in 26c5563
- chore: exclude mock data files from sonarqube analysis by @Rania Hamdani in 98b8d65
- chore(deps): upgrade nodejs by @Bruno Pacheco in e8d5495
- chore(deps): update actions/checkout action to v6 by @Renovate Bot in d312568
- chore(deps): update actions/checkout action to v5.0.1 by @Renovate Bot in b97ac77
- chore: update sonar exclusions by @Bruno Pacheco in 616bc5a
- refactor: consolidate external dataset dialog logic into shared component by @Rania Hamdani in 3efc447
- chore: ignore local proxy API routes by @Rania Hamdani in 8cc9460
- Update documentation/docs/system-admin-guide/fdp/fair-data-point.md by @Bruno Pacheco in 29559be
- Update documentation/docs/system-admin-guide/publishing-new-version/release-process.md by @Bruno Pacheco in e371cd5
- Update documentation/docs/system-admin-guide/installation/azure.md by @Bruno Pacheco in b0924c1
- chore: add license files by @Bruno Pacheco in babd43d
- chore(deps): migrate to next lint to eslint by @Bruno Pacheco in c1cb726
- chore(deps): upgrade remaining packages by @Bruno Pacheco in 7930afa
- doc: run prettier by @Bruno Pacheco in 185d416
- chore(deps): upgrade next by @Bruno Pacheco in 4fc767b
- chore: run prettier in all files by @Bruno Pacheco in 54afac4
- chore(deps): update actions/upload-artifact action to v6 by @Renovate Bot in 8b9ea07
- chore(deps): update sonarsource/sonarqube-scan-action action to v7 by @Renovate Bot in 25a9ef8
- chore(deps): update fsfe/reuse-action action to v6 by @Renovate Bot in 072dc4c
- chore(deps): update actions/checkout action to v6 by @Renovate Bot in 5317943
- chore(deps): update actions/cache action to v5 by @Renovate Bot in 8cd94d2
- chore(deps): update docker/metadata-action action to v5.10.0 by @Renovate Bot in 518077c
- chore(deps): update actions/setup-node action to v6.1.0 by @Renovate Bot in 8ac531d
- chore(deps): bump next from 15.5.8 to 15.5.9 by @dependabot[bot] in 3ea0918
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.7-1764822684 by @Renovate Bot in 645571b
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.7-1764607007 by @Renovate Bot in 794d753
- doc: update CHANGELOG.md for v1.5.0 by @LNDS-Sysadmins in 561b42b
- initial content for CM, Developers, and Sys Admins by @Rhocela Pasigna in ea21bc1

### Fixed

- chore(deps): update devdependencies (patch) (#773) by @Kacem Bechka in 82a517c
- fix: exclude dependabot from SonarQube scan in CI workflow (#772) by @Kacem Bechka in e3496ad
- fix: upgrade react-dom from 19.2.0 to 19.2.1 (#751) by @RaniaHamdani2 in 4216bda
- fix: upgrade react from 19.2.0 to 19.2.1 (#750) by @RaniaHamdani2 in ffaaf47
- fix(deps): update dependency next to v16.1.4 by @Renovate Bot in ba81697
- fix some fields shouldn't show when they are empty by @nolliia in ce3fca3
- fix: disable handle click dataset when datasetId is not available by @Rania Hamdani in 837eedc
- fix: generalize not available column + window open instead of router open for dataset details pag by @Rania Hamdani in b302a3d
- fix: Keep conformsTo behaviour as it was and add request data access label back by @Rania Hamdani in 179e804
- fix: adress sourcery comments by @Rania Hamdani in 2a5b822
- fix: params to respect beacon API by @Rania Hamdani in 7132e6f
- fix: add to basket missing dataset params by @Rania Hamdani in d25d009
- fix: sourcery comments by @Rania Hamdani in 212c0ae
- fix: remove uri and replace conforms to label by @Rania Hamdani in 7f3a40c
- fix: Only include optional filters if they are not All by @Rania Hamdani in 82c64d7
- fix: fix unit tests to have the required params by @Rania Hamdani in 2f1d1ec
- fix: getExternalDatasetInfo called twice by @Rania Hamdani in ec3edb1
- fix: distribution url in search page by @Rania Hamdani in 694750a
- fix(deps): update dependency next to v16.1.1 by @Renovate Bot in f183425
- fix: reduce card renders by @Rania Hamdani in 902672c
- fix: npm check filter out invalid values by @Rania Hamdani in 956f5f5
- fix: conforms to not available message by @Rania Hamdani in b781c4f
- fix: legal links by @Rania Hamdani in 57cc42a
- fix(deps): update dependency next to v16.1.0 by @Renovate Bot in 3246d4d
- fix; comment playwright by @Rania Hamdani in 9583e8d
- fix: update sonar properties by @Rania Hamdani in 5fa0db6
- fix: remove getcomformsto label by @Rania Hamdani in dd7dea4
- fix: typecheck by @Rania Hamdani in e86be09
- fix: remove mock data by @Rania Hamdani in f4f968a
- refactor: fix issues reported by sonar in index file by @Rania Hamdani in cc8c1e5
- fix: enhance code quality by @Rania Hamdani in dfc8d5a
- chore: fix ORT configuration by @Bruno Pacheco in e02376f
- chore(deps): fix vulnerabilities by @Bruno Pacheco in 181fb55
- fix(deps): update dependency next to v15.5.8 [security] by @Renovate Bot in 389f9f0
- fix: upgrade React to 19.1.2+ to patch CVE-2025-55182 (#728) by @Inderpal Singh in 2a82e88
- fix(deps): update dependency next to v15.5.7 [security] by @Renovate Bot in 1fd91c7

### Removed

- Refactor datasetHelpers to remove logs and simplify code by @RaniaHamdani2 in 8e35d7d

## [v1.5.0] - 2025-11-28

### Changed

- doc: replace bullet by header in contributions by @Bruno Pacheco in 91e7b09
- doc: update CHANGELOG.md for v1.4.0 by @LNDS-Sysadmins in afb40eb

## [v1.4.0] - 2025-11-28

### Added

- feat: add DATETIME and NUMBER filter components (#712) by @Inderpal Singh in f486164
- feat: add footer feature flag (#669) by @RaniaHamdani2 in bb8e0bd

### Changed

- doc: rearrange contributing organizations section by @Bruno Pacheco in 3a8e4bf
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.7-1763382208 by @Renovate Bot in f7515d0
- chore(deps): update actions/checkout action to v5.0.1 by @Renovate Bot in 2594bcb
- chore: temporarily disable ORT job due to memory issues (#707) by @Inderpal Singh in b08e0db
- docs: ART-20515 Add CM guides for get started, dataset management, group management by @Rhocela Pasigna in 7bce243
- moved to-ignore files by @Rhocela Pasigna in bae6ea0
- add dataset by @Rhocela Pasigna in f90b70f
- what is a dataset by @Rhocela Pasigna in 90b3252
- add structure by @Rhocela Pasigna in e230bfe
- refine structure by @Rhocela Pasigna in 10f5456
- add original content and create files and folder structures by @Rhocela Pasigna in 5bd3ae3
- ad welcome CM and about GDI by @Rhocela Pasigna in cfe44ea
- chore(deps): update dependency brace-expansion to v4 by @Renovate Bot in 221ea42
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.7-1762215467 by @Renovate Bot in 90bfb65
- chore(deps): update actions/upload-pages-artifact action to v4 by @Renovate Bot in 8b09c1b
- chore(deps): update actions/upload-artifact action to v5 by @Renovate Bot in e86d18b
- chore(deps): update actions/checkout action to v5 by @Renovate Bot in 615be50
- chore(deps): update docker/metadata-action action to v5.9.0 by @Renovate Bot in 569cab0
- chore(deps): update docker/login-action action to v3.6.0 by @Renovate Bot in d2e03d7
- chore(deps): update aquasecurity/trivy-action action to v0.33.1 by @Renovate Bot in b818692
- chore(deps): update fsfe/reuse-action action to v6 by @Renovate Bot in 44d3f3d
- chore(deps): update docker/build-push-action action to v6.18.0 by @Renovate Bot in 34ec8eb
- chore(deps): update devdependencies by @Renovate Bot in b98762d
- chore(deps): update actions/checkout action to v4.3.0 by @Renovate Bot in 587c126
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.6-1760544659 by @Renovate Bot in 10503e0
- Fix/upgrade axios (#673) by @RaniaHamdani2 in 130f31c
- chore: temporarily disable SonarQube scan to unblock CI/CD by @Rania Hamdani in 1745394
- chore(deps): update actions/setup-node action to v6 by @Renovate Bot in 44aca4c
- docs: ART-20006 Guides for application results by @Rhocela Pasigna in b8e8b09
- doc: update about.md by @Bruno Pacheco in e10cf2f
- chore(deps): update azure/webapps-deploy action to v3.0.6 by @Renovate Bot in 3e023fc
- chore(deps): update actions/checkout action to v4.2.2 by @Renovate Bot in e8a34f8
- docs: ART-20012 Add export metadata guide and gitignored autogen search files by @Rhocela Pasigna in 001f443
- chore(deps): update fsfe/reuse-action digest to bb774aa by @Renovate Bot in 5480496
- chore(deps): update aquasecurity/trivy-action digest to dc5a429 by @Renovate Bot in 5f77e56
- chore: update the vulnerable sonarcloud version (#640) by @sehaartuc in 1b789e9
- docs: ART-11771 write the docs - user portal by @Rhocela Pasigna in f29e42e
- Fix GitHub Pages deployment and update repository configuration by @Rhocela Pasigna in 773c3dd
- docs: ART-19782 deploy docs to GitHub Pages by @Rhocela Pasigna in a049ae9
- doc: update copyright text in about.md.license by @Bruno Pacheco in b957643
- docs: ART-14672 licenses review by @Rania Hamdani in 5c221db
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.6-1760544659 by @Renovate Bot in 6b10ea8
- chore(deps): bump http-proxy-middleware in /documentation by @dependabot[bot] in 2fd5cfb
- style: ♯14672 formatting by @Rania Hamdani in 52b562b
- docs: set up doc app and initial user guide content by @Rhocela Pasigna in a84f5e3
- docs: ART-14672 add organizations to NOTICE.md, about.md, and source headers by @Rania Hamdani in 1ba6d09
- chore(deps): bump SonarSource/sonarqube-scan-action by @dependabot[bot] in 3a0f950
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.6-1754870984 by @Renovate Bot in ab7f46f
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.6-1754479264 by @Renovate Bot in 7c66d69
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.6-1754381159 by @Renovate Bot in 82cc796
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.6-1754272205 by @Renovate Bot in 1d20939
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.6-1753796458 by @Renovate Bot in 4e16628
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.6-1752501970 by @Renovate Bot in 5c49080
- doc: update CHANGELOG.md for v1.3.10 by @LNDS-Sysadmins in b37eb10

### Fixed

- fix: temporarily disable ORT in release workflow (#716) by @Inderpal Singh in e8de6b4
- fix: upgrade node-forge to 1.3.2 to fix CVE-2025-12816 (#713) by @Inderpal Singh in 63fea26
- fix: increase ORT Java heap memory to 6GB (#706) by @Inderpal Singh in 318f8aa
- fix: update OpenAPI schemas for CKAN data type compatibility (#705) by @Inderpal Singh in e183086
- fix: add DATETIME and NUMBER to FilterType enum (#701) by @Inderpal Singh in b0e8f00
- fixed typos by @Rhocela Pasigna in c8e19ef
- fix(deps): update opentelemetry-js monorepo by @Renovate Bot in 95372b7
- fix: pin aquasecurity/trivy-action to full commit SHA by @Rania Hamdani in 6999048
- fix: Updated next from 15.3.5 to ^15.5.6 by @Rania Hamdani in 1bb1490
- fix(deps): update font awesome by @Renovate Bot in 0756907
- fix(deps): update opentelemetry-js monorepo by @Renovate Bot in 97606dc
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.67.0 by @Renovate Bot in 623d9b7
- fix: pin fsfe/reuse-action to full commit SHA by @Rania Hamdani in c0154d6
- fix: upgrade Next.js from 15.3.5 to 15.5.6 by @Rania Hamdani in fcbd9ae
- fix: upgrade Next.js from 15.3.5 to 15.4.7 to fix next-runtime-env vulnerabilities by @Rania Hamdani in c43034a
- fix: upgrade playwright to 1.56.1 by @Rania Hamdani in 8ede5a8
- fix: upgrade axios to 1.13.2 by @Rania Hamdani in da3d1cb
- fix: sonar config by @Rania Hamdani in 5a38cd8
- fix: package.json & package-lock.json to reduce vulnerabilities by @snyk-bot in ee6ddd6
- docs(fix): ART-11771 Fix links and recreate missing pages by @Rhocela Pasigna in 2e9e973
- fix: documentation publication workflow (#660) by @Inderpal Singh in e00b484
- docs: ART-19782 Update docusaurus to fix gh GH page deployment (#658) by @Rose Pasigna in 5965eb6
- fix typo by @Rania Hamdani in b262859
- Restore problematic files from main branch to fix Sonar issues by @Rania Hamdani in ad7ef4e
- docs: ♯14672 fix format and license date by @Rania Hamdani in 91cfe85
- fix: ♯14672 address sourcery comments by @Rania Hamdani in 80c2660

### Removed

- removed duplicate reference file by @Rhocela Pasigna in 74486d8

### Security

- Fix/snyk vulnerabilities (#680) by @RaniaHamdani2 in 2a8727a
- Fix/snyk vulnerabilities (#677) by @RaniaHamdani2 in 2b4aaa8

## [v1.3.10] - 2025-07-08

### Added

- feat(ART-13843): update sonar config by @jadzlnds in 5e16ad1
- feat(ART-13843): update test env by @jadzlnds in 47ee4ba
- feat(ART-13843): update test env by @jadzlnds in 21b60f4
- feat(ART-13843): exclude e2e tests from unit tests by @jadzlnds in 9f5d1bd
- feat(ART-13843): exclude e2e tests from unit tests by @jadzlnds in a777774
- feat(ART-13843): add E2E by @jadzlnds in e4734e8
- feat(ART-13843): add E2E by @jadzlnds in 4dce601
- feat(ART-12204): update changelog by @jadzlnds in b613e10
- feat(ART-12204): update changelog by @jadzlnds in 14cd46d
- feat(ART-12204): update changelog by @jadzlnds in c90dfcc
- feat(ART-12204): update changelog by @jadzlnds in cc430e5
- feat(ART-12204): make changelog is updated when running release by splitting runners by @jadzlnds in 484eb92
- feat(ART-12204): make changelog is updated when running release by splitting runners by @jadzlnds in 9884fa8
- feat(ART-12204): update changelog by @jadzlnds in 091ef11

### Changed

- chore(deps): update aquasecurity/trivy-action action to v0.32.0 by @Renovate Bot in cfa701d
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.6-1751380832 by @Renovate Bot in 6306de2
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1746535384 by @Renovate Bot in 855c715
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1746006420 by @Renovate Bot in fcf867b
- add opentelemtry resources to be able to upgrade to the newest version by @zia alborzi in a8a1996
- opentelemetry type check by @zia alborzi in 2fbe3b0
- update package-lock.json by @zia alborzi in bfb5b42
- update package-lock.json by @zia alborzi in 1d9aad3
- revert changes by @zia alborzi in dd4c77a

### Fixed

- fix(deps): update dependency next to v15.3.5 by @Renovate Bot in 3266475
- fix(deps): update dependency @opentelemetry/resources to v2.0.1 by @Renovate Bot in 2bfa016
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.58.0 by @Renovate Bot in 42b3873
- minimal fix by @zia alborzi in f084061
- fix opentelemetry upgrade by @zia alborzi in cb276df
- fix(deps): update opentelemetry-js monorepo to ^0.200.0 by @Renovate Bot in 5f5185f
- fix fail by @zia alborzi in 98c077f
- check fix by @zia alborzi in dc213e1
- fix by @zia alborzi in bdc19bf
- fix(deps): update dependency next to v15.2.5 by @Renovate Bot in cd36e15

### Added

- feat(ART-12204): update changelog (#597) by @jadzlnds in 50317fc
- feat: add example value by @Younès Adem in fc9ed8d
- feat(ART-12204): update changelog by @jadzlnds in 5aea39c
- feat: add tooltip for variant value example by @Younès Adem in d632975
- feat: allele frequency behind feature flag by @Younès Adem in a663ec0
- feat: improve allele frequency ui by @Younès Adem in 5845d24
- feat: change navbar for allele frequency by @Younès Adem in 01debd8
- feat(ART-12204): fix conflict by @jadzlnds in 8dde9ca
- feat(ART-12204): update trivy by @jadzlnds in db84ebd
- feat(ART-12204): update trivy by @jadzlnds in 59164eb
- feat(ART-12204): update changelog.sh by @jadzlnds in d255e47
- feat(ART-12204): update changelog.sh by @jadzlnds in a9f0a5f
- feat(ART-12204): update release add changelog.sh by @jadzlnds in 1ade413
- feat: #13681 add feature flag for add participants by @Emiliana in 573c17f
- feat(ART-12204): add release trigger by @jadzlnds in 0dda796
- feat(ART-12142): invite member form by @Antoine Dorard in 2d9f78d

### Changed

- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1742929466 by @Renovate Bot in 274cb55
- 📜 Update CHANGELOG.md for 1.3.3 by @jadzlnds in 1c94283
- chore: bump tailwind up to v4 by @Bruno Pacheco in b7b05f1
- chore(deps): update aquasecurity/trivy-action action to v0.30.0 by @Renovate Bot in 5491ed1
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1741873206 by @Renovate Bot in 37d4062
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1741243183 by @Renovate Bot in 882edd1
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1741091630 by @Renovate Bot in 63e46b6
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1740651938 by @Renovate Bot in 4ae7491
- chore(deps): update sonarsource/sonarqube-scan-action action to v5 by @Renovate Bot in 66798ec
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1740411730 by @Renovate Bot in 13d8001
- refactor(ART-12142): remove unecessary console.log by @Antoine Dorard in 1c48711
- test(ART-12142): add extra tests by @Antoine Dorard in 61c3d71
- refactor(ART-12142): remove unecessary import by @Antoine Dorard in 06d0f70
- refactor(ART-12142): remove unecessary console.log's by @Antoine Dorard in d7afc3f
- chore(ART-10056): polishing by @jadz94 in 7434ae6
- chore(ART-10056): polishing by @jadz94 in 0617117
- chore(ART-10056): update error handling by @jadz94 in c411238
- chore(ART-10056): polish by @jadz94 in b6986af
- chore(ART-10056): use meaningful names by @jadz94 in b3b8588
- chore(ART-10056): license by @jadz94 in e466501
- chore(ART-10056): refactor by @jadz94 in 5481e95
- chore(ART-10056): refactor by @jadz94 in e4aeb66
- fear(ART-10056): add gvariants page by @jadz94 in 2ed4a57
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1739448964 by @Renovate Bot in dddecd8
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1739407042 by @Renovate Bot in 338a09e

### Fixed

- ignore cache in prettier to fix the pipeline by @zia alborzi in 6770982
- fix(deps): update dependency next to v15.2.4 by @Renovate Bot in 9c094d8
- fix(deps): update dependency react-markdown to v10 by @Renovate Bot in ee0aef1
- fix(deps): update dependency next to v15.2.3 by @Renovate Bot in 0040465
- chore(ART-10056): polish and fix bug by @jadz94 in 59a41a9
- chore(ART-10056): fix formatting by @jadz94 in 2741a22
- chore(ART-10056): fix formatting by @jadz94 in e738951
- chore(ART-10056): fix formatting by @jadz94 in 0c0714f
- chore(ART-10056): fix formatting by @jadz94 in 72b9d8d
- fix(deps): update dependency next to v15.1.7 by @Renovate Bot in 377a5b2

## [v1.3.8] - 2025-03-31

### Added

- feat(ART-12300): add debounce for handleScroll by @Antoine Dorard in d9b0ac4
- feat(ART-12300): change getInitials behavior: always include all letters if less than 3 names by @Antoine Dorard in 863dfbd
- feat(ART-12300): make return initials if the name is entirely lowercase by @Antoine Dorard in 3ea0b0a
- feat(ART-12300): exclude lower case letters for initials by @Antoine Dorard in 75de64b
- feat(ART-12300): add bottom navbar for small screens and dropdown menu for medium screens by @Antoine Dorard in 8135d02

### Changed

- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1738870241 by @Renovate Bot in cb90e39
- refractor(ART12300): move avatar initials logic to src/utils by @Antoine Dorard in e4b28b3
- test(ART-12300): add test for getInitials by @Antoine Dorard in 4cd5016
- chore(deps): update dependency tailwindcss to v4 (#571) by @LNDS-Sysadmins in 394cada
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1738661183 by @Renovate Bot in d1df398
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1737939980 by @Renovate Bot in f20a268
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1737619681 by @Renovate Bot in 048b597
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1737562536 by @Renovate Bot in 58e2103
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1737531032 by @Renovate Bot in b4486c1

### Fixed

- fix: revert tailwind v4 (#577) by @Kacem Bechka in 8ab24b0
- fix(ART-12300): fix typo by @Antoine Dorard in 5876007
- fix(ART-12300): remove unused icon from imports by @Antoine Dorard in 2ffed0e
- fix(deps): update dependency tailwind-merge to v3 (#573) by @LNDS-Sysadmins in 1ffdf13
- fix: ART-12303/custom text not displayed by @Kacem Bechka in 82584b2
- fix: ART-12303/custom text not displayed by @Kacem Bechka in d3288da
- style(ART-12300): fix format by @Antoine Dorard in 62836c9
- fix: ART-12303/custom text not displayed by @Kacem Bechka in fb0e0e9
- fix: ART-12303/custom text not displayed by @Kacem Bechka in ad5516d
- fix(deps): update dependency @opentelemetry/auto-instrumentations-node to ^0.56.0 by @Renovate Bot in e345102
- fix lint by @Kacem Bechka in f3aa36b
- fix test by @Kacem Bechka in d93aad7
- fix test by @Kacem Bechka in 7596638
- fix: ART-12382/missing form validation by @Kacem Bechka in 61c221a
- fix(deps): update dependency next to v15.1.6 by @Renovate Bot in 1069748

### Removed

- remove About link from small screens' navbar (link in the footer for all screen sizes) by @Antoine Dorard in 585b7ef
- refractor(ART-12300): loop through nav items to remove redundant code by @Antoine Dorard in 51e9760

## [v1.3.7] - 2025-03-25

### Added

- feat(ART-11336): add dataset type and frontend element to display it by @Antoine Dorard in a73f09b
- feat(ART-11570): simplify open api by @jadz94 in 0fa6e26
- feat(ART-11332): update customization by @jadz94 in 5bd3491
- feat(ART-11332): update login button by @jadz94 in 257e167
- feat(ART-11332): add license by @jadz94 in 73dbe1b
- feat(ART-11332): fix format by @jadz94 in 87bf61c
- feat(ART-11332): move customizations to separate folder by @jadz94 in c8f0991
- feat: ART-11337/intergrate otel dev by @Kacem Bechka in c4a5882

### Changed

- chore(deps): update dependency eslint-config-prettier to v10 by @Renovate Bot in eb52fcc
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1736731764 by @Renovate Bot in 09fba4d
- chore: add missing variables by @Bruno Pacheco in cb8c958
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-22-minimal docker tag to v9.5-1736425083 by @Renovate Bot in 6362b8c
- chore: add labels to docker image by @Bruno Pacheco in 58fcd2e
- chore(ART-11570): polish by @jadz94 in 761a854
- chore(deps): upgrade nodejs base image by @Bruno Pacheco in 721ee0f
- chore(ART-11332): polish by @jadz94 in 2f3f044
- chore(ART-11570): update test script by @jadz94 in 8e4f6d3
- chore(ART-11570): update test script by @jadz94 in 17a87c1
- chore(ART-11332): refactor customizations by @jadz94 in d824f0f
- chore(deps): automerge in branches by @Bruno Pacheco in 1f3e96f
- chore: update legal.md by @Bruno Pacheco in 588ff34

### Fixed

- fix(deps): update dependency next to v15.1.5 by @Renovate Bot in 7dccd85
- chore: fix missing labels by @Bruno Pacheco in 182cade
- fix(ART-11336): remove formatDate around dcatType by @Antoine Dorard in c06f212
- fix(ART-11336): formatting by @Antoine Dorard in 1b54b32
- fix(ART-11336): update dataset type tooltip message by @Antoine Dorard in 79742be
- fix(ART-11336): change attribute 'type' to 'dcatType' by @Antoine Dorard in 53f06a5
- chore: fix REPOSITORY_URL by @Bruno Pacheco in 82ce5bc
- chore: fix github actions env variables by @Bruno Pacheco in b5902aa
- fix: react-19-upgrade by @Younès Adem in 0a582d5
- fix(ART-11336): fix typo in footer and README by @Antoine Dorard in 972605b
- fix(deps): update dependency next to v15.1.4 by @Renovate Bot in fbf227b
- fix(deps): update dependency npm-run-all2 to v7 by @Renovate Bot in f0ef7d0
- fix(deps): replace dependency npm-run-all with npm-run-all2 ^5.0.0 by @Renovate Bot in 435cc3e
- fix(deps): update react monorepo to v19 by @Renovate Bot in 78de24d
- chore(deps): automerge all types of patch PRs by @Bruno Pacheco in ecd3a09
- chore(deps): automerge patches by @Bruno Pacheco in aa7bbda

## [v1.3.6] - 2025-03-25

### Added

- feat: improve external service integration (#531) by @Younès Adem in 7c63c1a

### Changed

- chore(deps): update dependency eslint-config-next to v14.2.21 by @Renovate Bot in 0c66174
- chore: move sonar check to the end of the pipeline by @Bruno Pacheco in 133bd46
- chore(deps): upgrade typescript by @Bruno Pacheco in 23a0ab9
- chore(deps): upgrade multiple packages by @Bruno Pacheco in 6b0e814
- chore(deps): upgrade @types packages by @Bruno Pacheco in 587661c
- chore(deps): upgrade @radix-ui packages by @Bruno Pacheco in 37674b7
- chore(deps): upgrade @opentelemetry packages by @Bruno Pacheco in d4bbb04
- chore(deps): upgrade @headlessui by @Bruno Pacheco in 13abbbe
- chore(deps): upgrade @fortawesome packages by @Bruno Pacheco in e0f34a9
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v9.5-1734514731 by @Renovate Bot in 1952ed3
- chore(deps): update dependency tailwindcss to v3.4.17 by @Renovate Bot in 2646215
- chore: update open-api-specifications by @Younès Adem in a9df88a
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v9.5-1734309067 by @Renovate Bot in fd7e3fa
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v9.5-1733824671 by @Renovate Bot in ba37fad
- chore(deps): update dependency eslint-config-next to v14.2.20 by @Renovate Bot in db3463a
- chore(deps): update devdependencies by @Renovate Bot in 8555ea8

### Fixed

- fix: infinite rendering on dataset page by @Younès Adem in 4d2a8d7
- fix(deps): update dependency next to v14.2.21 by @Renovate Bot in 613dd2f
- fix: upgrade class-variance-authority from 0.7.0 to 0.7.1 by @snyk-bot in b443c90
- fix: upgrade cmdk from 1.0.0 to 1.0.4 by @snyk-bot in 6d9f8d9
- fix: upgrade tailwind-merge from 2.5.3 to 2.5.5 by @snyk-bot in d379f5e
- fix(deps): update opentelemetry-js monorepo to ^0.56.0 by @Renovate Bot in a0668aa
- fix(deps): update dependency next to v14.2.20 by @Renovate Bot in 3f8322a
- fix(deps): update dependency next to v14.2.19 by @Renovate Bot in 1b9ffaa

## [v1.3.5] - 2025-03-25

### Added

- ART-10311/feat: add variant filters (#517) by @Younès Adem in 231f503
- feat: ART-9692/change themes in homepage by @Kacem Bechka in cb1b8aa
- feat: ART-9692/add themes and publishers by @Kacem Bechka in fd8b844

### Changed

- chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v9.5-1732617235 by @Renovate Bot in 2eb321f
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v9 by @Renovate Bot in abcc901
- chore(deps): update aquasecurity/trivy-action action to v0.29.0 by @Renovate Bot in a49c1af
- update prettier version by @jadz94 in 81207b9
- update prettier version by @jadz94 in caf415a
- update prettier version by @jadz94 in 95d6ffd
- Revert "update prettier version" by @jadz94 in 99c0f04
- update prettier version by @jadz94 in 00a1570
- update prettier version by @jadz94 in 44f06d7
- chore(deps): bump cross-spawn from 7.0.3 to 7.0.6 by @dependabot[bot] in b1c8154
- chore(deps): update dependency tailwindcss to v3.4.15 by @Renovate Bot in cbc21d2
- chore(deps): update fsfe/reuse-action action to v5 by @Renovate Bot in e235e7b
- chore(deps): update dependency eslint-config-next to v14.2.18 by @Renovate Bot in 9705294
- Revert "chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v9" by @Kacem Bechka in 8c6a904
- addressing comments by @Kacem Bechka in de2547f
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v9 by @Renovate Bot in d965b65
- chore(deps): update sonarsource/sonarqube-scan-action action to v4 by @Renovate Bot in f5f854b
- Feat/Introducing free text filters + removing filters from url (#499) by @Younès Adem in 25adf11

### Fixed

- Revert "fix(deps): update dependency next to v15" by @Bruno Pacheco in 635b5d9
- fix version issue by @jadz94 in ee9acfe
- fix(deps): update dependency next to v15 by @Renovate Bot in 9d50341
- fix(deps): update opentelemetry-js monorepo to ^0.55.0 by @Renovate Bot in 167e9f0
- fix: ART-10765/not showing filter labels in applied filters by @Kacem Bechka in afc1916
- fix(deps): update dependency date-fns to v4 by @Renovate Bot in 7125f46
- fix: ART-9692/displaying themes on homepage correctly (#511) by @Kacem Bechka in 7131c4b
- fix: reduce temporarily severity of trivy scanner to CRITICAL by @Bruno Pacheco in 7786377
- fix(deps): update dependency next to v14.2.18 by @Renovate Bot in 505fecf
- fix linter by @Kacem Bechka in 686d48a
- fix: free text values sync with global states (#503) by @Younès Adem in 13c3284

## [v1.3.4] - 2025-03-25

### Added

- feat: add languages to distribution by @Bruno Pacheco in fb88eb4

## [v1.3.3] - 2025-03-25

### Added

- feat: sort datasets by issue date by @Bruno Pacheco in 716b8d6
- feat: add otel by @Bruno Pacheco in a926626
- feat: ART-10196/Header changes (#493) by @Kacem Bechka in ba3248c
- feat: align with new dataset search endpoint by @Younès Adem in 8b18e36
- feat: add free text filters by @Younès Adem in 094b427
- feat: display distributionsCount and downloadUrl by @Bruno Pacheco in ee35ebd
- feat: display coniditional fields properly by @Sulejman Karisik in ae69afa

### Changed

- chore(deps): update dependency eslint-config-next to v14.2.17 by @Renovate Bot in 1e33c08
- chore: use cached trivy db by @Bruno Pacheco in 1e9b91c
- chore: cache trivy db by @Bruno Pacheco in 20b855d
- chore(deps): update dependency eslint-config-next to v14.2.16 (#486) by @LNDS-Sysadmins in f857f26
- chore(deps): update dependency tailwindcss to v3.4.14 by @Renovate Bot in 94b432e
- chore(deps): update aquasecurity/trivy-action action to v0.28.0 by @Renovate Bot in 1c9ae08
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v1-63.1726695170 by @Renovate Bot in 7d1154f
- docs: update CHANGELOG.md by @Bruno Pacheco in 9db8b6e
- docs: update CHANGELOG.md by @Bruno Pacheco in 7673372
- chore(deps): update dependencies by @Bruno Pacheco in b1fb3ef
- chore(deps): update aquasecurity/trivy-action action to v0.27.0 (#480) by @LNDS-Sysadmins in 6609945

### Fixed

- fix(deps): update dependency next to v14.2.17 by @Renovate Bot in 5f2ffae
- fix: run prettier on yml files by @Bruno Pacheco in c207483
- fix: do checks in same iteration by @Sulejman Karisik in b3b03ec
- fix: multiple themes not displaying correctly by @Younès Adem in 5207059
- fix(deps): update dependency next to v14.2.16 (#487) by @LNDS-Sysadmins in 3057350
- fix(docs): run prettier on CHANGELOG.md by @Bruno Pacheco in c6e51db

## [v1.3.2] - 2024-10-09

### Changed

- chore(deps): update aquasecurity/trivy-action action to v0.26.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/479
- fix(deps): update dependency next to v14.2.15 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/478
- chore(deps): update dependency eslint-config-next to v14.2.15 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/477

### Fixed

- fix: remove padding on applications and entitlements page + remove bu… by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/476

## [v1.3.1] - 2024-10-07

### Changed

- feat: extract card component for consistency + minor ui fixes by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/474

## [v1.3.0] - 2024-10-07

### Added

- 253 gdi frontend support text typed fields by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/260
- feat: Implement configurable fonts and colors by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/267
- feat: remove specific color names + default values for fonts and colors by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/268
- ART-6884: dark mode similar to light mode by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/270
- Add email, date and phone number fields by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/266
- feat: Unified Error handling by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/279
- 264 gdi frontend design and develop entitlement card by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/284
- feat: Renovate bot config file by @sehaartuc in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/286
- chore: export dataset into different formats by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/371
- feat: #363 display contact points by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/375
- feat: #360 Organization Page/details by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/380
- feat: themes component to homepage by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/342
- feat: Themes Page and filter by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/350
- feat: #281 accept terms and conditions by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/387

### Changed

- chore(deps): update docker/build-push-action action to v6 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/297
- chore(deps): update fsfe/reuse-action action to v4 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/298
- chore(deps): update docker/metadata-action digest to a64d048 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/291
- chore(deps): update oss-review-toolkit/ort-ci-github-action digest to 81698a9 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/292
- chore(deps): update docker/login-action digest to 0d4c9c5 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/290
- chore(deps): update devdependencies by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/293
- fix(deps): update dependency utils to ^0.3.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/295
- chore(deps): update azure/webapps-deploy digest to 5c1d76e by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/289
- fix(deps): update dependency next to v14.2.5 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/294
- fix(deps): update dependency cmdk to v1 - autoclosed by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/300
- feat: footer content is configurable by env vars by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/306
- feat: restructure footer by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/308
- feat: header configurable by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/309
- feat: Prettier config fixed by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/311
- feat: howto banner should be permanent by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/312
- feat: homepage about page should be dynamic by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/323
- feat: fix layout of homepage about by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/336
- fix: change heroicon to fontawesome by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/337
- Improve phone field by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/285
- feat: #273 display Recents Datasets on homepage by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/341
- chore: centralize env vars in server config by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/343
- fix(deps): update dependency lucide-react to ^0.408.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/338
- fix(deps): update dependency lucide-react to ^0.411.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/345
- fix(deps): update dependency lucide-react to ^0.412.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/348
- LNDC design for themes by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/347
- fix(deps): update dependency lucide-react to ^0.414.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/349
- chore: separate content from service configurations by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/351
- fix(deps): update dependency lucide-react to ^0.416.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/352
- feat: #261 made support fields uneditable by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/353
- fix(deps): update dependency lucide-react to ^0.417.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/359
- feat: dataset detail page by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/358
- fix(deps): update dependency lucide-react to ^0.418.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/365
- fix(deps): update dependency lucide-react to ^0.419.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/367
- fix(deps): update dependency lucide-react to ^0.424.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/368
- chore: migrate base docker image to UBI9 by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/374
- fix(deps): update dependency lucide-react to ^0.426.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/381
- fix(deps): update dependency lucide-react to ^0.427.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/382
- feat: #278 replace date-picker by shadcn date-picker by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/383
- chore: add test coverage to sonar cloud by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/390
- chore: remove unnecessary functions and fix API mapping by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/393
- feat: revise themes, publishers and about pages by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/391
- fix: add tests for about renderer by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/394
- feat: homepage ui by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/388
- chore: #ART-8080 reduce duplicated error handling code by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/395
- chore: handle ErrorResponse in form by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/397
- chore: rename organization to publisher by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/398
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v1-57.1724037293 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/401
- chore(deps): update dependency eslint-config-next to v14.2.6 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/404
- fix(deps): update dependency next to v14.2.6 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/405
- feat: #378 change the filters component by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/407
- feat: remove image from organization page by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/410
- feat: #378 add Skeleton for datasetpage and pagination overhaul by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/413
- fix filter dropdown if empty by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/414
- fix border in small screen between info by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/415
- feat: for publisher, client side rendering changed to server side rendering by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/416
- fix basket color by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/417
- fix: about content in the same folder as other public resources. by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/418
- fix: footer logo and about content by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/421
- Get correct offset with pagination by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/422
- feat: #370 support REMS option list, multi-select list, label and header field types by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/423
- feat: #389 support REMS Table field type by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/424
- fix: the border and invalid value in the form by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/426
- chore(deps): update dependency eslint-config-next to v14.2.7 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/419
- fix(deps): update dependency next to v14.2.7 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/420
- chore(deps): bump micromatch from 4.0.5 to 4.0.8 by @dependabot in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/425
- Revert "chore(deps): bump micromatch from 4.0.5 to 4.0.8" by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/427
- chor(deps): upgrade tailwind for micromatch vulnerability by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/431
- fix: add correct font files by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/433
- chore: clean up of unused components and minor refactor by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/436
- feat: #399 use react-markdown for loading markdown file content as st… by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/437
- feat: #403 add documentation about frontend customization by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/439
- fix not needed underline in md files by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/440
- 430/get facets from new endpoint by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/441
- fix: keywords showing Dataset Card by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/442
- move the favicon to public folder by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/443
- Decommision facet groups by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/444
- feat: add distributions to dataset card and fix error layout by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/445
- Fix: responsiveness for portal by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/446
- chore(deps): update registry.access.redhat.com/ubi9/nodejs-20-minimal docker tag to v1-63.1725851021 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/432
- chore(deps): update devdependencies (patch) by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/434
- fix(deps): update dependency date-fns to v4 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/447
- feat: change the color of the form text from primary to black by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/448
- fix(deps): update dependency next to v14.2.10 [security] by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/452
- chore(deps): update devdependencies (patch) by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/450
- fix(deps): update dependency next to v14.2.13 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/435
- chore(deps): update dependency eslint-config-next to v14.2.13 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/453
- fix: ART-9683/Filter not working by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/454
- fix: the overflow of themes in dataset card and removing the icon by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/455
- chore(deps): update dependency tailwindcss to v3.4.13 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/456
- Move, images fonts and palette to public by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/459
- chore(deps): update sonarsource/sonarqube-scan-action action to v3 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/460
- feat: add sitemap.xml and robots.txt by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/458
- feat: ART-9568/add feature flag for access request by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/461
- chore: change font names by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/462
- chore: fix RDF file export by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/464
- Feat/delete draft action by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/463
- fix: add missing body to makeDeleteApplication by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/465
- fix: revert changes on DELETE verb by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/466
- ART-9681/Display selected filters on top of the dataset cards by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/468
- ART-9680/Small enhancements by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/471
- chore(deps): update dependency eslint-config-next to v14.2.14 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/469
- fix(deps): update dependency next to v14.2.14 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/470
- Align layout for applications and entitlements by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/472
- chore: minor refactoring by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/473
- chore(deps): update aquasecurity/trivy-action action to v0.25.0 by @LNDS-Sysadmins in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/475

### Fixed

- fix: Throw full page error for 404 on application page by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/280
- fix: layout by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/282
- fix: Close alert when navigating to other page by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/283
- feat: #272 review homepage layout by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/318
- fix search bar placeholder by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/321
- fix: border and colour highlight by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/354
- fix: hover and colour consistency on application form fields by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/356
- fix: hover upload button opacity by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/357
- fix: alignment of tile and dates on small screens by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/361
- fix: fix organization link fix distribution box and add info box by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/362
- fix: #355 session always expires after 5 min by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/366
- fix: #364 error of missing timezone in console by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/372
- fix: add more tests for make sonar happy by @zalborzi in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/396
- feat: #378 remove fitler icon for small screen by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/408
- feat: debounce save form to prevent race condition by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/406
- feat: #378 dataset card revamp by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/411
- fix: Phone number onChange event by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/409

## [v1.2.0] - 2024-06-12

### Added

- feat: Setup GDI Brand fonts by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/81
- feat: #56 add state management and router by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/82
- feat: Add GDI branding color schemes by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/83
- feat: setup Icons, Style header by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/85
- feat: add footer + disclaimer + active tab in header by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/86
- feat: CKAN packageSearch client, Dataset interface and unit testing by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/88
- feat: Handling Errors by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/89
- feat: Error handling for server-side 404 by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/90
- feat: Improve types and CKAN service naming based on business domain by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/91
- feat: #59 Develop About page by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/93
- feat: Dataset details page with tags by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/99
- feat: add authentification and new style features & style to header by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/100
- feat: dataset details page sidebar by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/102
- feat: consistent colouring by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/103
- feat: dataset details distribution accordion by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/104
- feat: Dataset details coloring by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/106
- feat: #57 Implement dataset counter by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/109
- feat: #58 dataset page by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/111
- feat: Add to basket button, And DatasetBasketProvider by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/113
- feat: # 57 Implement Full Homepage by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/110
- feat: Basket list page by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/114
- feat: Add to Basket button on dataset details page by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/116
- feat: Make DatasetCounter and PortalStatistics components as client component to improve performance by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/118
- feat: Alert Box by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/119
- feat: Wire Request now btn to create application endpoint by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/120
- feat: static application details page by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/151
- feat: responsiveness for application details page by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/153
- feat: #66 develop applications page by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/154
- feat: PageContainer, CenteredListContainer, List, ListItem common components by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/156
- feat: replace list endpoints by package_search by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/157
- feat: Application icon in header by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/160
- feat: Enhanced Applications Page by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/162
- feat: Link Application Details page in the list view by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/168
- feat: use tailwind by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/174
- feat: Redirect to application page on success by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/186
- feat: #152 gdi frontend integrate with dataset discovery service by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/190
- feat: Make errors more informative by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/196
- feat: Improve loading message, remove disclaimer by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/207
- feat: add dataset-discovery-service src by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/209
- feat: Remove identifiers links and show record count by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/210
- feat: put back margin by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/226
- feat: improve error handling and displaying by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/236
- feat: #60 request page by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/240
- feat: #243 gdi frontend display granted datasets by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/257
- feat: add query operator to dataset search by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/258
- feat: hide date on entitlmenets by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/259

### Changed

- chore: Rename components by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/211
- chore: #69 test application routes by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/216
- refactor: #128 remove white background from existing favicon by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/247
- chore(deps): bump next from 14.1.0 to 14.1.1 by @dependabot in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/248
- chore: vulnerability Scan Weekly - Licenses by @sehaartuc in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/249
- chore: add changelog and improve github actions by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/71
- chore: #7 add REUSE standards by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/72
- doc: #54 Review CONTRIBUTING.md by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/73
- chore: Install typescrit, nextjs, react and teailwind with default configs by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/76
- chore: #56 eslint prettier config by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/87
- chore: #96 dockerize the frontend by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/98
- chore(deps): bump ip from 2.0.0 to 2.0.1 by @dependabot in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/101
- chore: dataset page/improve search bar by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/112
- chore(deps): bump jose from 4.15.4 to 4.15.5 by @dependabot in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/123
- chore: NextJS expects env variables to be fetched statically by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/140
- chore(deps): bump follow-redirects from 1.15.5 to 1.15.6 by @dependabot in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/142
- chore: Enforce order of metadata tags by @hcvdwerf in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/146
- chore: improved performance of counters by caching results by @Markus92 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/143
- refactor: Move dataset list page to pure client side by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/184
- chore: improve UI value labels by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/201
- chore: #197 improve dynamic filters presentation by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/205
- doc: #55 Improve README.md by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/79

### Fixed

- fix: REUSE compliance and linting issues by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/80
- fix: add type check in CI and remove eot fonts (only needed to support IE 6-IE 8 and is not supported by nextjs) by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/92
- fix: #95 The actions menu dropdown does not close by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/97
- fix: date format by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/107
- fix: primary is secondary and vice-versa by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/108
- fix: loading btn turning into logged in user on page reload by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/121
- fix: use correct colors by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/122
- fix: Prepend NEXT*PUBLIC* before env variables to make it available in both client and backend by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/139
- fix: Home page improvements by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/141
- fix(azure-deployment): Trigger repull on new catalogue version by upd… by @hcvdwerf in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/137
- fix: #125 Fix Lucene query by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/144
- fix: fix search bar enhancement by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/145
- fix: use next-runtime-env for picking up at runtime NEXT_PUBLIC envir… by @hcvdwerf in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/148
- fix: Make DAAM URL public by @hcvdwerf in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/149
- fix: improve header and overall responsiveness by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/163
- fix: revert to previus layout homepage by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/164
- fix: title is a label not string by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/166
- fix: Do not crash if date is invalid by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/165
- fix: Dataset Url by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/167
- fix: filter options are updating correctly by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/170
- fix: unnecessary text selection during expansion by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/172
- fix: remove link from avatar menu, add it to small screen menu by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/173
- fix: added icon for application link by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/175
- fix: spacing and filter icon by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/176
- fix filter list close icon location by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/178
- fix: search bar width by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/177
- fix: FilterList button colors, height and dataset item colors and chip colors by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/180
- fix: Applications page error handling by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/181
- fix pagination links browser errors and colors by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/182
- fix: spacing by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/185
- fix: minor fixes in Basket and Applications pages by @brunopacheco1 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/187
- fix: return createApplication response from nextjs backend by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/189
- fix: Dataset details page improvements by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/193
- fix: Longggg title and container spacing by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/195
- fix: Description can be optional by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/199
- fix: provide client secret while refreshing token by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/204
- fix: #191 blocked eval scr issue by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/198
- fix: fix if csp is empty by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/208
- fix: #69 application details page/file upload by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/194
- fix: #188 update loading message for datasets search by @nolliia in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/213
- fix: send identifier to create application by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/214
- fix: fix for disabling buttons by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/215
- fix: fix for undefined application id when redirecting from basket to applications details by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/221
- fix: fetch application request fails silently and makes renedering is… by @sulejmank in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/254
- fix: #225 refresh token error by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/252
- fix: #203 fix redirecting to first element when pressing enter to search by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/250
- fix: application details path by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/246
- fix: make sidebar client component by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/245
- Fix for removing logic duplication for handling application submission errors by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/242
- fix: Application Layout spacing by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/230
- fix: navigation hover colors and highlight them when active by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/232
- fix: Date format, improve sidebar item values by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/231
- fix: Dont refetch datasets on resizing window by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/235
- fix: Show error if application submission fails by @inderps in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/234
- fix: remove formatting for ErrorMessages by @EmiPali in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/244
- fix: #69 fix discrepancies by @admy7 in https://github.com/GenomicDataInfrastructure/gdi-userportal-frontend/pull/224

## [v1.0.0] - 2024-01-30

### Added

- Homepage with search bar.
- OIDC integration for user authentication.
- Box with catalogue statistics to homepage.
- datasets page for searching datasets.
- basic filters on datasets: publishers, catalogues, themes and keywords.
- sorting datasets by: relevance, last created and last modified.
- about page with short details on User Portal and Genomic Data Infrastructure.
- disclaimer about Milestone 11.
- GDI Look&Feel.
- footer with GDI project details and useful links.
