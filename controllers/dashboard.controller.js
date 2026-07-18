const Income = require('../models/Income');
const Investment = require('../models/Investment');
const Goal = require('../models/Goal');
const Bank = require('../models/Bank');

module.exports = {
  getDashboardSummary: async (req, res) => {
    try {
      const incomes = await Income.find({});
      const investments = await Investment.find({});
      const goals = await Goal.find({});
      const banks = await Bank.find({});

      const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
      const totalSavingsFromIncome = incomes.reduce((sum, item) => {
        const percentage = item.savingsPercentage || 0;
        return sum + (item.amount * percentage / 100);
      }, 0);
      
      const totalInvestment = investments.reduce((sum, item) => sum + item.investedAmount, 0);
      const totalReturns = investments.reduce((sum, item) => sum + item.returnAmount, 0);
      const investmentProfit = totalReturns - totalInvestment;
      
      const totalGoals = goals.reduce((sum, item) => sum + item.targetAmount, 0);
      
      const totalBank = banks.reduce((sum, item) => sum + item.amount, 0);
      
      res.json({
        totalIncome,
        totalSavingsFromIncome,
        totalInvestment,
        totalReturns,
        investmentProfit,
        totalGoals,
        totalBank
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
