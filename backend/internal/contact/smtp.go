package contact

import (
	"fmt"
	"mime"
	"net/smtp"
	"strings"
)

// smtpSettings configures delivery through an SMTP relay (e.g. Gmail
// with an app password), which can email arbitrary recipients.
type smtpSettings struct {
	Host string
	Port string
	User string // also the from-address
	Pass string
}

func (s smtpSettings) enabled() bool {
	return s.User != "" && s.Pass != ""
}

// sendViaSMTP delivers one HTML email. smtp.SendMail negotiates
// STARTTLS automatically when the server supports it (Gmail does).
func sendViaSMTP(s smtpSettings, fromName, to, replyTo, subject, htmlBody string) error {
	headers := []string{
		fmt.Sprintf("From: %s <%s>", mime.QEncoding.Encode("utf-8", fromName), s.User),
		"To: " + to,
		"Reply-To: " + replyTo,
		"Subject: " + mime.QEncoding.Encode("utf-8", subject),
		"MIME-Version: 1.0",
		`Content-Type: text/html; charset="UTF-8"`,
	}
	msg := strings.Join(headers, "\r\n") + "\r\n\r\n" + htmlBody

	auth := smtp.PlainAuth("", s.User, s.Pass, s.Host)
	return smtp.SendMail(s.Host+":"+s.Port, auth, s.User, []string{to}, []byte(msg))
}
