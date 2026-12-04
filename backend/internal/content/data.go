package content

var profile = Profile{
	Name:     "Rehan Ali Syed",
	Title:    "Full Stack Software Engineer",
	Tagline:  L{
		EN: "Building scalable systems with Go, React & TypeScript.",
		DE: "Skalierbare Systeme mit Go, React & TypeScript.",
	},
	Summary: L{
		EN: "Full Stack Software Engineer with over four years of professional experience developing scalable enterprise applications for Mercedes-Benz and Deutsche Post. Specialised in React, TypeScript, Golang, PostgreSQL and microservices architecture. Experienced in high-performance REST APIs, event-driven systems, complex data-driven interfaces and cloud-native deployments using Docker and Kubernetes.",
		DE: "Full-Stack-Softwareentwickler mit über vier Jahren Berufserfahrung in der Entwicklung skalierbarer Enterprise-Anwendungen für Mercedes-Benz und Deutsche Post. Spezialisiert auf React, TypeScript, Golang, PostgreSQL und Microservices-Architektur. Erfahren in hochperformanten REST-APIs, ereignisgesteuerten Systemen, komplexen datengetriebenen Oberflächen und Cloud-nativen Deployments mit Docker und Kubernetes.",
	},
	Location: "Koblenz, Germany",
	Email:    "s.rehanali96@gmail.com",
	Phone:    "+49 1727924285",
	LinkedIn: "https://linkedin.com/in/syed-rehan-ali",
	GitHub:   "https://github.com/reh1996",
	Languages: []Lang{
		{Name: L{EN: "English", DE: "Englisch"}, Level: "C1"},
		{Name: L{EN: "Urdu", DE: "Urdu"}, Level: "C2 · Native"},
		{Name: L{EN: "German", DE: "Deutsch"}, Level: "A2"},
	},
	Keywords: []string{"Golang", "React", "TypeScript", "PostgreSQL", "Kubernetes", "Microservices", "Kafka", "Docker", "AWS"},
}

var experience = []Experience{
	{
		Company:  "SprintEins GmbH",
		Role:     L{EN: "Full Stack Developer", DE: "Full-Stack-Entwickler"},
		Location: "Stuttgart, Germany",
		Start:    "2022-07",
		End:      "",
		Highlights: []L{
			{EN: "Designed, developed and maintained scalable enterprise applications for international clients, including Mercedes-Benz and Deutsche Post.",
				DE: "Entwurf, Entwicklung und Wartung skalierbarer Enterprise-Anwendungen für internationale Kunden, darunter Mercedes-Benz und Deutsche Post."},
			{EN: "Developed high-performance backend services and microservices using Golang, Node.js and Java, supporting 200K–500K daily requests.",
				DE: "Entwicklung hochperformanter Backend-Services und Microservices mit Golang, Node.js und Java für 200K–500K tägliche Anfragen."},
			{EN: "Designed and implemented RESTful APIs, reducing integration latency by 20–30%.",
				DE: "Entwurf und Implementierung von RESTful APIs mit 20–30 % geringerer Integrationslatenz."},
			{EN: "Built responsive and reusable frontend components using React, TypeScript and Material UI, improving page load performance by 25–35%.",
				DE: "Entwicklung responsiver, wiederverwendbarer Frontend-Komponenten mit React, TypeScript und Material UI – 25–35 % schnellere Ladezeiten."},
			{EN: "Optimised PostgreSQL queries and database interactions, reducing response times by over 25%.",
				DE: "Optimierung von PostgreSQL-Abfragen und Datenbankzugriffen mit über 25 % kürzeren Antwortzeiten."},
			{EN: "Integrated Apache Kafka for asynchronous communication and event-driven processing across microservices.",
				DE: "Integration von Apache Kafka für asynchrone Kommunikation und ereignisgesteuerte Verarbeitung über Microservices hinweg."},
			{EN: "Worked with Docker, Kubernetes, ArgoCD and CI/CD pipelines to automate application deployments.",
				DE: "Automatisierung von Deployments mit Docker, Kubernetes, ArgoCD und CI/CD-Pipelines."},
			{EN: "Conducted code reviews and mentored junior developers, promoting clean code and engineering best practices.",
				DE: "Durchführung von Code-Reviews und Mentoring von Junior-Entwicklern zur Förderung von Clean Code und Best Practices."},
		},
		Tech: []string{"Go", "React", "TypeScript", "Node.js", "Java", "PostgreSQL", "Kafka", "Docker", "Kubernetes", "ArgoCD"},
	},
	{
		Company:  "InternetX GmbH",
		Role:     L{EN: "Web Developer", DE: "Webentwickler"},
		Location: "Regensburg, Germany",
		Start:    "2021-12",
		End:      "2022-04",
		Highlights: []L{
			{EN: "Developed responsive web applications using JavaScript, HTML and CSS.",
				DE: "Entwicklung responsiver Webanwendungen mit JavaScript, HTML und CSS."},
			{EN: "Built and integrated REST APIs for internal platforms and backend services.",
				DE: "Aufbau und Integration von REST-APIs für interne Plattformen und Backend-Services."},
			{EN: "Worked with MySQL and NoSQL databases to optimise queries and improve data retrieval performance.",
				DE: "Optimierung von Abfragen und Datenzugriff mit MySQL- und NoSQL-Datenbanken."},
			{EN: "Developed and maintained CMS-based solutions using WordPress and TYPO3.",
				DE: "Entwicklung und Wartung CMS-basierter Lösungen mit WordPress und TYPO3."},
		},
		Tech: []string{"JavaScript", "HTML", "CSS", "MySQL", "NoSQL", "WordPress", "TYPO3"},
	},
	{
		Company:  "Synite Digital",
		Role:     L{EN: "Digital Visualizer (UI/UX Expert)", DE: "Digital Visualizer (UI/UX-Experte)"},
		Location: "Islamabad, Pakistan",
		Start:    "2020-08",
		End:      "2021-03",
		Highlights: []L{
			{EN: "Designed and delivered over 10 UI/UX projects using Figma, Adobe XD and Photoshop.",
				DE: "Gestaltung und Umsetzung von über 10 UI/UX-Projekten mit Figma, Adobe XD und Photoshop."},
			{EN: "Developed responsive interface designs for international clients, including Honda Pakistan and Philip Morris International.",
				DE: "Entwicklung responsiver Interface-Designs für internationale Kunden, darunter Honda Pakistan und Philip Morris International."},
		},
		Tech: []string{"Figma", "Adobe XD", "Photoshop"},
	},
}

var projects = []Project{
	{
		Slug:   "mb-cbc-certifications",
		Name:   "CBC Certifications",
		Client: "Mercedes-Benz",
		Period: "2026 – Present",
		Description: L{
			EN: "Enterprise web applications supporting vehicle certification workflows.",
			DE: "Enterprise-Webanwendungen zur Unterstützung von Fahrzeug-Zertifizierungsprozessen.",
		},
		Highlights: []L{
			{EN: "Implemented REST APIs, backend services and reusable frontend components for complex business requirements.",
				DE: "Implementierung von REST-APIs, Backend-Services und wiederverwendbaren Frontend-Komponenten für komplexe Geschäftsanforderungen."},
			{EN: "Contributed to application reliability through debugging, production troubleshooting and containerised deployments.",
				DE: "Beitrag zur Anwendungsstabilität durch Debugging, Produktions-Troubleshooting und containerisierte Deployments."},
		},
		Tech:     []string{"React", "TypeScript", "Java", "REST APIs", "Docker", "Kubernetes", "CI/CD"},
		Featured: true,
	},
	{
		Slug:   "mb-r2d2",
		Name:   "R2D2 Certification Document Creator",
		Client: "Mercedes-Benz",
		Period: "2025 – 2026",
		Description: L{
			EN: "Enterprise application for automated certification document creation.",
			DE: "Enterprise-Anwendung zur automatisierten Erstellung von Zertifizierungsdokumenten.",
		},
		Highlights: []L{
			{EN: "Designed and integrated backend services and REST APIs to support application workflows.",
				DE: "Entwurf und Integration von Backend-Services und REST-APIs zur Unterstützung von Anwendungs-Workflows."},
			{EN: "Built reusable frontend components and contributed to application performance and maintainability.",
				DE: "Entwicklung wiederverwendbarer Frontend-Komponenten mit Fokus auf Performance und Wartbarkeit."},
		},
		Tech:     []string{"React", "TypeScript", "Node.js", "REST APIs", "Docker", "Kubernetes"},
		Featured: true,
	},
	{
		Slug:   "dp-polaris",
		Name:   "POLARIS",
		Client: "Deutsche Post",
		Period: "2025",
		Description: L{
			EN: "Mobile application features for Deutsche Post's logistics operations.",
			DE: "Mobile-App-Features für die Logistikprozesse der Deutschen Post.",
		},
		Highlights: []L{
			{EN: "Developed and maintained mobile application features using React Native and TypeScript.",
				DE: "Entwicklung und Wartung mobiler App-Features mit React Native und TypeScript."},
			{EN: "Designed and integrated REST APIs and backend services using .NET.",
				DE: "Entwurf und Integration von REST-APIs und Backend-Services mit .NET."},
		},
		Tech:     []string{"React Native", "TypeScript", ".NET", "REST APIs", "Docker", "Kubernetes"},
		Featured: true,
	},
	{
		Slug:   "mb-sums",
		Name:   "Software Update Management System",
		Client: "Mercedes-Benz",
		Period: "2022 – 2025",
		Description: L{
			EN: "Enterprise software supporting automotive software update management at scale.",
			DE: "Enterprise-Software für das Management von Automotive-Software-Updates im großen Maßstab.",
		},
		Highlights: []L{
			{EN: "Designed and implemented scalable backend services, REST APIs and reusable frontend components.",
				DE: "Entwurf und Implementierung skalierbarer Backend-Services, REST-APIs und wiederverwendbarer Frontend-Komponenten."},
			{EN: "Contributed to production troubleshooting, application reliability and automated deployment workflows.",
				DE: "Beitrag zu Produktions-Troubleshooting, Anwendungsstabilität und automatisierten Deployment-Workflows."},
		},
		Tech:     []string{"React", "TypeScript", "Go", "REST APIs", "Docker", "Kubernetes", "CI/CD"},
		Featured: true,
	},
	{
		Slug: "url-shortener",
		Name: "Scalable URL Shortener",
		Description: L{
			EN: "A distributed URL shortening service designed for high throughput and horizontal scaling.",
			DE: "Ein verteilter URL-Shortener, ausgelegt auf hohen Durchsatz und horizontale Skalierung.",
		},
		Highlights: []L{
			{EN: "Implemented Redis caching to reduce database load and improve response times.",
				DE: "Implementierung von Redis-Caching zur Reduzierung der Datenbanklast und Verbesserung der Antwortzeiten."},
			{EN: "Deployed on AWS EC2 with an Application Load Balancer; AWS S3 for logs and analytics.",
				DE: "Deployment auf AWS EC2 mit Application Load Balancer; AWS S3 für Logs und Analytics."},
		},
		Tech:     []string{"Go", "PostgreSQL", "Redis", "AWS EC2", "S3", "ALB"},
		Featured: true,
		Repo:     "https://github.com/reh1996",
	},
}

var skills = []SkillCategory{
	{Category: L{EN: "Languages", DE: "Programmiersprachen"}, Items: []string{"Go", "TypeScript", "JavaScript", "Java"}},
	{Category: L{EN: "Frontend", DE: "Frontend"}, Items: []string{"React", "React Native", "React Router 7", "Redux Toolkit", "MUI", "Tailwind CSS", "MUI DataGrid Pro"}},
	{Category: L{EN: "Backend", DE: "Backend"}, Items: []string{"Go (Chi, sqlx)", "Node.js (Express)", "Java", ".NET", "REST APIs", "OpenAPI / Swagger"}},
	{Category: L{EN: "Databases", DE: "Datenbanken"}, Items: []string{"PostgreSQL", "MySQL", "Redis", "NoSQL", "Query Optimisation"}},
	{Category: L{EN: "Cloud & DevOps", DE: "Cloud & DevOps"}, Items: []string{"AWS (EC2, S3, RDS)", "Docker", "Kubernetes", "ArgoCD", "GitHub Actions", "Jenkins"}},
	{Category: L{EN: "Architecture", DE: "Architektur"}, Items: []string{"Microservices", "Distributed Systems", "Event-Driven Architecture", "Apache Kafka"}},
	{Category: L{EN: "Quality & Observability", DE: "Qualität & Observability"}, Items: []string{"Jest", "React Testing Library", "Prometheus", "Grafana", "Code Reviews"}},
	{Category: L{EN: "UI/UX", DE: "UI/UX"}, Items: []string{"Figma", "Adobe XD"}},
}

var education = []Education{
	{
		Degree:      L{EN: "M.Sc. Web and Data Science", DE: "M.Sc. Web and Data Science"},
		Institution: "Universität Koblenz",
		Location:    "Koblenz, Germany",
		Start:       "2021",
		End:         "2025",
		Thesis: L{
			EN: "Evaluating LSTM and Transformer Models for Time-Series Forecasting: A Case Study in Asparagus Farming (Deep Learning)",
			DE: "Evaluierung von LSTM- und Transformer-Modellen für Zeitreihenprognosen: Eine Fallstudie im Spargelanbau (Deep Learning)",
		},
	},
	{
		Degree:      L{EN: "B.Sc. Software Engineering", DE: "B.Sc. Software Engineering"},
		Institution: "COMSATS University Islamabad",
		Location:    "Islamabad, Pakistan",
		Start:       "2015",
		End:         "2019",
		Thesis: L{
			EN: "Final Year Project: Violent Object Detection (Deep Learning)",
			DE: "Abschlussprojekt: Violent Object Detection (Deep Learning)",
		},
	},
}
