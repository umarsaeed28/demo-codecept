Feature('Mortgage Calculator');

Scenario('Calculate mortgage payment for a $300,000 home with 20% down payment', ({ I, mortgagePage }) => {
  I.amOnPage('/');
  
  // Navigate to mortgage calculator
  mortgagePage.navigateToMortgageCalculator();
  
  // Calculate mortgage with test data
  mortgagePage.calculateMortgage({
    homePrice: 300000,
    downPayment: 60000, // 20% down payment
    loanTerm: 30, // 30 years
    interestRate: 3.5 // 3.5% interest rate
  });
  
  // Verify results are displayed
  mortgagePage.verifyResultsDisplayed();
  
  // Wait for calculation to complete and verify results
  I.wait(2);
  I.see('Monthly Payment', '#calc > table');
  I.see('$', '#calc > table');
});

Scenario('Calculate mortgage payment for a $500,000 home with 15% down payment', ({ I, mortgagePage }) => {
  I.amOnPage('/');
  
  mortgagePage.navigateToMortgageCalculator();
  
  mortgagePage.calculateMortgage({
    homePrice: 500000,
    downPayment: 75000, // 15% down payment
    loanTerm: 15, // 15 years
    interestRate: 4.2 // 4.2% interest rate
  });
  
  mortgagePage.verifyResultsDisplayed();
  
  I.wait(2);
  const monthlyPayment = await mortgagePage.getMonthlyPayment();
  I.say(`Monthly Payment for 15-year loan: ${monthlyPayment}`);
  
  const totalMonthlyPayment = await mortgagePage.getTotalMonthlyPayment();
  I.say(`Total Monthly Payment: ${totalMonthlyPayment}`);
});

