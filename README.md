# ITPM Project

This project uses Playwright for end-to-end testing of web applications.

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Git](https://git-scm.com/)

## Cloning the Repository

To clone this repository, run:

```bash
git clone https://github.com/Nipuni162/ITPM_1.git //repo link inside the IT23862180.txt
cd it23862180_ITPM
```

Replace `your-username` with the actual GitHub username.

## Installation

To install the dependencies, run:

```bash
npm install
```

This will install Playwright and other required packages.

## Running Tests

To run all tests, use:

```bash
npx playwright test
```

### Additional Run Options

- To run tests in headed mode (with browser UI visible):

```bash
npx playwright test --headed
```

- To run a specific test file:

```bash
npx playwright test tests/example.spec.ts
```

- To run tests in a specific browser (e.g., chromium):

```bash
npx playwright test --project=chromium
```

- To run tests with debugging:

```bash
npx playwright test --debug
```

## Generating Reports

After running tests, generate an HTML report:

```bash
npx playwright show-report
```

## Project Structure

- `tests/` - Contains test files (e.g., `example.spec.ts`)
- `playwright.config.ts` - Playwright configuration file
- `playwright-report/` - Generated test reports
- `test-results/` - Test execution results

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -am 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Create a new Pull Request

## License

This project is licensed under the ISC License.