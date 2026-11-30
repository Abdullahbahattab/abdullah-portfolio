$(function () {
  // فتح وإغلاق قائمة الجوال مباشرة؛ Bootstrap 4 لا يستخدم خصائص data-bs الخاصة بـ Bootstrap 5.
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('#mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('show');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('show');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  // نصوص الواجهة باللغتين، ويجري تبديلها بزر اللغة من دون إعادة تحميل الصفحة.
  const translations = {
    ar: { brand:'عبدالله باحطاب',navAbout:'نبذة عني',navSkills:'المهارات',navProjects:'المشاريع',navContact:'تواصل معي',heroEyebrow:'طالب تقنية معلومات · جامعة العرب',heroHello:'مرحبًا، أنا',fullName:'عبدالله أحمد باحطاب',heroText:'طالب تقنية معلومات في جامعة العرب، مهتم بتطوير واجهات الويب وتصميم تجارب استخدام واضحة. أعمل على تنمية مهاراتي من خلال مشاريع تطبيقية باستخدام HTML وCSS وJavaScript.',seeWork:'تصفح الأعمال',contactMe:'تواصل معي',studentStatus:'طالب مستوى ثالث · العمر 22 عامًا',aboutKicker:'تعرف عليّ',aboutTitle:'نبذة عني',aboutText:'أنا عبدالله أحمد باحطاب، طالب تقنية معلومات في جامعة العرب بالمستوى الثالث. أهتم بتطوير الويب وبناء واجهات سهلة الاستخدام، وأسعى إلى توسيع معرفتي التقنية عبر التعلم والممارسة المستمرة.',factMajor:'تقنية معلومات',factUniversity:'جامعة العرب',factLevel:'المستوى الثالث',skillsKicker:'ما أتعلمه',skillsTitle:'المهارات التقنية',skillsLead:'تقنيات أستخدمها في بناء صفحات الويب التفاعلية والمتجاوبة.',skillHtml:'هيكلة صفحات الويب',skillCss:'تنسيق وتصميم الواجهات',skillJs:'إضافة التفاعل للصفحات',skillBootstrap:'تصميم متجاوب للشاشات',skillJquery:'تبسيط التفاعل مع الصفحة',projectsKicker:'أعمالي',projectsTitle:'المشاريع',filterAll:'الكل',filterWeb:'تطوير ويب',filterDesign:'تصميم واجهات',filterOther:'أخرى',projectPractice:'مشروع تدريبي',taskProjectTitle:'منظّم المهام اليومية',taskProjectSummary:'تطبيق بسيط لإضافة المهام اليومية وإنجازها وحذفها.',projectDetails:'التفاصيل',openProject:'فتح المشروع',contactKicker:'يسعدني تواصلك',contactTitle:'خلّنا نتواصل',contactLead:'لديك استفسار أو فرصة تعاون؟ أرسل لي رسالة وسأكون سعيدًا بالرد.',nameLabel:'الاسم',namePlaceholder:'اسمك الكامل',nameError:'يرجى إدخال اسم صحيح (حرفان على الأقل).',emailLabel:'البريد الإلكتروني',emailPlaceholder:'name@example.com',emailError:'يرجى إدخال بريد إلكتروني صحيح.',messageLabel:'الرسالة',messagePlaceholder:'اكتب رسالتك هنا...',messageError:'اكتب رسالة لا تقل عن 10 أحرف.',sendMessage:'إرسال الرسالة',formSuccess:'سيتم فتح تطبيق البريد لإكمال الإرسال.',formError:'تعذر إرسال الرسالة. تحقق من الرابط والاتصال ثم حاول مجددًا.',footerName:'عبدالله أحمد باحطاب',rights:'جميع الحقوق محفوظة'},
    en: { brand:'Abdullah Bahtab',navAbout:'About',navSkills:'Skills',navProjects:'Projects',navContact:'Contact',heroEyebrow:'IT Student · Arab University',heroHello:'Hello, I’m',fullName:'Abdullah Ahmed Bahtab',heroText:'An Information Technology student at Arab University, interested in web interface development and clear user experiences. I’m growing my skills through hands-on projects with HTML, CSS, and JavaScript.',seeWork:'View My Work',contactMe:'Contact Me',studentStatus:'Third-year student · Age 22',aboutKicker:'A little about me',aboutTitle:'About Me',aboutText:'I’m Abdullah Ahmed Bahtab, a third-year Information Technology student at Arab University. I’m interested in web development and building easy-to-use interfaces, and I’m working to expand my technical knowledge through continuous learning and practice.',factMajor:'Information Technology',factUniversity:'Arab University',factLevel:'Third year',skillsKicker:'What I’m learning',skillsTitle:'Technical Skills',skillsLead:'Tools I use to build interactive and responsive web pages.',skillHtml:'Web page structure',skillCss:'Interface styling and design',skillJs:'Adding page interactions',skillBootstrap:'Responsive layouts',skillJquery:'Simplifying page interactions',projectsKicker:'My work',projectsTitle:'Projects',filterAll:'All',filterWeb:'Web Development',filterDesign:'UI Design',filterOther:'Other',projectPractice:'Practice project',taskProjectTitle:'Daily Task Organizer',taskProjectSummary:'A simple app to add, complete, and delete daily tasks.',projectDetails:'Details',openProject:'Open project',contactKicker:'Get in touch',contactTitle:'Let’s Connect',contactLead:'Have a question or collaboration opportunity? Send me a message and I’ll be glad to reply.',nameLabel:'Name',namePlaceholder:'Your full name',nameError:'Please enter a valid name (at least 2 characters).',emailLabel:'Email address',emailPlaceholder:'name@example.com',emailError:'Please enter a valid email address.',messageLabel:'Message',messagePlaceholder:'Write your message here...',messageError:'Please enter a message of at least 10 characters.',sendMessage:'Send Message',formSuccess:'Your email app will open to finish sending.',formError:'Your message could not be sent. Check the form link and connection, then try again.',footerName:'Abdullah Ahmed Bahtab',rights:'All rights reserved'}
  };
  let currentLanguage = 'ar';
  // يحدّث السنة تلقائيًا ويضبط اتجاه الصفحة ومحتوى اللغة المختارة.
  $('#year').text(new Date().getFullYear());
  function setLanguage(lang) {
    currentLanguage = lang;
    const isArabic = lang === 'ar';
    $('html').attr({ lang, dir: isArabic ? 'rtl' : 'ltr' });
    $('[data-i18n]').each(function(){ const key=$(this).data('i18n'); if(translations[lang][key]) $(this).text(translations[lang][key]); });
    $('[data-i18n-placeholder]').each(function(){ const key=$(this).data('i18n-placeholder'); if(translations[lang][key]) $(this).attr('placeholder',translations[lang][key]); });
    $('#languageToggle').text(isArabic ? 'English' : 'العربية').attr('aria-label', isArabic ? 'Switch to English' : 'التبديل إلى العربية');
    $('.navbar-toggler').attr('aria-label', isArabic ? 'فتح القائمة' : 'Open menu');
    $('.filter-row').attr('aria-label', isArabic ? 'تصفية المشاريع' : 'Filter projects');
  }
  // تبديل لغة الواجهة بين العربية والإنجليزية.
  $('#languageToggle').on('click', function(){ setLanguage(currentLanguage === 'ar' ? 'en' : 'ar'); });
  // تشغيل الوضع الداكن وحفظ اختيار المستخدم في المتصفح.
  $('#themeToggle').on('click', function(){ $('body').toggleClass('dark'); const dark=$('body').hasClass('dark'); $('#themeIcon').text(dark?'☀':'☾'); $(this).attr('aria-label', dark ? (currentLanguage==='ar'?'تفعيل المظهر الفاتح':'Enable light mode') : (currentLanguage==='ar'?'تفعيل المظهر الداكن':'Enable dark mode')); try { localStorage.setItem('portfolio-theme',dark?'dark':'light'); } catch (error) { /* قد يمنع المتصفح التخزين عند فتح الصفحة كملف محلي */ } });
  try { if(localStorage.getItem('portfolio-theme')==='dark'){ $('body').addClass('dark'); $('#themeIcon').text('☀'); } } catch (error) { /* يعمل تبديل المظهر حتى لو تعذر حفظ الاختيار */ }
  // تصفية بطاقات المشاريع حسب التخصص المحدد.
  $('.filter-btn').on('click', function(){ $('.filter-btn').removeClass('active'); $(this).addClass('active'); const filter=$(this).data('filter'); $('.project-card').each(function(){ $(this).toggle(filter==='all' || $(this).data('category')===filter); }); });
  // فحص الحقول مباشرة أثناء الكتابة وإخفاء الرسائل القديمة.
  $('#contactForm').on('input', 'input, textarea', function(){ this.setCustomValidity(''); if(this.checkValidity()) $(this).removeClass('is-invalid').addClass('is-valid'); else $(this).removeClass('is-valid').addClass('is-invalid'); $('#formSuccess').removeClass('show'); });
  // التحقق من صحة الحقول فقط؛ النموذج لا يرسل البيانات إلى أي جهة.
  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    const form=this;
    let valid=true;
    $(form).find('input,textarea').each(function(){
      if(!this.checkValidity()){ valid=false; $(this).addClass('is-invalid').removeClass('is-valid'); }
      else { $(this).addClass('is-valid').removeClass('is-invalid'); }
    });
    $('#formSuccess').removeClass('show');
    if(!valid) return;
    if(valid){
      const isArabic=currentLanguage==='ar';
      const name=$('#name').val().trim();
      const email=$('#email').val().trim();
      const message=$('#message').val().trim();
      const subject=isArabic?'رسالة من نموذج التواصل':'Message from the contact form';
      const body=isArabic
        ? `الاسم: ${name}\nالبريد الإلكتروني: ${email}\n\nالرسالة:\n${message}`
        : `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      const query=new URLSearchParams({subject,body}).toString().replace(/\+/g,'%20');
      $('#formSuccess').text(translations[currentLanguage].formSuccess).addClass('show');
      window.location.href=`mailto:abo.ahmed.m.bahattab@jmail.com?${query}`;
    }
  });
});
