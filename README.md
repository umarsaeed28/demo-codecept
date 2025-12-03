# CodeceptJS Mortgage Calculator Demo

A demo CodeceptJS project showcasing end-to-end testing with Page Object Model pattern. This project tests the mortgage calculator on **mortgagecalculator.org**.

## Features

- ✅ Page Object Model (POM) implementation
- ✅ Playwright browser automation
- ✅ Mortgage calculator test scenarios
- ✅ Clean, maintainable test structure
- ✅ Built for mortgagecalculator.org

## Project Structure

```
codeceptjs-mortgage-demo/
├── pages/
│   └── MortgagePage.js      # Page Object Model for mortgage calculator
├── tests/
│   └── mortgage_calculator_test.js  # Test scenarios
├── codecept.conf.js          # CodeceptJS configuration
├── steps_file.js             # Custom steps
└── package.json              # Dependencies
```

## Installation

```bash
npm install
```

## Running Tests

```bash
# Run all tests headless
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests with verbose output
npm run test:verbose
```

## Test Scenarios

1. **Calculate mortgage for $300,000 home**
   - 20% down payment ($60,000)
   - 30-year term
   - 3.5% interest rate

2. **Calculate mortgage for $500,000 home**
   - 15% down payment ($75,000)
   - 15-year term
   - 4.2% interest rate

## Page Object Model

The `MortgagePage` class encapsulates all interactions with the mortgage calculator:

- `navigateToMortgageCalculator()` - Navigate to calculator page
- `enterHomePrice(price)` - Enter home price
- `enterDownPayment(amount)` - Enter down payment
- `enterLoanTerm(years)` - Enter loan term
- `enterInterestRate(rate)` - Enter interest rate
- `calculateMortgage(data)` - Fill all fields and calculate
- `getMonthlyPayment()` - Get calculated monthly payment
- `verifyResultsDisplayed()` - Verify results are shown

## Target Website

This test suite is built for: **https://www.mortgagecalculator.org**

## Technologies

- **CodeceptJS** - End-to-end testing framework
- **Playwright** - Browser automation
- **Node.js** - Runtime environment

## License

MIT

