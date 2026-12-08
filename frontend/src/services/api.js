
const API_URL = "http://localhost:5000";

export async function sendMessage(message, profile = null) {
  try {
    const response = await fetch(`${API_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message, profile })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to contact Fundora AI");
    }

    return data.reply;

  } catch (error) {
    console.error("Fundora AI API Error:", error);
    throw error;
  }
}


// Fetch funding matches using the startup profile
export async function getFundingMatches(profile) {
  try {
    const response = await fetch(
      `${API_URL}/api/funding/matches`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ profile })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Unable to fetch funding matches"
      );
    }

    return data;

  } catch (error) {
    console.error("Funding Matching API Error:", error);
    throw error;
  }
}
export async function getFundingExplorer() {
  try {
    const response = await fetch(
      `${API_URL}/api/funding/explorer`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Unable to fetch funding opportunities"
      );
    }

    return data;

  } catch (error) {
    console.error("Funding Explorer API Error:", error);
    throw error;
  }
}

export async function adminLogin(email, password) {
  const response = await fetch(`${API_URL}/api/admin/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Admin login failed.");
  }

  return data;
}
