package contact

import (
	"fmt"
	"html"
	"strings"
)

// emailHTML renders the notification email. Styling is inline and uses
// system fonts for broad email-client compatibility; user input is escaped.
func emailHTML(m Message, siteURL string) string {
	esc := func(s string) string { return html.EscapeString(strings.TrimSpace(s)) }
	body := strings.ReplaceAll(esc(m.Body), "\n", "<br>")
	subject := esc(m.Subject)
	if subject == "" {
		subject = "—"
	}

	return fmt.Sprintf(`<!DOCTYPE html>
<html>
<body style="margin:0;padding:32px 16px;background-color:#f4f4f3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="max-width:560px;margin:0 auto;">
    <div style="background:#ffffff;border:1px solid #e4e4e7;border-radius:10px;overflow:hidden;">
      <div style="background:#1b1b1b;padding:20px 28px;border-bottom:3px solid #f44336;">
        <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#f44336;font-weight:700;">New portfolio message</p>
        <h1 style="margin:6px 0 0;font-size:22px;line-height:1.3;color:#ffffff;font-weight:800;">%s</h1>
      </div>
      <div style="padding:24px 28px;">
        <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%%;font-size:14px;color:#212121;">
          <tr>
            <td style="padding:6px 0;color:#71717a;width:90px;vertical-align:top;">From</td>
            <td style="padding:6px 0;font-weight:600;">%s</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#71717a;vertical-align:top;">Email</td>
            <td style="padding:6px 0;"><a href="mailto:%s" style="color:#d32f2f;text-decoration:none;font-weight:600;">%s</a></td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#71717a;vertical-align:top;">Subject</td>
            <td style="padding:6px 0;">%s</td>
          </tr>
        </table>
        <div style="margin-top:18px;padding:18px 20px;background:#fafafa;border:1px solid #ececec;border-left:3px solid #f44336;border-radius:6px;font-size:15px;line-height:1.65;color:#27272a;">%s</div>
        <a href="mailto:%s" style="display:inline-block;margin-top:22px;background:#f44336;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:12px 26px;border-radius:5px;">Reply to %s</a>
      </div>
      <div style="padding:14px 28px;border-top:1px solid #ececec;font-size:12px;color:#a1a1aa;">
        Sent from the contact form at <a href="%s" style="color:#a1a1aa;">%s</a> · replying to this email goes directly to the sender
      </div>
    </div>
  </div>
</body>
</html>`,
		esc(m.Name),
		esc(m.Name),
		esc(m.Email), esc(m.Email),
		subject,
		body,
		esc(m.Email), esc(m.Name),
		siteURL, strings.TrimPrefix(strings.TrimPrefix(siteURL, "https://"), "http://"),
	)
}

// confirmationHTML renders the auto-reply sent to the visitor,
// mirroring the notification design.
func confirmationHTML(m Message, siteURL string) string {
	esc := func(s string) string { return html.EscapeString(strings.TrimSpace(s)) }
	body := strings.ReplaceAll(esc(m.Body), "\n", "<br>")
	siteLabel := strings.TrimPrefix(strings.TrimPrefix(siteURL, "https://"), "http://")

	return fmt.Sprintf(`<!DOCTYPE html>
<html>
<body style="margin:0;padding:32px 16px;background-color:#f4f4f3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="max-width:560px;margin:0 auto;">
    <div style="background:#ffffff;border:1px solid #e4e4e7;border-radius:10px;overflow:hidden;">
      <div style="background:#1b1b1b;padding:20px 28px;border-bottom:3px solid #f44336;">
        <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#f44336;font-weight:700;">Message received</p>
        <h1 style="margin:6px 0 0;font-size:22px;line-height:1.3;color:#ffffff;font-weight:800;">Thanks for reaching out!</h1>
      </div>
      <div style="padding:24px 28px;font-size:15px;line-height:1.65;color:#27272a;">
        <p style="margin:0 0 14px;">Hi %s,</p>
        <p style="margin:0 0 14px;">Thanks for your message — it has safely arrived in my inbox. I usually reply within one or two days.</p>
        <p style="margin:0 0 8px;color:#71717a;font-size:13px;">Your message:</p>
        <div style="padding:18px 20px;background:#fafafa;border:1px solid #ececec;border-left:3px solid #f44336;border-radius:6px;">%s</div>
        <p style="margin:22px 0 0;">Best regards,<br><strong>Rehan Ali Syed</strong><br><span style="color:#71717a;font-size:13px;">Full Stack Software Engineer</span></p>
      </div>
      <div style="padding:14px 28px;border-top:1px solid #ececec;font-size:12px;color:#a1a1aa;">
        This is an automatic confirmation from <a href="%s" style="color:#a1a1aa;">%s</a> — no need to reply to this email.
      </div>
    </div>
  </div>
</body>
</html>`,
		esc(m.Name),
		body,
		siteURL, siteLabel,
	)
}
