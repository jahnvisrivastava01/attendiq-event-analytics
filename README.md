Your README.md looks great, but notice two small formatting glitches from copy-pasting (Use code with caution. appeared inside your markdown, and there is a missing / after github.com in the clone URL).
Here is the cleaned, copy-paste-ready README.md with the chart embed included and all formatting fixed:
markdown
# AttendIQ — Event Drop-Off & Capacity Optimization Engine

An end-to-end data analytics and predictive modeling pipeline built to diagnose attendee no-show drivers across community workshops and recommend safe overbooking thresholds to maximize venue seat utilization.

---

## Business Problem
Free campus and community tech workshops frequently experience **35%–40% RSVP no-show rates**, leaving venues under-utilized when registrations are capped strictly at room capacity. Event organizers need data-backed answers to three questions:
1. **When and why do registrants drop off?** (Early-bird lead time, day of week, free vs. paid tickets)
2. **Which acquisition channels and reminders actually convert?** (WhatsApp, LinkedIn, Instagram, Posters, and 24-hour reminder opens)
3. **How many extra RSVPs can we safely accept** for a 100-seat hall without risking overcrowding?

---

## Tech Stack
* **Data Cleaning & Feature Engineering:** Python (`Pandas`, `NumPy`)
* **Analytical SQL & Window Functions:** `DuckDB` (PostgreSQL-compatible CTEs, `ROW_NUMBER()`, `LAG()`, `DATE_DIFF()`)
* **Visualization:** `Matplotlib`, `Seaborn`
* **Predictive Modeling:** `Scikit-Learn` (`LogisticRegression`)

---

## Project Architecture & Workflow

![AttendIQ Executive Summary](assets/event_summary.png)

```text
event-attendance-audit/
├── assets/
│   └── event_summary.png       # Multi-panel dashboard visual
├── data/
│   ├── events.csv              # 30 community & tech events metadata
│   ├── attendees.csv           # 1,800 registered attendee profiles
│   ├── raw_registrations.csv   # Raw RSVP logs with realistic anomalies
│   └── clean_registrations.csv # Deduplicated & validated registration logs
├── event_analysis.ipynb        # End-to-end ETL, SQL, EDA & ML notebook
└── README.md
Use code with caution.

1. Data Cleaning & Audit Pipeline

• Deduplication: Removed duplicate (event_id, attendee_id) registration entries while preserving the earliest valid signup timestamp.
• Timestamp Integrity: Filtered out corrupted post-event registration timestamps (registered_at > event_date).

2. Core SQL Analysis (DuckDB)

• Registration Lead-Time Decay: Bucketed signups into 0–2 Days, 3–7 Days, 8–14 Days, and 15+ Days before the event to quantify how early-bird RSVPs decay compared to last-minute registrations.
• Channel Attribution & Reminder Lift: Measured actual check-in conversion across acquisition channels and isolated the attendance lift from opening 24-hour event reminders.
• Repeat Attendee Retention: Used ROW_NUMBER() and LAG() window functions to track multi-event return rates and calculate the average days elapsed between repeat visits.

3. Attendance Prediction & Overbooking Simulator

• Trained a Logistic Regression classifier (0.700 ROC-AUC) on registration lead time, reminder open status, ticket tier, weekend schedule, and acquisition channel.
• Key Result: Across a 63.2% average predicted show-up rate, releasing 158 tickets for a 100-seat venue optimizes seat utilization (~95% target fill) while maintaining a safety buffer against room overflow.

Key Recommendations for Event Organizers

1. Implement Dynamic Overbooking Buffers: Release ~150–160 tickets per 100 seats for free weekday/weekend sessions rather than capping RSVPs at 1:1 capacity.
2. Automate 24-Hour Reminder Nudges: Prioritize multi-channel reminders (WhatsApp + Email) 24 hours prior to kickoff, as reminder opens strongly correlate with physical check-ins.
3. Double Down on High-Intent Channels & Late-Window Promo: Push final registration bursts 48–72 hours before the event, where conversion-to-attendance rates peak.

How to Run Locally

bash
git clone https://github.com
cd event-attendance-audit
pip install pandas numpy scikit-learn matplotlib seaborn duckdb jupyter
jupyter notebook event_analysis.ipynb
Use code with caution.

Made by Jahnvi Srivastava


