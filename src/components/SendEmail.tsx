import {
  Html,
  Body,
  Heading,
  Hr,
  Text,
  Link,
  Preview,
} from "@react-email/components";
import * as React from "react";

export interface NewsletterEmailProps {
  subject: string;
  contentHtml: string; // sanitized HTML only
  unsubscribeUrl: string;
  verifyUrl: string;
}

export default function NewsletterEmail({
  subject,
  contentHtml,
  unsubscribeUrl,
  verifyUrl,
}: NewsletterEmailProps) {
  // URL for the invisible tracking pixel

  return (
    <Html>
      <Preview>{subject}</Preview>

      <Body
        style={{
          fontFamily: "Arial, sans-serif",
          padding: "24px",
          lineHeight: "1.6",
          backgroundColor: "#ffffff",
        }}
      >
        <Heading>{subject}</Heading>

        {/* Newsletter content */}
        <div
          dangerouslySetInnerHTML={{
            __html: contentHtml,
          }}
        />

        <Hr />

        {/* Footer */}
        <Text style={{ fontSize: 12, color: "#666" }}>
          You are receiving this email because you subscribed to updates.
        </Text>

        <Text style={{ fontSize: 12, color: "#666" }}>
          If you no longer want to receive these emails, you can{" "}
          <Link href={unsubscribeUrl}>unsubscribe here</Link>.
        </Text>

        {/* Invisible 1x1 tracking pixel */}
        <img
          src={verifyUrl}
          width="1"
          height="1"
          alt=""
          style={{ display: "none" }}
        />
      </Body>
    </Html>
  );
}
