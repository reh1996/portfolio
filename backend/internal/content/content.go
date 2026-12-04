// Package content serves the portfolio's structured, bilingual resume content.
package content

// L is a localized string with English and German variants.
type L struct {
	EN string `json:"en"`
	DE string `json:"de"`
}

type Profile struct {
	Name      string   `json:"name"`
	Title     string   `json:"title"`
	Tagline   L        `json:"tagline"`
	Summary   L        `json:"summary"`
	Location  string   `json:"location"`
	Email     string   `json:"email"`
	Phone     string   `json:"phone"`
	LinkedIn  string   `json:"linkedin"`
	GitHub    string   `json:"github"`
	Languages []Lang   `json:"languages"`
	Keywords  []string `json:"keywords"`
}

type Lang struct {
	Name  L      `json:"name"`
	Level string `json:"level"`
}

type Experience struct {
	Company    string   `json:"company"`
	Role       L        `json:"role"`
	Location   string   `json:"location"`
	Start      string   `json:"start"`
	End        string   `json:"end"` // empty = present
	Highlights []L      `json:"highlights"`
	Tech       []string `json:"tech"`
}

type Project struct {
	Slug        string   `json:"slug"`
	Name        string   `json:"name"`
	Client      string   `json:"client,omitempty"`
	Period      string   `json:"period,omitempty"`
	Description L        `json:"description"`
	Highlights  []L      `json:"highlights"`
	Tech        []string `json:"tech"`
	Featured    bool     `json:"featured"`
	Repo        string   `json:"repo,omitempty"`
}

type SkillCategory struct {
	Category L        `json:"category"`
	Items    []string `json:"items"`
}

type Education struct {
	Degree      L      `json:"degree"`
	Institution string `json:"institution"`
	Location    string `json:"location"`
	Start       string `json:"start"`
	End         string `json:"end"`
	Thesis      L      `json:"thesis,omitempty"`
}

func GetProfile() Profile       { return profile }
func GetExperience() []Experience { return experience }
func GetProjects() []Project    { return projects }
func GetSkills() []SkillCategory { return skills }
func GetEducation() []Education { return education }
