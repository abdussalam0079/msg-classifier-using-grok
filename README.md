# Customer Message Classifier

An AI-powered tool that processes customer messages and produces:
1. **Category** — Complaint, Refund/Return, Sales Inquiry, Delivery Question, Account/Technical Issue, General Query, or Spam
2. **Sentiment** — Positive, Neutral, or Negative
3. **Auto-reply** — A short, professional response ready to send

## Files

```
customer-classifier/
├── index.html      # Main HTML page
├── style.css       # All styles
├── samples.js      # Sample messages loader
├── classifier.js   # Gemini API call + result rendering
└── README.md       # This file
```

## Setup

1. Get a **free Gemini API key** at https://aistudio.google.com/app/apikey
2. Open `classifier.js` and replace `AIzaSyDemoKeyReplaceWithYours` with your key:
   ```js
   const GEMINI_API_KEY = 'AIzaSy...your-key-here';
   ```
3. Open `index.html` directly in a browser — **no server needed**

## How to Use

- Type or paste a customer message, then click **Analyze ↗** or press `Ctrl+Enter`
- Or click any sample message chip to pre-fill the input

## Notes

- Uses `gemini-2.0-flash` model (free tier, no billing required)
- Outputs: category tag, sentiment tag (color-coded), and a ready-to-send auto-reply
