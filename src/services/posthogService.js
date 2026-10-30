/**
 * Servicio modular para la configuración y gestión de analíticas con PostHog.
 */
import posthog from 'posthog-js';

// Credenciales obtenidas desde las variables de entorno de Vite
export const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN;
export const POSTHOG_OPTIONS = {
  api_host: import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
  defaults: '2026-01-30',
  person_profiles: 'identified_only',
  capture_pageview: true,
  capture_pageleave: true,
};

/**
 * Registra un evento personalizado en PostHog.
 * @param {string} nombreEvento - Nombre descriptivo del evento en español o inglés.
 * @param {Object} [propiedades] - Propiedades adicionales del evento.
 */
export const registrarEventoPostHog = (nombreEvento, propiedades = {}) => {
  if (typeof window !== 'undefined' && POSTHOG_KEY) {
    posthog.capture(nombreEvento, propiedades);
  }
};

/**
 * Identifica a un usuario específico en PostHog (por ejemplo, tras autenticarse con Supabase).
 * @param {string} idUsuario - Identificador único del usuario.
 * @param {Object} [propiedadesUsuario] - Datos adicionales del usuario (correo, rol, escuela, etc.).
 */
export const identificarUsuarioPostHog = (idUsuario, propiedadesUsuario = {}) => {
  if (typeof window !== 'undefined' && POSTHOG_KEY && idUsuario) {
    posthog.identify(idUsuario, propiedadesUsuario);
  }
};
