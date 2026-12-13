import type { LocaleCode } from './locales';

// Public stream ID only. No tag, consent notice or requests without a real ID.
const measurementId = import.meta.env.PUBLIC_GA_MEASUREMENT_ID || '';
export const analyticsId = /^G-[A-Z0-9]+$/.test(measurementId) ? measurementId : '';
export const privacyCopy = {
  es: {
    title: '¿Me ayudás a mejorar la web?',
    text: 'Con tu permiso, uso cookies de Google Analytics para contar visitas, ver dónde hacés clic y saber desde qué zona me visitás. La ubicación es aproximada. No recopilo datos sensibles.',
    customize: 'Personalizar',
    accept: 'Aceptar',
    close: 'Cerrar sin guardar',
    visits: 'Visitas y zona aproximada',
    clicks: 'Clics y copias',
    requires: 'Requiere activar las visitas.',
    save: 'Guardar',
    back: 'Volver',
    privacy: 'Privacidad',
    preferences: 'Cookies'
  },
  en: {
    title: 'Help me improve this site?',
    text: 'With your permission, I use Google Analytics cookies to count visits, see what you click and get a rough idea of where you visit from. I don’t collect sensitive information.',
    customize: 'Customize',
    accept: 'Accept',
    close: 'Close without saving',
    visits: 'Visits and approximate location',
    clicks: 'Clicks and copies',
    requires: 'Requires visits to be enabled.',
    save: 'Save',
    back: 'Back',
    privacy: 'Privacy (Spanish)',
    preferences: 'Cookies'
  },
  pt: {
    title: 'Me ajuda a melhorar o site?',
    text: 'Com sua permissão, uso cookies do Google Analytics para contar visitas, ver onde você clica e ter uma ideia da região de onde você acessa o site. Não coleto dados sensíveis.',
    customize: 'Personalizar',
    accept: 'Aceitar',
    close: 'Fechar sem salvar',
    visits: 'Visitas e região aproximada',
    clicks: 'Cliques e cópias',
    requires: 'Requer ativar as visitas.',
    save: 'Salvar',
    back: 'Voltar',
    privacy: 'Privacidade (espanhol)',
    preferences: 'Cookies'
  },
  fr: {
    title: 'Un coup de main pour améliorer le site ?',
    text: 'Avec votre accord, j’utilise les cookies de Google Analytics pour compter les visites, voir où vous cliquez et estimer votre région. Je ne recueille pas de données sensibles.',
    customize: 'Personnaliser',
    accept: 'Accepter',
    close: 'Fermer sans enregistrer',
    visits: 'Visites et région approximative',
    clicks: 'Clics et copies',
    requires: 'Nécessite d’activer les visites.',
    save: 'Enregistrer',
    back: 'Retour',
    privacy: 'Confidentialité (espagnol)',
    preferences: 'Cookies'
  },
  ja: {
    title: 'サイトの改善にご協力いただけますか？',
    text: 'ご同意いただいた場合、Google Analytics の Cookie を使い、訪問数やクリックした箇所、おおよその地域を把握します。機微な情報は収集しません。',
    customize: '設定する',
    accept: '同意する',
    close: '保存せずに閉じる',
    visits: '訪問数とおおよその地域',
    clicks: 'クリックとコピー',
    requires: '訪問数の計測を有効にしてください。',
    save: '保存',
    back: '戻る',
    privacy: 'プライバシー（スペイン語）',
    preferences: 'Cookie'
  }
} satisfies Record<LocaleCode, Record<string, string>>;
