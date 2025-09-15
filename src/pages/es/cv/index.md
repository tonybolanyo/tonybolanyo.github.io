---
layout: layouts/cv.njk
title: "Currículum Vitae"
description: "Currículum profesional de Tony Bolaño - Ingeniero de Soluciones y Tech Lead con más de 25 años liderando la transformación digital de empresas. Especializado en arquitecturas escalables, desarrollo full-stack y liderazgo técnico de equipos de alto rendimiento."
lang: es
permalink: "/es/cv/"
---

<div class="cv">
    <header class="cv-header">
        <div class="cv-header__content">
            <div class="cv-header__info">
                <h1 class="cv-header__name">{{ cv.es.personalInfo.name }}</h1>
                <h2 class="cv-header__title">{{ cv.es.personalInfo.title }}</h2>
                <p class="cv-header__summary">{{ cv.es.summary }}</p>
            </div>
            <div class="cv-header__contact">
                <div class="contact-item">
                    <strong>Correo:</strong> 
                    <a href="mailto:{{ cv.es.personalInfo.email }}">{{ cv.es.personalInfo.email }}</a>
                </div>
                <div class="contact-item">
                    <strong>Ubicación:</strong> {{ cv.es.personalInfo.location }}
                </div>
                <div class="contact-item">
                    <strong>Web:</strong> 
                    <a href="{{ cv.es.personalInfo.website }}" target="_blank" rel="noopener">{{ cv.es.personalInfo.website }}</a>
                </div>
                <div class="contact-item">
                    <strong>LinkedIn:</strong> 
                    <a href="{{ cv.es.personalInfo.linkedin }}" target="_blank" rel="noopener">Perfil LinkedIn</a>
                </div>
                <div class="contact-item">
                    <strong>GitHub:</strong> 
                    <a href="{{ cv.es.personalInfo.github }}" target="_blank" rel="noopener">Perfil GitHub</a>
                </div>
            </div>
        </div>
    </header>
    <div class="cv-content">
        <div class="cv-main">
            <section class="cv-section">
                <h3 class="cv-section__title">Experiencia Profesional</h3>
                {% for job in cv.es.experience %}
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
                <h3 class="cv-section__title">Educación y Aprendizaje</h3>
                {% for edu in cv.es.education %}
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
                <h3 class="cv-section__title">Habilidades Técnicas</h3>
                <div class="skills-grid">
                    {% for skill in cv.es.skills.technical %}<div class="skill-item">
                        <div class="skill-item__name">{{ skill.name }}</div>
                        <div class="skill-item__bar">
                            <div class="skill-item__progress" style="width: {{ skill.level }}%"></div>
                        </div>
                    </div>{% endfor %}
                </div>
            </section>
            <section class="cv-section">
                <h3 class="cv-section__title">Habilidades Blandas</h3>
                <div class="skills-grid">
                    {% for skill in cv.es.skills.soft %}<div class="skill-item">
                        <div class="skill-item__name">{{ skill.name }}</div>
                        <div class="skill-item__bar">
                            <div class="skill-item__progress" style="width: {{ skill.level }}%"></div>
                        </div>
                    </div>{% endfor %}
                </div>
            </section>
            <section class="cv-section">
                <h3 class="cv-section__title">Idiomas</h3>
                <ul class="languages-list">
                    {% for lang in cv.es.languages %}<li class="language-item">
                        <strong>{{ lang.name }}:</strong> {{ lang.level }}
                    </li>{% endfor %}
                </ul>
            </section>
            <section class="cv-section">
                <h3 class="cv-section__title">Intereses</h3>
                <ul class="interests-list">
                    {% for interest in cv.es.interests %}<li class="interest-item">
                    {{ interest }}
                    </li>{% endfor %}
                </ul>
            </section>
        </div>
    </div>

    <div class="cv-actions">
        <a href="#" class="btn btn--primary" onclick="window.print()">Descargar PDF</a>
        <a href="/es/contacto/" class="btn btn--secondary">Contactar</a>
    </div>
</div>