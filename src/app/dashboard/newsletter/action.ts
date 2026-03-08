"use server";
import { Resend } from "resend"; // Resend SDK for sending emails
import NewsletterEmail from "@/components/SendEmail"; // Your React email component
import { sanitizeEmailHtml } from "@/lib/sanatizeHtml"; // Sanitizes Tiptap HTML
import { db } from "@/db/connect"; // Database connection (Prisma/DB)

// Initialize Resend client with your API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

// Base URL of your website, used for unsubscribe links and other links in emails
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL;

// Utility function to pause execution for a given number of milliseconds
// Used to throttle batches to avoid spam filters or domain issues
function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Sends a newsletter to all subscribers
 *
 * @param subject     The email subject line
 * @param tiptapHtml  The HTML content created via Tiptap editor
 * @param testmail    Optional: if true, sends only to a test email for testing purposes
 */
export async function sendNewsletter({
  subject,
  tiptapHtml,
  testmail,
}: {
  subject: string;
  tiptapHtml: string;
  testmail: "email" | "subscribers";
}) {
  try {
    // 1️⃣ Fetch subscribers
    // - If testmail is true, we only send to a single test email
    // - Otherwise, fetch all subscribers from the database
    let subscribers =
      testmail === "email"
        ? [{ id: "test-id", email: "uzoechijerry@gmail.com" }]
        : await db.subscriber.findMany({ select: { id: true, email: true } });

    // 2️⃣ Sanitize the HTML content
    // This ensures no malicious scripts or unsafe HTML from the Tiptap editor
    const cleanHtml = sanitizeEmailHtml(tiptapHtml);

    // 3️⃣ Define batch size and wait time
    // - BATCH_SIZE: number of emails sent at once
    // - WAIT_MS: time in milliseconds to wait between batches
    // These prevent sending too many emails too quickly, protecting domain reputation
    const BATCH_SIZE = 20;
    const WAIT_MS = 20000; // 20 seconds
    let totalSent = 0; // Counter for total emails sent

    // 4️⃣ Loop through subscribers in batches
    for (let i = 0; i < subscribers.length; i += BATCH_SIZE) {
      // Slice out the current batch of subscribers
      const batch = subscribers.slice(i, i + BATCH_SIZE);

      // 5️⃣ Send each email individually in the batch
      // Individual emails are required to have unique unsubscribe links
      for (const subscriber of batch) {
        // 5a️⃣ Create the unsubscribe link using subscriber ID
        // - This points to your API endpoint that will delete/unsubscribe the subscriber
        const unsubscribeUrl = `${BASE_URL}/api/newsletter/unsubscribe?subscriberId=${subscriber.id}`;
        const verifyUrl = `${BASE_URL}/api/newsletter/verify?subscriberId=${subscriber.id}`;

        // 5b️⃣ Use Resend's `react` prop to send the React Email component directly
        // - Resend will internally render the component into HTML
        // - No need to call `render()` manually
        await resend.emails.send({
          from: "Acme <onboarding@resend.dev>", // Sender email
          to: subscriber.email, // Recipient email
          subject, // Email subject
          react: NewsletterEmail({
            subject,
            verifyUrl, // Pass the subject to the email template
            contentHtml: cleanHtml, // Pass sanitized HTML content
            unsubscribeUrl, // Unique unsubscribe link
            // Base URL for links/images in the email
          }),
        });

        // Increment total sent counter
        totalSent++;
      }

      // 6️⃣ Wait between batches if there are more subscribers to send
      // - Prevents sending too quickly and hitting spam or provider limits
      if (i + BATCH_SIZE < subscribers.length) {
        console.log(
          `Sent batch ${i / BATCH_SIZE + 1}, waiting ${WAIT_MS / 1000}s...`,
        );
        await sleep(WAIT_MS);
      }
    }

    console.log("i dun reach her oo ");

    // 7️⃣ Return summary of sending
    // - Useful for logging or confirming how many emails were sent
    return { success: true, totalSent };
  } catch (error) {
    // 8️⃣ Catch any errors during sending
    // - Logs errors to console for debugging
    // - Returns a failure object instead of crashing
    console.error("Error sending newsletter:", error);
    // return { success: false, error };
    throw new Error("something went wrong email was not sent");
  }
}
