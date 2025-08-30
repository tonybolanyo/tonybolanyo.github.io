---
layout: layouts/base.njk
title: "Contacto"
description: "Ponte en contacto con Tony Bolaño - Hablemos sobre arquitectura de software, desarrollo web o posibles oportunidades de colaboración."
lang: es
permalink: "/es/contacto/"
---

<section class="page-header">
    <div class="container">
        <h1 class="page-title">Ponte en Contacto</h1>
        <p class="page-description">
            Siempre me interesa discutir nuevas oportunidades, colaboraciones, o simplemente hablar sobre 
            tecnología y desarrollo de software. ¡No dudes en contactarme!
        </p>
    </div>
</section>

<section class="contact">
    <div class="container">
        <div class="contact-grid">
            <div class="contact-info">
                <h2 class="contact-info__title">Conectemos</h2>
                <p class="contact-info__description">
                    Ya sea que estés interesado en discutir un proyecto, explorar oportunidades de colaboración, 
                    o simplemente quieras charlar sobre tecnología sanitaria y desarrollo de software, me encantaría saber de ti.
                </p>

                <div class="contact-methods">
                    <div class="contact-method">
                        <h3 class="contact-method__title">📧 Correo</h3>
                        <p class="contact-method__description">Ideal para discusiones detalladas y consultas de proyectos</p>
                        <a href="mailto:{{ author.es.email }}" class="contact-method__link">{{ author.es.email }}</a>
                    </div>

                    <div class="contact-method">
                        <h3 class="contact-method__title">💼 LinkedIn</h3>
                        <p class="contact-method__description">Networking profesional y oportunidades de carrera</p>
                        <a href="{{ author.es.linkedin }}" target="_blank" rel="noopener" class="contact-method__link">Conectar en LinkedIn</a>
                    </div>

                    <div class="contact-method">
                        <h3 class="contact-method__title">💻 GitHub</h3>
                        <p class="contact-method__description">Colaboración en código y proyectos open source</p>
                        <a href="{{ author.es.github }}" target="_blank" rel="noopener" class="contact-method__link">Seguir en GitHub</a>
                    </div>
                </div>

                <div class="availability">
                    <h3 class="availability__title">Disponibilidad Actual</h3>
                    <p class="availability__status">
                        🟡 <strong>Oportunidades Selectivas:</strong> Actualmente empleado a tiempo completo en ODEC, pero abierto a 
                        discutir proyectos de medio tiempo interesantes, consultorias u oportunidades futuras.
                    </p>
                </div>
            </div>

            <div class="contact-cta">
                <div class="cta-card">
                    <h3 class="cta-card__title">¿Listo para Iniciar una Conversación?</h3>
                    <p class="cta-card__description">
                        Típicamente respondo dentro de 24-48 horas. La mejor manera de contactarme es por correo 
                        donde podemos discutir tu proyecto en detalle.
                    </p>
                    <div class="cta-card__actions">
                        <a href="mailto:{{ author.es.email }}" class="btn btn--primary">
                            Enviar Correo
                        </a>
                        <a href="{{ author.es.linkedin }}" target="_blank" rel="noopener" class="btn btn--secondary">
                            Conectar en LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>