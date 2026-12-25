# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [1.25.5](https://github.com/prezdev88/casero-web/compare/v1.25.4...v1.25.5) (2026-12-25)


### Bug Fixes

* **dashboard:** link top payers to customer transactions ([bfc1cb7](https://github.com/prezdev88/casero-web/commit/bfc1cb7bbe07d4792bd70246ac08df8e4915e01c))

### [1.25.4](https://github.com/prezdev88/casero-web/compare/v1.25.3...v1.25.4) (2026-12-25)


### Features

* **dashboard:** move monthly evolution charts from transactions ([7ca8c1d](https://github.com/prezdev88/casero-web/commit/7ca8c1d2bb2059215257026b70ff6ce5b9c224b1))


### Bug Fixes

* **dashboard:** count only customers with outstanding debt ([0768b85](https://github.com/prezdev88/casero-web/commit/0768b850b8d3651997d4d7bd13d058af39c3988e))

### [1.25.3](https://github.com/prezdev88/casero-web/compare/v1.25.2...v1.25.3) (2026-12-24)


### Bug Fixes

* serialize concurrent transactions per customer ([b523ca1](https://github.com/prezdev88/casero-web/commit/b523ca13697ca08f413b88dcce229ae2f42e7052))

### [1.25.2](https://github.com/prezdev88/casero-web/compare/v1.25.1...v1.25.2) (2026-12-23)


### Bug Fixes

* **workflow:** update runner version to ubuntu-24.04 for consistency ([48affb7](https://github.com/prezdev88/casero-web/commit/48affb796a39e86acf14ae708c659df7704d7056))

### [1.25.1](https://github.com/prezdev88/casero-web/compare/v1.25.0...v1.25.1) (2026-12-23)


### Bug Fixes

* **dashboard:** exclude soft-deleted customers from the overdue count ([1260209](https://github.com/prezdev88/casero-web/commit/1260209afdc6701df1e5c8c2707c8c780c21f10b))
* **docker:** ensure services restart policy is set to 'unless-stopped' ([8932ed1](https://github.com/prezdev88/casero-web/commit/8932ed18d0256e8a8a2f9c923230f17c50e0f7b2))
* **statistics:** link statistics to transactions to prevent unintended deletions ([2e00a57](https://github.com/prezdev88/casero-web/commit/2e00a575df2cc6064df494d889465e6e65c86015))
* **transactions:** recalculate subsequent balances after deleting a transaction ([d72730f](https://github.com/prezdev88/casero-web/commit/d72730fdd008ea4eee67de75abcd6aabdf7c7eca))


### Tests

* **e2e:** cover overdue counts after customer deletion and run Playwright before deployment ([6c8692c](https://github.com/prezdev88/casero-web/commit/6c8692c23857dd0dea68584a2d0527a6c5a8b617))

## [1.25.0](https://github.com/prezdev88/casero-web/compare/v1.24.2...v1.25.0) (2026-10-04)


### Features

* **birthdays:** enhance birthday features with age calculation and notifications ([aea4beb](https://github.com/prezdev88/casero-web/commit/aea4beb524e8355a4f6d8dfe18caa203db2d4dcc))


### Bug Fixes

* **customers:** update birthday notice display with customer name and improved styling ([03f0139](https://github.com/prezdev88/casero-web/commit/03f01393a67150426bc3d5ea680d89962e6cd7a6))

### [1.24.2](https://github.com/prezdev88/casero-web/compare/v1.24.1...v1.24.2) (2026-10-04)


### Refactors

* **birthdays:** update birthday logic to include all birthdays this month ([d359f1e](https://github.com/prezdev88/casero-web/commit/d359f1e1c9f8cea24c4e561ee06d26f92e9b05ee))

### [1.24.1](https://github.com/prezdev88/casero-web/compare/v1.24.0...v1.24.1) (2026-09-19)


### Bug Fixes

* **dashboard:** update navigation and headers to reflect 'Datos importantes' ([55c4081](https://github.com/prezdev88/casero-web/commit/55c40816e7cd2fc72c6bfc65fba137d1e732c138))

## [1.24.0](https://github.com/prezdev88/casero-web/compare/v1.23.0...v1.24.0) (2026-09-19)


### Features

* **birthdays:** add birth year and age display to birthday list ([d0989ce](https://github.com/prezdev88/casero-web/commit/d0989ce69b8a919639c746de18f8b5aaa8a73340))
* **birthdays:** enhance responsive design and improve table accessibility for birthday list ([e5f64fb](https://github.com/prezdev88/casero-web/commit/e5f64fbf8695bee403ba7e038bdf9e31abbe84e2))
* **dashboard:** add finished cards and sales views with corresponding service methods and templates ([f7b4d7d](https://github.com/prezdev88/casero-web/commit/f7b4d7d1107a6e39d9c75f38bbcc04c11e578566))
* **dashboard:** add overdue debt and top customers metrics to dashboard ([d424f5c](https://github.com/prezdev88/casero-web/commit/d424f5c4a60723838d903effc5531356d6b8b53d))
* **dashboard:** add total debt card to dashboard with statistics integration ([1ca7345](https://github.com/prezdev88/casero-web/commit/1ca7345278dc74283d00eddd449d40de394bb0b7))
* **dashboard:** add upcoming birthdays feature with dashboard integration ([a80350b](https://github.com/prezdev88/casero-web/commit/a80350bb74e8d8ee59d4d5dfddcff353c9266db7))
* **dashboard:** enhance dashboard with new statistics cards for active customers, overdue customers, and monthly sales/payments ([1900576](https://github.com/prezdev88/casero-web/commit/1900576da25e92838c41fdde21bbc948b0a6a2e9))


### Bug Fixes

* **dashboard:** add responsive styling for balance card and update card structure ([31f98cc](https://github.com/prezdev88/casero-web/commit/31f98cc20f3b5895ecb47d10b22a837cd0509f75))
* **database:** optimize entity fetching with lazy loading for Customer and Transaction relationships ([9c59f65](https://github.com/prezdev88/casero-web/commit/9c59f6594787c7e12d4deb5452522e8f7d3abef9))


### Tests

* add end-to-end tests for dashboard views and metrics validation ([35b9594](https://github.com/prezdev88/casero-web/commit/35b95943642eb7547ef48714e40dc9e7873d86c5))
* **dashboard:** add E2E tests for birthdays and update dashboard links ([3576623](https://github.com/prezdev88/casero-web/commit/35766233fa0b0e0fef300138672072b85877617f))

## [1.23.0](https://github.com/prezdev88/casero-web/compare/v1.22.0...v1.23.0) (2026-09-06)


### Features

* **customer:** add birthdate management with update functionality and UI integration ([a2a57ef](https://github.com/prezdev88/casero-web/commit/a2a57efeb9b169cad3cc76896f7eb95e0275e78b))


### Tests

* **birthdate:** add E2E tests for adding and editing customer birthdates ([1d9e721](https://github.com/prezdev88/casero-web/commit/1d9e7214709caa421dd8b6959efff9498f3ea42d))

## [1.22.0](https://github.com/prezdev88/casero-web/compare/v1.21.0...v1.22.0) (2026-07-02)


### Features

* **audit:** add E2E tests for audit view pagination and filter persistence ([b936b4a](https://github.com/prezdev88/casero-web/commit/b936b4ac80b1291252fc0a16e0c3f4c366a806c0))
* **styles:** increase font size for highlight-debt class to improve visibility ([f557f00](https://github.com/prezdev88/casero-web/commit/f557f0077c3aeac5aa2015696ca32bcd8e155cab))

## [1.21.0](https://github.com/prezdev88/casero-web/compare/v1.20.0...v1.21.0) (2026-06-30)


### Features

* **statistics:** enhance monthly statistics display with improved layout and icons ([8291801](https://github.com/prezdev88/casero-web/commit/8291801710805fd1b92326d169a46aa5981e7f7b))

## [1.20.0](https://github.com/prezdev88/casero-web/compare/v1.19.0...v1.20.0) (2026-06-30)


### Features

* **statistics:** add end-to-end tests for monthly statistics view with month/year and custom range filters ([67af761](https://github.com/prezdev88/casero-web/commit/67af761b8baa0af744e9070e09003a047ef6682f))
* **statistics:** add month and year filters to monthly statistics view ([efe9d94](https://github.com/prezdev88/casero-web/commit/efe9d9411403cae75e8fe1b65aa6bc5b9bb1729f))


### Bug Fixes

* fix ports ([1663e36](https://github.com/prezdev88/casero-web/commit/1663e3647952dcf08277ea1ebb0ec2bddca3bafb))
* **tests:** install only Chromium browsers for Playwright ([876ee55](https://github.com/prezdev88/casero-web/commit/876ee55dccd0a4b8064fcbf1c4e5e9e734633060))

## [1.19.0](https://github.com/prezdev88/casero-web/compare/v1.18.0...v1.19.0) (2026-03-14)


### Features

* **customer:** enhance customer detail view with ID display and update transaction action ([1696d81](https://github.com/prezdev88/casero-web/commit/1696d81375ed541e6425c44036b9913e3972f0c4))

## [1.18.0](https://github.com/prezdev88/casero-web/compare/v1.17.2...v1.18.0) (2026-03-14)


### Features

* **customer:** add address display and data attributes in customer cards ([c2749ff](https://github.com/prezdev88/casero-web/commit/c2749ff71254850efd5b3063fdd88897561b2f6c))
* **customer:** add end-to-end test for customer address visibility in search card and actions modal ([d657c38](https://github.com/prezdev88/casero-web/commit/d657c386a03c0b8fa2488b279776e2b02547625b))
* **customer:** implement soft delete functionality for customers with confirmation modal ([f401592](https://github.com/prezdev88/casero-web/commit/f4015921535a77c2ab2312a968da2729e8ff416b))

### [1.17.2](https://github.com/prezdev88/casero-web/compare/v1.17.1...v1.17.2) (2025-12-05)


### Refactors

* **audit:** add event type filtering and payload modal in admin audit view ([ce86625](https://github.com/prezdev88/casero-web/commit/ce86625b08d5b5942f1d7bdfb8db7561fd63a81e))
* **audit:** add filtering by payload type in admin audit view ([de6666a](https://github.com/prezdev88/casero-web/commit/de6666ad1d8da2dfcf0d16c4e797ae4096cbe13f))

### [1.17.1](https://github.com/prezdev88/casero-web/compare/v1.17.0...v1.17.1) (2025-12-04)


### Refactors

* **audit:** enhance audit logging by skipping events for admin users and login page ([3174080](https://github.com/prezdev88/casero-web/commit/31740805d459331dae94e3cfd302157906777a53))

## [1.17.0](https://github.com/prezdev88/casero-web/compare/v1.16.1...v1.17.0) (2025-12-04)


### Features

* **audit:** add admin audit page and controller for viewing audit logs ([349ecec](https://github.com/prezdev88/casero-web/commit/349ecec9ae8b4542492d48a01f3afd3becabf6aa))
* **audit:** implement audit logging for user actions and application configuration ([db4480f](https://github.com/prezdev88/casero-web/commit/db4480fe493d03e0a2033db01e1d75ec7c6fb235))
* **audit:** refine audit event types and enhance logging for user actions ([52a321c](https://github.com/prezdev88/casero-web/commit/52a321cb18c339129fda25d2e92359264b5cbfd9))
* **audit:** update payload type to JSONB and enhance logging structure for audit events ([84c020a](https://github.com/prezdev88/casero-web/commit/84c020a49a0fb3877cee6451c9fad25ba1b8d0c3))
* **qa:** add script to stop and remove QA containers and database volume ([80274b6](https://github.com/prezdev88/casero-web/commit/80274b69d9273862fd0b2bf8cee086df0c9dc6f0))

### [1.16.1](https://github.com/prezdev88/casero-web/compare/v1.16.0...v1.16.1) (2025-12-03)


### Bug Fixes

* replace password with SSH key for secure deployment in workflow ([ded7728](https://github.com/prezdev88/casero-web/commit/ded77282cad4de5e1b1833f823fc28afe114ff86))

## [1.16.0](https://github.com/prezdev88/casero-web/compare/v1.15.0...v1.16.0) (2025-11-29)


### Features

* add E2E tests for transaction flows including delete, refund, fault discount, forgiveness, and maintenance ([3f4c541](https://github.com/prezdev88/casero-web/commit/3f4c5419643ea37115750ca724cb8db0379146dd))
* add version app in login page and create E2E test runner script ([56289ca](https://github.com/prezdev88/casero-web/commit/56289ca48b1a223c672b8b61f4a12a6bfe69f530))

## [1.15.0](https://github.com/prezdev88/casero-web/compare/v1.14.2...v1.15.0) (2025-11-29)


### Features

* add docker-compose.e2e.yml and update run-tests.sh for E2E testing setup ([79f10aa](https://github.com/prezdev88/casero-web/commit/79f10aa32f2e4a33bce0237c85f376552be3be0c))
* add E2E testing with Playwright and Docker support; enhance templates with data-testid attributes for better testability ([5158483](https://github.com/prezdev88/casero-web/commit/51584837d36d2513e7048ee4565c184af978dd18))
* implement E2E testing with Playwright; update README and scripts for local and Docker usage ([ac83fe3](https://github.com/prezdev88/casero-web/commit/ac83fe3b3964add2c5f937c3c0e6cb9ce4706124))


### Bug Fixes

* fix tests ([c6a3599](https://github.com/prezdev88/casero-web/commit/c6a3599e263b58df70b5ded30024460f6c3fba43))
* update cleanup function to remove Docker volumes on teardown ([1793a8f](https://github.com/prezdev88/casero-web/commit/1793a8f3668d574af5021b4ceecda6a28a23bb87))

### [1.14.2](https://github.com/prezdev88/casero-web/compare/v1.14.1...v1.14.2) (2025-11-28)


### Refactors

* add standard commits types to versionrc file ([2ae1be5](https://github.com/prezdev88/casero-web/commit/2ae1be5acbfbdc0ab926e245220e915c8dc8c69f))

### [1.14.1](https://github.com/prezdev88/casero-web/compare/v1.14.0...v1.14.1) (2025-11-28)

## [1.14.0](https://github.com/prezdev88/casero-web/compare/v1.13.0...v1.14.0) (2025-11-28)


### Features

* Highlight sales transactions in customer report and update PDF report title ([3b447cc](https://github.com/prezdev88/casero-web/commit/3b447ccc1bbaf96d3b8042d7ff005fe7636dab43))
* Implement customer transaction report generation and UI enhancements ([0271f4a](https://github.com/prezdev88/casero-web/commit/0271f4a77e41de209f55fbc09cfb0dd921596b3a))

## [1.13.0](https://github.com/prezdev88/casero-web/compare/v1.12.0...v1.13.0) (2025-11-26)


### Features

* Add customer scoring system and ranking feature ([57035d0](https://github.com/prezdev88/casero-web/commit/57035d0862bc021e04b73d96bf88bcea6709b1a0))
* Add debt column to customer ranking table and update RankingEntry to include debt information ([0c6f75e](https://github.com/prezdev88/casero-web/commit/0c6f75e3adef8183edb4f44c6c2eee975b3d6d9b))
* Add pagination component to customer ranking page with dark theme support ([8401a4a](https://github.com/prezdev88/casero-web/commit/8401a4abaf7177ed7de7d44ec847f77cb5d32a20))
* Enhance customer cycle scoring and transaction export functionality ([2b93033](https://github.com/prezdev88/casero-web/commit/2b9303324f34ef78a6f64b738a88239503c3198b))
* Enhance customer scoring system with detailed explanations and improved ranking display ([982ef0d](https://github.com/prezdev88/casero-web/commit/982ef0d2cf46d3a2a6401175628dd52bef0c96d2))
* Implement customer score color coding and display enhancements across templates ([7879409](https://github.com/prezdev88/casero-web/commit/7879409a00a33f206da7a8b23eb5eb939a139031))
* Refactor customer actions and update ranking table to improve layout and functionality ([74973d2](https://github.com/prezdev88/casero-web/commit/74973d2d3a103041ee57292d798b72fb54d48bf3))
* Remove obsolete notes file containing customer URLs ([20a29c3](https://github.com/prezdev88/casero-web/commit/20a29c3b93b4d43463581b1d761de52be86f9527))
* Update header text color to use variable for improved theming ([925eab7](https://github.com/prezdev88/casero-web/commit/925eab748a4fd2a0fdc1f7ef49ca38eb529998dc))

## [1.12.0](https://github.com/prezdev88/casero-web/compare/v1.11.0...v1.12.0) (2025-11-23)


### Features

* Implement user management and authentication via PIN ([f845240](https://github.com/prezdev88/casero-web/commit/f845240ff4cec5d57f89ac41df7d4c4e4d617aca))
* integrate Flyway for database migrations and update README with migration instructions ([9da9398](https://github.com/prezdev88/casero-web/commit/9da939889576b640d504bd74bfdf5230f72b0459))


### Bug Fixes

* update logout redirect to include context path ([4656a7a](https://github.com/prezdev88/casero-web/commit/4656a7ac18a77a664f7ff0ac3caae938f50a8aa4))

## [1.11.0](https://github.com/prezdev88/casero-web/compare/v1.10.0...v1.11.0) (2025-11-22)


### Features

* add GitHub Actions workflow for deploying to VPS on push to develop and master branches ([eba6efa](https://github.com/prezdev88/casero-web/commit/eba6efa9e7605b03a78bf4f7edec23bc7e75073e))


### Bug Fixes

* add environment to deploy.yml file ([d13fae6](https://github.com/prezdev88/casero-web/commit/d13fae661728e1b438e4b9c36d33a3e6711223b6))

## [1.10.0](https://github.com/prezdev88/casero-web/compare/v1.9.0...v1.10.0) (2025-11-21)


### Features

* add fault discount functionality and UI integration ([c3ef8c4](https://github.com/prezdev88/casero-web/commit/c3ef8c45714e94e7532dbffb6fa96bd22f85b249))
* add font-family inheritance to textarea styling ([c80cf97](https://github.com/prezdev88/casero-web/commit/c80cf975cadffea507e285ec01028dda1be37bc9))
* add future balance preview to payment, refund, and sale forms ([8ef5d42](https://github.com/prezdev88/casero-web/commit/8ef5d422e794fd0043474b62c8193ce944f85280))
* add loading text and disable on submit functionality to forms in fault discount, forgiveness, payment, refund, and sale templates ([d74f64a](https://github.com/prezdev88/casero-web/commit/d74f64aafc8490ea53ea6d47578f5ddda079a022))
* implement money input formatting for payment, refund, and sale forms ([3e5c36d](https://github.com/prezdev88/casero-web/commit/3e5c36d310e3565f9111523cbe6b9a87e66dba31))
* standardize debt display styling to use red color for negative debts ([a659c85](https://github.com/prezdev88/casero-web/commit/a659c8524074d576eea033291ff1e8e8db6aca36))
* update debt display styling to use color coding for positive and negative debts ([e65f083](https://github.com/prezdev88/casero-web/commit/e65f083a5538cf0101ac9acde83a4284d3fbb613))

## [1.9.0](https://github.com/prezdev88/casero-web/compare/v1.8.0...v1.9.0) (2025-11-21)


### Features

* add filtering by transaction type in transaction listing ([e87ef73](https://github.com/prezdev88/casero-web/commit/e87ef73ca1ba7ae8241e26e0ec313560b5485c79))
* add monthly transaction summary feature with chart visualization ([327bfdf](https://github.com/prezdev88/casero-web/commit/327bfdf708c5b80fe151245c94543292aa35fa14))
* add theme toggle functionality with dark/light mode support ([299d601](https://github.com/prezdev88/casero-web/commit/299d601b2ea26ca5e4790651ce2da49db375d2bd))
* enhance form layout with flexbox for date inputs in monthly statistics ([e783586](https://github.com/prezdev88/casero-web/commit/e78358616bce3387f4908f3e2f86d08f89a562be))
* enhance transaction type display with icons and labels in customer and transaction views ([90db587](https://github.com/prezdev88/casero-web/commit/90db587b34cb031cb8bdcaabc6b7df6bd5a00208))
* implement Kafka setup and teardown scripts with configuration support ([a6c9b61](https://github.com/prezdev88/casero-web/commit/a6c9b61123f7c91a47b495853a26a35b5640408b))


### Bug Fixes

* update stylesheet link to use current timestamp for cache busting ([2d99df4](https://github.com/prezdev88/casero-web/commit/2d99df4ac7762951bbcf5c7f5b28861e39b2eff0))

## [1.8.0](https://github.com/prezdev88/casero-web/compare/v1.7.0...v1.8.0) (2025-11-19)


### Features

* add Docker and deployment configurations for production and QA environments ([d2a2d50](https://github.com/prezdev88/casero-web/commit/d2a2d50ba5f32bedebc5ab0565684c3667faf9d8))
* add Docker configuration for production and QA environments, including deployment scripts and PostgreSQL database setup ([a8344dd](https://github.com/prezdev88/casero-web/commit/a8344dde74fce92a8bf43a7abdab6c532b2eaece))
* add production and QA deployment scripts, and initial PostgreSQL database dump ([953c392](https://github.com/prezdev88/casero-web/commit/953c392ff6d9009d8527774aafd006c084c6ba43))
* add restore-database script for backup restoration in QA and production environments ([2cc8f10](https://github.com/prezdev88/casero-web/commit/2cc8f106d38e459338fd0ecad0a9bbbb6bdfcc01))
* enhance DateTimeUtil to format OffsetDateTime with Santiago timezone ([d8f4f13](https://github.com/prezdev88/casero-web/commit/d8f4f13c1a5d17b5af9033dc7c424e663c29a4e5))
* implement transaction listing functionality with pagination and create transaction list view ([c1ea741](https://github.com/prezdev88/casero-web/commit/c1ea741e7e3ccdaf947edd65c5ad1e42704b280d))
* update docker-compose.yml to add QA database and application services ([4c7519c](https://github.com/prezdev88/casero-web/commit/4c7519cfd510bb6631b84adef30146e16c7197a0))


### Bug Fixes

* correct file paths in Dockerfile for pom.xml and src directory ([e094bf5](https://github.com/prezdev88/casero-web/commit/e094bf5ceef9b84060b1f4fecfe5051631a76412))
* update database service ports to allow external access ([a9339e7](https://github.com/prezdev88/casero-web/commit/a9339e752d89aba5b0ad39e21da4f6ac831f229f))
* update MAILGUN_TO email address in mailgun-export-example ([f351c4c](https://github.com/prezdev88/casero-web/commit/f351c4c6c9a97891679cf58e7777c142dab41dc6))
* update QA app database credentials to match production settings ([2e08c4e](https://github.com/prezdev88/casero-web/commit/2e08c4e1610678e398f0dde49209db402305eb0c))
* update QA database credentials to match production settings ([44ea125](https://github.com/prezdev88/casero-web/commit/44ea12545c0d3f6142a63d41fb57d5b63abb8304))

## [1.7.0](https://github.com/prezdev88/casero-web/compare/v1.6.0...v1.7.0) (2025-11-17)


### Features

* add Mailgun integration scripts for automated backup notifications ([16c97e9](https://github.com/prezdev88/casero-web/commit/16c97e907367bb43e409acb455e6a2ea26a5b257))

## [1.6.0](https://github.com/prezdev88/casero-web/compare/v1.5.4...v1.6.0) (2025-11-16)


### Features

* add standard version ([79d4cd3](https://github.com/prezdev88/casero-web/commit/79d4cd3d4dea9432842e7a9c179fa62cb30eefcd))
* replace .versionrc.json with .versionrc.js and add pom-updater script for version management ([1e29576](https://github.com/prezdev88/casero-web/commit/1e29576839ab4e54ca4f3d81bc9c8c8e317a431a))
* update color variables in styles and change header title in customer creation form ([3c4cbc5](https://github.com/prezdev88/casero-web/commit/3c4cbc53777afba8147ab8485413525952302a29))
* update version to 1.5.5 in pom.xml ([48af3f2](https://github.com/prezdev88/casero-web/commit/48af3f27493e322fe707d9ef7ceec63465e97650))
