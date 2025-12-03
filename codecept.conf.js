// CodeceptJS configuration for mortgage calculator tests
exports.config = {
  tests: './tests/**/*_test.js',
  output: './output',
  helpers: {
    Playwright: {
      url: 'https://www.mortgagecalculator.org',
      show: !process.env.HEADLESS || process.env.HEADLESS === 'false',
      browser: 'chromium',
      waitForNavigation: 'networkidle0',
      waitForTimeout: 5000,
      windowSize: '1280x720',
    }
  },
  include: {
    I: './steps_file.js',
    mortgagePage: './pages/MortgagePage.js'
  },
  bootstrap: null,
  mocha: {},
  name: 'codeceptjs-mortgage-demo',
  plugins: {
    retryFailedStep: {
      enabled: true,
      retries: 2
    },
    screenshotOnFail: {
      enabled: true
    },
    allure: {
      enabled: false
    }
  }
}

