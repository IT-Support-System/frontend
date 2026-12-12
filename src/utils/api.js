const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

async function postJson(path, payload) {
  let response;

  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Unable to reach the backend. Check the API URL, server availability, and CORS configuration."
    );
  }

  const responseText = await response.text();
  let responseData = null;

  if (responseText) {
    try {
      responseData = JSON.parse(responseText);
    } catch {
      if (response.ok) {
        throw new Error("The backend returned an invalid JSON response.");
      }
    }
  }

  if (!response.ok) {
    const responseMessage =
      responseData && typeof responseData === "object"
        ? [responseData.message, responseData.error].find(
            (value) => typeof value === "string" && value.trim()
          )
        : null;

    throw new Error(
      responseMessage || `The request failed with status ${response.status}.`
    );
  }

  return responseData;
}

export function login(credentials) {
  return postJson("/auth/login", credentials);
}

export function requestPasswordReset(email) {
  return postJson("/auth/forgot-password", { email });
}
