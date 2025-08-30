---
layout: layouts/base.njk
title: "Inicio"
description: "Tony Bolaño - Arquitecto de Software, Desarrollador Web y Analista de Datos. 9+ años de experiencia en desarrollo de sistemas sanitarios."
lang: es
permalink: "/es/"
---

<section class="hero">
    <div class="container">
        <div class="hero__content">
            <div class="hero__text">
                <h1 class="hero__title">
                    Hola, soy <span class="highlight">{{ author.es.name }}</span>
                </h1>
                <h2 class="hero__subtitle">{{ author.es.role }}</h2>
                <p class="hero__description">
                    He estado trabajando para <strong>ODEC</strong> durante los últimos nueve años en un proyecto para el sistema público de salud del gobierno local. {{ author.es.tagline }}
                </p>
                <p class="hero__status">{{ author.es.description }}</p>

                <div class="hero__actions">
                    <a href="/es/cv/" class="btn btn--primary">Ver Mi Currículum</a>
                    <a href="/es/proyectos/" class="btn btn--secondary">Ver Proyectos</a>
                    <a href="mailto:{{ author.es.email }}" class="btn btn--outline">Contactar</a>
                </div>
            </div>

            <div class="hero__image">
                <div class="avatar">
                    <img src="/assets/images/avatar.jpg" alt="Tony Bolaño" width="300" height="300">
                </div>
            </div>
        </div>
    </div>
</section>

<section class="about">
    <div class="container">
        <div class="about__content">
            <h2 class="section-title">Sobre Mí</h2>
            <div class="about__grid">
                <div class="about__text">
                    <p>
                        Con más de 9 años de experiencia en ODEC, me especializo en desarrollar soluciones de software 
                        robustas para el sector sanitario público. Mi trabajo involucra arquitectar sistemas que sirven 
                        a miles de profesionales sanitarios en la Región de Murcia.
                    </p>
                    <p>
                        Más allá del desarrollo profesional, me apasiona el aprendizaje continuo y explorar nuevas 
                        tecnologías. Cuando me alejo del código, me encontrarás cacharreando con electrónicos 
                        o tocando la guitarra.
                    </p>
                </div>

                <div class="about__skills">
                    <h3>Habilidades Principales</h3>
                    <ul class="skills-list">
                        {% for skill in author.es.skills.technical %}
                        <li class="skill-item">{{ skill }}</li>
                        {% endfor %}
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="experience-preview">
    <div class="container">
        <h2 class="section-title">Rol Actual</h2>
        <div class="experience-card">
            <div class="experience-card__header">
                <h3 class="experience-card__title">{{ author.es.experience.current.role }}</h3>
                <div class="experience-card__company">{{ author.es.experience.current.company }}</div>
                <div class="experience-card__duration">{{ author.es.experience.current.duration }}</div>
            </div>
            <p class="experience-card__description">{{ author.es.experience.current.description }}</p>
            <div class="experience-card__technologies">
                {% for tech in author.es.experience.current.technologies %}
                <span class="tech-tag">{{ tech }}</span>
                {% endfor %}
            </div>
        </div>
        <div class="text-center">
            <a href="/es/cv/" class="btn btn--primary">Ver Currículum Completo</a>
        </div>
    </div>
</section>