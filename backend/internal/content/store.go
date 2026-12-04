package content

import (
	"encoding/json"
	"fmt"
	"log/slog"
	"os"
	"path/filepath"
	"sync"
)

// Document is the full editable content of the portfolio.
type Document struct {
	Profile    Profile         `json:"profile"`
	Experience []Experience    `json:"experience"`
	Projects   []Project       `json:"projects"`
	Skills     []SkillCategory `json:"skills"`
	Education  []Education     `json:"education"`
}

// Store holds the live content. It starts from the embedded defaults and,
// when a content file path is configured, loads/persists edits there.
type Store struct {
	mu   sync.RWMutex
	doc  Document
	path string
}

func defaults() Document {
	return Document{
		Profile:    profile,
		Experience: experience,
		Projects:   projects,
		Skills:     skills,
		Education:  education,
	}
}

// NewStore creates a store backed by path (optional). If the file exists,
// its content overrides the embedded defaults.
func NewStore(path string) *Store {
	s := &Store{doc: defaults(), path: path}
	if path == "" {
		return s
	}
	data, err := os.ReadFile(path)
	if err != nil {
		if !os.IsNotExist(err) {
			slog.Error("content file unreadable, using defaults", "path", path, "error", err)
		}
		return s
	}
	var doc Document
	if err := json.Unmarshal(data, &doc); err != nil {
		slog.Error("content file invalid, using defaults", "path", path, "error", err)
		return s
	}
	s.doc = doc
	slog.Info("content loaded from file", "path", path)
	return s
}

func (s *Store) Doc() Document {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.doc
}

func (s *Store) Profile() Profile            { return s.Doc().Profile }
func (s *Store) Experience() []Experience    { return s.Doc().Experience }
func (s *Store) Projects() []Project         { return s.Doc().Projects }
func (s *Store) Skills() []SkillCategory     { return s.Doc().Skills }
func (s *Store) Education() []Education      { return s.Doc().Education }

// SetSection replaces one section from raw JSON and persists the document.
func (s *Store) SetSection(section string, raw json.RawMessage) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	doc := s.doc
	var err error
	switch section {
	case "profile":
		err = strictUnmarshal(raw, &doc.Profile)
	case "experience":
		err = strictUnmarshal(raw, &doc.Experience)
	case "projects":
		err = strictUnmarshal(raw, &doc.Projects)
	case "skills":
		err = strictUnmarshal(raw, &doc.Skills)
	case "education":
		err = strictUnmarshal(raw, &doc.Education)
	default:
		return fmt.Errorf("unknown section %q", section)
	}
	if err != nil {
		return fmt.Errorf("invalid %s payload: %w", section, err)
	}

	s.doc = doc
	return s.persist()
}

// persist writes the document atomically (tmp file + rename).
// Caller must hold the write lock.
func (s *Store) persist() error {
	if s.path == "" {
		return nil // in-memory only
	}
	data, err := json.MarshalIndent(s.doc, "", "  ")
	if err != nil {
		return err
	}
	if dir := filepath.Dir(s.path); dir != "." {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return err
		}
	}
	tmp := s.path + ".tmp"
	if err := os.WriteFile(tmp, data, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, s.path)
}

func strictUnmarshal(raw json.RawMessage, v any) error {
	return json.Unmarshal(raw, v)
}
