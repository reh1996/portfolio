package content

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
)

func TestStoreSetSectionPersistsAndReloads(t *testing.T) {
	path := filepath.Join(t.TempDir(), "content.json")

	s := NewStore(path)
	if s.Profile().Name == "" {
		t.Fatal("expected embedded defaults to load")
	}

	payload, _ := json.Marshal(map[string]any{
		"name": "Test Name", "title": "Engineer",
		"tagline": map[string]string{"en": "t", "de": "t"},
		"summary": map[string]string{"en": "s", "de": "s"},
	})
	if err := s.SetSection("profile", payload); err != nil {
		t.Fatalf("SetSection failed: %v", err)
	}
	if s.Profile().Name != "Test Name" {
		t.Fatalf("got %q, want updated name", s.Profile().Name)
	}

	// File persisted and a fresh store picks up the edit.
	if _, err := os.Stat(path); err != nil {
		t.Fatalf("content file not written: %v", err)
	}
	s2 := NewStore(path)
	if s2.Profile().Name != "Test Name" {
		t.Fatalf("reloaded store got %q, want persisted edit", s2.Profile().Name)
	}
}

func TestStoreSetSectionRejectsUnknownAndInvalid(t *testing.T) {
	s := NewStore("")
	if err := s.SetSection("bogus", json.RawMessage(`{}`)); err == nil {
		t.Fatal("expected error for unknown section")
	}
	if err := s.SetSection("experience", json.RawMessage(`{"not":"an array"}`)); err == nil {
		t.Fatal("expected error for wrong shape")
	}
}
