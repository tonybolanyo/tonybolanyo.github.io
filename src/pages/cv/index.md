---
layout: layouts/cv.njk
title: "Resume & CV"
description: "Tony Bolaño's professional resume - Software Architect with 9+ years experience in healthcare systems development."
lang: en
permalink: "/cv/"
---

<div class="cv">
    <header class="cv-header">
        <div class="cv-header__content">
            <div class="cv-header__info">
                <h1 class="cv-header__name">{{ cv.en.personalInfo.name }}</h1>
                <h2 class="cv-header__title">{{ cv.en.personalInfo.title }}</h2>
                <p class="cv-header__summary">{{ cv.en.summary }}</p>
            </div>
            <div class="cv-header__contact">
                <div class="contact-item">
                    <strong>Email:</strong> 
                    <a href="mailto:{{ cv.en.personalInfo.email }}">{{ cv.en.personalInfo.email }}</a>
                </div>
                <div class="contact-item">
                    <strong>Location:</strong> {{ cv.en.personalInfo.location }}
                </div>
                <div class="contact-item">
                    <strong>Website:</strong> 
                    <a href="{{ cv.en.personalInfo.website }}" target="_blank" rel="noopener">{{ cv.en.personalInfo.website }}</a>
                </div>
                <div class="contact-item">
                    <strong>LinkedIn:</strong> 
                    <a href="{{ cv.en.personalInfo.linkedin }}" target="_blank" rel="noopener">LinkedIn Profile</a>
                </div>
                <div class="contact-item">
                    <strong>GitHub:</strong> 
                    <a href="{{ cv.en.personalInfo.github }}" target="_blank" rel="noopener">GitHub Profile</a>
                </div>
            </div>
        </div>
    </header>

    <div class="cv-content">
        <div class="cv-main">
            <section class="cv-section">
                <h3 class="cv-section__title">Professional Experience</h3>
                {% for job in cv.en.experience %}
                <div class="experience-item">
                    <div class="experience-item__header">
                        <h4 class="experience-item__title">{{ job.title }}</h4>
                        <div class="experience-item__company">{{ job.company }}</div>
                        <div class="experience-item__duration">{{ job.duration }}</div>
                        <div class="experience-item__location">{{ job.location }}</div>
                    </div>
                    <p class="experience-item__description">{{ job.description }}</p>
                    <ul class="experience-item__achievements">
                        {% for achievement in job.achievements %}
                        <li>{{ achievement }}</li>
                        {% endfor %}
                    </ul>
                    <div class="experience-item__technologies">
                        {% for tech in job.technologies %}
                        <span class="tech-badge">{{ tech }}</span>
                        {% endfor %}
                    </div>
                </div>
                {% endfor %}
            </section>

            <section class="cv-section">
                <h3 class="cv-section__title">Education & Learning</h3>
                {% for edu in cv.en.education %}
                <div class="education-item">
                    <h4 class="education-item__degree">{{ edu.degree }}</h4>
                    <div class="education-item__institution">{{ edu.institution }}</div>
                    <div class="education-item__year">{{ edu.year }}</div>
                    <p class="education-item__description">{{ edu.description }}</p>
                </div>
                {% endfor %}
            </section>
        </div>

        <div class="cv-sidebar">
            <section class="cv-section">
                <h3 class="cv-section__title">Technical Skills</h3>
                <div class="skills-grid">
                    {% for skill in cv.en.skills.technical %}
                    <div class="skill-item">
                        <div class="skill-item__name">{{ skill.name }}</div>
                        <div class="skill-item__bar">
                            <div class="skill-item__progress" style="width: {{ skill.level }}%"></div>
                        </div>
                    </div>
                    {% endfor %}
                </div>
            </section>

            <section class="cv-section">
                <h3 class="cv-section__title">Soft Skills</h3>
                <div class="skills-grid">
                    {% for skill in cv.en.skills.soft %}
                    <div class="skill-item">
                        <div class="skill-item__name">{{ skill.name }}</div>
                        <div class="skill-item__bar">
                            <div class="skill-item__progress" style="width: {{ skill.level }}%"></div>
                        </div>
                    </div>
                    {% endfor %}
                </div>
            </section>

            <section class="cv-section">
                <h3 class="cv-section__title">Languages</h3>
                <ul class="languages-list">
                    {% for lang in cv.en.languages %}
                    <li class="language-item">
                        <strong>{{ lang.name }}:</strong> {{ lang.level }}
                    </li>
                    {% endfor %}
                </ul>
            </section>

            <section class="cv-section">
                <h3 class="cv-section__title">Interests</h3>
                <ul class="interests-list">
                    {% for interest in cv.en.interests %}
                    <li class="interest-item">{{ interest }}</li>
                    {% endfor %}
                </ul>
            </section>
        </div>
    </div>

    <div class="cv-actions">
        <a href="#" class="btn btn--primary" onclick="window.print()">Download PDF</a>
        <a href="/contact/" class="btn btn--secondary">Get In Touch</a>
    </div>
</div>