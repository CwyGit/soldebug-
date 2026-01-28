# SolDebug - Setup Guide

## Quick Setup

### 1. Get Groq API Key (FREE!)

Groq provides free, ultra-fast AI inference perfect for SolDebug.

1. Go to [https://console.groq.com](https://console.groq.com)
2. Sign up with your Google or GitHub account
3. Navigate to [API Keys](https://console.groq.com/keys)
4. Click "Create API Key"
5. Copy your key

### 2. Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env.local

# Edit .env.local and add your Groq API key
GROQ_API_KEY=gsk_your_actual_api_key_here
```

### 3. Test It Out

```bash
# Development server should auto-reload
# If not, restart it:
yarn dev
```

Then visit http://localhost:3000 and try analyzing an error!

---

## Why Groq?

- ✅ **Free tier** - No credit card required
- ✅ **Ultra-fast** - Responses in < 1 second
- ✅ **Powerful** - Uses Llama 3.3 70B model
- ✅ **No API limits** on free tier (reasonable usage)

---

## Without API Key?

If you don't configure `GROQ_API_KEY`, SolDebug will fall back to mock responses. This is fine for demo purposes, but you won't get real AI analysis.

---

## Alternative: Use OpenAI

If you prefer OpenAI's GPT-4:

1. Update `src/app/api/analyze/route.ts`
2. Change the API URL and model
3. Set `OPENAI_API_KEY` instead of `GROQ_API_KEY`

---

## Troubleshooting

**Issue**: "Analysis failed"  
**Solution**: Check your API key in `.env.local`

**Issue**: "GROQ_API_KEY not configured"  
**Solution**: Make sure `.env.local` exists and contains your key

**Issue**: Slow responses  
**Solution**: Groq should be fast (<1s). Check your internet connection.

---

Need help? Check the console logs in your browser (F12 → Console)
