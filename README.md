# SOLID — Liskov Substitution Principle
### Test 19 — PIS-VIII-22 · Військовий інститут телекомунікацій та інформатизації

Demonstration of the **Liskov Substitution Principle (LSP)** — one of the five SOLID principles — showing an antipattern and a fully refactored solution in TypeScript.

---

## The Principle

> *"Objects of a superclass should be replaceable with objects of a subclass without altering the correctness of the program."*
> — Barbara Liskov, 1987

In practice: **every subtype must honor the full contract of its base type.** If substituting a subclass breaks a caller, LSP is violated.

---

## Quick Start

```bash
npm install

# Run the antipattern (shows crashes & broken contracts)
npm run antipattern

# Run the refactored version (all green)
npm run refactored

# Run both in sequence
npm run demo

# TypeScript type-check only (no execution)
npm run typecheck
```

---

## Project Structure

```
exam/
├── src/
│   └── LSP/
│       ├── antipattern/
│       │   └── index.ts   ← 3 LSP violations with visible failures
│       └── refactored/
│           └── index.ts   ← 4 corrected examples using interfaces
├── .editorconfig
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## Examples Covered

### 1. Rectangle → Square  *(classic)*

| | Antipattern | Refactored |
|---|---|---|
| Design | `Square extends Rectangle` | `Square implements Shape` |
| Problem | `setWidth(4); setHeight(5)` → area is 25, not 20 | Each type owns its own mutation API |
| Fix | Don't inherit — share only `Shape` interface | |

### 2. Bird → Penguin  *(throwing subclass)*

| | Antipattern | Refactored |
|---|---|---|
| Design | `Penguin extends Bird`, overrides `fly()` with `throw` | `Penguin extends Bird`, implements `Swimmable` |
| Problem | Any `makeBirdFly(bird)` call crashes at runtime | `fly()` only accepted where `Flyable` is required |
| Fix | Segregate capabilities: `Flyable`, `Swimmable` | |

### 3. Payment → CryptoPayment  *(broken promise)*

| | Antipattern | Refactored |
|---|---|---|
| Design | `CryptoPayment extends Payment`, `refund()` throws | `CryptoPayment implements Payable` only |
| Problem | Caller expects a return value, gets an exception | `refund()` only callable on `Refundable` types |
| Fix | Split `Payable` / `Refundable` interfaces | |

### 4. Notification system  *(bonus)*

`Notification` (send) vs `SchedulableNotification` (send + schedule).  
SMS can only `send` — it never pretends to support scheduling.

---

## Key Takeaways

| ❌ Antipattern | ✅ Refactored |
|---|---|
| Subclass throws from inherited method | Every subtype returns a valid result |
| Subclass silently mutates unexpected state | Subtype behavior is predictable |
| Deep inheritance forces unrelated methods | Interface segregation maps to real capabilities |
| Caller must guard against subtype exceptions | Type system enforces substitutability at compile time |
