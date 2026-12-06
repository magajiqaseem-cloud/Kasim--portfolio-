(() => {
  const section = document.getElementById('aureon-flagship');
  const model = document.getElementById('aureon-model');
  const language = document.getElementById('aureon-language');
  const currency = document.getElementById('aureon-currency');
  const term = document.getElementById('aureon-term');
  const photo = document.getElementById('aureon-photo');
  const name = document.getElementById('aureon-name');
  const specs = document.getElementById('aureon-specs');
  const price = document.getElementById('aureon-price');
  const payment = document.getElementById('aureon-payment');

  const vehicles = {
    gt: { name: 'Aureon GT Coupé', image: 'featured-gt-card.webp', sar: 685000, year: 2025, hp: 540, fuel: 'petrol', drive: 'rear' },
    sx: { name: 'Vanta SX', image: 'inventory/sx.webp', sar: 412000, year: 2024, hp: 455, fuel: 'hybrid', drive: 'all' },
    e4: { name: 'Lumen E4', image: 'inventory/e4.webp', sar: 298000, year: 2025, hp: 402, fuel: 'electric', drive: 'all' }
  };

  const arabic = {
    eyebrow: ['مفهوم رائد لمعارض السيارات', 'مصمم لوكلاء السيارات حول العالم'],
    title: 'حوّل زيارات معرضك الرقمي إلى طلبات تجربة قيادة.',
    intro: 'اكتشف منصة سيارات تجمع بين العروض السينمائية والاستكشاف التفاعلي وسهولة إرسال طلبات العملاء، وهي مصممة لوكلاء السيارات حول العالم.',
    live: 'استكشف المعرض التفاعلي',
    contact: 'اطلب موقعاً لوكالة سيارات',
    disclosure: 'مشروع تجريبي. السيارات والمواصفات والأسعار والتمويل لأغراض التوضيح.',
    vehicle: 'السيارة', language: 'اللغة', currency: 'العملة',
    gt: 'كوبيه سياحية فاخرة', sx: 'سيارة رياضية متعددة الاستخدامات', e4: 'سيارة كهربائية رائدة',
    finance: 'القسط الشهري التقديري', term: 'المدة',
    months36: '٣٦ شهراً', months48: '٤٨ شهراً', months60: '٦٠ شهراً',
    assumptions: 'مثال بدفعة أولى ٢٠٪ ومعدل سنوي ٤٫٩٪. لا يشمل الرسوم والضرائب. سعر الصرف التوضيحي ٣٫٧٥ ريال سعودي لكل دولار أمريكي.'
  };
  const controls = section.querySelectorAll('[hidden]');
  const copy = [...section.querySelectorAll('[data-copy]')].map((element) => ({
    element,
    english: element.cloneNode(true),
    arabic: arabic[element.dataset.copy]
  }));
  const terms = {
    en: { petrol: 'Petrol', hybrid: 'Hybrid', electric: 'Electric', rear: 'Rear-wheel drive', all: 'All-wheel drive', hp: 'hp', monthly: '/ month' },
    ar: { petrol: 'بنزين', hybrid: 'هجين', electric: 'كهربائي', rear: 'دفع خلفي', all: 'دفع رباعي', hp: 'حصان', monthly: 'شهرياً' }
  };

  function render() {
    const car = vehicles[model.value];
    const labels = terms[language.value];
    const locale = language.value === 'ar' ? 'ar-SA' : 'en-US';
    const total = currency.value === 'USD' ? car.sar / 3.75 : car.sar;
    const money = new Intl.NumberFormat(locale, {
      style: 'currency', currency: currency.value, currencyDisplay: 'code', maximumFractionDigits: 0
    });
    const numbers = new Intl.NumberFormat(locale, { useGrouping: false });
    const rate = .049 / 12;
    const monthly = total * .8 * rate / (1 - (1 + rate) ** -Number(term.value));

    name.textContent = car.name;
    name.lang = 'en';
    name.dir = 'ltr';
    name.style.textAlign = 'match-parent';
    specs.textContent = [numbers.format(car.year), numbers.format(car.hp) + ' ' + labels.hp, labels[car.fuel], labels[car.drive]].join(' · ');
    price.textContent = money.format(total);
    payment.textContent = money.format(monthly) + ' ' + labels.monthly;
    photo.alt = language.value === 'ar' ? 'صورة توضيحية لسيارة ' + car.name : car.name + ' concept vehicle';

    const source = 'demos/aureon/' + car.image;
    if (photo.getAttribute('src') === source) return;
    photo.classList.remove('is-swapping');
    photo.src = source;
  }

  function translate() {
    const rtl = language.value === 'ar';
    section.lang = language.value;
    section.dir = rtl ? 'rtl' : 'ltr';
    for (const item of copy) {
      if (!rtl) {
        item.element.replaceChildren(...item.english.cloneNode(true).childNodes);
      } else if (Array.isArray(item.arabic)) {
        item.element.replaceChildren(item.arabic[0], document.createElement('br'), item.arabic[1]);
      } else {
        item.element.textContent = item.arabic;
      }
    }
    render();
  }

  photo.addEventListener('load', () => photo.classList.add('is-swapping'));
  [model, currency, term].forEach((control) => control.addEventListener('change', render));
  language.addEventListener('change', translate);
  translate();
  controls.forEach((control) => { control.hidden = false; });

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.classList.add('is-entering');
      observer.disconnect();
    }, { threshold: .12 });
    observer.observe(section);
  }
})();
