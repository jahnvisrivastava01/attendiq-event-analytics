# AttendIQ — Event Drop-Off & Capacity Optimization Engine

An end-to-end data analytics and predictive modeling pipeline built to diagnose attendee no-show drivers across community workshops and recommend safe overbooking thresholds to maximize venue seat utilization.

---

## Business Problem

Free campus and community tech workshops frequently experience **35%–40% RSVP no-show rates**, leaving venues under-utilized when registrations are capped strictly at room capacity.

Event organizers need data-backed answers to three questions:

1. **When and why do registrants drop off?**  
   Analyze early-bird lead time, day of the week, and free vs. paid tickets.

2. **Which acquisition channels and reminders actually convert?**  
   Evaluate WhatsApp, LinkedIn, Instagram, Posters, and 24-hour reminder opens.

3. **How many extra RSVPs can we safely accept?**  
   Calculate optimal overbooking thresholds for a 100-seat venue without risking overcrowding.

---

## Tech Stack

| Component | Technologies |
|---|---|
| Data Cleaning & Feature Engineering | Python, Pandas, NumPy |
| Analytical SQL & Window Functions | DuckDB |
| Data Visualization | Matplotlib, Seaborn |
| Predictive Modeling | Scikit-Learn, Logistic Regression |

---

## Project Architecture & Workflow

![AttendIQ Executive Summary](assets/event_summary.png)

### Project Structure

```text
event-attendance-audit/
│
├── assets/
│   └── event_summary.png
│
├── data/
│   ├── events.csv
│   ├── attendees.csv
│   ├── raw_registrations.csv
│   └── clean_registrations.csv
│
├── event_analysis.ipynb
└── README.md
```

---

## 1. Data Cleaning & Audit Pipeline

- **Deduplication:** Removed duplicate `(event_id, attendee_id)` registration entries while preserving the earliest valid signup timestamp.
- **Timestamp Integrity:** Filtered out corrupted post-event registration timestamps (`registered_at > event_date`).
- **Data Validation:** Created a clean registration dataset for downstream analytics and predictive modeling.

## 2. Core SQL Analysis (DuckDB)

- **Registration Lead-Time Decay:** Bucketed signups into 0–2 Days, 3–7 Days, 8–14 Days, and 15+ Days before the event to quantify early-bird RSVP decay compared to last-minute registrations.
- **Channel Attribution & Reminder Lift:** Measured actual check-in conversion across acquisition channels and isolated the attendance lift associated with opening 24-hour event reminders.
- **Repeat Attendee Retention:** Used `ROW_NUMBER()` and `LAG()` window functions to track multi-event return rates and calculate average days elapsed between repeat visits.

## 3. Attendance Prediction & Overbooking Simulator

- **Predictive Model:** Trained a Logistic Regression classifier achieving **0.700 ROC-AUC**.
- **Features:** Registration lead time, reminder open status, ticket tier, weekend schedule, and acquisition channel.
- **Capacity Simulation:** Evaluated different RSVP limits using an average predicted show-up rate of **63.2%**.

### Key Result

For a 100-seat venue, releasing approximately **158 tickets** is projected to achieve around **95% seat utilization**, while maintaining a safety buffer against overcrowding.

---

## Key Recommendations for Event Organizers

1. **Implement Dynamic Overbooking Buffers:** Consider releasing approximately 150–160 tickets per 100 seats for free weekday and weekend sessions instead of strictly capping registrations at venue capacity.

2. **Automate 24-Hour Reminder Nudges:** Prioritize multi-channel reminders through WhatsApp and Email 24 hours before the event, as reminder opens strongly correlate with physical check-ins.

3. **Double Down on High-Intent Channels & Late-Window Promotions:** Focus promotional efforts on the final 48–72 hours before an event, where conversion-to-attendance rates peak.

---

## How to Run Locally

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd event-attendance-audit
```

### 2. Install Dependencies

```bash
pip install pandas numpy scikit-learn matplotlib seaborn duckdb jupyter
```

### 3. Launch Jupyter Notebook

```bash
jupyter notebook event_analysis.ipynb
```

---

## Author

**Jahnvi Srivastava**

