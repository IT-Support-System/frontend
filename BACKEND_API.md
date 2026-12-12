# Backend API contract

The frontend sends JSON `POST` requests to the configured API base URL. Set
`VITE_API_BASE_URL` to the backend URL including any API prefix, for example
`http://localhost:3000/api`. The frontend appends `/auth/login` and
`/auth/forgot-password`.

If `VITE_API_BASE_URL` is unset, requests use the current origin
(`/auth/login` and `/auth/forgot-password`).

## Login

`POST /auth/login`

Request:

```json
{
  "email": "person@example.com",
  "password": "user-entered-password"
}
```

The current frontend also validates passwords as 8–15 characters before
submitting; align the backend's login policy with this existing UI rule.

Successful response: `200 OK`, JSON body (a user object is useful to the
frontend, but is not currently consumed):

```json
{
  "user": {
    "id": "user-id",
    "email": "person@example.com"
  }
}
```

The backend should set the authenticated session in an `HttpOnly`, `Secure`
cookie; the frontend sends requests with credentials enabled and does not read
or persist authentication secrets in JavaScript. Invalid credentials should
return `401` with a JSON body such as
`{"message":"Invalid email or password."}`.

## Forgot password

`POST /auth/forgot-password`

Request:

```json
{
  "email": "person@example.com"
}
```

Successful response: `200 OK` with a generic JSON message, for example:

```json
{
  "message": "If an account exists with this email, password reset instructions will be sent."
}
```

Return the same success response whether or not the email belongs to an
account, to avoid disclosing registered email addresses. The frontend displays
a generic confirmation and does not expose the backend response message.

## Errors and deployment

For failed requests, return a non-2xx status and a JSON object with a safe,
user-displayable `message`, for example
`{"message":"Invalid email or password."}`. The frontend also accepts an
`error` string. Avoid returning stack traces or sensitive details.

For local development, copy `.env.example` to `.env.local`, set the backend
URL, and restart Vite. `.env.local` is ignored by Git. For Vercel, add
`VITE_API_BASE_URL` under **Project Settings → Environment Variables** for the
needed deployment environments, then redeploy; Vite embeds this public URL at
build time. Do not put credentials, private keys, or other secrets in `VITE_*`
variables.

The backend must allow the local frontend origin and the deployed Vercel origin
in its CORS policy. Because requests include cookies, it must allow credentials
and specify explicit allowed origins rather than `*`. It should handle the
`OPTIONS` preflight and allow the `POST` method and `Accept` and
`Content-Type` headers. For cross-site cookies, configure `SameSite=None;
Secure`; browser third-party-cookie restrictions may still apply, so a
same-site frontend/backend domain is preferable.
