import { createServerFn } from "@tanstack/react-start";
import { contactFormSchema } from "@/lib/contact-schema";

const OWNER_EMAIL = "hello@grechq.com";

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input) => contactFormSchema.parse(input))
  .handler(async ({ data }) => {
    const supabaseUrl = process.env["SUPABASE_URL"];
    const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];

    if (!supabaseUrl || !publishableKey) {
      throw new Error("Contact form is temporarily unavailable.");
    }

    const submissionId = crypto.randomUUID();
    const headers = new Headers({
      apikey: publishableKey,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    });

    if (!publishableKey.startsWith("sb_")) {
      headers.set("Authorization", `Bearer ${publishableKey}`);
    }

    const storageResponse = await fetch(new URL("/rest/v1/contact_submissions", supabaseUrl), {
      method: "POST",
      headers,
      body: JSON.stringify({ id: submissionId, ...data }),
    });

    if (!storageResponse.ok) {
      console.error(`Contact submission storage failed [${storageResponse.status}]`);
      throw new Error("We couldn't save your message. Please try again.");
    }

    const mailtrapToken = process.env["MAILTRAP_API_TOKEN"];
    if (!mailtrapToken) {
      console.error("Mailtrap notification is not configured.");
      return { success: true, emailSent: false };
    }

    let emailSent = false;

    try {
      const emailResponse = await fetch("https://send.api.mailtrap.io/api/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${mailtrapToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: { email: OWNER_EMAIL, name: "G.R.E.C. Website" },
          to: [{ email: OWNER_EMAIL }],
          subject: `Website contact: ${data.subject}`,
          text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
        }),
      });

      if (emailResponse.ok) {
        const result = (await emailResponse.json()) as { success?: unknown };
        emailSent = result.success === true;
      } else {
        console.error(`Mailtrap notification failed [${emailResponse.status}]`);
      }
    } catch {
      console.error("Mailtrap notification could not be reached.");
    }

    return { success: true, emailSent };
  });