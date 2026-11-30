interface EmailTemplateProps {
  name: string;
  email: string;
  message: string;
}

export function EmailTemplate({ name, email, message }: EmailTemplateProps) {
  return `
<div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #F8F7F4; border-radius: 12px; overflow: hidden; border: 1px solid #E8E6E0;">

  <!-- Header -->
  <div style="padding: 28px 32px; border-bottom: 1px solid #E8E6E0;">

    <div style="margin-bottom: 28px;">
      <span style="font-size: 28px; font-weight: 800; color: #4164E8; letter-spacing: -2px;">
        vr.
      </span>
      <span style="font-size: 17px; font-weight: 700; color: #20211F; margin-left: 6px;">
        VR Web Studio
      </span>
    </div>

    <p style="color: #777873; font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 12px;">
      New Website Inquiry
    </p>

    <h1 style="color: #20211F; font-size: 26px; line-height: 1.3; font-weight: 750; margin: 0;">
      You've received a new message.
    </h1>

    <p style="color: #777873; font-size: 14px; line-height: 1.7; margin: 10px 0 0;">
      Someone reached out through your website. Here are their details.
    </p>

  </div>

  <!-- Message Details -->
  <div style="padding: 32px;">

    <div style="margin-bottom: 24px;">
      <p style="color: #85847E; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin: 0 0 8px;">
        From
      </p>

      <p style="color: #20211F; font-size: 18px; font-weight: 650; margin: 0;">
        ${name}
      </p>
    </div>

    <div style="margin-bottom: 28px;">
      <p style="color: #85847E; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin: 0 0 8px;">
        Email Address
      </p>

      <a href="mailto:${email}"
         style="color: #4164E8; font-size: 15px; text-decoration: none;">
        ${email}
      </a>
    </div>

    <!-- Message Box -->
    <div style="height: 1px; background: #E8E6E0; margin-bottom: 24px;"></div>

    <div style="margin-bottom: 28px;">
      <p style="color: #85847E; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin: 0 0 12px;">
        Message
      </p>

      <div style="background: #F1F0EC; border: 1px solid #E8E6E0; border-radius: 10px; padding: 20px;">
        <p style="color: #454640; font-size: 15px; line-height: 1.8; margin: 0; white-space: pre-wrap;">
          ${message}
        </p>
      </div>
    </div>

    <!-- Reply Button -->
    <a href="mailto:${email}?subject=Re%3A%20Your%20message%20to%20VR%20Web%20Studio"
       style="display: inline-block; background: #4164E8; color: #FFFFFF; font-weight: 650; font-size: 14px; padding: 14px 26px; border-radius: 7px; text-decoration: none;">
      Reply to ${name} ↗
    </a>

  </div>

  <!-- Footer -->
  <div style="padding: 22px 32px; border-top: 1px solid #E8E6E0; background: #F3F2EE; text-align: center;">

    <p style="color: #85847E; font-size: 12px; margin: 0 0 7px;">
      <strong style="color: #4164E8;">VR Web Studio</strong>
      · DESIGN. DEVELOP. GROW.
    </p>

    <p style="color: #A09F98; font-size: 11px; margin: 0;">
      Sent via your website contact form.
    </p>

  </div>

</div>
`;
}
