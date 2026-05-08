# Financial Model: Park City Dirt Bike Academy & Track

This model is built for investor conversation, not tax filing. It is intentionally explicit about assumptions because the final answer depends on parcel economics, insurance quotes, dealer pricing, water access, and entitlement conditions.

## Model Architecture

The business has three economic engines:

1. **Instruction + rentals** - premium, high-touch, high-margin, creates new riders.
2. **Motocross track access + memberships** - recurring utilization, lower variable cost, stronger local retention around real jumps, berms, tabletops, and rhythm sections.
3. **Camps + group events** - high-ticket scheduled demand, especially useful on weekdays and shoulder seasons.

The financial risk is mostly fixed-cost absorption. Once land, insurance, staff, equipment, jump maintenance, watering, grooming, and safety controls are committed, the business must drive enough rider-hours and high-ticket sessions to cover them.

## Core Assumptions

| Assumption | Conservative | Base | Upside |
|---|---:|---:|---:|
| Operating days/year | 150 | 204 | 230 |
| Average open hours/day | 6 | 7 | 8 |
| Paid participant capacity/day | 28 | 42 | 58 |
| Revenue utilization | 30% | 47% | 62% |
| Average realized revenue per paid participant/session | $170 | $197 | $215 |
| Membership count | 80 | 150 | 260 |
| Group events/year | 24 | 56 | 90 |
| Pricing posture | Discounted ramp | Premium but realistic | Strong brand + high groups |

## Startup Capital Scenarios

| Category | Lean leased site | Standard launch | Flagship land purchase |
|---|---:|---:|---:|
| Land deposit/leasehold/option | $90,000 | $180,000 | $1,800,000 |
| Entitlement, legal, studies, design | $145,000 | $210,000 | $420,000 |
| Motocross track construction, jumps, drainage, dust control | $520,000 | $950,000 | $1,800,000 |
| Parking, fencing, access, lighting | $210,000 | $360,000 | $700,000 |
| Structures/restrooms/check-in/shop | $185,000 | $430,000 | $950,000 |
| Fleet, PPE, tools, spares | $205,000 | $235,000 | $420,000 |
| Maintenance equipment | $190,000 | $325,000 | $750,000 |
| Software, brand, website, launch marketing | $85,000 | $155,000 | $300,000 |
| Opening payroll/training/pre-sales | $80,000 | $120,000 | $220,000 |
| Working capital reserve | $220,000 | $350,000 | $750,000 |
| **Total pre-opening budget** | **$1,930,000** | **$3,315,000** | **$8,110,000** |

```mermaid
xychart-beta
    title "Pre-opening Capital by Scenario"
    x-axis ["Lean","Standard","Flagship"]
    y-axis "$M" 0 --> 8
    bar [1.93,3.32,8.11]
```

## Fleet Budget

| Bike tier | Units | Estimated unit cost | Subtotal |
|---|---:|---:|---:|
| Youth 110cc class | 4 | $2,799 | $11,196 |
| Beginner 125cc class | 6 | $3,599 | $21,594 |
| Big wheel 125cc class | 4 | $3,999 | $15,996 |
| Adult trail 230cc class | 6 | $5,800 | $34,800 |
| Coach/demo/backup bikes | 2 | $6,500 | $13,000 |
| Bike MSRP subtotal | 22 |  | $96,586 |
| Freight/setup/tax/spares reserve |  | 25% | $24,147 |
| PPE pool |  |  | $50,800 |
| Tools, stands, parts inventory |  |  | $31,000 |
| Opening tire/chain/brake reserve |  |  | $18,000 |
| **Fleet/PPE/shop opening budget** |  |  | **$220,533** |

## Pricing

| Product | Launch price | Base price target | Upside price target |
|---|---:|---:|---:|
| Intro lesson + rental | $229 | $249 | $279 |
| Youth intro lesson | $179 | $199 | $229 |
| Rental practice block | $169 | $189 | $219 |
| Own-bike track pass | $35 | $45 | $65 |
| Private coaching | $150/hr | $175/hr | $225/hr |
| Annual membership | $1,000 | $1,250 | $1,600 |
| Two-day camp | $495 | $595 | $795 |
| Group event average | $2,500 | $3,200 | $5,000 |

## Base Case Revenue Build

| Product line | Unit driver | Units | Price | Revenue |
|---|---|---:|---:|---:|
| Intro lesson + rental | Participants | 2,400 | $249 | $597,600 |
| Rental practice block | Sessions | 900 | $189 | $170,100 |
| Own-bike track pass | Passes | 3,900 | $45 | $175,500 |
| Annual memberships | Members | 150 | $1,250 | $187,500 |
| Private coaching | Hours | 720 | $175 | $126,000 |
| Camps | Seats | 288 | $595 | $171,360 |
| Corporate/group events | Events | 56 | $3,200 | $179,200 |
| Merchandise/photo/ancillary | Blended |  |  | $80,000 |
| **Total** |  |  |  | **$1,687,260** |

```mermaid
pie title "Base Revenue by Product"
    "Intro lessons + rentals" : 597600
    "Rental practice" : 170100
    "Track passes" : 175500
    "Memberships" : 187500
    "Private coaching" : 126000
    "Camps" : 171360
    "Groups" : 179200
    "Ancillary" : 80000
```

## Variable Cost Model

| Variable cost | Formula | Annual cost |
|---|---:|---:|
| Rental bike fuel/parts/tires | 3,300 rental sessions x $22 | $72,600 |
| PPE cleaning/replacement | 3,300 rental/lesson sessions x $12 | $39,600 |
| Payment processing | 3% revenue | $50,618 |
| Merchandise/photo COGS | 40% ancillary | $32,000 |
| **Total variable costs** |  | **$194,818** |
| **Contribution profit** | Revenue - variable costs | **$1,492,442** |
| **Contribution margin** | Contribution / revenue | **88.5%** |

## Fixed Operating Expenses

| Fixed cost | Monthly average | Annual |
|---|---:|---:|
| Payroll, taxes, seasonal staff, contractor coaches | $46,250 | $555,000 |
| Insurance and risk management | $15,000 | $180,000 |
| Land lease/debt service allowance | $18,000 | $216,000 |
| Equipment maintenance, fuel, water, jump grooming, dust control | $15,833 | $190,000 |
| Marketing, partnerships, content | $10,000 | $120,000 |
| Utilities, internet, software, booking, phones | $5,000 | $60,000 |
| Legal, accounting, admin, permits | $5,833 | $70,000 |
| Property/security/waste/restrooms | $2,917 | $35,000 |
| **Total fixed operating expenses** | **$118,833** | **$1,426,000** |

## Break-even

| Metric | Value |
|---|---:|
| Annual fixed operating expenses | $1,426,000 |
| Contribution margin | 88.5% |
| Annual revenue break-even | $1,611,000 |
| Monthly revenue break-even | $134,250 |
| Base annual revenue | $1,687,260 |
| Base annual cushion over break-even | $76,260 |

```mermaid
xychart-beta
    title "Revenue Break-even"
    x-axis ["Conservative","Break-even","Base","Upside"]
    y-axis "$K" 0 --> 2600
    bar [1180,1611,1687,2380]
```

## Three-Year Projection

| Metric | Conservative Y1 | Base Y1 | Base Y2 | Base Y3 | Upside Y3 |
|---|---:|---:|---:|---:|---:|
| Revenue | $1,180,000 | $1,687,260 | $1,990,967 | $2,289,612 | $2,850,000 |
| Variable costs | $153,400 | $194,818 | $237,500 | $279,900 | $365,000 |
| Contribution profit | $1,026,600 | $1,492,442 | $1,753,467 | $2,009,712 | $2,485,000 |
| Fixed operating expenses | $1,305,000 | $1,426,000 | $1,540,080 | $1,647,886 | $1,890,000 |
| EBITDA | -$278,400 | $66,442 | $213,387 | $361,826 | $595,000 |
| EBITDA margin | -23.6% | 3.9% | 10.7% | 15.8% | 20.9% |

```mermaid
xychart-beta
    title "EBITDA Ramp"
    x-axis ["Cons Y1","Base Y1","Base Y2","Base Y3","Upside Y3"]
    y-axis "$K EBITDA" -300 --> 700
    bar [-278,66,213,362,595]
```

## Unit Economics

| Product | Revenue | Variable cost | Contribution | Contribution margin |
|---|---:|---:|---:|---:|
| Intro lesson + rental | $249 | $34 | $215 | 86% |
| Rental practice block | $189 | $34 | $155 | 82% |
| Own-bike track pass | $45 | $5 | $40 | 89% |
| Private coaching | $175 | $20 | $155 | 89% |
| Camp seat | $595 | $85 | $510 | 86% |
| Group event average | $3,200 | $420 | $2,780 | 87% |

## Sensitivity Analysis

### EBITDA sensitivity to revenue utilization

| Scenario | Revenue | EBITDA | Comment |
|---|---:|---:|---|
| 70% of base revenue | $1,181,082 | -$380,743 | Not viable without cost cuts or more working capital. |
| 85% of base revenue | $1,434,171 | -$156,768 | Close but still negative. |
| 100% base revenue | $1,687,260 | $66,442 | Thin but investable if growth path is credible. |
| 115% of base revenue | $1,940,349 | $289,652 | Healthy small facility. |
| 135% of base revenue | $2,277,801 | $587,264 | Strong facility, likely requires group/events/memberships. |

### EBITDA sensitivity to insurance + land cost

| Annual insurance + land cost | EBITDA at base revenue |
|---|---:|
| $300,000 | $162,442 |
| $396,000 base | $66,442 |
| $500,000 | -$37,558 |
| $600,000 | -$137,558 |

This is why the land and insurance search should happen before over-investing in track construction. A bad parcel or insurance quote can erase the business.

## Funding Recommendation

Raise enough to survive entitlement friction and launch with a credible facility, not just enough to buy bikes.

| Raise size | What it enables | Risk |
|---|---|---|
| $750K-$1.2M | Planning, site control, small range, limited fleet | Too small for full track; may look undercapitalized. |
| $1.75M-$2.25M | Lean leased-site launch | Works only if parcel has infrastructure and low entitlement cost. |
| $3.3M-$3.7M | Standard launch with working capital | Recommended target for a real motocross track with jumps. |
| $5M+ | Larger facility or partial land purchase | Only justified after parcel certainty. |

## Metrics To Track After Launch

| Metric | Target |
|---|---:|
| Intro lesson fill rate | 70%+ in peak months |
| Rental fleet uptime | 92%+ |
| Repeat booking rate | 25%+ within 90 days |
| Lesson-to-membership conversion | 5%-10% |
| Camp fill rate | 75%+ |
| Group event gross margin | 80%+ |
| Incident rate | Track by 1,000 rider-hours |
| Revenue per operating day | $8,250+ base |
| Marketing CAC payback | First booking for lessons, 2 bookings for rentals |

## Data Caveats

- The model does not include depreciation, taxes, interest, or owner distributions.
- It assumes the facility can legally operate for 204 days/year.
- It assumes land lease/debt service can be held near $216K/year in the base case.
- It assumes insurance can be obtained near $180K/year with acceptable exclusions.
- It assumes rental operations are allowed and insurable under the final site plan.
- It assumes paid utilization grows through memberships, groups, camps, and repeat lessons.
