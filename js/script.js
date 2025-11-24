// Simple UI JS for the static frontend
document.addEventListener('DOMContentLoaded', () => {
  // Year placeholder
  const y = new Date().getFullYear();
  document.querySelectorAll('#year,#year2').forEach(el => el && (el.textContent = y));

  // init language - default Arabic
  window.currentLang = 'ar';
  applyLang();

  // profile dropdown handling
  window.toggleDropdown = () => {
    const panel = document.getElementById('dropdownPanel');
    if(!panel) return;
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
  };

  // close dropdown on outside click
  document.addEventListener('click', (e) => {
    const panel = document.getElementById('dropdownPanel');
    if(!panel) return;
    if (!e.target.closest('.profile-dropdown')) panel.style.display = 'none';
  });

  // populate results grid on search page (if present)
  if (document.getElementById('resultsGrid')) {
    populateResultsDemo();
  }
});

// go back helper
function goBack(){ history.back(); }

// Language toggle: switches dir and a few text nodes (demo style)
function toggleLang(){
  window.currentLang = window.currentLang === 'ar' ? 'en' : 'ar';
  applyLang();
}
function setLangFromSelect(){
  const sel = document.getElementById('globalLang');
  if(!sel) return;
  window.currentLang = sel.value;
  applyLang();
}

function applyLang(){
  // Change document direction
  document.documentElement.lang = window.currentLang === 'ar' ? 'ar' : 'en';
  document.documentElement.dir = window.currentLang === 'ar' ? 'rtl' : 'ltr';

  // Example: change a few important texts
  if(window.currentLang === 'ar'){
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = i18n.ar[key] || el.textContent;
    });
    // toggles
    document.getElementById && document.getElementById('langToggle') && (document.getElementById('langToggle').textContent = 'EN');
  } else {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = i18n.en[key] || el.textContent;
    });
    document.getElementById && document.getElementById('langToggle') && (document.getElementById('langToggle').textContent = 'AR');
  }
}

// Minimal i18n dictionary (expandable)
const i18n = {
  ar: {
    home_title: 'دليلك القانوني السهل والسريع',
    login: 'تسجيل الدخول',
    signup: 'إنشاء حساب',
    search_placeholder: 'ابحثي عن محامية أو مجال (مثلاً: أحوال شخصية)',
    view_all: 'عرض الكل'
  },
  en: {
    home_title: 'Your simple legal guide',
    login: 'Sign in',
    signup: 'Create account',
    search_placeholder: 'Search lawyer or topic (e.g. family law)',
    view_all: 'View All'
  }
};


// password toggle
function togglePassword(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.type = el.type === 'password' ? 'text' : 'password';
}

// Login placeholder
function submitLogin(){
  const email = document.getElementById('loginEmail')?.value;
  console.log('Login attempt', email);
  alert('Submitting login (placeholder). Implement API call here.');
  // placeholder: redirect to main
  window.location.href = '../dashboard.html';
}

// Signup placeholder
function submitSignup(){
  // You can save mock data in localStorage if needed
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;

  localStorage.setItem('mockUser', JSON.stringify({email,password}));

  alert('تم إنشاء الحساب بنجاح!');

  // redirect to dashboard (same folder)
  window.location.href = 'dashboard.html';
}

// populate search results (demo)
function populateResultsDemo(){
  const grid = document.getElementById('resultsGrid');
  if(!grid) return;
  const demo = [
    {name:'د. سارة محمود', spec:'أحوال شخصية', exp:8, city:'القاهرة', rating:4.8, bio:'محامية متخصصة في الأسرة.'},
    {name:'م. ندى إبراهيم', spec:'عقود', exp:5, city:'الجيزة', rating:4.7, bio:'خبرة في صياغة العقود التجارية.'}
  ];
  grid.innerHTML = '';
  demo.forEach(l => {
    const card = document.createElement('article');
    card.className = 'lawyer-card';
    card.innerHTML = `
      <img class="lawyer-photo" src="https://via.placeholder.com/140x140.png?text=صورة" alt="${escapeHtml(l.name)}">
      <div class="card-body">
        <h4 class="lawyer-name">${escapeHtml(l.name)}</h4>
        <p class="lawyer-spec">${escapeHtml(l.spec)} — ${escapeHtml(l.city)}</p>
        <div class="rating">${l.rating} ★</div>
        <p class="card-bio">${escapeHtml(l.bio)}</p>
        <div class="card-actions">
          <a href="../profile.html" class="btn small/..">عرض الملف</a>
          <button class="btn ghost small" onclick="startChatDemo()">بدء المحادثة</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
  document.getElementById('resultsCount') && (document.getElementById('resultsCount').textContent = demo.length);
}

// start chat (placeholder)
function startChatDemo(){
  alert('فتح نافذة المحادثة (توضيحي). سيتم ربط socket.io لاحقاً.');
  window.location.href = '../chat.html';
}
function startChat(){ startChatDemo(); }
function openChat(){ window.location.href = '../chat.html'; }
function openContact(){ alert('إظهار بيانات الاتصال — placeholder'); }

// attach file (chat)
function attachFile(){ alert('Select file to upload — placeholder'); }

// collapsible guide topics
function toggleTopic(btn){
  const body = btn.nextElementSibling;
  if(!body) return;
  const visible = body.style.display === 'block';
  body.style.display = visible ? 'none' : 'block';
  btn.querySelector('.chev') && (btn.querySelector('.chev').textContent = visible ? '+' : '-');
}

// settings
function saveSettings(){ alert('حفظ الإعدادات — placeholder. هنا يتم استدعاء API لحفظ التغييرات.'); }
function deleteAccount(){ if(confirm('هل أنت متأكدة من حذف الحساب؟ هذا إجراء لا رجعة فيه.')) alert('حذف الحساب — placeholder.'); }
function logout(){ alert('تسجيل الخروج — placeholder.'); window.location.href = '../index.html'; }

// small helper
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
//signup
function selectRole(role) {
  const clientFields = document.getElementById('clientFields');
  const lawyerFields = document.getElementById('lawyerFields');
  const roleClient = document.getElementById('roleClient');
  const roleLawyer = document.getElementById('roleLawyer');

  if (role === 'client') {
    clientFields.style.display = 'block';
    lawyerFields.style.display = 'none';
    roleClient.classList.add('active');
    roleLawyer.classList.remove('active');
  } else if (role === 'lawyer') {
    clientFields.style.display = 'none';
    lawyerFields.style.display = 'block';
    roleClient.classList.remove('active');
    roleLawyer.classList.add('active');
  }
}
