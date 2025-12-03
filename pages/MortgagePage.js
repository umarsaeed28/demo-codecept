const { I } = inject();

/**
 * Mortgage Calculator Page Object Model for mortgagecalculator.org
 * This page object handles all interactions with the mortgage calculator page
 */
class MortgagePage {
  // Locators for mortgagecalculator.org
  homePriceInput = '#homeValue';
  downPaymentInput = '#downPayment';
  loanTermInput = '#loanTerm';
  interestRateInput = '#interestRate';
  calculateButton = 'button[type="submit"], input[type="submit"], .calculate-button, #calculate';
  monthlyPaymentResult = '.payment-amount, .monthly-payment, #monthlyPayment, .result';
  principalAndInterestResult = '.principal-interest, #principalInterest';
  propertyTaxResult = '.property-tax, #propertyTax';
  homeInsuranceResult = '.home-insurance, #homeInsurance';
  pmiResult = '.pmi, #pmi';
  totalMonthlyPaymentResult = '.total-payment, #totalPayment, .total-monthly-payment';

  /**
   * Navigate to the mortgage calculator page
   */
  async navigateToMortgageCalculator() {
    I.amOnPage('/');
    // Wait for page to load
    I.waitForElement(this.homePriceInput, 10);
  }

  /**
   * Enter home price
   * @param {string|number} price - The home price
   */
  async enterHomePrice(price) {
    I.fillField(this.homePriceInput, price.toString());
  }

  /**
   * Enter down payment
   * @param {string|number} amount - The down payment amount
   */
  async enterDownPayment(amount) {
    I.fillField(this.downPaymentInput, amount.toString());
  }

  /**
   * Enter loan term in years
   * @param {string|number} years - Loan term in years
   */
  async enterLoanTerm(years) {
    I.fillField(this.loanTermInput, years.toString());
  }

  /**
   * Enter interest rate as percentage
   * @param {string|number} rate - Interest rate (e.g., 3.5 for 3.5%)
   */
  async enterInterestRate(rate) {
    I.fillField(this.interestRateInput, rate.toString());
  }

  /**
   * Click the calculate button
   */
  async clickCalculate() {
    I.click(this.calculateButton);
    I.wait(2); // Wait for calculation
  }

  /**
   * Get the monthly payment result
   * @returns {Promise<string>} The monthly payment amount
   */
  async getMonthlyPayment() {
    return await I.grabTextFrom(this.monthlyPaymentResult);
  }

  /**
   * Get the total monthly payment result
   * @returns {Promise<string>} The total monthly payment amount
   */
  async getTotalMonthlyPayment() {
    return await I.grabTextFrom(this.totalMonthlyPaymentResult);
  }

  /**
   * Fill in all mortgage calculator fields and calculate
   * @param {Object} mortgageData - Object containing mortgage details
   * @param {number} mortgageData.homePrice - Home price
   * @param {number} mortgageData.downPayment - Down payment
   * @param {number} mortgageData.loanTerm - Loan term in years
   * @param {number} mortgageData.interestRate - Interest rate percentage
   */
  async calculateMortgage(mortgageData) {
    await this.enterHomePrice(mortgageData.homePrice);
    await this.enterDownPayment(mortgageData.downPayment);
    await this.enterLoanTerm(mortgageData.loanTerm);
    await this.enterInterestRate(mortgageData.interestRate);
    await this.clickCalculate();
  }

  /**
   * Verify that calculation results are displayed
   */
  async verifyResultsDisplayed() {
    I.wait(2); // Wait for results to appear
    I.see('Payment', 'body');
  }
}

module.exports = new MortgagePage();

