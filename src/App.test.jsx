import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import App from "./App";

describe("DevInsights SaaS Dashboard App", () => {
  it("renders the sidebar logo text successfully", () => {
    render(<App />);
    const logoElement = screen.getByText("DevInsights");
    expect(logoElement).toBeDefined();
  });

  it("starts on the Operations Overview tab by default", () => {
    render(<App />);
    const headerElement = screen.getByText("Operations Overview");
    expect(headerElement).toBeDefined();
    
    // Check that KPI cards are visible
    expect(screen.getByText("Monthly Recurrent Revenue")).toBeDefined();
    expect(screen.getByText("API Response Latency")).toBeDefined();
  });

  it("switches view when API Keys sidebar tab is clicked", () => {
    render(<App />);
    
    // Click on the API Keys tab
    const apiKeysTabButton = screen.getByRole("button", { name: /api keys/i });
    fireEvent.click(apiKeysTabButton);
    
    // Header should change
    expect(screen.getByText("API Key Management")).toBeDefined();
    expect(screen.getByPlaceholderText(/e.g. Production Frontend App/i)).toBeDefined();
  });

  it("switches view when Billing & Plans sidebar tab is clicked", () => {
    render(<App />);
    
    // Click on the Billing tab
    const billingTabButton = screen.getByRole("button", { name: /billing/i });
    fireEvent.click(billingTabButton);
    
    // Header should change
    expect(screen.getByText("Subscription & Invoicing")).toBeDefined();
    expect(screen.getByText("Developer Pro Plan")).toBeDefined();
    
    // Check pricing cards exist
    expect(screen.getByText("Starter")).toBeDefined();
    expect(screen.getByText("Enterprise")).toBeDefined();
  });
});
