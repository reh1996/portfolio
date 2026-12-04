package contact

import "testing"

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
