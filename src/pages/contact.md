---
layout: layouts/base.njk
title: "Contact"
description: "Get in touch with Tony Bolaño - Let's discuss software architecture, web development, or potential collaboration opportunities."
lang: en
permalink: "/contact/"
---

<section class="page-header">
    <div class="container">
        <h1 class="page-title">Get In Touch</h1>
        <p class="page-description">
            I'm always interested in discussing new opportunities, collaborations, or simply talking about 
            technology and software development. Feel free to reach out!
        </p>
    </div>
</section>

<section class="contact">
    <div class="container">
        <div class="contact-grid">
            <div class="contact-info">
                <h2 class="contact-info__title">Let's Connect</h2>
                <p class="contact-info__description">
                    Whether you're interested in discussing a project, exploring collaboration opportunities, 
                    or just want to chat about healthcare technology and software development, I'd love to hear from you.
                </p>

                <div class="contact-methods">
                    <div class="contact-method">
                        <h3 class="contact-method__title">📧 Email</h3>
                        <p class="contact-method__description">Best for detailed discussions and project inquiries</p>
                        <a href="mailto:{{ author.en.email }}" class="contact-method__link">{{ author.en.email }}</a>
                    </div>

                    <div class="contact-method">
                        <h3 class="contact-method__title">💼 LinkedIn</h3>
                        <p class="contact-method__description">Professional networking and career opportunities</p>
                        <a href="{{ author.en.linkedin }}" target="_blank" rel="noopener" class="contact-method__link">Connect on LinkedIn</a>
                    </div>

                    <div class="contact-method">
                        <h3 class="contact-method__title">💻 GitHub</h3>
                        <p class="contact-method__description">Code collaboration and open source projects</p>
                        <a href="{{ author.en.github }}" target="_blank" rel="noopener" class="contact-method__link">Follow on GitHub</a>
                    </div>
                </div>

                <div class="availability">
                    <h3 class="availability__title">Current Availability</h3>
                    <p class="availability__status">
                        🟡 <strong>Selective Opportunities:</strong> Currently employed full-time at Tyris Software, but open to 
                        discussing interesting part-time projects, consultations, or future opportunities.
                    </p>
                </div>
            </div>

            <div class="contact-cta">
                <div class="cta-card">
                    <h3 class="cta-card__title">Ready to Start a Conversation?</h3>
                    <p class="cta-card__description">
                        I typically respond within 24-48 hours. The best way to reach me is via email 
                        where we can discuss your project in detail.
                    </p>
                    <div class="cta-card__actions">
                        <a href="mailto:{{ author.en.email }}" class="btn btn--primary">
                            Send Email
                        </a>
                        <a href="{{ author.en.linkedin }}" target="_blank" rel="noopener" class="btn btn--secondary">
                            Connect on LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>