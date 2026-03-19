/**
 * Case Study: TypeScript Fundamentals
 * Lesson: Dependency Injection in TypeScript
 * Description: Demonstrates Dependency Injection (DI) using interfaces
 * and constructor injection for a payment processing system.
 */

/* ---------- DEPENDENCY CONTRACT ---------- */
// Interface defines what a payment gateway must do
interface PaymentGateway {
  processPayment(transactionAmount: number): Promise<boolean>;
}

/* ---------- CONCRETE IMPLEMENTATIONS ---------- */
// Google Pay UPI gateway
class GooglePayGateway implements PaymentGateway {
  async processPayment(transactionAmount: number): Promise<boolean> {
    console.log(`Processing ₹${transactionAmount} via Google Pay UPI...`);
    return true;
  }
}

// PhonePe UPI gateway
class PhonePeGateway implements PaymentGateway {
  async processPayment(transactionAmount: number): Promise<boolean> {
    console.log(`Processing ₹${transactionAmount} via PhonePe UPI...`);
    return true;
  }
}

// Bank transfer gateway
class BankTransferGateway implements PaymentGateway {
  async processPayment(transactionAmount: number): Promise<boolean> {
    console.log(
      `Processing ₹${transactionAmount} via Bank Transfer (NEFT/RTGS)...`,
    );
    return true;
  }
}

/* ---------- PAYMENT PROCESSOR ---------- */
// Business logic depends on abstraction, not concrete class
class PaymentProcessor {
  constructor(private selectedPaymentGateway: PaymentGateway) {}

  async processTransaction(paymentAmount: number): Promise<void> {
    const transactionResult =
      await this.selectedPaymentGateway.processPayment(paymentAmount);
    console.log(
      transactionResult
        ? `✓ Transaction of ₹${paymentAmount} completed successfully`
        : `✗ Transaction failed`,
    );
  }
}

/* ---------- MOCK FOR TESTING ---------- */
// Mock gateway for testing failure cases
class MockPaymentFailureGateway implements PaymentGateway {
  async processPayment(transactionAmount: number): Promise<boolean> {
    console.log(
      `[TEST MODE] Simulating payment failure for ₹${transactionAmount}`,
    );
    return false;
  }
}

/* ---------- EXECUTION ---------- */
(async () => {
  console.log("=== Payment Gateway Dependency Injection Demo ===\n");

  // Google Pay transaction
  console.log("--- Transaction 1: Google Pay ---");
  const googlePayTransactionProcessor = new PaymentProcessor(
    new GooglePayGateway(),
  );
  await googlePayTransactionProcessor.processTransaction(1000);

  // Phone Pe transaction
  console.log("\n--- Transaction 2: PhonePe ---");
  const phonePeTransactionProcessor = new PaymentProcessor(
    new PhonePeGateway(),
  );
  await phonePeTransactionProcessor.processTransaction(2000);

  // Bank transfer transaction
  console.log("\n--- Transaction 3: Bank Transfer ---");
  const bankTransferProcessor = new PaymentProcessor(new BankTransferGateway());
  await bankTransferProcessor.processTransaction(500);

  // Test failure scenario
  console.log("\n--- Transaction 4: Test Failure Case ---");
  const testFailureProcessor = new PaymentProcessor(
    new MockPaymentFailureGateway(),
  );
  await testFailureProcessor.processTransaction(300);
})();
