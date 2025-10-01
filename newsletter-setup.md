# Running the Newsletter System

## Development Setup

### 1. Start the Mock API Server (Terminal 1)
```bash
npm run mock-api
```

### 2. Start the Frontend (Terminal 2)
```bash
npm run dev
```

The API will be available at `http://localhost:3001` and the frontend will proxy `/api/*` requests to it.

## How It Works

1. User enters email in the newsletter form
2. Frontend sends POST request to `/api/newsletter`
3. Mock server logs email details to console
4. Simulates sending email to `support@virtualconnekt.com.ng`
5. Simulates sending confirmation email to user
6. Returns success response to frontend

## Production Implementation

Replace the mock server with a real backend service that:
- Uses a proper email service (SendGrid, Mailgun, etc.)
- Stores emails in a database
- Sends real confirmation emails
- Handles error cases properly

See `api-example.md` for detailed backend implementation examples.