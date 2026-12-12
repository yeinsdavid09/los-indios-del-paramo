// Must mirror public/admin/config.yml. Change both in the same commit.
// Objects are strict so a field added in the CMS but missing here fails the build
// instead of being silently dropped.
// Content is one file per locale: src/content/<collection>/<locale>/<file>.yaml,
// so entry ids look like "es/general" or "en/home".
import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const socialNetworks = ['instagram', 'facebook', 'tiktok', 'youtube', 'x', 'linkedin'] as const;

const settings = defineCollection({
  loader: glob({ pattern: '*/general.yaml', base: './src/content/settings' }),
  schema: ({ image }) =>
    z.strictObject({
      nombre: z.string().min(1),
      // Shorter name for the header logo; everywhere else uses nombre.
      nombre_corto: z.string().max(40).optional(),
      descripcion: z.string().min(1).max(160),
      logo: image().optional(),
      whatsapp: z.string().regex(/^\+\d{8,15}$/),
      whatsapp_mensaje: z.string().optional(),
      email: z.email().optional(),
      direccion: z.string().optional(),
      horarios: z
        .array(
          z.strictObject({
            dias: z.string(),
            horas: z.string(),
          }),
        )
        .optional(),
      redes: z
        .array(
          z.strictObject({
            red: z.enum(socialNetworks),
            url: z.url(),
            // Shown instead of the network name, e.g. a handle when there are two accounts.
            etiqueta: z.string().max(40).optional(),
          }),
        )
        .optional(),
      seo_imagen: image().optional(),
    }),
});

const navigation = defineCollection({
  loader: glob({ pattern: '*/navegacion.yaml', base: './src/content/settings' }),
  schema: z.strictObject({
    enlaces: z.array(
      z.strictObject({
        texto: z.string().min(1),
        // A section anchor (#contacto), a site path (/servicios) or a full URL.
        destino: z.string().regex(/^(#|\/|https?:\/\/)/),
      }),
    ),
    boton: z.string().max(30).optional(),
  }),
});

// A photo always travels with its description (accessibility).
const photo = (image: SchemaContext['image']) =>
  z.strictObject({
    foto: image(),
    foto_alt: z.string().min(1),
  });

const pages = defineCollection({
  loader: glob({ pattern: '*/*.yaml', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.strictObject({
      seo: z
        .strictObject({
          titulo: z.string().max(60).optional(),
          descripcion: z.string().max(160).optional(),
          imagen: image().optional(),
        })
        .optional(),
      hero: z.strictObject({
        titulo: z.string().max(60),
        frase: z.string().min(1).max(120),
        cta_escuchar: z.string().min(1).max(30),
        cta_ficha: z.string().min(1).max(30),
        fondo: image(),
        fondo_alt: z.string().min(1),
      }),
      quienes: z
        .strictObject({
          titulo: z.string().min(1).max(70),
          bio: z.string().min(1).max(120),
          parrafos: z.array(z.string().min(1)).min(1).max(4),
          foto: image().optional(),
          foto_alt: z.string().max(200).optional(),
        })
        .refine((value) => !value.foto || value.foto_alt, {
          message: 'Describe la foto (foto_alt).',
          path: ['foto_alt'],
        }),
      sonido: z.strictObject({
        titulo: z.string().min(1).max(70),
        intro: z.string().max(300).optional(),
        instrumentos: z
          .array(
            z.strictObject({
              nombre: z.string().min(1).max(40),
              descripcion: z.string().min(1).max(70),
            }),
          )
          .min(1),
      }),
      integrantes: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(300).optional(),
        lista: z
          .array(
            z
              .strictObject({
                nombre: z.string().min(1).max(40),
                rol: z.string().min(1).max(60),
                foto: image().optional(),
                foto_alt: z.string().max(160).optional(),
              })
              .refine((member) => !member.foto || member.foto_alt, {
                message: 'Describe la foto del integrante (foto_alt).',
                path: ['foto_alt'],
              }),
          )
          .min(1),
      }),
      trayectoria: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(300).optional(),
        hitos: z
          .array(
            z.strictObject({
              // YYYY-MM, or YYYY when the month is unknown, or YYYY-YYYY for repeated
              // editions. The site formats it per locale and sorts by it.
              fecha: z.string().regex(/^\d{4}(-(0[1-9]|1[0-2])|-\d{4})?$/),
              titulo: z.string().min(1).max(100),
              lugar: z.string().max(100).optional(),
              aliado: z.string().max(100).optional(),
              convocatoria: z.boolean().default(false),
            }),
          )
          .min(1),
      }),
      aliados: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(300).optional(),
        lista: z
          .array(
            z
              .strictObject({
                nombre: z.string().min(1).max(60),
                logo: image().optional(),
                logo_alt: z.string().max(160).optional(),
                // Official website or social profile; the logo links there in a new tab.
                url: z.string().url().regex(/^https?:\/\//).optional(),
              })
              .refine((partner) => !partner.logo || partner.logo_alt, {
                message: 'Describe el logo (logo_alt).',
                path: ['logo_alt'],
              }),
          )
          .min(1),
      }),
      rueda: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(400).optional(),
        fotos: z.array(photo(image)).min(3).max(8),
      }),
      escuchanos: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(300).optional(),
        cancion: z.string().min(1).max(60),
        spotify_url: z.url(),
        youtube_url: z.url(),
      }),
      ficha: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(300).optional(),
        musicos: z.string().min(1).max(10),
        formatos: z
          .array(
            z.strictObject({
              nombre: z.string().min(1).max(80),
              duracion: z.string().min(1).max(30),
            }),
          )
          .min(1),
        // Sample set list; optional.
        repertorio: z
          .array(
            z.strictObject({
              titulo: z.string().min(1).max(80),
              ritmo: z.string().min(1).max(40),
            }),
          )
          .optional(),
        rider: z.array(z.string().min(1).max(120)).min(1),
        dossier_texto: z.string().min(1).max(30),
        // A file in /public (/dossier.pdf), a full URL, or # while there is none yet.
        dossier_url: z.string().regex(/^(#|\/|https?:\/\/)/),
      }),
      contacto: z.strictObject({
        titulo: z.string().min(1).max(70),
        texto: z.string().max(300).optional(),
        ciudad: z.string().min(1).max(60),
      }),
    }),
});

export const collections = { settings, navigation, pages };
