/* PostHog: analítica + grabación de visitas (session replay).
 * Proyecto "electromovilsanjuan.com" (us.posthog.com, proyecto 790409).
 * La clave de proyecto (phc_...) es pública por diseño: va en el navegador.
 * Arranca apenas se lee el HTML (defer); la librería se baja async y no frena la página.
 * Lo que la gente escribe en formularios queda tapado (maskAllInputs).
 * Clic a WhatsApp o teléfono → evento "contacto_click" con la página y el botón (data-cta).
 */
(function () {
  var KEY = 'phc_vVboGVY7TDhDnakkyVvuZKonWXx3UUcwT8Qk5MUzZwfK';
  if (KEY.indexOf('phc_') !== 0) return;
  // Solo producción y vistas previas de Vercel; nunca en localhost.
  var h = location.hostname;
  if (h !== 'electromovilsanjuan.com' && !/\.vercel\.app$/.test(h)) return;

  function start() {
    /* Snippet oficial de PostHog (loader con cola de llamadas). */
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

    window.posthog.init(KEY, {
      api_host: 'https://us.i.posthog.com',
      person_profiles: 'identified_only',
      capture_pageview: true,
      capture_pageleave: true,
      session_recording: { maskAllInputs: true },
    });
    // Variante del título (?g=alternadores, led, ...) para comparar en PostHog.
    window.posthog.register({ variante: window.__landingVariante || 'original' });
  }

  // Arranca ya (el script va con defer: corre al terminar de leer el HTML).
  // Antes esperaba el evento "load" y se perdían las visitas cortas: el 07/12/26
  // PostHog veía solo ~54% de los clics de Ads (outputs/investigacion_landings_posthog
  // en google-ads-automation). array.js se baja async: no frena lo que se ve.
  start();

  // Clics de contacto (WhatsApp / teléfono). Si PostHog aún no cargó, el stub los encola.
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a || !window.posthog) return;
    var href = a.getAttribute('href') || '';
    var canal = /wa\.me|whatsapp/i.test(href) ? 'whatsapp' : /^tel:/i.test(href) ? 'telefono' : null;
    if (!canal) return;
    window.posthog.capture('contacto_click', {
      canal: canal,
      // Landings: data-cta. Inicio (React): el link ya lleva ref_cta en la URL.
      cta: a.getAttribute('data-cta') || (href.match(/[?&]ref_cta=([^&]+)/) || [])[1] || null,
      pagina: location.pathname,
    });
  }, true);
})();
