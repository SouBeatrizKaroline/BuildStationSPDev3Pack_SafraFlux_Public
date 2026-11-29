# Allocation example

This example is synthetic and has no quality premium, fees or deductions. It explains a quantity-only allocation; it is not a specification of the quality-premium implementation.

## Inputs

- Fictional receipt: 1,000 USDC.
- Producer A: 60 kg.
- Producer B: 40 kg.
- Total contributed quantity: 100 kg.

## Formula

For this example:

`share = producer quantity / total quantity`

`allocation = receipt amount × share`

| Producer | Calculation | Allocation |
| --- | --- | --- |
| A | 1,000 × 60 / 100 | 600 USDC |
| B | 1,000 × 40 / 100 | 400 USDC |

The allocations sum to the receipt amount: 600 + 400 = 1,000 USDC.

## Limitations

- This example deliberately avoids fractional rounding.
- A real implementation must define precision, rounding and residual handling.
- A zero total quantity cannot be used as a divisor.
- Quality adjustments, fees and deductions need their own explicit rules.
- This fixture contains no wallet addresses, transaction signatures or real producer identifiers.
- An allocation result does not confirm settlement or send money.

Machine-readable inputs and expected results are provided in [allocation-demo.json](../examples/allocation-demo.json).
