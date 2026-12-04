// Package github proxies the GitHub REST API with in-memory caching,
// so the frontend can show live repo stats without exposing tokens
// or hitting GitHub rate limits from browsers.
package github

import (
	"encoding/json"
	"fmt"
	"io"
	"log/slog"
	"net/http"
	"sort"
	"sync"
	"time"
)

type Client struct {
	username string
	token    string
	ttl      time.Duration
	http     *http.Client

	mu    sync.Mutex
	cache map[string]cacheEntry
}

type cacheEntry struct {
	data    []byte
	expires time.Time
}

type Repo struct {
	Name        string   `json:"name"`
	Description string   `json:"description"`
	URL         string   `json:"html_url"`
	Language    string   `json:"language"`
	Stars       int      `json:"stargazers_count"`
	Forks       int      `json:"forks_count"`
	Topics      []string `json:"topics"`
	UpdatedAt   string   `json:"updated_at"`
	Fork        bool     `json:"fork"`
}

type Stats struct {
	PublicRepos int            `json:"public_repos"`
	Followers   int            `json:"followers"`
	TotalStars  int            `json:"total_stars"`
	Languages   map[string]int `json:"languages"`
}

func NewClient(username, token string, ttl time.Duration) *Client {
	return &Client{
		username: username,
		token:    token,
		ttl:      ttl,
		http:     &http.Client{Timeout: 10 * time.Second},
		cache:    make(map[string]cacheEntry),
	}
}

func (c *Client) fetch(url string) ([]byte, error) {
	c.mu.Lock()
	if e, ok := c.cache[url]; ok && time.Now().Before(e.expires) {
		c.mu.Unlock()
		return e.data, nil
	}
	c.mu.Unlock()

	req, err := http.NewRequest(http.MethodGet, url, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Accept", "application/vnd.github+json")
	if c.token != "" {
		req.Header.Set("Authorization", "Bearer "+c.token)
	}

	resp, err := c.http.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("github API returned %d", resp.StatusCode)
	}

	buf, err := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	if err != nil {
		return nil, err
	}

	c.mu.Lock()
	c.cache[url] = cacheEntry{data: buf, expires: time.Now().Add(c.ttl)}
	c.mu.Unlock()
	return buf, nil
}

func (c *Client) repos() ([]Repo, error) {
	url := fmt.Sprintf("https://api.github.com/users/%s/repos?per_page=100&sort=updated", c.username)
	data, err := c.fetch(url)
	if err != nil {
		return nil, err
	}
	var repos []Repo
	if err := json.Unmarshal(data, &repos); err != nil {
		return nil, err
	}
	filtered := repos[:0]
	for _, r := range repos {
		if !r.Fork {
			filtered = append(filtered, r)
		}
	}
	sort.Slice(filtered, func(i, j int) bool { return filtered[i].Stars > filtered[j].Stars })
	return filtered, nil
}

// ReposHandler returns the user's non-fork repos sorted by stars.
func (c *Client) ReposHandler(w http.ResponseWriter, _ *http.Request) {
	repos, err := c.repos()
	if err != nil {
		slog.Error("github repos fetch failed", "error", err)
		writeJSON(w, http.StatusBadGateway, map[string]string{"error": "failed to fetch GitHub data"})
		return
	}
	if len(repos) > 12 {
		repos = repos[:12]
	}
	writeJSON(w, http.StatusOK, repos)
}

// StatsHandler returns aggregate profile stats.
func (c *Client) StatsHandler(w http.ResponseWriter, _ *http.Request) {
	userData, err := c.fetch("https://api.github.com/users/" + c.username)
	if err != nil {
		slog.Error("github user fetch failed", "error", err)
		writeJSON(w, http.StatusBadGateway, map[string]string{"error": "failed to fetch GitHub data"})
		return
	}
	var user struct {
		PublicRepos int `json:"public_repos"`
		Followers   int `json:"followers"`
	}
	if err := json.Unmarshal(userData, &user); err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]string{"error": "invalid GitHub response"})
		return
	}

	stats := Stats{
		PublicRepos: user.PublicRepos,
		Followers:   user.Followers,
		Languages:   map[string]int{},
	}
	if repos, err := c.repos(); err == nil {
		for _, r := range repos {
			stats.TotalStars += r.Stars
			if r.Language != "" {
				stats.Languages[r.Language]++
			}
		}
	}
	writeJSON(w, http.StatusOK, stats)
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "public, max-age=600")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}
