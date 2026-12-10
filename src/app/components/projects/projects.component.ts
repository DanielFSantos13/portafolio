import { Component, Input } from '@angular/core';
import { Language } from '../../models/portfolio.models';

@Component({ selector: 'app-projects', standalone: true, templateUrl: './projects.component.html' })
export class ProjectsComponent {
  @Input({ required: true }) language!: Language;

  readonly projects = [
    {
      title: 'Arsotek S.A.S.',
      url: 'https://arsotek.com.co/',
      domain: 'arsotek.com.co',
      preview: 'arsotek-home.jpg',
      previewAlt: { es: 'Captura de la página de inicio de Arsotek', en: 'Screenshot of the Arsotek homepage' },
      previewWidth: 1248,
      previewHeight: 705,
      status: { es: 'Publicado', en: 'Live' },
      action: { es: 'Visitar sitio', en: 'Visit site' },
      role: { es: 'Desarrollador frontend principal', en: 'Lead frontend developer' },
      description: {
        es: 'Tienda en línea de productos electrónicos. Desarrollé componentes reutilizables a partir de diseños en Figma, integré el frontend con APIs REST y trabajé en el rendimiento y la usabilidad de la tienda.',
        en: 'An online electronics store. I built reusable components from Figma designs, connected the frontend to REST APIs, and worked on store performance and usability.'
      },
      technologies: ['Angular', 'TypeScript', 'HTML5', 'CSS3']
    },
    {
      title: 'Soon Time',
      url: 'https://danielfsantos13.github.io/portafolio/soon-time/',
      domain: 'Soon Time',
      preview: 'soon-time.png',
      previewAlt: { es: 'Logotipo de Soon Time', en: 'Soon Time logo' },
      previewWidth: 1152,
      previewHeight: 864,
      status: { es: 'Prototipo', en: 'Prototype' },
      action: { es: 'Probar demo', en: 'Try the demo' },
      role: { es: 'Proyecto personal · Aplicación web instalable', en: 'Personal project · Installable web app' },
      description: {
        es: 'Inventario doméstico para organizar las fechas de vencimiento de alimentos y medicamentos. Agrupa lotes por producto, filtra por fecha y ubicación, y permite descontar unidades con un gesto en el celular. Se puede agregar a la pantalla de inicio desde el navegador.',
        en: 'A household inventory for tracking expiration dates on food and medication. It groups batches by product, filters by date and location, and supports removing units with a swipe on mobile. You can add it to the home screen from your browser.'
      },
      technologies: ['JavaScript', 'HTML5', 'CSS3']
    }
  ];
}
