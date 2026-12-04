package contact

import (
	"strings"
	"testing"
)

func TestValidate(t *testing.T) {
	tests := []struct {
		name    string
		msg     Message
		wantErr []string
	}{
		{
			name: "valid message",
			msg:  Message{Name: "Jane", Email: "jane@example.com", Body: "Hello, this is long enough."},
		},
		{
			name:    "missing everything",
			msg:     Message{},
			wantErr: []string{"name", "email", "message"},
		},
		{
			name:    "invalid email",
			msg:     Message{Name: "Jane", Email: "not-an-email", Body: "Hello, this is long enough."},
			wantErr: []string{"email"},
		},
		{
			name:    "message too short",
			msg:     Message{Name: "Jane", Email: "jane@example.com", Body: "short"},
			wantErr: []string{"message"},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			errs := validate(tt.msg)
			if len(errs) != len(tt.wantErr) {
				t.Fatalf("got %d errors (%v), want %d", len(errs), errs, len(tt.wantErr))
			}
			for _, field := range tt.wantErr {
				if _, ok := errs[field]; !ok {
					t.Errorf("expected error for field %q, got %v", field, errs)
				}
			}
		})
	}
}

func TestEmailHTMLEscapesUserInput(t *testing.T) {
	m := Message{
		Name:    `<script>alert("x")</script>`,
		Email:   "a@b.com",
		Subject: "<b>bold</b>",
		Body:    "line1\nline2 & <img>",
	}
	html := emailHTML(m, "https://example.com")
	for _, forbidden := range []string{"<script>", "<b>bold</b>", "<img>"} {
		if strings.Contains(html, forbidden) {
			t.Errorf("unescaped user input %q leaked into email HTML", forbidden)
		}
	}
	if !strings.Contains(html, "line1<br>line2") {
		t.Error("newlines should become <br>")
	}
}

func TestConfirmationHTMLEscapesAndGreets(t *testing.T) {
	m := Message{Name: "<i>Jane</i>", Email: "j@x.com", Body: "Hello\nthere & <b>hi</b>"}
	out := confirmationHTML(m, "https://example.com")
	if strings.Contains(out, "<i>Jane</i>") || strings.Contains(out, "<b>hi</b>") {
		t.Error("unescaped user input leaked into confirmation email")
	}
	if !strings.Contains(out, "Hi &lt;i&gt;Jane&lt;/i&gt;") {
		t.Error("greeting should include the escaped visitor name")
	}
	if !strings.Contains(out, "Hello<br>there") {
		t.Error("newlines should become <br>")
	}
}
