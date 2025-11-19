const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (Optional - if you want to save data)
// mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/maersk-analyzer')
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.log(err));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', message: 'Maersk Analyzer API' });
});

// API to get PDF content
app.get('/api/pdf-content', (req, res) => {
  const pdfContent = {
    page: 15,
    title: "Condensed income statement",
    content: `Q2 2025    Q2 2024    6M 2025    6M 2024    12M 2024

Revenue                                          13,130     12,771     26,451     25,126     55,482

Profit before depreciation, amortisation 
and impairment losses, etc. (EBITDA)              2,298      2,144      5,008      3,734     12,128

Depreciation, amortisation and 
impairment losses, net                            1,651      1,481      3,271      2,999      6,220

Gain on sale of non-current assets, 
etc., net                                            25        208         80        215        222

Share of profit in joint ventures and 
associated companies                               173         92        281        190        369

Profit before financial items (EBIT)               845        963      2,098      1,140      6,499

Financial items, net                              -111         13         66        164        317

Profit before tax                                  734        976      2,164      1,304      6,816

Tax                                                 95        143        318        263        584

Profit for the period                              639        833      1,846      1,041      6,232`
  };
  res.json(pdfContent);
});

// API to get analysis data
app.get('/api/analysis', (req, res) => {
  const analysis = {
    text: `Analysis

No extraordinary or one-off items affecting EBITDA were reported in Maersk's Q2 2025 results. The report explicitly notes that EBITDA improvements stemmed from operational performance—including volume growth, cost control, and margin improvement across Ocean, Logistics & Services, and Terminals segments [1][2]. 

Gains or losses from asset sales, which could qualify as extraordinary items, are shown separately under EBIT and not included in EBITDA. The gain on sale of non-current assets was USD 25 m in Q2 2025, significantly lower than USD 208 m in Q2 2024, but these affect EBIT, not EBITDA [3]. 

Hence, Q2 2025 EBITDA reflects core operating activities without one-off extraordinary adjustments.`,
    findings: [
      {
        id: 1,
        page: "Page 3 — Highlights Q2 2025",
        description: "EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed to operational improvements; no mention of extraordinary or one-off items.",
        quote: "Maersk's results continued to improve year-on-year … EBITDA of USD 2.3 bn (USD 2.1 bn) … driven by volume and other revenue growth in Ocean, margin improvements in Logistics & Services and significant top line growth in Terminals."
      },
      {
        id: 2,
        page: "Page 5 — Review Q2 2025",
        description: "EBITDA rise driven by higher revenue and cost control across all segments; no extraordinary gains or losses included.",
        quote: "EBITDA increased to USD 2.3 bn (USD 2.1 bn) … driven by higher revenue and cost management … Ocean's EBITDA … slightly increased by USD 36 m … Logistics & Services contributed significantly with a USD 71 m increase … Terminals' EBITDA increased by USD 50 m."
      },
      {
        id: 3,
        page: "Page 15 — Condensed Income Statement",
        description: "Gain on sale of non-current assets USD 25 m (vs USD 208 m prior year) reported separately below EBITDA; therefore, not part of EBITDA.",
        quote: "Gain on sale of non-current assets, etc., net 25 (208) … Profit before depreciation, amortisation and impairment losses, etc. (EBITDA) 2,298"
      }
    ]
  };
  res.json(analysis);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

2. **Create `backend/.env`:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/maersk-analyzer