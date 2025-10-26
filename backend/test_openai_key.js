require("dotenv").config({ path: "./config.env" });

const OPENAI_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_KEY) {
  console.error(
    "ERROR: OPENAI_API_KEY is not set in config.env or environment variables."
  );
  process.exit(1);
}

(async () => {
  try {
    console.log(
      "Testing OpenAI API key (masked):",
      `${OPENAI_KEY.slice(0, 8)}...${OPENAI_KEY.slice(-4)}`
    );

    const res = await fetch("https://api.openai.com/v1/models", {
      headers: {
        Authorization: `Bearer ${OPENAI_KEY}`,
        "Content-Type": "application/json",
      },
    });

    const body = await res.json();

    if (res.ok) {
      console.log(
        "SUCCESS: OpenAI key appears valid. Models available:",
        (body.data && body.data.length) || "unknown"
      );
      process.exit(0);
    } else {
      console.error(
        "OpenAI responded with an error:",
        JSON.stringify(body, null, 2)
      );
      process.exit(2);
    }
  } catch (err) {
    console.error("Request failed:", err);
    process.exit(3);
  }
})();
