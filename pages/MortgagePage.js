const { I } = inject();

/**
 * Mortgage Calculator Page Object Model
 * This page object handles all interactions with the mortgage calculator page
 */
class MortgagePage {
  // Locators
  mortgageCalculatorLink = 'a[href*="mortgage-calculator"]';
  homePriceInput = '#chouseprice';
  downPaymentInput = '#cdownpayment';
  loanTermInput = '#cloanterm';
  interestRateInput = '#cinterestrate';
  calculateButton = 'input[value="Calculate"]';
  monthlyPaymentResult = '#calc > table > tbody > tr:nth-child(2) > td:nth-child(2) > h2';
  principalAndInterestResult = '#calc > table > tbody > tr:nth-child(3) > td:nth-child(2)';
  propertyTaxResult = '#calc > table > tbody > tr:nth-child(4) > td:nth-child(2)';
  homeInsuranceResult = '#calc > table > tbody > tr:nth-child(5) > td:nth-child(2)';
  pmiResult = '#calc > table > tbody > tr:nth-child(6) > td:nth-child(2)';
  totalMonthlyPaymentResult = '#calc > table > tbody > tr:nth-child(7) > td:nth-child(2)';

  /**
   * Navigate to the mortgage calculator page
   */
  async navigateToMortgageCalculator() {
    I.click(this.mortgageCalculatorLink);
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
    I.waitForElement(this.monthlyPaymentResult, 10);
  }

  /**
   * Get the monthly payment result
   * @returns {Promise<string>} The monthly payment amount
   */
  async getMonthlyPayment() {
    return await I.grabTextFrom(this.monthlyPaymentResult);
  }

  /**
   * Get the principal and interest result
   * @returns {Promise<string>} The principal and interest amount
   */
  async getPrincipalAndInterest() {
    return await I.grabTextFrom(this.principalAndInterestResult);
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
    I.seeElement(this.monthlyPaymentResult);
    I.seeElement(this.principalAndInterestResult);
    I.seeElement(this.totalMonthlyPaymentResult);
  }
}

module.exports = new MortgagePage();

