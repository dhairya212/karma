
import React, { useState } from "react";
import "../Css/EMICalculator.css";

function EMICalculator() {

  // Store calculator input values
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTenure, setLoanTenure] = useState(5);

  // Calculate EMI
  const calculateEMI = () => {

    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(loanTenure);

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0
    ) {
      return null;
    }

    // Convert annual interest into monthly interest
    const monthlyRate = annualRate / 12 / 100;

    // Convert years into months
    const months = years * 12;

    let emi;

    // Handle zero interest separately
    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const power = Math.pow(1 + monthlyRate, months);

      emi =
        (principal * monthlyRate * power) /
        (power - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return {
      emi,
      totalPayment,
      totalInterest,
      principal,
      months
    };
  };

  const result = calculateEMI();

  // Format Indian currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Reset calculator
  const resetCalculator = () => {
    setLoanAmount(1000000);
    setInterestRate(8.5);
    setLoanTenure(5);
  };

  const principalPercentage = result
    ? (result.principal / result.totalPayment) * 100
    : 0;

  const interestPercentage = result
    ? (result.totalInterest / result.totalPayment) * 100
    : 0;

  return (
    <section className="emi-section">

      <div className="emi-heading">
        <span className="emi-subtitle">
          SMART FINANCIAL TOOL
        </span>

        <h1>Smart EMI Calculator</h1>

        <p>
          Calculate your monthly loan EMI, total interest
          and repayment amount with our easy-to-use calculator.
        </p>
      </div>

      <div className="emi-container">

        {/* LEFT SIDE - INPUTS */}

        <div className="emi-input-card">

          <h2>Loan Details</h2>

          <div className="emi-field">

            <label>Loan Amount (₹)</label>

            <input
              type="number"
              min="1"
              max="1000000000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              placeholder="Enter loan amount"
            />

          </div>

          <div className="emi-field">

            <label>Annual Interest Rate (%)</label>

            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder="Enter interest rate"
            />

          </div>

          <div className="emi-field">

            <label>Loan Tenure (Years)</label>

            <input
              type="number"
              min="1"
              max="50"
              value={loanTenure}
              onChange={(e) => setLoanTenure(e.target.value)}
              placeholder="Enter loan tenure"
            />

          </div>

          <button
            className="emi-reset-btn"
            onClick={resetCalculator}
            type="button"
          >
            Reset Calculator
          </button>

        </div>

        {/* RIGHT SIDE - RESULTS */}

        <div className="emi-result-card">

          <div className="emi-result-header">
            <h2>Your EMI Summary</h2>
            <span>Estimated Results</span>
          </div>

          {result ? (
            <>

              <div className="emi-main-result">

                <p>Monthly EMI</p>

                <h1>
                  {formatCurrency(result.emi)}
                </h1>

              </div>

              <div className="emi-result-list">

                <div className="emi-result-item">
                  <span>Loan Amount</span>

                  <strong>
                    {formatCurrency(result.principal)}
                  </strong>
                </div>

                <div className="emi-result-item">
                  <span>Total Interest</span>

                  <strong>
                    {formatCurrency(result.totalInterest)}
                  </strong>
                </div>

                <div className="emi-result-item">
                  <span>Total Payment</span>

                  <strong>
                    {formatCurrency(result.totalPayment)}
                  </strong>
                </div>

                <div className="emi-result-item">
                  <span>Total Months</span>

                  <strong>{result.months}</strong>
                </div>

              </div>

              {/* PAYMENT BREAKDOWN */}

              <div className="emi-breakdown">

                <h3>Payment Breakdown</h3>

                <div className="emi-progress-bar">

                  <div
                    className="emi-principal-bar"
                    style={{
                      width: `${principalPercentage}%`
                    }}
                  ></div>

                  <div
                    className="emi-interest-bar"
                    style={{
                      width: `${interestPercentage}%`
                    }}
                  ></div>

                </div>

                <div className="emi-legend">

                  <div>
                    <span className="principal-dot"></span>
                    Principal ({principalPercentage.toFixed(1)}%)
                  </div>

                  <div>
                    <span className="interest-dot"></span>
                    Interest ({interestPercentage.toFixed(1)}%)
                  </div>

                </div>

              </div>

            </>
          ) : (
            <div className="emi-error">
              Please enter a valid loan amount, interest rate
              and loan tenure within the allowed limits.
            </div>
          )}

        </div>

      </div>

      <div className="emi-disclaimer">
        <strong>Disclaimer:</strong> This calculator provides
        estimated EMI values for educational purposes.
        Actual EMI may vary depending on the lender,
        loan terms, fees and applicable charges.
      </div>

    </section>
  );
}

export default EMICalculator;
