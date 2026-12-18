# Coolie · Attendance and payroll

I built Coolie for my father to track daily workers’ attendance and advances. The Telugu interface takes him from marking a shift to reviewing each worker’s monthly pay without re-entering the same figures in a spreadsheet.

**Android** · Java · WebView · JavaScript · localStorage · SheetJS

[Payroll calculation and tests](./payroll-example.js) · [Worked example](#worked-example)

## Inside the app

| **Daily attendance** | **Worker records** | **Monthly payroll** |
|:---:|:---:|:---:|
| <a href="./coolie-attendance.webp"><img src="./coolie-attendance.webp" width="235" alt="Full, half, absent and unmarked attendance options"></a> | <a href="./coolie-workers.webp"><img src="./coolie-workers.webp" width="235" alt="Crew sizes, rates and balances"></a> | <a href="./coolie-monthly.webp"><img src="./coolie-monthly.webp" width="235" alt="December overview and export controls"></a> |

| **Attendance PDF** | **Payslip PDF** | **Settings** |
|:---:|:---:|:---:|
| <a href="./coolie-register.webp"><img src="./coolie-register.webp" width="235" alt="Android print preview of the attendance register"></a> | <a href="./coolie-payslips.webp"><img src="./coolie-payslips.webp" width="235" alt="Individual wage cards in the Android print preview"></a> | <a href="./coolie-settings.webp"><img src="./coolie-settings.webp" width="235" alt="JSON backup, restore, sound and haptic controls"></a> |

Select any screenshot to enlarge it. The two PDF screens show Android print previews.

## From a shift to a payslip

1. **Register a worker or crew.** Set the daily rate and default crew size.
2. **Mark attendance.** Record a full day, half day or absence. An unmarked day remains distinct from an absence. Adjust the crew size if the number of people changes.
3. **Settle wages.** Subtract advances and any prior balance from gross wages. Review the attendance register, save individual pay summaries through Android’s PDF print option or export to Excel.

The app stores records in localStorage and offers JSON backup and restore. The Android WebView connects the JavaScript interface to native printing and sharing.

## How it works

```mermaid
flowchart TD
    A["Attendance and daily crew size"] --> B["Person-days"]
    B --> C["Gross wages"]
    D["Advances and prior balance"] --> E["Net pay"]
    C --> E
    E --> F["Printable statements and spreadsheet"]
```

### Worked example

A crew of two works a full day. Three people work the following half day. At ₹600 per person-day, that is (2 + 1.5) × ₹600 = ₹2,100. A ₹400 advance and ₹100 carried balance bring net pay to **₹1,600**.

The daily crew size takes precedence over the default. An absence contributes no wages. A negative balance remains visible when deductions exceed earnings.

### Run the calculation sample

With Node.js installed, run `node payroll-example.js`. The file contains the recovered calculation and a small test harness using fictional records. It requires no packages or personal data.

The eight checks cover person-days, gross wages, deductions, net pay, absence count, attendance percentage, a month with no records and a negative balance.

## Repository scope

The JavaScript file contains the calculation recovered from the app and new tests using fictional data. The complete Android project, APK and data backups are excluded.

[Sri Vinay Menni](https://github.com/mennisrivinay-gif) · [Portfolio](https://mennisrivinay-gif.github.io/portfolio/) · [LinkedIn](https://www.linkedin.com/in/menni-sri-vinay-95a76a35a/)
