# Vercel Deployment Guide

This guide will help you deploy your chatbot backend to Vercel as serverless functions.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **Vercel CLI**: Install globally with `npm install -g vercel`
3. **Git Repository**: Your code should be in a Git repository (GitHub, GitLab, or Bitbucket)

## Step 1: Install Dependencies

First, install the required dependencies:

```bash
npm install
```

## Step 2: Environment Variables

Create a `.env.local` file for local development:

```env
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

## Step 3: Test Locally with Vercel

Test your serverless functions locally:

```bash
npm run vercel:dev
```

This will start a local Vercel development server. Test the endpoints:

- `GET http://localhost:3000/api/health`
- `POST http://localhost:3000/api/chat` (with JSON body: `{"message": "Hello"}`)
- `POST http://localhost:3000/api/clear`
- `GET http://localhost:3000/api/history`

## Step 4: Deploy to Vercel

### Option A: Deploy via CLI

1. **Login to Vercel**:
   ```bash
   vercel login
   ```

2. **Deploy**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? **Your account**
   - Link to existing project? **No** (for first deployment)
   - Project name: **my-chatbot** (or your preferred name)
   - Directory: **./** (current directory)

3. **Set Environment Variables**:
   ```bash
   vercel env add GEMINI_API_KEY
   vercel env add FRONTEND_URL
   vercel env add NODE_ENV
   ```
   
   When prompted, enter the values for each environment variable.

4. **Deploy to Production**:
   ```bash
   npm run vercel:deploy
   ```

### Option B: Deploy via Vercel Dashboard

1. **Connect Repository**:
   - Go to [vercel.com/dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your Git repository

2. **Configure Project**:
   - Framework Preset: **Other**
   - Root Directory: **./** (current directory)
   - Build Command: **npm run build** (optional)
   - Output Directory: **Leave empty**

3. **Set Environment Variables**:
   - Go to Project Settings → Environment Variables
   - Add the following:
     - `GEMINI_API_KEY`: Your Gemini API key
     - `FRONTEND_URL`: Your frontend URL (e.g., `https://yourdomain.com`)
     - `NODE_ENV`: `production`

4. **Deploy**:
   - Click "Deploy"
   - Wait for deployment to complete

## Step 5: Test Deployed API

After deployment, you'll get a URL like `https://your-project.vercel.app`. Test the endpoints:

```bash
# Health check
curl https://your-project.vercel.app/api/health

# Send a message
curl -X POST https://your-project.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, what is MyVoucherSystem?"}'
```

## Step 6: Update Frontend Configuration

Update your React app's API URL to point to the deployed Vercel URL:

```tsx
const chatbotConfig: ChatbotConfig = {
  apiUrl: 'https://your-project.vercel.app', // Your Vercel URL
  position: 'bottom-right',
  // ... other config
};
```

Or set it as an environment variable:

```env
REACT_APP_CHATBOT_API_URL=https://your-project.vercel.app
```

## Project Structure

Your deployed project will have this structure:

```
https://your-project.vercel.app/
├── api/
│   ├── health          → GET /api/health
│   ├── chat            → POST /api/chat
│   ├── clear           → POST /api/clear
│   └── history         → GET /api/history
```

## Important Notes

### Session Management
- Sessions are managed via HTTP cookies
- Each user gets a unique session ID stored in cookies
- Conversation history persists during the function's warm state
- Sessions expire after 24 hours

### CORS Configuration
- The API automatically handles CORS for your frontend domain
- Make sure `FRONTEND_URL` environment variable matches your frontend domain

### Function Limits
- Each function has a 30-second timeout
- Functions may "cold start" if not used frequently
- Global variables persist during function warm state

## Troubleshooting

### Common Issues

1. **"GEMINI_API_KEY not found"**
   - Make sure you've set the environment variable in Vercel
   - Check the variable name is exactly `GEMINI_API_KEY`

2. **CORS errors**
   - Verify `FRONTEND_URL` is set correctly in Vercel
   - Check that your frontend domain matches the environment variable

3. **Function timeout**
   - The chatbot response might be taking too long
   - Check your Gemini API key and internet connection

4. **Session not persisting**
   - Make sure cookies are enabled in your browser
   - Check that your frontend is sending credentials with requests

### Debugging

1. **Check Vercel Function Logs**:
   - Go to your project dashboard
   - Click on "Functions" tab
   - View logs for each function

2. **Test with curl**:
   ```bash
   # Test health endpoint
   curl https://your-project.vercel.app/api/health
   
   # Test chat endpoint
   curl -X POST https://your-project.vercel.app/api/chat \
     -H "Content-Type: application/json" \
     -d '{"message": "test message"}' \
     -c cookies.txt
   ```

3. **Local Development**:
   ```bash
   npm run vercel:dev
   # Test at http://localhost:3000/api/health
   ```

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `GEMINI_API_KEY` | Your Google Gemini API key | `AIza...` |
| `FRONTEND_URL` | Your frontend domain | `https://myapp.com` |
| `NODE_ENV` | Environment mode | `production` |

## Next Steps

1. **Custom Domain**: Set up a custom domain in Vercel dashboard
2. **Monitoring**: Set up monitoring and alerts
3. **Scaling**: Vercel automatically scales based on usage
4. **Analytics**: Use Vercel Analytics to monitor performance

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Discord](https://vercel.com/discord)
- [GitHub Issues](https://github.com/your-repo/issues) (if using GitHub)
