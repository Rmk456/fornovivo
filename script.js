/* ==========================================================================
   FORNO VIVO — Interactive Craft Pizzeria Application (RU / RO, MDL, WhatsApp)
   100% Offline-Safe • Built-in SVG Icons & Culinary Artwork • Zero Blocking
   ========================================================================== */

(() => {
  'use strict';

  const CONFIG = {
    whatsappNumber: '37369000000',
    phoneDisplay: '+373 69 000 000',
    freeDeliveryThreshold: 300,
    deliveryFee: 45,
    storageKeys: {
      lang: 'forno_vivo_lang',
      cart: 'forno_vivo_cart',
      promo: 'forno_vivo_promo',
      bdayMeta: 'forno_vivo_bday_meta'
    }
  };

  /* ------------------------------------------------------------------------
     0. BUILT-IN INLINE SVG ICONS (36 Lucide Icons — Instant, Zero CDN Wait)
     ------------------------------------------------------------------------ */
  const BUILTIN_ICONS = {
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'banknote': '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    'cake': '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/>',
    'calendar-check': '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    'check-check': '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
    'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'flame': '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    'gift': '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    'headphones': '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    'leaf': '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    'message-square-heart': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M14.8 7.5a1.84 1.84 0 0 0-2.6 0l-.2.3-.3-.3a1.84 1.84 0 1 0-2.4 2.8L12 13l2.7-2.7c.9-.9.8-2.1.1-2.8"/>',
    'party-popper': '<path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'phone-call': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/><path d="M14.05 2a9 9 0 0 1 8 7.94"/><path d="M14.05 6A5 5 0 0 1 18 10"/>',
    'phone-forwarded': '<polyline points="18 2 22 6 18 10"/><line x1="14" x2="22" y1="6" y2="6"/><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'pizza': '<path d="M15 11h.01"/><path d="M11 15h.01"/><path d="M16 16h.01"/><path d="m2 16 20 6-6-20A20 20 0 0 0 2 16"/><path d="M5.71 17.11a17.04 17.04 0 0 1 11.4-11.4"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    'search-x': '<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'send': '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    'sparkles': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
    'timer': '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
    'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    'truck': '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };

  /* Artisanal Culinary Vector Emblem Backdrops (Shown Instantly & Offline) */
  const CATEGORY_ARTWORK = {
    pizza: `
      <svg viewBox="0 0 120 120" class="w-24 h-24 text-cream/30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="60" cy="60" r="44" stroke-dasharray="6 4"/>
        <circle cx="60" cy="60" r="36"/>
        <path d="M60 24v72M24 60h72M35 35l50 50M85 35L35 85" opacity="0.45"/>
        <circle cx="47" cy="46" r="5" fill="currentColor" opacity="0.5"/>
        <circle cx="72" cy="48" r="4.5" fill="currentColor" opacity="0.5"/>
        <circle cx="52" cy="73" r="5" fill="currentColor" opacity="0.5"/>
        <circle cx="71" cy="70" r="4" fill="currentColor" opacity="0.5"/>
      </svg>`,
    burgers: `
      <svg viewBox="0 0 120 120" class="w-24 h-24 text-cream/30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M26 52c0-18 15-30 34-30s34 12 34 30H26Z"/>
        <path d="M22 63c8-4 16 4 24 0s16 4 24 0 16 4 28 0"/>
        <rect x="25" y="71" width="70" height="10" rx="5"/>
        <path d="M28 88h64a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8Z"/>
      </svg>`,
    pasta: `
      <svg viewBox="0 0 120 120" class="w-24 h-24 text-cream/35" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 68h76a34 34 0 0 1-34 26H56A34 34 0 0 1 22 68Z"/>
        <path d="M34 62c8-14 22-18 36-12s18 6 22 12"/>
        <path d="M42 54c10-10 24-10 36 0"/>
        <path d="M45 28v16M55 28v16M65 28v16M55 44v10"/>
      </svg>`,
    drinks: `
      <svg viewBox="0 0 120 120" class="w-24 h-24 text-cream/35" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M38 36h44l-6 56a8 8 0 0 1-8 7H52a8 8 0 0 1-8-7l-6-56Z"/>
        <path d="M35 54c12-4 22 4 34 0s12 2 16 0"/>
        <path d="M66 36l8-16h10"/>
        <circle cx="38" cy="36" r="10"/>
      </svg>`,
    combo: `
      <svg viewBox="0 0 120 120" class="w-24 h-24 text-cream/30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="26" y="46" width="68" height="14" rx="4"/>
        <path d="M32 60v32a6 6 0 0 0 6 6h44a6 6 0 0 0 6-6V60"/>
        <path d="M60 46v52"/>
        <path d="M60 46c-10 0-18-6-18-13s9-10 18 2c9-12 18-9 18-2s-8 13-18 13Z"/>
      </svg>`
  };

  /* ------------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (RU / RO)
     ------------------------------------------------------------------------ */
  const I18N = {
    ru: {
      page_title: 'FORNO VIVO — Крафтовая пиццерия с доставкой в Молдове',
      topbar_oven: 'Печь 450°C активна • Кишинёв',
      topbar_free_delivery: 'Бесплатная доставка от 300 MDL',
      brand_sub: 'Pizza Artigianale • Moldova',
      nav_menu: 'Меню',
      nav_promos: 'Акции',
      nav_delivery: 'Печь и доставка',
      nav_contacts: 'Контакты',
      btn_callback: 'Перезвоните',
      btn_callback_full: 'Заказать звонок / Бронь',

      hero_badge: 'Ремесленное тесто 48ч ферментации • Мука Caputo 00',
      hero_title_1: 'Итальянская пицца ',
      hero_title_accent: 'из живого огня ',
      hero_title_2: 'с хрустящей корочкой',
      hero_subtitle: 'Выпекаем в дровяной печи при 450°C за 90 секунд: томаты San Marzano DOP, тягучая моцарелла Fior di Latte, свежий базилик и щедрые крафтовые начинки с доставкой по всему Кишинёву.',

      timer_kicker: 'Гарантия скорости FORNO VIVO',
      timer_live_tag: 'LIVE',
      timer_headline: 'Доставка за 35 минут или пицца бесплатно',
      timer_rules_btn: 'Как работает сертификат на бесплатную пиццу?',
      timer_slot_label: 'Слот доставки',

      hero_cta_menu: 'Выбрать горячую пиццу',
      hero_cta_promo: 'Акция 2+1 и скидки',
      stat_oven: 'Живой огонь в печи',
      stat_rating: '2 800+ отзывов в MD',
      stat_free: 'Доставка за 0 лей',

      hero_card_fresh: 'Базилик и Fior di Latte каждое утро',
      hero_hit_label: '🔥 Хит дровяной печи • 30 см',
      hero_hit_name: 'Дьявола Пиканте с Ндуйей',
      hero_hit_desc: 'Калабрийская ндуйя, салями пиканте, мёд чили • 165 MDL',
      btn_quick_add: 'В корзину',

      menu_kicker: 'Меню гастрономии',
      menu_title: 'Горячее меню FORNO VIVO',
      menu_subtitle: 'Выберите диаметр пиццы 30 см или 40 см — цена и вес пересчитаются мгновенно.',
      cat_all: 'Все',
      cat_pizza: 'Пицца',
      cat_burgers: 'Бургеры',
      cat_pasta: 'Паста',
      cat_drinks: 'Напитки',
      cat_combo: 'Комбо',
      filter_spicy: 'Острое',
      filter_veg: 'Вегетарианское',
      empty_filter_title: 'В этой категории нет таких блюд',
      empty_filter_desc: 'Попробуйте отключить один из фильтров или посмотреть все категории меню.',
      btn_reset_filters: 'Сбросить фильтры',

      promos_kicker: 'Щедрые традиции Италии',
      promos_title: 'Акции и подарки для гостей',
      promos_subtitle: 'Активируйте любимую акцию одним нажатием — скидка автоматически рассчитается в вашей корзине.',
      promo_21_badge: 'Акция 2 + 1 = 2',
      promo_21_title: 'Каждая 3-я пицца в заказе — бесплатно!',
      promo_21_desc: 'Добавьте любые 3 пиццы (30 см или 40 см) в корзину, активируйте акцию, и пицца с наименьшей стоимостью станет за 0 MDL автоматически.',
      promo_code_label: 'Промо-режим корзины:',
      promo_21_btn: 'Активировать 2+1 и выбрать пиццу',
      promo_bday_badge: 'Именинникам -15%',
      promo_bday_title: 'Скидка -15% на всё меню в День рождения',
      promo_bday_desc: 'Действует 3 дня до и 3 дня после праздника! Плюс комплимент от шефа — тёплая сладкая фокачча с рикоттой и фисташкой к вашему заказу.',
      promo_bday_valid: 'По паспорту или ID курьеру',
      promo_bday_btn: 'Получить скидку -15%',

      catering_title: 'Планируете корпоратив, вечер с друзьями или ужин в зале у печи?',
      catering_desc: 'Подготовим предзаказ к точному времени или забронируем уютный столик на ул. Вероника Микле, 7 в центре Кишинёва.',
      catering_btn: 'Бронь стола / Предзаказ',

      craft_kicker: 'Философия FORNO VIVO',
      craft_title: 'Почему наша пицца приезжает такой, будто её только достали из печи',
      craft_desc: 'Мы объединили неаполитанскую школу пиццайоло с молдавским гостеприимством. Каждая коробка имеет вентиляционные клапаны против конденсата, а курьеры везут заказ в термосумках с индукционным подогревом 65°C.',
      deliv_card1_title: 'Все сектора Кишинёва',
      deliv_card1_desc: 'Центр, Ботаника, Рышкановка, Буюканы, Чеканы и Телецентр — 35 минут. Бесплатно от 300 MDL (до 300 MDL — всего 45 MDL).',
      deliv_card2_title: 'Удобная оплата в MDL',
      deliv_card2_desc: 'Оплата наличными в леях или банковской картой / Apple Pay / Google Pay через терминал у курьера.',

      direct_kicker: 'Всегда на связи',
      direct_title: 'Быстрая связь за 1 клик',
      direct_desc: 'Хотите уточнить состав, заказать доставку за пределы города (Дурлешты, Ставчены, Яловены) или изменить заказ? Напишите или позвоните нам напрямую:',
      btn_call_now: 'Позвонить',
      hotline_label: 'Горячая линия доставки Кишинёв:',
      btn_request_call: 'Перезвоните мне за 2 мин',

      footer_about: 'Крафтовая пиццерия современной итальянской гастрономии в сердце Кишинёва. Дровяная печь, отборные ингредиенты DOP и честная доставка за 35 минут.',
      footer_hours_title: 'График работы',
      hours_mon_thu: 'Пн – Чт:',
      hours_fri_sun: 'Пт – Вс:',
      hours_status: 'Принимаем заказы на доставку и самовывоз',
      footer_nav_title: 'Разделы',
      footer_sla_link: 'Условия «35 минут»',
      footer_book_link: 'Бронь столика',
      footer_contacts_title: 'Контакты в Молдове',
      footer_address: 'ул. Вероника Микле, 7, мун. Кишинёв, Молдова, MD-2012',
      footer_rights: 'Все права защищены.',
      footer_prices_note: 'Все цены указаны в молдавских леях (MDL) с учётом НДС.',

      fab_cart_label: 'Корзина',
      cart_title: 'Ваш заказ',
      cart_clear: 'Очистить',
      cart_empty_title: 'В корзине пока пусто',
      cart_empty_desc: 'Добавьте горячую крафтовую пиццу, пасту или комбо — привезём за 35 минут!',
      cart_go_menu: 'Перейти к меню',
      cart_promo_heading: 'Акции для заказа',
      cart_promo_remove: 'Сбросить',
      cart_promo_21: '🍕 Акция 2+1',
      cart_promo_21_hint: 'От 3 пицц в корзине',
      cart_promo_bday: '🎂 Именинник -15%',
      cart_promo_bday_hint: 'Скидка -15% на меню',

      checkout_heading: 'Данные для доставки',
      label_name: 'Ваше имя *',
      label_phone: 'Телефон (Молдова) *',
      label_address: 'Адрес в Кишинёве (улица, дом, кв.) *',
      label_comment: 'Комментарий к заказу',
      label_payment: 'Способ оплаты курьеру *',
      pay_cash: 'Наличные',
      pay_card: 'Картой курьеру',
      ph_name: 'Например, Александр',
      ph_address: 'ул. Штефан чел Маре 128, кв. 14',
      ph_comment: 'Код домофона, этаж или пожелания',

      sum_subtotal: 'Сумма блюд:',
      sum_discount: 'Скидка по акции:',
      sum_delivery: 'Доставка:',
      sum_total: 'Итого к оплате:',
      btn_whatsapp_order: 'Отправить заказ в WhatsApp',

      modal_cb_title: 'Обратный звонок или бронь стола',
      modal_cb_desc: 'Оставьте номер — администратор FORNO VIVO свяжется с вами в течение 2 минут или подтвердит бронь в WhatsApp.',
      modal_cb_topic_label: 'Повод обращения',
      cb_opt_call: 'Помощь с заказом по телефону',
      cb_opt_table: 'Бронь столика в зале у печи',
      cb_opt_catering: 'Предзаказ на компанию / в офис',
      modal_cb_submit: 'Жду звонка',
      modal_cb_wa: 'Написать в WhatsApp',

      modal_bday_title: 'Скидка именинника -15%',
      modal_bday_desc: 'Укажите ваше имя и дату рождения — мы сразу применим скидку -15% и добавим отметку о сладкой фокачче в ваш чек!',
      modal_bday_date_label: 'Дата рождения *',
      modal_bday_activate: 'Активировать -15% в корзине',

      modal_sla_title: 'Правила гарантии «35 минут или пицца бесплатно»',
      sla_rule_1: 'Таймер 35 минут запускается с момента подтверждения заказа оператором или в WhatsApp по всем секторам Кишинёва.',
      sla_rule_2: 'Если курьер опоздает хотя бы на 1 минуту, вы получаете именной промо-сертификат на любую пиццу 30 см бесплатно к следующему заказу.',
      sla_rule_3: 'Гарантия распространяется на заказы до 5 пицц в пределах мун. Кишинёв (Центр, Ботаника, Рышкановка, Буюканы, Чеканы, Телецентр).',
      modal_got_it: 'Отлично, перейти к выбору',

      receipt_modal_title: 'Чек сформирован для WhatsApp!',
      receipt_modal_sub: 'Нажмите кнопку ниже, если окно WhatsApp не открылось автоматически.',
      receipt_open_wa: 'Открыть в WhatsApp',
      receipt_copy_btn: 'Скопировать чек',

      size_30: '30 см',
      size_40: '40 см',
      unit_g: 'г',
      unit_ml: 'мл',
      unit_pcs: 'шт.',
      add_to_cart: 'В корзину',
      added_feedback: 'Добавлено ✓',
      items_count_suffix: 'блюд',
      cart_positions: 'позиций в корзине',
      badge_spicy: 'Острое',
      badge_veg: 'Вегетарианское',
      badge_hit: 'Хит печи',
      badge_chef: 'От шефа',
      free_word: 'Бесплатно',
      deliv_add_more: 'Добавьте ещё на {amount} MDL для бесплатной доставки',
      deliv_unlocked: 'Бесплатная доставка от 300 MDL активирована! 🎉',
      promo_21_applied: 'Акция 2+1 активна: бесплатных пицц — {count} (-{discount} MDL)',
      promo_21_need_more: 'Акция 2+1 выбрана: добавьте ещё {need} пиццу(ы) для подарка',
      promo_bday_applied: 'Скидка именинника -15% активна (-{discount} MDL + сладкая фокачча)',
      toast_added: '«{name}» добавлено в корзину',
      toast_cleared: 'Корзина очищена',
      toast_timer_reset: 'Слот обновлён: доставка за 35 минут с момента заказа!',
      toast_promo_21: 'Акция 2+1 активирована! Выберите любые 3 пиццы',
      toast_promo_bday: 'Скидка именинника -15% активирована в корзине! 🎂',
      toast_cb_success: 'Спасибо, {name}! Перезвоним на {phone} в течение 2 минут.',
      toast_copied: 'Чек скопирован в буфер обмена!',
      err_name: 'Пожалуйста, укажите ваше имя (минимум 2 символа).',
      err_phone: 'Укажите корректный номер телефона в Молдове (+373...).',
      err_address: 'Укажите улицу и номер дома для курьера.',
      err_bday_date: 'Пожалуйста, выберите дату рождения.'
    },

    ro: {
      page_title: 'FORNO VIVO — Pizzerie artizanală cu livrare în Moldova',
      topbar_oven: 'Cuptorul 450°C este activ • Chișinău',
      topbar_free_delivery: 'Livrare gratuită de la 300 MDL',
      brand_sub: 'Pizza Artigianale • Moldova',
      nav_menu: 'Meniu',
      nav_promos: 'Oferte',
      nav_delivery: 'Cuptor & Livrare',
      nav_contacts: 'Contacte',
      btn_callback: 'Sună-mă',
      btn_callback_full: 'Solicită apel / Rezervare',

      hero_badge: 'Aluat artizanal maturizat 48h • Făină Caputo 00',
      hero_title_1: 'Pizza italiană ',
      hero_title_accent: 'la foc viu ',
      hero_title_2: 'cu crustă crocantă',
      hero_subtitle: 'Coacem în cuptorul pe lemne la 450°C în doar 90 de secunde: roșii San Marzano DOP, mozzarella Fior di Latte, busuioc proaspăt și ingrediente artizanale cu livrare în tot Chișinăul.',

      timer_kicker: 'Garanția vitezei FORNO VIVO',
      timer_live_tag: 'LIVE',
      timer_headline: 'Livrare în 35 de minute sau pizza gratis',
      timer_rules_btn: 'Cum funcționează certificatul pentru pizza gratuită?',
      timer_slot_label: 'Slot livrare',

      hero_cta_menu: 'Alege pizza fierbinte',
      hero_cta_promo: 'Oferta 2+1 & reduceri',
      stat_oven: 'Foc viu în cuptor',
      stat_rating: '2 800+ recenzii în MD',
      stat_free: 'Livrare 0 lei',

      hero_card_fresh: 'Busuioc & Fior di Latte în fiecare dimineață',
      hero_hit_label: '🔥 Hitul cuptorului • 30 cm',
      hero_hit_name: "Diavola Piccante cu 'Nduja",
      hero_hit_desc: "Nduja calabreză, salam picant, miere cu chili • 165 MDL",
      btn_quick_add: 'În coș',

      menu_kicker: 'Gastronomie italiană',
      menu_title: 'Meniul fierbinte FORNO VIVO',
      menu_subtitle: 'Alege diametrul pizzei 30 cm sau 40 cm — prețul și gramajul se recalculează instant.',
      cat_all: 'Toate',
      cat_pizza: 'Pizza',
      cat_burgers: 'Burgere',
      cat_pasta: 'Paste',
      cat_drinks: 'Băuturi',
      cat_combo: 'Combo',
      filter_spicy: 'Picant',
      filter_veg: 'Vegetarian',
      empty_filter_title: 'Nu am găsit preparate cu aceste filtre',
      empty_filter_desc: 'Încearcă să dezactivezi unul dintre filtre sau vezi toate categoriile.',
      btn_reset_filters: 'Resetează filtrele',

      promos_kicker: 'Tradiții generoase din Italia',
      promos_title: 'Oferte și cadouri pentru oaspeți',
      promos_subtitle: 'Activează oferta preferată cu un singur click — reducerea se calculează automat în coș.',
      promo_21_badge: 'Oferta 2 + 1 = 2',
      promo_21_title: 'Fiecare a 3-a pizza din comandă — GRATIS!',
      promo_21_desc: 'Adaugă oricare 3 pizza (30 cm sau 40 cm) în coș, activează oferta, iar pizza cu cel mai mic preț devine 0 MDL automat.',
      promo_code_label: 'Regim promo în coș:',
      promo_21_btn: 'Activează 2+1 și alege pizza',
      promo_bday_badge: 'Omagiați -15%',
      promo_bday_title: 'Reducere -15% la tot meniul de Ziua de Naștere',
      promo_bday_desc: 'Valabilă 3 zile înainte și 3 zile după sărbătoare! Plus cadou din partea bucătarului-șef — focaccia dulce caldă cu ricotta și fistic.',
      promo_bday_valid: 'Cu buletinul la curier',
      promo_bday_btn: 'Obține reducerea -15%',

      catering_title: 'Planifici o petrecere la birou, o seară cu prietenii sau o cină lângă cuptor?',
      catering_desc: 'Pregătim precomanda la ora exactă sau rezervăm o masă confortabilă pe str. Veronica Micle 7, în centrul Chișinăului.',
      catering_btn: 'Rezervare masă / Precomandă',

      craft_kicker: 'Filosofia FORNO VIVO',
      craft_title: 'De ce pizza noastră ajunge ca și cum tocmai a fost scoasă din cuptor',
      craft_desc: 'Am îmbinat școala napolitană de pizzaiolo cu ospitalitatea moldovenească. Fiecare cutie are valve anti-condens, iar curierii folosesc genți termo cu încălzire la 65°C.',
      deliv_card1_title: 'Toate sectoarele din Chișinău',
      deliv_card1_desc: 'Centru, Botanica, Rîșcani, Buiucani, Ciocana și Telecentru — 35 minute. Gratuit de la 300 MDL (sub 300 MDL — doar 45 MDL).',
      deliv_card2_title: 'Plată comodă în MDL',
      deliv_card2_desc: 'Achitare în numerar (lei) sau cu cardul bancar / Apple Pay / Google Pay la terminalul curierului.',

      direct_kicker: 'Mereu aproape',
      direct_title: 'Contact rapid dintr-un click',
      direct_desc: 'Dorești să precizezi ingredientele, să comanzi în suburbii (Durlești, Stăuceni, Ialoveni) sau să modifici comanda? Scrie-ne sau sună-ne direct:',
      btn_call_now: 'Sună acum',
      hotline_label: 'Linia fierbinte livrare Chișinău:',
      btn_request_call: 'Sună-mă în 2 min',

      footer_about: 'Pizzerie artizanală de gastronomie italiană modernă în inima Chișinăului. Cuptor pe lemne, ingrediente DOP și livrare onestă în 35 de minute.',
      footer_hours_title: 'Program de lucru',
      hours_mon_thu: 'Lu – Jo:',
      hours_fri_sun: 'Vi – Du:',
      hours_status: 'Preluăm comenzi pentru livrare și la pachet',
      footer_nav_title: 'Secțiuni',
      footer_sla_link: 'Regulament „35 minute”',
      footer_book_link: 'Rezervare masă',
      footer_contacts_title: 'Contacte în Moldova',
      footer_address: 'str. Veronica Micle 7, mun. Chișinău, Moldova, MD-2012',
      footer_rights: 'Toate drepturile rezervate.',
      footer_prices_note: 'Toate prețurile sunt indicate în lei moldovenești (MDL), TVA inclus.',

      fab_cart_label: 'Coșul tău',
      cart_title: 'Comanda ta',
      cart_clear: 'Golește',
      cart_empty_title: 'Coșul este gol momentan',
      cart_empty_desc: 'Adaugă o pizza artizanală fierbinte, paste sau un combo — livrăm în 35 de minute!',
      cart_go_menu: 'Mergi la meniu',
      cart_promo_heading: 'Oferte pentru comandă',
      cart_promo_remove: 'Anulează',
      cart_promo_21: '🍕 Oferta 2+1',
      cart_promo_21_hint: 'De la 3 pizza în coș',
      cart_promo_bday: '🎂 Omagiat -15%',
      cart_promo_bday_hint: 'Reducere -15% la meniu',

      checkout_heading: 'Date pentru livrare',
      label_name: 'Numele tău *',
      label_phone: 'Telefon (Moldova) *',
      label_address: 'Adresa în Chișinău (strada, nr., ap.) *',
      label_comment: 'Comentariu la comandă',
      label_payment: 'Metoda de plată la curier *',
      pay_cash: 'Numerar',
      pay_card: 'Card la curier',
      ph_name: 'De exemplu, Alexandru',
      ph_address: 'bd. Ștefan cel Mare 128, ap. 14',
      ph_comment: 'Cod interfon, etaj sau preferințe',

      sum_subtotal: 'Subtotal produse:',
      sum_discount: 'Reducere promo:',
      sum_delivery: 'Livrare:',
      sum_total: 'Total de plată:',
      btn_whatsapp_order: 'Trimite comanda pe WhatsApp',

      modal_cb_title: 'Apel invers sau rezervare masă',
      modal_cb_desc: 'Lasă numărul tău — administratorul FORNO VIVO te va contacta în 2 minute sau va confirma rezervarea pe WhatsApp.',
      modal_cb_topic_label: 'Motivul solicitării',
      cb_opt_call: 'Ajutor cu comanda la telefon',
      cb_opt_table: 'Rezervare masă lângă cuptor',
      cb_opt_catering: 'Precomandă pentru oficiu / eveniment',
      modal_cb_submit: 'Aștept apelul',
      modal_cb_wa: 'Scrie pe WhatsApp',

      modal_bday_title: 'Reducere de Ziua de Naștere -15%',
      modal_bday_desc: 'Introdu numele și data nașterii — aplicăm imediat reducerea de -15% și adăugăm focaccia dulce cadou în bonul tău!',
      modal_bday_date_label: 'Data nașterii *',
      modal_bday_activate: 'Activează -15% în coș',

      modal_sla_title: 'Regulamentul garanției „35 de minute sau pizza gratis”',
      sla_rule_1: 'Cronometrul de 35 de minute pornește din momentul confirmării comenzii de către operator sau pe WhatsApp în toate sectoarele Chișinăului.',
      sla_rule_2: 'Dacă curierul întârzie chiar și cu 1 minut, primești un certificat nominal pentru o pizza de 30 cm gratuită la următoarea comandă.',
      sla_rule_3: 'Garanția este valabilă pentru comenzile de până la 5 pizza în raza mun. Chișinău (Centru, Botanica, Rîșcani, Buiucani, Ciocana, Telecentru).',
      modal_got_it: 'Perfect, merg la meniu',

      receipt_modal_title: 'Bonul pentru WhatsApp este gata!',
      receipt_modal_sub: 'Apasă butonul de mai jos dacă fereastra WhatsApp nu s-a deschis automat.',
      receipt_open_wa: 'Deschide în WhatsApp',
      receipt_copy_btn: 'Copiază bonul',

      size_30: '30 cm',
      size_40: '40 cm',
      unit_g: 'g',
      unit_ml: 'ml',
      unit_pcs: 'buc.',
      add_to_cart: 'În coș',
      added_feedback: 'Adăugat ✓',
      items_count_suffix: 'preparate',
      cart_positions: 'produse în coș',
      badge_spicy: 'Picant',
      badge_veg: 'Vegetarian',
      badge_hit: 'Hitul casei',
      badge_chef: 'Chef Special',
      free_word: 'Gratuit',
      deliv_add_more: 'Mai adaugă de {amount} MDL pentru livrare gratuită',
      deliv_unlocked: 'Livrarea gratuită de la 300 MDL este activată! 🎉',
      promo_21_applied: 'Oferta 2+1 activă: pizza gratis — {count} (-{discount} MDL)',
      promo_21_need_more: 'Oferta 2+1 selectată: mai adaugă {need} pizza pentru cadou',
      promo_bday_applied: 'Reducerea -15% este activă (-{discount} MDL + focaccia dulce)',
      toast_added: '„{name}” a fost adăugat în coș',
      toast_cleared: 'Coșul a fost golit',
      toast_timer_reset: 'Slot actualizat: livrare în 35 de minute de la confirmare!',
      toast_promo_21: 'Oferta 2+1 a fost activată! Alege oricare 3 pizza',
      toast_promo_bday: 'Reducerea -15% de Ziua de Naștere a fost activată! 🎂',
      toast_cb_success: 'Mulțumim, {name}! Te sunăm la {phone} în cel mult 2 minute.',
      toast_copied: 'Bonul a fost copiat!',
      err_name: 'Te rugăm să introduci numele tău (minim 2 caractere).',
      err_phone: 'Introdu un număr de telefon valid din Moldova (+373...).',
      err_address: 'Indică strada și numărul blocului pentru curier.',
      err_bday_date: 'Te rugăm să selectezi data nașterii.'
    }
  };

  /* ------------------------------------------------------------------------
     2. MENU CATALOG (20 Craft Dishes across 5 Categories in RU & RO)
     ------------------------------------------------------------------------ */
  const MENU_ITEMS = [
    {
      id: 'margherita',
      category: 'pizza',
      spicy: false,
      veg: true,
      badge: 'hit',
      image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=800&q=80',
      sizes: {
        '30': { price: 135, weight: 460 },
        '40': { price: 195, weight: 790 }
      },
      ru: {
        name: 'Маргарита Вераче DOP',
        desc: 'Соус из томатов San Marzano DOP, свежая моцарелла Fior di Latte, пармезан 24 мес., зелёный базилик и масло Extra Virgin.'
      },
      ro: {
        name: 'Margherita Verace DOP',
        desc: 'Sos din roșii San Marzano DOP, mozzarella proaspătă Fior di Latte, parmezan 24 luni, busuioc verde și ulei Extra Virgin.'
      }
    },
    {
      id: 'diavola',
      category: 'pizza',
      spicy: true,
      veg: false,
      badge: 'hit',
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
      sizes: {
        '30': { price: 165, weight: 510 },
        '40': { price: 235, weight: 860 }
      },
      ru: {
        name: 'Дьявола Пиканте с Ндуйей',
        desc: 'Пикантная салями спианата, калабрийская ндуйя, моцарелла Fior di Latte, печёный перец и капля пряного мёда чили.'
      },
      ro: {
        name: "Diavola Piccante cu 'Nduja",
        desc: "Salam picant Spianata, 'nduja calabreză, mozzarella Fior di Latte, ardei copt și un strop de miere infuzată cu chili."
      }
    },
    {
      id: 'quattro-formaggi',
      category: 'pizza',
      spicy: false,
      veg: true,
      badge: null,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      sizes: {
        '30': { price: 175, weight: 490 },
        '40': { price: 245, weight: 830 }
      },
      ru: {
        name: 'Кватро Формаджи и Груша',
        desc: 'Сливочная основа, горгонзола дольче DOP, моцарелла, скаморца копчёная, пармезан, ломтики спелой груши и грецкий орех.'
      },
      ro: {
        name: 'Quattro Formaggi & Pară',
        desc: 'Bază cremoasă, Gorgonzola Dolce DOP, mozzarella, scamorza afumată, parmezan, felii de pară coaptă și nuci crocante.'
      }
    },
    {
      id: 'prosciutto-stracciatella',
      category: 'pizza',
      spicy: false,
      veg: false,
      badge: 'chef',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
      sizes: {
        '30': { price: 195, weight: 520 },
        '40': { price: 275, weight: 880 }
      },
      ru: {
        name: 'Прошутто Крудо и Страчателла',
        desc: 'Выдержанный прошутто ди Парма, нежнейшая страчателла, свежая руккола, вяленые томаты черри и бальзамический крем.'
      },
      ro: {
        name: 'Prosciutto Crudo & Stracciatella',
        desc: 'Prosciutto di Parma maturat, stracciatella cremoasă, rucola proaspătă, roșii cherry uscate la soare și cremă balsamică.'
      }
    },
    {
      id: 'tartufo-porcini',
      category: 'pizza',
      spicy: false,
      veg: true,
      badge: 'chef',
      image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
      sizes: {
        '30': { price: 185, weight: 500 },
        '40': { price: 260, weight: 850 }
      },
      ru: {
        name: 'Тартуфо и Белые Грибы',
        desc: 'Крем из чёрного умбрийского трюфеля, обжаренные белые грибы, моцарелла Fior di Latte, тимьян и хлопья пармезана.'
      },
      ro: {
        name: 'Tartufo & Hribi de Pădure',
        desc: 'Cremă de trufe negre din Umbria, hribi rumeniți, mozzarella Fior di Latte, cimbru proaspăt și fulgi de parmezan.'
      }
    },
    {
      id: 'pepperoni-artigianale',
      category: 'pizza',
      spicy: true,
      veg: false,
      badge: null,
      image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
      sizes: {
        '30': { price: 160, weight: 500 },
        '40': { price: 225, weight: 850 }
      },
      ru: {
        name: 'Пепперони Артиджанале',
        desc: 'Двойная порция хрустящей пепперони, томаты San Marzano, тягучая моцарелла, душистый орегано и дробленый чили.'
      },
      ro: {
        name: 'Pepperoni Artigianale',
        desc: 'Porție dublă de pepperoni crocant, roșii San Marzano, mozzarella elastică, oregano aromat și fulgi de chili.'
      }
    },
    {
      id: 'fuoco-veggie',
      category: 'pizza',
      spicy: true,
      veg: true,
      badge: null,
      image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=80',
      sizes: {
        '30': { price: 165, weight: 495 },
        '40': { price: 230, weight: 840 }
      },
      ru: {
        name: 'Фуоко Веджи со Страчателлой',
        desc: 'Артишоки на гриле, маринованный халапеньо, печёные перцы, прохладная страчателла, оливки Каламата и соус арраббьята.'
      },
      ro: {
        name: 'Fuoco Veggie cu Stracciatella',
        desc: 'Anghinare la grătar, jalapeño murat, ardei copți, stracciatella răcoroasă, măsline Kalamata și sos arrabbiata.'
      }
    },
    {
      id: 'burger-parmigiana',
      category: 'burgers',
      spicy: false,
      veg: false,
      badge: 'hit',
      price: 155,
      weight: 360,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Бургер Пармиджана Black Angus',
        desc: 'Сочная котлета Black Angus, булочка бриошь из печи, хрустящая моцарелла, баклажан гриль, томатный конфитюр и соус базилик.'
      },
      ro: {
        name: 'Burger Parmigiana Black Angus',
        desc: 'Chiftea suculentă Black Angus, chiflă brioche din cuptor, mozzarella crocantă, vânătă la grătar, dulceață de roșii și sos de busuioc.'
      }
    },
    {
      id: 'burger-nduja-smash',
      category: 'burgers',
      spicy: true,
      veg: false,
      badge: null,
      price: 160,
      weight: 350,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Пиканте Ндуйя Смэш',
        desc: 'Две смэш-котлеты из мраморной говядины, сыр проволоне, крем из острой ндуйи, карамелизированный лук и халапеньо.'
      },
      ro: {
        name: "Piccante 'Nduja Smash",
        desc: "Două chiftele smash din vită marmorată, brânză Provolone, cremă picantă de 'nduja, ceapă caramelizată și jalapeño."
      }
    },
    {
      id: 'burger-truffle',
      category: 'burgers',
      spicy: false,
      veg: false,
      badge: 'chef',
      price: 165,
      weight: 365,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Трюфельный Маэстро с Проволоне',
        desc: 'Котлета Black Angus, трюфельный айоли, обжаренные шампиньоны с тимьяном, выдержанный проволоне и руккола.'
      },
      ro: {
        name: 'Maestro cu Trufe & Provolone',
        desc: 'Chiftea Black Angus, aioli cu trufe negre, ciuperci rumenite cu cimbru, Provolone maturat și rucola proaspătă.'
      }
    },
    {
      id: 'burger-caprese-veg',
      category: 'burgers',
      spicy: false,
      veg: true,
      badge: null,
      price: 145,
      weight: 330,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Капрезе Халлуми Бургер',
        desc: 'Поджаренный на огне сыр халлуми, домашний песто из базилика, розовые томаты, руккола и бальзамик в тёплой бриоши.'
      },
      ro: {
        name: 'Burger Caprese cu Halloumi',
        desc: 'Brânză Halloumi rumenită la foc, pesto de casă cu busuioc, roșii roz, rucola și cremă balsamică în chiflă brioche caldă.'
      }
    },
    {
      id: 'pasta-carbonara',
      category: 'pasta',
      spicy: false,
      veg: false,
      badge: 'hit',
      price: 155,
      weight: 340,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Спагетти Карбонара Гуанчале',
        desc: 'Римская классика без сливок: хрустящее гуанчале, бархатный соус из фермерских желтков, Пекорино Романо DOP и чёрный перец.'
      },
      ro: {
        name: 'Spaghetti Carbonara cu Guanciale',
        desc: 'Rețeta romană autentică fără frișcă: guanciale crocant, sos catifelat din gălbenușuri, Pecorino Romano DOP și piper proaspăt.'
      }
    },
    {
      id: 'pasta-tartufo',
      category: 'pasta',
      spicy: false,
      veg: true,
      badge: 'chef',
      price: 165,
      weight: 330,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Тальятелле аль Тартуфо',
        desc: 'Домашняя яичная паста ручной работы с белыми грибами, сливочно-трюфельной эмульсией и выдержанным пармезаном.'
      },
      ro: {
        name: 'Tagliatelle al Tartufo',
        desc: 'Paste proaspete de casă cu ou, hribi de pădure, emulsie cremoasă de trufe negre și parmezan maturat.'
      }
    },
    {
      id: 'pasta-arrabbiata',
      category: 'pasta',
      spicy: true,
      veg: true,
      badge: null,
      price: 135,
      weight: 340,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Пенне Арраббьята Фуоко',
        desc: 'Паста пенне ригате в густом соусе из томатов San Marzano с чесноком, перцем пеперончино, петрушкой и оливковым маслом.'
      },
      ro: {
        name: "Penne all'Arrabbiata Fuoco",
        desc: 'Paste penne rigate în sos bogat de roșii San Marzano cu usturoi, ardei iute peperoncino, pătrunjel și ulei de măsline.'
      }
    },
    {
      id: 'drink-sicilia-lemonade',
      category: 'drinks',
      spicy: false,
      veg: true,
      badge: 'hit',
      price: 55,
      weight: 400,
      unit: 'ml',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Сицилийский лимонад Юдзу-Апельсин',
        desc: 'Крафтовый лимонад собственного приготовления из красного сицилийского апельсина, пюре юдзу и веточки розмарина.'
      },
      ro: {
        name: 'Limonadă Siciliană Yuzu & Portocală',
        desc: 'Limonadă artizanală preparată în casă din portocale roșii siciliene, piure de yuzu și rozmarin proaspăt.'
      }
    },
    {
      id: 'drink-basil-spritz',
      category: 'drinks',
      spicy: false,
      veg: true,
      badge: null,
      price: 60,
      weight: 400,
      unit: 'ml',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Базиликовый Спритц (0% алк.)',
        desc: 'Освежающий безалкогольный аперитив на настое зелёного базилика, лайма, бузины и игристой минеральной воды.'
      },
      ro: {
        name: 'Basilico Spritz Artizanal (0% alc.)',
        desc: 'Aperitiv răcoritor fără alcool cu infuzie de busuioc verde, lime, flori de soc și apă minerală carbogazoasă.'
      }
    },
    {
      id: 'drink-ginger-cherry',
      category: 'drinks',
      spicy: true,
      veg: true,
      badge: null,
      price: 55,
      weight: 400,
      unit: 'ml',
      image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Пряный Имбирно-Вишнёвый Тоник',
        desc: 'Сочная молдавская вишня, фреш корня имбиря, щепотка розового перца и крафтовый ботанический тоник.'
      },
      ro: {
        name: 'Tonic Picant cu Ghimbir & Vișine',
        desc: 'Vișine suculente din Moldova, suc proaspăt de ghimbir, piper roz și apă tonică botanică artizanală.'
      }
    },
    {
      id: 'combo-napoli',
      category: 'combo',
      spicy: false,
      veg: false,
      badge: 'hit',
      price: 345,
      weight: 1800,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Комбо «Вечер в Неаполе»',
        desc: 'Маргарита Вераче (30 см) + Прошутто и Страчателла (30 см) + 2 Сицилийских лимонада. Выгода 95 MDL + бесплатная доставка!'
      },
      ro: {
        name: 'Combo „Seară în Napoli”',
        desc: 'Margherita Verace (30 cm) + Prosciutto & Stracciatella (30 cm) + 2 Limonade Siciliene. Economisești 95 MDL + livrare gratuită!'
      }
    },
    {
      id: 'combo-fire-trio',
      category: 'combo',
      spicy: true,
      veg: false,
      badge: null,
      price: 430,
      weight: 2010,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Комбо «Огненное Трио»',
        desc: 'Большая Дьявола Пиканте (40 см) + Бургер Пиканте Ндуйя + 2 Имбирно-вишнёвых тоника. Выгода 75 MDL!'
      },
      ro: {
        name: 'Combo „Trio Picant”',
        desc: "Diavola Piccante mare (40 cm) + Burger Piccante 'Nduja + 2 Tonicuri cu Ghimbir & Vișine. Economisești 75 MDL!"
      }
    },
    {
      id: 'combo-green-toscana',
      category: 'combo',
      spicy: false,
      veg: true,
      badge: 'chef',
      price: 510,
      weight: 2120,
      unit: 'g',
      image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=80',
      ru: {
        name: 'Комбо «Зелёная Тоскана» (Veg)',
        desc: 'Кватро Формаджи (30 см) + Тартуфо и Белые грибы (30 см) + Паста Тартуфо + 2 Базиликовых Спритца. Выгода 135 MDL!'
      },
      ro: {
        name: 'Combo „Toscana Verde” (Veg)',
        desc: 'Quattro Formaggi (30 cm) + Tartufo & Hribi (30 cm) + Paste Tartufo + 2 Basilico Spritz. Economisești 135 MDL!'
      }
    }
  ];

  /* ------------------------------------------------------------------------
     3. APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    lang: loadStorage(CONFIG.storageKeys.lang, 'ru') === 'ro' ? 'ro' : 'ru',
    activeCategory: 'all',
    filterSpicy: false,
    filterVeg: false,
    selectedSizes: {},
    cart: loadStorage(CONFIG.storageKeys.cart, []),
    activePromo: loadStorage(CONFIG.storageKeys.promo, null),
    bdayMeta: loadStorage(CONFIG.storageKeys.bdayMeta, null),
    timerSeconds: 35 * 60,
    lastGeneratedReceipt: '',
    lastWhatsAppUrl: ''
  };

  MENU_ITEMS.forEach((item) => {
    if (item.sizes) {
      state.selectedSizes[item.id] = '30';
    }
  });

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.ru;
    let str = dict[key] !== undefined ? dict[key] : (I18N.ru[key] || key);
    Object.keys(vars).forEach((k) => {
      str = str.replace(`{${k}}`, vars[k]);
    });
    return str;
  }

  function getItemById(id) {
    return MENU_ITEMS.find((m) => m.id === id);
  }

  function getItemUnitPrice(item, size) {
    if (item.sizes) {
      const s = size && item.sizes[size] ? size : '30';
      return item.sizes[s].price;
    }
    return item.price;
  }

  function getItemWeightLabel(item, size) {
    if (item.sizes) {
      const s = size && item.sizes[size] ? size : '30';
      return `${item.sizes[s].weight} ${t('unit_g')}`;
    }
    const unitKey = item.unit === 'ml' ? 'unit_ml' : 'unit_g';
    return `${item.weight} ${t(unitKey)}`;
  }

  /* ------------------------------------------------------------------------
     4. BUILT-IN SVG ICON RENDERER + PROGRESSIVE PHOTO LOADER
     ------------------------------------------------------------------------ */
  function refreshIcons() {
    document.querySelectorAll('i[data-lucide]').forEach((el) => {
      const iconName = el.getAttribute('data-lucide');
      const paths = BUILTIN_ICONS[iconName];
      if (!paths) return;

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      if (el.className) {
        svg.setAttribute('class', el.className);
      }
      svg.innerHTML = paths;
      el.replaceWith(svg);
    });

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try {
        window.lucide.createIcons();
      } catch (_) {}
    }
  }

  function bindSmoothPhotos(root = document) {
    root.querySelectorAll('img.smart-food-img').forEach((img) => {
      const showImg = () => {
        if (img.naturalWidth > 0) {
          img.style.opacity = '1';
        }
      };
      if (img.complete) {
        if (img.naturalWidth > 0) {
          img.style.opacity = '1';
        } else {
          img.style.opacity = '0';
        }
      } else {
        img.addEventListener('load', showImg, { once: true });
        img.addEventListener('error', () => {
          img.style.opacity = '0';
        }, { once: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. INTERSECTION OBSERVER (SAFE — NEVER LEAVES CONTENT INVISIBLE)
     ------------------------------------------------------------------------ */
  let scrollObserver = null;

  function initScrollObserver() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-reveal-ready');

    scrollObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '40px 0px -10px 0px' }
    );

    observeNewElements();
  }

  function observeNewElements() {
    const elements = document.querySelectorAll('.reveal-on-scroll:not(.is-visible)');
    elements.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60) {
        el.classList.add('is-visible');
      } else if (scrollObserver) {
        el.style.transitionDelay = `${Math.min(idx % 6, 5) * 40}ms`;
        scrollObserver.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. LANGUAGE SWITCHING (LIVE RU / RO WITHOUT RELOAD)
     ------------------------------------------------------------------------ */
  function setLanguage(lang) {
    if (lang !== 'ru' && lang !== 'ro') return;
    state.lang = lang;
    saveStorage(CONFIG.storageKeys.lang, lang);

    document.documentElement.lang = lang;
    document.title = t('page_title');

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang-btn') === lang;
      btn.className = isActive
        ? 'px-2.5 py-1 rounded-full text-xs font-bold transition-all bg-charcoal text-cream shadow-sm'
        : 'px-2.5 py-1 rounded-full text-xs font-bold transition-all text-charcoal/70 hover:text-charcoal';
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    ['checkout-error-msg', 'cb-error', 'bday-error'].forEach((id) => {
      const errEl = document.getElementById(id);
      if (errEl) errEl.classList.add('hidden');
    });

    renderMenu();
    renderCart();
  }

  /* ------------------------------------------------------------------------
     7. MENU RENDERING, FILTERING & PIZZA SIZE SWITCHER
     ------------------------------------------------------------------------ */
  function getFilteredMenu() {
    return MENU_ITEMS.filter((item) => {
      if (state.activeCategory !== 'all' && item.category !== state.activeCategory) {
        return false;
      }
      if (state.filterSpicy && !item.spicy) {
        return false;
      }
      if (state.filterVeg && !item.veg) {
        return false;
      }
      return true;
    });
  }

  function renderMenu() {
    const grid = document.getElementById('menu-grid');
    const emptyState = document.getElementById('menu-empty-state');
    const resultsCount = document.getElementById('menu-results-count');
    if (!grid) return;

    const filtered = getFilteredMenu();
    if (resultsCount) {
      resultsCount.textContent = `${filtered.length} ${t('items_count_suffix')}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      refreshIcons();
      return;
    }

    emptyState.classList.add('hidden');

    grid.innerHTML = filtered
      .map((item) => {
        const locale = item[state.lang] || item.ru;
        const isPizza = Boolean(item.sizes);
        const currentSize = isPizza ? state.selectedSizes[item.id] || '30' : null;
        const price = getItemUnitPrice(item, currentSize);
        const weightLabel = getItemWeightLabel(item, currentSize);
        const gradientClass = `food-gradient-${item.category}`;
        const svgArtwork = CATEGORY_ARTWORK[item.category] || CATEGORY_ARTWORK.pizza;

        const badges = [];
        if (item.badge === 'hit') {
          badges.push(
            `<span class="px-2.5 py-1 rounded-full bg-tomato text-white text-[11px] font-extrabold uppercase tracking-wider shadow-sm">🔥 ${t('badge_hit')}</span>`
          );
        } else if (item.badge === 'chef') {
          badges.push(
            `<span class="px-2.5 py-1 rounded-full bg-charcoal text-cream text-[11px] font-extrabold uppercase tracking-wider shadow-sm">★ ${t('badge_chef')}</span>`
          );
        }
        if (item.spicy) {
          badges.push(
            `<span class="px-2.5 py-1 rounded-full bg-white/95 text-tomato text-[11px] font-bold shadow-sm">🌶️ ${t('badge_spicy')}</span>`
          );
        }
        if (item.veg) {
          badges.push(
            `<span class="px-2.5 py-1 rounded-full bg-basil text-white text-[11px] font-bold shadow-sm">🌿 ${t('badge_veg')}</span>`
          );
        }

        const sizeSelectorHtml = isPizza
          ? `
            <div class="mt-4 p-1 rounded-xl bg-linen border border-sand/80 grid grid-cols-2 gap-1" role="group" aria-label="Pizza size">
              <button
                type="button"
                data-size-toggle="${item.id}"
                data-size-val="30"
                class="size-option-btn py-1.5 px-3 rounded-lg text-xs font-bold ${currentSize === '30' ? 'is-active' : 'text-charcoal/75 hover:text-charcoal'}"
              >
                ${t('size_30')} • ${item.sizes['30'].weight} ${t('unit_g')}
              </button>
              <button
                type="button"
                data-size-toggle="${item.id}"
                data-size-val="40"
                class="size-option-btn py-1.5 px-3 rounded-lg text-xs font-bold ${currentSize === '40' ? 'is-active' : 'text-charcoal/75 hover:text-charcoal'}"
              >
                ${t('size_40')} • ${item.sizes['40'].weight} ${t('unit_g')}
              </button>
            </div>
          `
          : '';

        return `
          <article class="menu-card reveal-on-scroll bg-white rounded-3xl border border-sand/90 overflow-hidden shadow-warm flex flex-col justify-between" data-card-id="${item.id}">
            <div>
              <div class="relative h-52 sm:h-56 overflow-hidden ${gradientClass}">
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                  ${svgArtwork}
                </div>
                <img
                  src="${item.image}"
                  alt="${escapeHtml(locale.name)}"
                  loading="lazy"
                  style="opacity: 0"
                  class="smart-food-img menu-card-img relative w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent pointer-events-none"></div>

                <div class="absolute top-3 left-3 right-3 flex flex-wrap items-center gap-1.5">
                  ${badges.join('')}
                </div>

                <span data-weight-for="${item.id}" class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-charcoal/80 backdrop-blur-sm text-cream text-[11px] font-bold">
                  ${weightLabel}
                </span>
              </div>

              <div class="p-5 pb-3">
                <h3 class="font-serif font-bold text-xl text-charcoal leading-snug">${escapeHtml(locale.name)}</h3>
                <p class="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">${escapeHtml(locale.desc)}</p>
                ${sizeSelectorHtml}
              </div>
            </div>

            <div class="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
              <div>
                <span data-price-for="${item.id}" class="font-serif font-extrabold text-2xl text-charcoal">${price}</span>
                <span class="text-sm font-bold text-tomato ml-0.5">MDL</span>
              </div>
              <button
                type="button"
                data-add-cart="${item.id}"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-tomato hover:bg-tomato-dark text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-tomato transition-all active:scale-95"
              >
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span>${t('add_to_cart')}</span>
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    refreshIcons();
    bindSmoothPhotos(grid);
    observeNewElements();
  }

  function handleSizeSwitch(itemId, newSize) {
    const item = getItemById(itemId);
    if (!item || !item.sizes || !item.sizes[newSize]) return;

    state.selectedSizes[itemId] = newSize;

    const card = document.querySelector(`[data-card-id="${itemId}"]`);
    if (!card) return;

    card.querySelectorAll(`[data-size-toggle="${itemId}"]`).forEach((btn) => {
      const isSelected = btn.getAttribute('data-size-val') === newSize;
      btn.classList.toggle('is-active', isSelected);
      btn.classList.toggle('text-charcoal/75', !isSelected);
    });

    const priceEl = card.querySelector(`[data-price-for="${itemId}"]`);
    if (priceEl) priceEl.textContent = item.sizes[newSize].price;

    const weightEl = card.querySelector(`[data-weight-for="${itemId}"]`);
    if (weightEl) weightEl.textContent = getItemWeightLabel(item, newSize);
  }

  /* ------------------------------------------------------------------------
     8. CART MANAGEMENT, FREE DELIVERY (300 MDL) & PROMO CALCULATIONS
     ------------------------------------------------------------------------ */
  function addToCart(itemId, explicitSize = null, triggerBtn = null) {
    const item = getItemById(itemId);
    if (!item) return;

    const size = item.sizes ? (explicitSize || state.selectedSizes[itemId] || '30') : null;
    const key = size ? `${itemId}_${size}` : itemId;

    const existing = state.cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ key, id: itemId, size, qty: 1 });
    }

    saveStorage(CONFIG.storageKeys.cart, state.cart);
    renderCart();

    ['floating-cart-btn', 'header-cart-btn'].forEach((btnId) => {
      const el = document.getElementById(btnId);
      if (el) {
        el.classList.remove('cart-bounce');
        void el.offsetWidth;
        el.classList.add('cart-bounce');
      }
    });

    if (triggerBtn) {
      const labelSpan = triggerBtn.querySelector('span');
      triggerBtn.classList.remove('bg-tomato', 'hover:bg-tomato-dark');
      triggerBtn.classList.add('bg-basil');
      if (labelSpan) labelSpan.textContent = t('added_feedback');

      setTimeout(() => {
        triggerBtn.classList.remove('bg-basil');
        triggerBtn.classList.add('bg-tomato', 'hover:bg-tomato-dark');
        if (labelSpan) {
          labelSpan.textContent = triggerBtn.id === 'hero-quick-add-btn' ? t('btn_quick_add') : t('add_to_cart');
        }
      }, 950);
    }

    const locale = item[state.lang] || item.ru;
    const displayTitle = size ? `${locale.name} (${size === '30' ? t('size_30') : t('size_40')})` : locale.name;
    showToast(t('toast_added', { name: displayTitle }), 'success');
  }

  function updateCartQty(cartKey, delta) {
    const idx = state.cart.findIndex((c) => c.key === cartKey);
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }

    saveStorage(CONFIG.storageKeys.cart, state.cart);
    renderCart();
  }

  function removeCartItem(cartKey) {
    state.cart = state.cart.filter((c) => c.key !== cartKey);
    saveStorage(CONFIG.storageKeys.cart, state.cart);
    renderCart();
  }

  function clearCart() {
    state.cart = [];
    saveStorage(CONFIG.storageKeys.cart, state.cart);
    renderCart();
    showToast(t('toast_cleared'), 'info');
  }

  function calculateCartTotals() {
    let subtotal = 0;
    let totalCount = 0;
    const pizzaUnitPrices = [];

    state.cart = state.cart.filter((entry) => Boolean(getItemById(entry.id)));

    state.cart.forEach((entry) => {
      const item = getItemById(entry.id);
      const unitPrice = getItemUnitPrice(item, entry.size);
      subtotal += unitPrice * entry.qty;
      totalCount += entry.qty;

      if (item.category === 'pizza') {
        for (let i = 0; i < entry.qty; i += 1) {
          pizzaUnitPrices.push(unitPrice);
        }
      }
    });

    let discount = 0;
    let promoNote = '';

    if (state.activePromo === 'TWO_PLUS_ONE') {
      pizzaUnitPrices.sort((a, b) => a - b);
      const freeCount = Math.floor(pizzaUnitPrices.length / 3);
      if (freeCount > 0) {
        for (let i = 0; i < freeCount; i += 1) {
          discount += pizzaUnitPrices[i];
        }
        promoNote = t('promo_21_applied', { count: freeCount, discount });
      } else {
        const need = 3 - pizzaUnitPrices.length;
        promoNote = t('promo_21_need_more', { need });
      }
    } else if (state.activePromo === 'BDAY15' && subtotal > 0) {
      discount = Math.round(subtotal * 0.15);
      promoNote = t('promo_bday_applied', { discount });
    }

    const netSubtotal = Math.max(0, subtotal - discount);
    const isFreeDelivery = netSubtotal >= CONFIG.freeDeliveryThreshold;
    const delivery = totalCount === 0 ? 0 : (isFreeDelivery ? 0 : CONFIG.deliveryFee);
    const total = totalCount === 0 ? 0 : netSubtotal + delivery;
    const remainingForFree = Math.max(0, CONFIG.freeDeliveryThreshold - netSubtotal);
    const progressPct = Math.min(100, Math.round((netSubtotal / CONFIG.freeDeliveryThreshold) * 100));

    return {
      subtotal,
      discount,
      netSubtotal,
      delivery,
      isFreeDelivery,
      total,
      totalCount,
      remainingForFree,
      progressPct,
      promoNote
    };
  }

  function renderCart() {
    const totals = calculateCartTotals();

    const headerCount = document.getElementById('header-cart-count');
    const headerTotal = document.getElementById('header-cart-total');
    const fabCount = document.getElementById('fab-cart-count');
    const fabTotal = document.getElementById('fab-cart-total');
    const subtitleCount = document.getElementById('cart-subtitle-count');

    if (headerCount) headerCount.textContent = totals.totalCount;
    if (headerTotal) headerTotal.textContent = `${totals.total} MDL`;
    if (fabCount) fabCount.textContent = totals.totalCount;
    if (fabTotal) fabTotal.textContent = `${totals.total} MDL`;
    if (subtitleCount) subtitleCount.textContent = `${totals.totalCount} ${t('cart_positions')}`;

    const progressText = document.getElementById('delivery-progress-text');
    const progressBar = document.getElementById('delivery-progress-bar');
    const deliveryPill = document.getElementById('delivery-badge-pill');

    if (progressBar && progressText && deliveryPill) {
      progressBar.style.width = `${totals.progressPct}%`;
      if (totals.isFreeDelivery && totals.totalCount > 0) {
        progressText.textContent = t('deliv_unlocked');
        progressText.className = 'text-basil font-extrabold';
        progressBar.className = 'h-full bg-basil transition-all duration-500 rounded-full';
        deliveryPill.textContent = `0 MDL • ${t('free_word')}`;
        deliveryPill.className = 'px-2 py-0.5 rounded-full bg-basil text-white text-[11px] font-bold';
      } else {
        const needed = totals.totalCount === 0 ? CONFIG.freeDeliveryThreshold : totals.remainingForFree;
        progressText.textContent = t('deliv_add_more', { amount: needed });
        progressText.className = 'text-charcoal';
        progressBar.className = 'h-full bg-tomato transition-all duration-500 rounded-full';
        deliveryPill.textContent = `${CONFIG.deliveryFee} MDL`;
        deliveryPill.className = 'px-2 py-0.5 rounded-full bg-white text-charcoal border border-sand text-[11px]';
      }
    }

    const emptyView = document.getElementById('cart-empty-view');
    const filledView = document.getElementById('cart-filled-view');
    const cartFooter = document.getElementById('cart-footer');
    const clearBtn = document.getElementById('clear-cart-btn');
    const itemsList = document.getElementById('cart-items-list');

    if (totals.totalCount === 0) {
      emptyView.classList.remove('hidden');
      filledView.classList.add('hidden');
      cartFooter.classList.add('hidden');
      clearBtn.classList.add('hidden');
      return;
    }

    emptyView.classList.add('hidden');
    filledView.classList.remove('hidden');
    cartFooter.classList.remove('hidden');
    clearBtn.classList.remove('hidden');

    itemsList.innerHTML = state.cart
      .map((entry) => {
        const item = getItemById(entry.id);
        const locale = item[state.lang] || item.ru;
        const unitPrice = getItemUnitPrice(item, entry.size);
        const lineTotal = unitPrice * entry.qty;
        const sizeLabel = entry.size ? (entry.size === '30' ? t('size_30') : t('size_40')) : null;

        return `
          <div class="bg-white rounded-2xl p-3 border border-sand flex items-center gap-3 shadow-sm">
            <div class="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 food-gradient-${item.category}">
              <img
                src="${item.image}"
                alt="${escapeHtml(locale.name)}"
                style="opacity: 0"
                class="smart-food-img w-full h-full object-cover"
              />
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <h4 class="font-bold text-sm text-charcoal truncate">${escapeHtml(locale.name)}</h4>
                <button
                  type="button"
                  data-cart-remove="${entry.key}"
                  class="text-muted hover:text-tomato transition-colors p-0.5 shrink-0"
                  aria-label="Remove"
                >
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
              <div class="flex items-center gap-2 mt-0.5">
                ${
                  sizeLabel
                    ? `<span class="px-2 py-0.5 rounded-md bg-linen text-charcoal text-[11px] font-bold">${sizeLabel}</span>`
                    : ''
                }
                <span class="text-xs text-muted">${unitPrice} MDL / ${t('unit_pcs')}</span>
              </div>
              <div class="flex items-center justify-between mt-2">
                <div class="inline-flex items-center bg-cream rounded-lg border border-sand">
                  <button type="button" data-cart-dec="${entry.key}" class="w-7 h-7 flex items-center justify-center text-charcoal hover:text-tomato font-bold">−</button>
                  <span class="px-2 text-xs font-extrabold text-charcoal tabular-nums">${entry.qty}</span>
                  <button type="button" data-cart-inc="${entry.key}" class="w-7 h-7 flex items-center justify-center text-charcoal hover:text-basil font-bold">+</button>
                </div>
                <span class="font-serif font-bold text-base text-charcoal">${lineTotal} MDL</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    document.querySelectorAll('[data-cart-promo]').forEach((btn) => {
      const code = btn.getAttribute('data-cart-promo');
      btn.classList.toggle('is-active', state.activePromo === code);
    });

    const removePromoBtn = document.getElementById('cart-remove-promo');
    const promoStatusEl = document.getElementById('cart-promo-status');
    if (state.activePromo) {
      removePromoBtn.classList.remove('hidden');
      promoStatusEl.classList.remove('hidden');
      promoStatusEl.textContent = totals.promoNote;
    } else {
      removePromoBtn.classList.add('hidden');
      promoStatusEl.classList.add('hidden');
    }

    document.getElementById('summary-subtotal').textContent = `${totals.subtotal} MDL`;
    const discountRow = document.getElementById('summary-discount-row');
    if (totals.discount > 0) {
      discountRow.classList.remove('hidden');
      discountRow.classList.add('flex');
      document.getElementById('summary-discount').textContent = `−${totals.discount} MDL`;
    } else {
      discountRow.classList.add('hidden');
      discountRow.classList.remove('flex');
    }

    const summaryDelivery = document.getElementById('summary-delivery');
    if (totals.isFreeDelivery) {
      summaryDelivery.textContent = `0 MDL (${t('free_word')})`;
      summaryDelivery.className = 'font-bold text-basil';
    } else {
      summaryDelivery.textContent = `${totals.delivery} MDL`;
      summaryDelivery.className = 'font-semibold text-charcoal';
    }

    document.getElementById('summary-total').textContent = `${totals.total} MDL`;
    refreshIcons();
    bindSmoothPhotos(itemsList);
  }

  function setPromo(promoCode) {
    state.activePromo = promoCode;
    saveStorage(CONFIG.storageKeys.promo, promoCode);
    renderCart();
  }

  /* ------------------------------------------------------------------------
     9. CART DRAWER & MODAL CONTROLS
     ------------------------------------------------------------------------ */
  function openCartDrawer() {
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    backdrop.classList.remove('opacity-0', 'pointer-events-none');
    drawer.classList.remove('translate-x-full');
    document.body.classList.add('overflow-hidden');
  }

  function closeCartDrawer() {
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    backdrop.classList.add('opacity-0', 'pointer-events-none');
    drawer.classList.add('translate-x-full');
    if (document.getElementById('modal-overlay').classList.contains('hidden')) {
      document.body.classList.remove('overflow-hidden');
    }
  }

  function openModal(modalName) {
    const overlay = document.getElementById('modal-overlay');
    document.querySelectorAll('.modal-panel').forEach((panel) => panel.classList.add('hidden'));
    const target = document.getElementById(`modal-${modalName}`);
    if (!target) return;

    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    target.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }

  function closeAllModals() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
    document.querySelectorAll('.modal-panel').forEach((panel) => panel.classList.add('hidden'));

    const drawerOpen = !document.getElementById('cart-drawer').classList.contains('translate-x-full');
    if (!drawerOpen) {
      document.body.classList.remove('overflow-hidden');
    }
  }

  /* ------------------------------------------------------------------------
     10. WHATSAPP ORDER RECEIPT GENERATOR & FORM VALIDATION
     ------------------------------------------------------------------------ */
  function isValidMoldovaPhone(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    return digits.length >= 8 && digits.length <= 13;
  }

  function buildWhatsAppReceipt(customer) {
    const totals = calculateCartTotals();
    const orderId = `FV-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const isRo = state.lang === 'ro';

    const lines = [];
    lines.push(isRo ? `🍕 *COMANDĂ NOUĂ — FORNO VIVO* (${orderId})` : `🍕 *НОВЫЙ ЗАКАЗ — FORNO VIVO* (${orderId})`);
    lines.push('──────────────────────');

    state.cart.forEach((entry, idx) => {
      const item = getItemById(entry.id);
      const locale = item[state.lang] || item.ru;
      const unitPrice = getItemUnitPrice(item, entry.size);
      const sizeStr = entry.size ? ` (${entry.size} ${isRo ? 'cm' : 'см'})` : '';
      lines.push(`${idx + 1}. ${locale.name}${sizeStr} × ${entry.qty} = *${unitPrice * entry.qty} MDL*`);
    });

    lines.push('──────────────────────');
    lines.push(isRo ? `Subtotal: ${totals.subtotal} MDL` : `Сумма блюд: ${totals.subtotal} MDL`);

    if (totals.discount > 0) {
      const promoLabel = state.activePromo === 'TWO_PLUS_ONE' ? '2+1' : 'BDAY15 (-15%)';
      lines.push(isRo ? `Reducere (${promoLabel}): -${totals.discount} MDL` : `Скидка (${promoLabel}): -${totals.discount} MDL`);
    }
    if (state.activePromo === 'BDAY15') {
      const bdayInfo = state.bdayMeta ? ` (${state.bdayMeta.name}, ${state.bdayMeta.date})` : '';
      lines.push(
        isRo
          ? `🎁 Cadou Omagiat: Focaccia dulce cu ricotta & fistic${bdayInfo}`
          : `🎁 Комплимент имениннику: Сладкая фокачча с рикоттой${bdayInfo}`
      );
    }

    const delivStr = totals.isFreeDelivery
      ? (isRo ? '0 MDL (Gratuit)' : '0 MDL (Бесплатно)')
      : `${totals.delivery} MDL`;
    lines.push(isRo ? `Livrare: ${delivStr}` : `Доставка: ${delivStr}`);
    lines.push(isRo ? `🔥 *TOTAL DE PLATĂ: ${totals.total} MDL*` : `🔥 *ИТОГО К ОПЛАТЕ: ${totals.total} MDL*`);
    lines.push('──────────────────────');

    const payText = customer.payment === 'card'
      ? (isRo ? '💳 Card la curier' : '💳 Картой курьеру')
      : (isRo ? '💵 Numerar (MDL)' : '💵 Наличные (MDL)');

    lines.push(isRo ? `👤 Client: ${customer.name}` : `👤 Имя: ${customer.name}`);
    lines.push(isRo ? `📞 Telefon: ${customer.phone}` : `📞 Телефон: ${customer.phone}`);
    lines.push(isRo ? `📍 Adresa: ${customer.address}` : `📍 Адрес: ${customer.address}`);
    lines.push(isRo ? `💰 Plată: ${payText}` : `💰 Оплата: ${payText}`);
    if (customer.comment) {
      lines.push(isRo ? `💬 Comentariu: ${customer.comment}` : `💬 Комментарий: ${customer.comment}`);
    }
    lines.push(isRo ? '⏱ Garanție livrare: 35 minute' : '⏱ Гарантия доставки: 35 минут');

    return lines.join('\n');
  }

  function handleWhatsAppCheckout() {
    if (state.cart.length === 0) return;

    const nameInput = document.getElementById('order-name');
    const phoneInput = document.getElementById('order-phone');
    const addressInput = document.getElementById('order-address');
    const commentInput = document.getElementById('order-comment');
    const errorBox = document.getElementById('checkout-error-msg');
    const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();
    const comment = commentInput.value.trim();
    const payment = paymentRadio ? paymentRadio.value : 'cash';

    const showCheckoutError = (msg, inputEl) => {
      errorBox.textContent = msg;
      errorBox.classList.remove('hidden');
      if (inputEl) {
        inputEl.focus();
        inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    if (name.length < 2) {
      showCheckoutError(t('err_name'), nameInput);
      return;
    }
    if (!isValidMoldovaPhone(phone)) {
      showCheckoutError(t('err_phone'), phoneInput);
      return;
    }
    if (address.length < 4) {
      showCheckoutError(t('err_address'), addressInput);
      return;
    }

    errorBox.classList.add('hidden');

    const receiptText = buildWhatsAppReceipt({ name, phone, address, comment, payment });
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(receiptText)}`;

    state.lastGeneratedReceipt = receiptText;
    state.lastWhatsAppUrl = waUrl;

    document.getElementById('receipt-preview-box').textContent = receiptText;
    document.getElementById('receipt-wa-direct-link').setAttribute('href', waUrl);

    closeCartDrawer();
    openModal('receipt');

    window.open(waUrl, '_blank', 'noopener');
  }

  /* ------------------------------------------------------------------------
     11. 35-MINUTE LIVE HERO TIMER
     ------------------------------------------------------------------------ */
  function startHeroTimer() {
    const clockEl = document.getElementById('hero-timer-clock');
    if (!clockEl) return;

    const renderClock = () => {
      const mins = String(Math.floor(state.timerSeconds / 60)).padStart(2, '0');
      const secs = String(state.timerSeconds % 60).padStart(2, '0');
      clockEl.textContent = `${mins}:${secs}`;
    };

    renderClock();

    setInterval(() => {
      state.timerSeconds -= 1;
      if (state.timerSeconds < 15 * 60) {
        state.timerSeconds = 35 * 60;
      }
      renderClock();
    }, 1000);

    const resetBtn = document.getElementById('hero-timer-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.timerSeconds = 35 * 60;
        renderClock();
        showToast(t('toast_timer_reset'), 'success');
      });
    }
  }

  /* ------------------------------------------------------------------------
     12. TOAST NOTIFICATIONS & UTILITIES
     ------------------------------------------------------------------------ */
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    const bgClass = type === 'success'
      ? 'bg-charcoal text-cream border-basil'
      : 'bg-charcoal text-cream border-tomato';

    toast.className = `toast-enter pointer-events-auto px-4 py-3 rounded-2xl border-l-4 ${bgClass} shadow-warm-lg flex items-center gap-2.5 text-xs sm:text-sm font-semibold`;
    toast.innerHTML = `
      <span class="w-2 h-2 rounded-full ${type === 'success' ? 'bg-emerald-400' : 'bg-tomato'} shrink-0"></span>
      <span>${escapeHtml(message)}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(16px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     13. EVENT LISTENERS BINDING (ZERO DEAD BUTTONS)
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLanguage(btn.getAttribute('data-lang-btn'));
      });
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
      });

      document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const heroQuickAdd = document.getElementById('hero-quick-add-btn');
    if (heroQuickAdd) {
      heroQuickAdd.addEventListener('click', () => {
        addToCart('diavola', '30', heroQuickAdd);
      });
    }

    document.querySelectorAll('[data-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-category');
        document.querySelectorAll('[data-category]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderMenu();
      });
    });

    const spicyBtn = document.getElementById('filter-spicy');
    const vegBtn = document.getElementById('filter-veg');

    if (spicyBtn) {
      spicyBtn.addEventListener('click', () => {
        state.filterSpicy = !state.filterSpicy;
        spicyBtn.setAttribute('aria-pressed', String(state.filterSpicy));
        renderMenu();
      });
    }

    if (vegBtn) {
      vegBtn.addEventListener('click', () => {
        state.filterVeg = !state.filterVeg;
        vegBtn.setAttribute('aria-pressed', String(state.filterVeg));
        renderMenu();
      });
    }

    const resetFiltersBtn = document.getElementById('reset-filters-btn');
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', () => {
        state.activeCategory = 'all';
        state.filterSpicy = false;
        state.filterVeg = false;
        if (spicyBtn) spicyBtn.setAttribute('aria-pressed', 'false');
        if (vegBtn) vegBtn.setAttribute('aria-pressed', 'false');
        document.querySelectorAll('[data-category]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-category') === 'all');
        });
        renderMenu();
      });
    }

    const menuGrid = document.getElementById('menu-grid');
    if (menuGrid) {
      menuGrid.addEventListener('click', (e) => {
        const sizeBtn = e.target.closest('[data-size-toggle]');
        if (sizeBtn) {
          handleSizeSwitch(sizeBtn.getAttribute('data-size-toggle'), sizeBtn.getAttribute('data-size-val'));
          return;
        }

        const addBtn = e.target.closest('[data-add-cart]');
        if (addBtn) {
          addToCart(addBtn.getAttribute('data-add-cart'), null, addBtn);
        }
      });
    }

    const promo21Btn = document.getElementById('activate-2plus1-btn');
    if (promo21Btn) {
      promo21Btn.addEventListener('click', () => {
        setPromo('TWO_PLUS_ONE');
        state.activeCategory = 'pizza';
        document.querySelectorAll('[data-category]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-category') === 'pizza');
        });
        renderMenu();
        showToast(t('toast_promo_21'), 'success');
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
      });
    }

    document.getElementById('header-cart-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('floating-cart-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cart-backdrop')?.addEventListener('click', closeCartDrawer);
    document.getElementById('clear-cart-btn')?.addEventListener('click', clearCart);

    document.getElementById('cart-go-menu-btn')?.addEventListener('click', () => {
      closeCartDrawer();
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    });

    const cartDrawer = document.getElementById('cart-drawer');
    if (cartDrawer) {
      cartDrawer.addEventListener('click', (e) => {
        const incBtn = e.target.closest('[data-cart-inc]');
        if (incBtn) {
          updateCartQty(incBtn.getAttribute('data-cart-inc'), 1);
          return;
        }

        const decBtn = e.target.closest('[data-cart-dec]');
        if (decBtn) {
          updateCartQty(decBtn.getAttribute('data-cart-dec'), -1);
          return;
        }

        const rmBtn = e.target.closest('[data-cart-remove]');
        if (rmBtn) {
          removeCartItem(rmBtn.getAttribute('data-cart-remove'));
          return;
        }

        const promoPill = e.target.closest('[data-cart-promo]');
        if (promoPill) {
          const code = promoPill.getAttribute('data-cart-promo');
          setPromo(state.activePromo === code ? null : code);
        }
      });
    }

    document.getElementById('cart-remove-promo')?.addEventListener('click', () => {
      setPromo(null);
    });

    document.getElementById('whatsapp-checkout-btn')?.addEventListener('click', handleWhatsAppCheckout);

    document.getElementById('cart-checkout-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      handleWhatsAppCheckout();
    });

    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetModal = btn.getAttribute('data-open-modal');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
        openModal(targetModal);
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });

    document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-overlay') {
        closeAllModals();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
        closeCartDrawer();
      }
    });

    const callbackForm = document.getElementById('callback-form');
    const cbError = document.getElementById('cb-error');

    function validateCallbackInputs() {
      const name = document.getElementById('cb-name').value.trim();
      const phone = document.getElementById('cb-phone').value.trim();
      const topicSelect = document.getElementById('cb-topic');
      const topicText = topicSelect.options[topicSelect.selectedIndex]?.textContent || '';

      if (name.length < 2) {
        cbError.textContent = t('err_name');
        cbError.classList.remove('hidden');
        return null;
      }
      if (!isValidMoldovaPhone(phone)) {
        cbError.textContent = t('err_phone');
        cbError.classList.remove('hidden');
        return null;
      }
      cbError.classList.add('hidden');
      return { name, phone, topicText };
    }

    callbackForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = validateCallbackInputs();
      if (!data) return;

      closeAllModals();
      showToast(t('toast_cb_success', { name: data.name, phone: data.phone }), 'success');
      callbackForm.reset();
      document.getElementById('cb-phone').value = '+373 ';
    });

    document.getElementById('cb-whatsapp-btn')?.addEventListener('click', () => {
      const data = validateCallbackInputs();
      if (!data) return;

      const msg = state.lang === 'ro'
        ? `Salut, FORNO VIVO! 👋\nNume: ${data.name}\nTelefon: ${data.phone}\nSolicitare: ${data.topicText}`
        : `Здравствуйте, FORNO VIVO! 👋\nИмя: ${data.name}\nТелефон: ${data.phone}\nПовод: ${data.topicText}`;

      window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      closeAllModals();
    });

    const bdayForm = document.getElementById('birthday-form');
    const bdayError = document.getElementById('bday-error');

    bdayForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('bday-name').value.trim();
      const date = document.getElementById('bday-date').value;

      if (name.length < 2) {
        bdayError.textContent = t('err_name');
        bdayError.classList.remove('hidden');
        return;
      }
      if (!date) {
        bdayError.textContent = t('err_bday_date');
        bdayError.classList.remove('hidden');
        return;
      }

      bdayError.classList.add('hidden');
      state.bdayMeta = { name, date };
      saveStorage(CONFIG.storageKeys.bdayMeta, state.bdayMeta);
      setPromo('BDAY15');

      const orderName = document.getElementById('order-name');
      if (orderName && !orderName.value.trim()) {
        orderName.value = name;
      }

      closeAllModals();
      showToast(t('toast_promo_bday'), 'success');
      openCartDrawer();
    });

    document.getElementById('receipt-copy-btn')?.addEventListener('click', async () => {
      if (!state.lastGeneratedReceipt) return;
      try {
        await navigator.clipboard.writeText(state.lastGeneratedReceipt);
        showToast(t('toast_copied'), 'success');
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = state.lastGeneratedReceipt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(t('toast_copied'), 'success');
      }
    });
  }

  /* ------------------------------------------------------------------------
     14. INSTANT BOOTSTRAP (NO BLOCKING ON EXTERNAL CDNS)
     ------------------------------------------------------------------------ */
  function boot() {
    if (window.__FORNO_VIVO_BOOTED__) return;
    window.__FORNO_VIVO_BOOTED__ = true;

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    refreshIcons();
    bindSmoothPhotos(document);
    initScrollObserver();
    bindEvents();
    setLanguage(state.lang);
    startHeroTimer();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
