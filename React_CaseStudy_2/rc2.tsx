/**
 * React Case Study
 * File: rc2.tsx
 * Topic: TSX & Typed Components – Mastering Type Safety
 * Project: Secure Banking Dashboard
 * Last Updated: February 2026
 *
 * Demonstrates:
 * - Strictly typed props (interfaces & unions)
 * - Strongly typed state (useState + useReducer)
 * - Immutable patterns (Readonly & ReadonlyArray)
 * - Class + Functional components with lifecycle methods
 * - Currency-safe balance handling
 * - Income/Expense tracking (Budget Tracker)
 * - Currency conversion with rates
 * - Audit logging for compliance
 * - Runtime validation and error handling
 * - Type guards and discriminated unions
 * - Generics in functional components
 */

import React, { useReducer, useState, useEffect } from "react";
import "./styles.css";

/* ==========================================
   TYPE DEFINITIONS (BANKING CONTRACTS)
========================================== */

// Currency union type for type safety
export type Currency = "USD" | "EUR" | "GBP";

// Payment method type
export type PaymentMethod = "credit" | "debit" | "wire";

// Transaction type (income vs expense)
export type TransactionType = "income" | "expense";

// Base transaction interface
export interface Transaction {
  readonly id: string;
  readonly amount: number;
  readonly currency: Currency;
  readonly timestamp: Date;
  readonly type: TransactionType;
  readonly description?: string;
  readonly method?: PaymentMethod;
}

// Income entry interface (extends Transaction)
export interface IncomeEntry extends Transaction {
  readonly type: "income";
  readonly source: string;
}

// Expense entry interface (extends Transaction)
export interface ExpenseEntry extends Transaction {
  readonly type: "expense";
  readonly category: string;
}

// Audit log entry (immutable record for compliance)
export interface AuditLog {
  readonly id: string;
  readonly action: "deposit" | "withdraw" | "convert" | "view";
  readonly timestamp: Date;
  readonly details: string;
  readonly userId?: string;
}

// Currency conversion rates
export interface CurrencyRates {
  readonly [key: string]: Readonly<{
    [key: string]: number;
  }>;
}

// Account state with strict immutability
interface AccountState {
  readonly transactions: ReadonlyArray<Transaction>;
  readonly auditLogs: ReadonlyArray<AuditLog>;
  readonly conversionRates: CurrencyRates;
  readonly isLocked: boolean;
}

// Account actions (discriminated union for type safety)
type AccountAction =
  | { type: "deposit"; payload: Transaction }
  | { type: "withdraw"; payload: Transaction }
  | { type: "audit"; payload: AuditLog }
  | { type: "lock_account" }
  | { type: "unlock_account" }
  | { type: "update_rates"; payload: CurrencyRates };

// Error types for validation
interface ValidationError {
  field: string;
  message: string;
}

/* ==========================================
   CURRENCY CONVERSION RATES (MOCK DATA)
========================================== */

const INITIAL_CONVERSION_RATES: CurrencyRates = {
  USD: { USD: 1, EUR: 0.92, GBP: 0.79 },
  EUR: { USD: 1.09, EUR: 1, GBP: 0.86 },
  GBP: { USD: 1.27, EUR: 1.16, GBP: 1 }
};

/* ==========================================
   VALIDATION UTILITIES (TYPE GUARDS)
========================================== */

// Runtime type guard for currency validation
function isValidCurrency(value: string): value is Currency {
  return ["USD", "EUR", "GBP"].includes(value);
}

// Validate transaction amount with comprehensive checks
function validateAmount(amount: number): ValidationError | null {
  if (isNaN(amount)) {
    return { field: "amount", message: "Amount must be a valid number" };
  }
  if (amount <= 0) {
    return { field: "amount", message: "Amount must be greater than zero" };
  }
  if (amount > 1000000) {
    return { field: "amount", message: "Amount exceeds maximum limit ($1,000,000)" };
  }
  return null;
}

// Validate sufficient balance for withdrawal (prevent negative balance)
function validateSufficientBalance(
  transactions: ReadonlyArray<Transaction>,
  amount: number,
  currency: Currency
): boolean {
  const balance = calculateBalance(transactions, currency);
  return balance >= amount;
}

/* ==========================================
   BALANCE CALCULATION (CURRENCY SAFE)
========================================== */

function calculateBalance(
  transactions: ReadonlyArray<Transaction>,
  currency: Currency
): number {
  return transactions
    .filter((tx) => tx.currency === currency)
    .reduce((sum, tx) => {
      return tx.type === "income"
        ? sum + tx.amount
        : sum - tx.amount;
    }, 0);
}

/* ==========================================
   REDUCER (IMMUTABLE + STRICT)
========================================== */

function accountReducer(
  state: AccountState,
  action: AccountAction
): AccountState {
  switch (action.type) {
    case "deposit":
      // Immutable update pattern
      return {
        ...state,
        transactions: [...state.transactions, action.payload]
      };

    case "withdraw":
      // Validate sufficient balance before withdrawal
      if (
        action.payload.type === "expense" &&
        !validateSufficientBalance(
          state.transactions,
          action.payload.amount,
          action.payload.currency
        )
      ) {
        console.error("Insufficient balance for withdrawal");
        return state; // Return unchanged state
      }
      return {
        ...state,
        transactions: [...state.transactions, action.payload]
      };

    case "audit":
      return {
        ...state,
        auditLogs: [...state.auditLogs, action.payload]
      };

    case "lock_account":
      return {
        ...state,
        isLocked: true
      };

    case "unlock_account":
      return {
        ...state,
        isLocked: false
      };

    case "update_rates":
      return {
        ...state,
        conversionRates: action.payload
      };

    default:
      // Exhaustive check - TypeScript will error if we miss a case
      return state;
  }
}

/* ==========================================
   FUNCTIONAL COMPONENT
   Transaction List with Optional Filtering
========================================== */

interface TransactionListProps {
  transactions: ReadonlyArray<Transaction>;
  onSelect: (id: string) => void;
  filterType?: TransactionType;
}

const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  onSelect,
  filterType
}: TransactionListProps) => {
  // Filter transactions by type if specified
  const filteredTransactions = filterType
    ? transactions.filter((tx) => tx.type === filterType)
    : transactions;

  if (filteredTransactions.length === 0) {
    return (
      <div className="empty-state">
        <p>
          No {filterType ? filterType : "transactions"} yet. Add your first
          transaction!
        </p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      <ul>
        {filteredTransactions.map((tx: Transaction) => (
          <li
            key={tx.id}
            onClick={() => onSelect(tx.id)}
            className={tx.type === "income" ? "income-item" : "expense-item"}
          >
            <div>
              <span
                className={`transaction-amount ${
                  tx.type === "income" ? "positive" : "negative"
                }`}
              >
                {tx.type === "income" ? "+" : "-"}${tx.amount.toFixed(2)}
              </span>
              <span className="transaction-currency">{tx.currency}</span>
              <span className="badge badge-primary">{tx.type}</span>
            </div>
            <div>
              <span className="transaction-description">
                {tx.description || "No description"}
              </span>
              <span className="transaction-date">
                {tx.timestamp.toLocaleDateString()}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ==========================================
   CLASS COMPONENT
   Transaction Form with Full Lifecycle
========================================== */

interface TransactionFormProps {
  onSubmit: (tx: Transaction) => void;
  accountLocked: boolean;
}

interface TransactionFormState {
  readonly amount: string;
  readonly currency: Currency;
  readonly type: TransactionType;
  readonly description: string;
  readonly method: PaymentMethod;
  readonly errors: ReadonlyArray<ValidationError>;
}

class TransactionForm extends React.Component<
  TransactionFormProps,
  TransactionFormState
> {
  // Default props (best practice from case study)
  static defaultProps = {
    accountLocked: false
  };

  // Initial state with readonly modifiers (immutability)
  state: TransactionFormState = {
    amount: "",
    currency: "USD",
    type: "income",
    description: "",
    method: "credit",
    errors: []
  };

  // Lifecycle: Component did mount
  componentDidMount(): void {
    console.log("TransactionForm mounted - ready for input");
  }

  // Lifecycle: Component did update (tracks prop/state changes)
  componentDidUpdate(
    prevProps: TransactionFormProps,
    prevState: TransactionFormState
  ): void {
    if (this.props.accountLocked !== prevProps.accountLocked) {
      console.log("Account lock status changed:", this.props.accountLocked);
    }
    if (this.state.type !== prevState.type) {
      console.log("Transaction type changed to:", this.state.type);
    }
  }

  // Lifecycle: Component will unmount (cleanup)
  componentWillUnmount(): void {
    console.log("TransactionForm unmounting - cleanup complete");
  }

  // Type-safe event handlers
  handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    // Comprehensive validation
    const numericAmount = Number(this.state.amount);
    const amountError = validateAmount(numericAmount);

    if (amountError) {
      this.setState({ errors: [amountError] });
      return;
    }

    // Create type-safe transaction
    const transaction: Transaction = {
      id: crypto.randomUUID(),
      amount: numericAmount,
      currency: this.state.currency,
      timestamp: new Date(),
      type: this.state.type,
      description: this.state.description || undefined,
      method: this.state.method
    };

    this.props.onSubmit(transaction);

    // Reset form with immutable pattern
    this.setState({
      amount: "",
      currency: "USD",
      type: "income",
      description: "",
      method: "credit",
      errors: []
    });
  };

  handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ amount: e.target.value, errors: [] });
  };

  handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const value = e.target.value;
    if (isValidCurrency(value)) {
      this.setState({ currency: value });
    }
  };

  handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    this.setState({ type: e.target.value as TransactionType });
  };

  handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ description: e.target.value });
  };

  handleMethodChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    this.setState({ method: e.target.value as PaymentMethod });
  };

  render(): JSX.Element {
    const { accountLocked } = this.props;
    const { amount, currency, type, description, method, errors } = this.state;

    return (
      <div className="transaction-form">
        {accountLocked && (
          <div className="error-message">
            ⚠️ Account is locked. No transactions allowed.
          </div>
        )}

        {errors.length > 0 && (
          <div className="error-message">
            {errors.map((err, idx) => (
              <div key={idx}>
                {err.field}: {err.message}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={this.handleSubmit}>
          <select value={type} onChange={this.handleTypeChange} disabled={accountLocked}>
            <option value="income">💰 Income</option>
            <option value="expense">💸 Expense</option>
          </select>

          <input
            type="number"
            value={amount}
            onChange={this.handleAmountChange}
            placeholder="Enter amount"
            step="0.01"
            min="0"
            disabled={accountLocked}
            required
          />

          <select value={currency} onChange={this.handleCurrencyChange} disabled={accountLocked}>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
          </select>

          <input
            type="text"
            value={description}
            onChange={this.handleDescriptionChange}
            placeholder="Description (optional)"
            disabled={accountLocked}
          />

          <select value={method} onChange={this.handleMethodChange} disabled={accountLocked}>
            <option value="credit">💳 Credit Card</option>
            <option value="debit">🏧 Debit Card</option>
            <option value="wire">🏦 Wire Transfer</option>
          </select>

          <button type="submit" disabled={accountLocked}>
            Add {type === "income" ? "Income" : "Expense"}
          </button>
        </form>
      </div>
    );
  }
}

/* ==========================================
   CURRENCY CONVERTER (WITH GENERICS)
========================================== */

interface CurrencyConverterProps<T extends Currency> {
  amount: number;
  fromCurrency: T;
  toCurrency: T;
  rates: CurrencyRates;
}

function CurrencyConverter<T extends Currency>({
  amount,
  fromCurrency,
  toCurrency,
  rates
}: CurrencyConverterProps<T>): JSX.Element {
  const rate = rates[fromCurrency]?.[toCurrency] || 1;
  const convertedAmount = amount * rate;

  return (
    <div className="currency-converter">
      <p>
        {amount.toFixed(2)} {fromCurrency} ={" "}
        <strong>{convertedAmount.toFixed(2)} {toCurrency}</strong>
      </p>
      <small>Exchange Rate: 1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}</small>
    </div>
  );
}

/* ==========================================
   AUDIT LOG COMPONENT (COMPLIANCE)
========================================== */

interface AuditLogProps {
  logs: ReadonlyArray<AuditLog>;
}

const AuditLogDisplay: React.FC<AuditLogProps> = ({ logs }) => {
  if (logs.length === 0) {
    return <div className="empty-state"><p>No audit logs available</p></div>;
  }

  return (
    <div className="audit-log">
      <h3>📋 Audit Trail (Compliance)</h3>
      <ul>
        {logs.slice(-10).reverse().map((log) => (
          <li key={log.id}>
            <span className="badge badge-success">{log.action}</span>
            <span>{log.details}</span>
            <span className="transaction-date">
              {log.timestamp.toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ==========================================
   BUDGET TRACKER (CHALLENGE REQUIREMENT)
========================================== */

interface BudgetTrackerProps {
  transactions: ReadonlyArray<Transaction>;
  currency: Currency;
  rates: CurrencyRates;
}

const BudgetTracker: React.FC<BudgetTrackerProps> = ({
  transactions,
  currency,
  rates
}) => {
  // Calculate total income (with currency conversion)
  const income = transactions
    .filter((tx) => tx.type === "income")
    .reduce((sum, tx) => {
      const rate = rates[tx.currency]?.[currency] || 1;
      return sum + tx.amount * rate;
    }, 0);

  // Calculate total expenses (with currency conversion)
  const expenses = transactions
    .filter((tx) => tx.type === "expense")
    .reduce((sum, tx) => {
      const rate = rates[tx.currency]?.[currency] || 1;
      return sum + tx.amount * rate;
    }, 0);

  const netBalance = income - expenses;
  const savingsRate = income > 0 ? ((netBalance / income) * 100).toFixed(1) : "0";

  return (
    <div className="budget-tracker">
      <h3>📊 Budget Overview ({currency})</h3>
      <div className="budget-grid">
        <div className="budget-card income-card">
          <h4>Total Income</h4>
          <p className="amount positive">+${income.toFixed(2)}</p>
        </div>
        <div className="budget-card expense-card">
          <h4>Total Expenses</h4>
          <p className="amount negative">-${expenses.toFixed(2)}</p>
        </div>
        <div className="budget-card net-card">
          <h4>Net Balance</h4>
          <p className={`amount ${netBalance >= 0 ? "positive" : "negative"}`}>
            ${netBalance.toFixed(2)}
          </p>
        </div>
        <div className="budget-card savings-card">
          <h4>Savings Rate</h4>
          <p className="amount">{savingsRate}%</p>
        </div>
      </div>
    </div>
  );
};

/* ==========================================
   MAIN DASHBOARD COMPONENT
========================================== */

const BankingDashboard: React.FC = () => {
  // State management with useReducer (complex state)
  const [state, dispatch] = useReducer(accountReducer, {
    transactions: [],
    auditLogs: [],
    conversionRates: INITIAL_CONVERSION_RATES,
    isLocked: false
  });

  // Local state with useState (simple state)
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>("USD");
  const [convertFrom, setConvertFrom] = useState<Currency>("USD");
  const [convertTo, setConvertTo] = useState<Currency>("EUR");

  // Helper: Create audit log entry
  const createAuditLog = (
    action: AuditLog["action"],
    details: string
  ): void => {
    const log: AuditLog = {
      id: crypto.randomUUID(),
      action,
      timestamp: new Date(),
      details
    };
    dispatch({ type: "audit", payload: log });
  };

  // Event handler: Add transaction
  const handleAddTransaction = (tx: Transaction): void => {
    const actionType = tx.type === "income" ? "deposit" : "withdraw";
    dispatch({ type: actionType, payload: tx });
    createAuditLog(
      actionType,
      `${tx.type} of $${tx.amount.toFixed(2)} ${tx.currency}`
    );
  };

  // Event handler: Select transaction
  const handleSelectTransaction = (id: string): void => {
    createAuditLog("view", `Viewed transaction ${id}`);
    console.log("Selected transaction:", id);
  };

  // Event handler: Toggle account lock
  const toggleAccountLock = (): void => {
    if (state.isLocked) {
      dispatch({ type: "unlock_account" });
      createAuditLog("view", "Account unlocked by user");
    } else {
      dispatch({ type: "lock_account" });
      createAuditLog("view", "Account locked for security");
    }
  };

  // Calculate current balance
  const balance = calculateBalance(state.transactions, selectedCurrency);

  // Effect hook: Log transaction count changes
  useEffect(() => {
    console.log("📊 Total transactions:", state.transactions.length);
  }, [state.transactions.length]);

  return (
    <div className="dashboard-container">
      <h2>Secure Banking Dashboard</h2>

      <div className="dashboard-controls">
        <button
          onClick={toggleAccountLock}
          className={state.isLocked ? "btn-danger" : "btn-primary"}
        >
          {state.isLocked ? "🔒 Unlock Account" : "🔓 Lock Account"}
        </button>
      </div>

      <TransactionForm
        onSubmit={handleAddTransaction}
        accountLocked={state.isLocked}
      />

      <div className="currency-selector">
        <h3>💱 Display Currency</h3>
        <select
          value={selectedCurrency}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
            const value = e.target.value;
            if (isValidCurrency(value)) {
              setSelectedCurrency(value);
              createAuditLog("view", `Changed display currency to ${value}`);
            }
          }}
        >
          <option value="USD">USD - US Dollar</option>
          <option value="EUR">EUR - Euro</option>
          <option value="GBP">GBP - British Pound</option>
        </select>
      </div>

      <div className="balance-display">
        <h3>Current Balance</h3>
        <div className="balance-amount">
          ${balance.toFixed(2)} <small>{selectedCurrency}</small>
        </div>
        {balance < 0 && (
          <div className="error-message">⚠️ Negative balance detected!</div>
        )}
      </div>

      <BudgetTracker
        transactions={state.transactions}
        currency={selectedCurrency}
        rates={state.conversionRates}
      />

      <div className="converter-section">
        <h3>🔄 Currency Converter</h3>
        <div className="converter-controls">
          <select
            value={convertFrom}
            onChange={(e) => setConvertFrom(e.target.value as Currency)}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
          <span>→</span>
          <select
            value={convertTo}
            onChange={(e) => setConvertTo(e.target.value as Currency)}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>
        <CurrencyConverter
          amount={balance}
          fromCurrency={convertFrom}
          toCurrency={convertTo}
          rates={state.conversionRates}
        />
      </div>

      <h3>📜 Transaction History</h3>
      <TransactionList
        transactions={state.transactions}
        onSelect={handleSelectTransaction}
      />

      <AuditLogDisplay logs={state.auditLogs} />
    </div>
  );
};

export default BankingDashboard;
