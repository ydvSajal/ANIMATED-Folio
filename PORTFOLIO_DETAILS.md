# Portfolio Details

## Quick Links
- [Overview](#overview)
- [Home Sections](#home-sections)
- [Site Routes](#site-routes)
- [Content Sections](#content-sections)
- [External Links](#external-links)

## Overview

- Name: Sajal Yadav
- Role: Full Stack Developer
- Focus: React, TypeScript, web apps, blockchain, and product building
- Location: Bennett University, India
- Email: [sajalkumar1785@gmail.com](mailto:sajalkumar1785@gmail.com)
- Resume: [Resume PDF](/resume.pdf)

## Home Sections

### Hero
- Main headline: "I BUILD WILD THINGS FROM ONE IDEA"
- Taglines rotate through:
  - Full Stack Developer
  - Problem Solver
  - CS Student at Bennett University
  - Tech Enthusiast
- CTA links:
  - [View My Work](#projects)
  - [Contact Me](#contact)
  - [Resume](/resume.pdf)

### About
- Anchor: [#about](#about)
- Section title: About Me
- Includes:
  - short introduction
  - project count from the database
  - years coding stat
  - personal info cards
  - current focus tags

### Skills
- Anchor: [#skills](#skills)
- Section title: My Skills
- Skill groups:
  - Programming: Python, Java, JavaScript
  - Web Development: HTML / CSS, React, TypeScript
  - Database: SQL, Database Design, ORM Systems
  - Game Development: Pygame, Game Logic, 2D Graphics
- Tools listed:
  - Git
  - VS Code
  - Linux
  - Figma
  - Docker
  - GitHub
  - Postman
  - npm

### Projects
- Anchor: [#projects](#projects)
- Section title: My Projects
- Source: published projects from Supabase
- Each project can include:
  - title
  - description
  - tech stack tags
  - code link
  - demo link
  - related links

### Experience
- Anchor: [#experience](#experience)
- Section title: Experience
- Current experience shown:
  - Role: Web Developer
  - Company: Singari Investments
  - Period: Sep 2025 - Nov 2025
  - Location: Remote
  - Focus: web app development, feature work, user experience improvements

### Education
- Anchor: [#education](#education)
- Section title: Education
- Timeline:
  - Bennett University, B.Tech in Computer Science Engineering, 2024 - 2028
  - High School, Science Stream, 2022 - 2024

### Contact
- Anchor: [#contact](#contact)
- Section title: Get In Touch
- Contact options:
  - [Email](mailto:sajalkumar1785@gmail.com)
  - [GitHub](https://github.com/ydvSajal)
  - [LinkedIn](https://www.linkedin.com/in/sajal-yadav-6a0b5930a)
  - Location: Bennett University, India
- Includes a message form for name, email, and message

## Site Routes

### Public Routes
- [Home](/)
- [Blog](/blog)
- [Blog Post](/blog/:id)

### Admin Routes
- [/admin](/admin)
- [/admin/blog/new](/admin/blog/new)
- [/admin/blog/edit/:id](/admin/blog/edit/:id)
- [/admin/project/new](/admin/project/new)
- [/admin/project/edit/:id](/admin/project/edit/:id)

### Utility Routes
- [Not Found](*)

## Content Sections

### Blog
- Lists published blog posts from Supabase
- Supports category filters:
  - blog
  - hackathon
  - event
  - project
  - learning
- Each post page can include:
  - markdown content
  - cover image
  - tags
  - related links

### Footer
- Shows portfolio name and short closing line
- Includes social icons
- Includes quick scroll buttons to:
  - about
  - skills
  - education
  - projects
  - contact

## External Links

- [GitHub](https://github.com/ydvSajal)
- [LinkedIn](https://www.linkedin.com/in/sajal-yadav-6a0b5930a)
- [Email](mailto:sajalkumar1785@gmail.com)
- [Resume PDF](/resume.pdf)

## Notes

- The home page uses in-page anchors for section navigation.
- Blog and admin pages are separate React routes.
- Project and post content are data-driven through Supabase, so the exact cards and links can change when the database content changes.