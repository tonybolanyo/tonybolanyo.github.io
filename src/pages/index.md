---
layout: layouts/base.njk
title: "Home"
description: "Tony Bolaño - Software Architect, Web Developer and Data Analyst. 9+ years experience in healthcare systems development."
lang: en
permalink: "/"
---

<section class="hero">
    <div class="container">
        <div class="hero__content">
            <div class="hero__text">
                <h1 class="hero__title">
                    Hi!, I'm <span class="highlight">{{ author.en.name }}</span>
                </h1>
                <h2 class="hero__subtitle">{{ author.en.role }}</h2>
                <p class="hero__description">
                    I've been working for <strong>Tyris Softwate</strong> for the last years on 
                    several projects mainly related to OTT Platforms. {{ author.en.tagline }}
                </p>
                <p class="hero__status">{{ author.en.description }}</p>
                <div class="hero__actions">
                    <a href="/cv/" class="btn btn--primary">View My Resume</a>
                    <a href="/projects/" class="btn btn--secondary">See Projects</a>
                    <a href="mailto:{{ author.en.email }}" class="btn btn--outline">Get In Touch</a>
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
            <h2 class="section-title">About Me</h2>
            <div class="about__grid">
                <div class="about__text">
                    <p>
                        With nearly 30 years of experience in software development, I specialize in
                        creating robust software solutions for multiple sectors, including public
                        healthcare, urban solid waste collection planning and management, and OTT
                        platforms for public television, sports, and culture. My work involves
                        architecting systems that serve thousands of people worldwide.
                    </p>
                    <p>
                        Beyond professional development, I'm passionate about continuous learning
                        and exploring new technologies. When I step away from coding, you'll find me
                        tinkering with electronics, painting miniatures, baking my own bread or
                        playing guitar.
                    </p>
                </div>
                <div class="about__skills">
                    <h3>Core Skills</h3>
                    <ul class="skills-list">
                        {% for skill in author.en.skills.technical %}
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
        <h2 class="section-title">Current Role</h2>
        <div class="experience-card">
            <div class="experience-card__header">
                <h3 class="experience-card__title">{{ author.en.experience.current.role }}</h3>
                <div class="experience-card__company">{{ author.en.experience.current.company }}</div>
                <div class="experience-card__duration">{{ author.en.experience.current.duration }}</div>
            </div>
            <p class="experience-card__description">{{ author.en.experience.current.description }}</p>
            <div class="experience-card__technologies">
                {% for tech in author.en.experience.current.technologies %}
                <span class="tech-tag">{{ tech }}</span>
                {% endfor %}
            </div>
        </div>
        <div class="text-center">
            <a href="/cv/" class="btn btn--primary">View Full Resume</a>
        </div>
    </div>
</section>
