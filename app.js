// Données de démo + persistence
function loadData() {
  const saved = localStorage.getItem('evolupaie-data');
  if (saved) {
    const data = JSON.parse(saved);
    myProfile = data.myProfile || myProfile;
    documents = data.documents || documents;
    news = data.news || news;
    astuces = data.astuces || astuces;
    sessions = data.sessions || sessions;
    invitations = data.invitations || invitations;
    notifications = data.notifications || notifications;
  }
}

function saveData() {
  localStorage.setItem('evolupaie-data', JSON.stringify({
    myProfile, documents, news, astuces, sessions, invitations, notifications
  }));
  updateStats();
  updateNotifCount();
}

let myProfile = {
  mastered: ['OpenPaye', 'NIBELIS'],
  wantToLearn: ['Cegid', 'ADP'],
  timeTrain: '2h/semaine',
  timeLearn: '2h/semaine'
};

const otherUsers = [
  {
    id: 2,
    name: 'Sophie Martin',
    avatar: 'assets/avatar2.jpg',
    title: 'GP Senior',
    mastered: ['Cegid', 'ADP'],
    wantToLearn: ['OpenPaye', 'NIBELIS'],
    timeTrain: '2h/semaine',
    timeLearn: '1h/semaine'
  },
  {
    id: 3,
    name: 'Thomas Leroy',
    avatar: 'assets/avatar3.jpg',
    title: 'Expert Paie',
    mastered: ['ADP', 'Silae'],
    wantToLearn: ['OpenPaye'],
    timeTrain: '3h+/semaine',
    timeLearn: '2h/semaine'
  },
  {
    id: 4,
    name: 'Claire Dubois',
    avatar: 'assets/avatar2.jpg',
    title: 'GP Multi-logiciels',
    mastered: ['Cegid', 'PayFit'],
    wantToLearn: ['NIBELIS'],
    timeTrain: '1h/semaine',
    timeLearn: '2h/semaine'
  }
];

let astuces = [
  { id: 1, title: 'Contrôle rapide des écarts de cotisations', content: 'Toujours comparer le brut chargé avec le net avant de valider le bulletin. Sur OpenPaye, utilisez le contrôle automatique avant DSN.', software: 'OpenPaye', author: 'Moi', date: 'Il y a 1 semaine', comments: [] },
  { id: 2, title: 'Astuce rétroactivité NIBELIS', content: 'Activez le mode simulation avant d’appliquer une rétro sur plusieurs mois. Ça évite les mauvaises surprises sur les bulletins déjà envoyés.', software: 'NIBELIS', author: 'Sophie Martin', date: 'Il y a 3 jours', comments: [{ author: 'Moi', text: 'Très utile, merci !', date: 'Hier' }] },
  { id: 3, title: 'Paramétrage conventions Cegid', content: 'Créez des modèles de conventions réutilisables. Gain de temps énorme quand vous avez plusieurs établissements.', software: 'Cegid', author: 'Thomas Leroy', date: 'Il y a 5 jours', comments: [] }
];
  { title: 'Guide paramétrage conventions OpenPaye', type: 'PDF', software: 'OpenPaye', author: 'Moi' },
  { title: 'Vidéo formation DSN NIBELIS', type: 'Vidéo', software: 'NIBELIS', author: 'Moi' },
  { title: 'Checklist rétroactivité Cegid', type: 'PDF', software: 'Cegid', author: 'Sophie Martin' }
];

let news = [
  {
    title: 'DSN 2026 : changements majeurs sur les absences',
    content: 'Les nouvelles règles d\'alimentation des rubriques absence vont impacter fortement OpenPaye et NIBELIS. J\'ai testé les pré-versions, voici mon retour...',
    category: 'Légal / Conventionnel',
    author: 'Sophie Martin',
    date: 'Hier',
    comments: 3
  },
  {
    title: 'Mise à jour Cegid Payroll - module rétroactivité',
    content: 'La nouvelle version améliore nettement la gestion de la rétro. Quelqu\'un a déjà migré en production ?',
    category: 'Logiciel (OpenPaye, NIBELIS...)',
    author: 'Thomas Leroy',
    date: 'Il y a 2 jours',
    comments: 5
  },
  {
    title: 'Bonne pratique : contrôle croisé bulletins multi-logiciels',
    content: 'Quand on gère plusieurs logiciels, voici comment j\'organise mes contrôles pour éviter les écarts.',
    category: 'Bonne pratique',
    author: 'Moi',
    date: 'Il y a 3 jours',
    comments: 2
  }
];

let chats = {
  2: [
    { from: 'them', text: 'Bonjour ! Je serais ravie de te former sur Cegid et ADP.', time: '10:30' },
    { from: 'me', text: 'Super ! En échange je peux te montrer les spécificités d\'OpenPaye.', time: '10:32' }
  ],
  3: [
    { from: 'them', text: 'Salut, tu veux qu\'on se fasse une session ADP ?', time: 'Hier' }
  ]
};

let currentChatId = null;
let sessions = [];
let invitations = [
  { from: 'Sophie Martin', title: 'Formation Cegid - Paramétrage', date: 'Demain 14h', status: 'en attente', read: false, type: 'invitation' },
  { from: 'Thomas Leroy', title: 'Session ADP avancée', date: 'Vendredi 10h', status: 'en attente', read: false, type: 'invitation' }
];

let notifications = [
  { id: 1, type: 'invitation', title: 'Nouvelle invitation de Sophie Martin', text: 'Formation Cegid - Paramétrage', time: 'Il y a 2h', read: false, icon: 'fa-calendar-plus' },
  { id: 2, type: 'news', title: 'Nouvelle actualité', text: 'DSN 2026 : changements majeurs sur les absences', time: 'Hier', read: false, icon: 'fa-newspaper' },
  { id: 3, type: 'match', title: 'Nouveau match disponible', text: 'Claire Dubois maîtrise PayFit et Cegid', time: 'Il y a 1j', read: true, icon: 'fa-users' }
];

// Init
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  if (localStorage.getItem('evolupaie-dark') === 'true') {
    document.documentElement.classList.add('dark');
  }
  renderMySkills();
  renderMatches();
  renderDocuments();
  renderNews();
  renderAstuces();
  renderChatList();
  renderSessions();
  renderInvitations();
  renderNotifications();
  populateInviteSelect();
  renderQuestionnaireLists();
  updateStats();
  updateNotifCount();
  showSection('home');
});

function updateNotifCount() {
  const unread = notifications.filter(n => !n.read).length;
  const el = document.getElementById('notif-count');
  if (el) {
    el.textContent = unread;
    el.style.display = unread > 0 ? 'flex' : 'none';
  }
}

function toggleNotifications() {
  document.getElementById('notif-dropdown').classList.toggle('hidden');
}

function renderNotifications() {
  const container = document.getElementById('notif-list');
  if (!container) return;
  if (!notifications.length) {
    container.innerHTML = '<p class="p-4 text-center text-slate-500 text-sm">Aucune notification</p>';
    return;
  }
  container.innerHTML = notifications.map(n => `
    <div class="p-3 border-b hover:bg-slate-50 cursor-pointer flex gap-3 ${n.read ? 'opacity-60' : 'bg-teal-50'}" onclick="markRead(${n.id})">
      <div class="text-teal-600 mt-1"><i class="fa-solid ${n.icon}"></i></div>
      <div class="flex-1">
        <p class="font-medium text-sm">${n.title}</p>
        <p class="text-xs text-slate-600">${n.text}</p>
        <p class="text-xs text-slate-400 mt-1">${n.time}</p>
      </div>
      ${!n.read ? '<div class="w-2 h-2 bg-teal-600 rounded-full mt-2"></div>' : ''}
    </div>
  `).join('');
}

function markRead(id) {
  const n = notifications.find(x => x.id === id);
  if (n) n.read = true;
  saveData();
  renderNotifications();
}

function markAllRead() {
  notifications.forEach(n => n.read = true);
  saveData();
  renderNotifications();
}

function addNotification(type, title, text, icon = 'fa-bell') {
  notifications.unshift({
    id: Date.now(),
    type,
    title,
    text,
    time: 'À l\'instant',
    read: false,
    icon
  });
  saveData();
  renderNotifications();
}

function updateStats() {
  const skillsEl = document.getElementById('stat-skills');
  const newsEl = document.getElementById('stat-news');
  const sessionsEl = document.getElementById('stat-sessions');
  if (skillsEl) skillsEl.textContent = mySkills.length;
  if (newsEl) newsEl.textContent = news.length;
  if (sessionsEl) sessionsEl.textContent = sessions.length;
}

function toggleDarkMode() {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('evolupaie-dark', document.documentElement.classList.contains('dark'));
}

function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const section = document.getElementById(id);
  if (section) section.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.section === id);
  });
  // Auto-render specific sections
  if (id === 'calendrier') renderCalendar();
  if (id === 'astuces') renderAstuces();
  if (id === 'nouveautes') renderNews();
  if (id === 'match') renderMatches();
  if (id === 'competences') renderMySkills();
  if (id === 'documents') renderDocuments();
  if (id === 'invitations') renderInvitations();
}

// Override to keep calendar refresh
const _showSection = showSection;
showSection = function(id) {
  _showSection(id);
  if (id === 'calendrier') renderCalendar();
};

function levelClass(level) {
  if (level === 'expert') return 'skill-expert';
  if (level === 'inter') return 'skill-inter';
  return 'skill-debut';
}

function levelLabel(level) {
  if (level === 'expert') return 'Expert';
  if (level === 'inter') return 'Intermédiaire';
  return 'Débutant';
}

function addMastered() {
  const input = document.getElementById('mastered-input');
  const val = input.value.trim();
  if (val && !myProfile.mastered.includes(val)) {
    myProfile.mastered.push(val);
    input.value = '';
    renderQuestionnaireLists();
  }
}

function addLearn() {
  const input = document.getElementById('learn-input');
  const val = input.value.trim();
  if (val && !myProfile.wantToLearn.includes(val)) {
    myProfile.wantToLearn.push(val);
    input.value = '';
    renderQuestionnaireLists();
  }
}

function removeMastered(software) {
  myProfile.mastered = myProfile.mastered.filter(s => s !== software);
  renderQuestionnaireLists();
}

function removeLearn(software) {
  myProfile.wantToLearn = myProfile.wantToLearn.filter(s => s !== software);
  renderQuestionnaireLists();
}

function renderQuestionnaireLists() {
  const masteredEl = document.getElementById('mastered-list');
  const learnEl = document.getElementById('learn-list');
  if (masteredEl) {
    masteredEl.innerHTML = myProfile.mastered.map(s => `
      <div class="flex items-center gap-2 bg-teal-50 px-3 py-1 rounded">
        <span>${s}</span>
        <button onclick="removeMastered('${s}')" class="text-red-500 text-sm">×</button>
      </div>
    `).join('');
  }
  if (learnEl) {
    learnEl.innerHTML = myProfile.wantToLearn.map(s => `
      <div class="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded">
        <span>${s}</span>
        <button onclick="removeLearn('${s}')" class="text-red-500 text-sm">×</button>
      </div>
    `).join('');
  }
}

function saveQuestionnaire() {
  myProfile.timeTrain = document.getElementById('time-train').value;
  myProfile.timeLearn = document.getElementById('time-learn').value;
  saveData();
  renderMatches();
  showSection('match');
  alert('Espace enregistré ! Voici les GP avec qui vous pouvez échanger en donnant-donnant.');
}

function renderMatches() {
  const container = document.getElementById('matches');
  if (!container) return;
  const matches = otherUsers.filter(user => {
    const theyCanTeachMe = user.mastered.some(s => myProfile.wantToLearn.includes(s));
    const iCanTeachThem = myProfile.mastered.some(s => user.wantToLearn.includes(s));
    return theyCanTeachMe && iCanTeachThem;
  });

  if (!matches.length) {
    container.innerHTML = '<p class="text-slate-500">Aucun match donnant-donnant pour le moment. Ajoutez plus de logiciels dans Mon Espace.</p>';
    return;
  }

  container.innerHTML = matches.map(user => {
    const teachMe = user.mastered.filter(s => myProfile.wantToLearn.includes(s));
    const iTeach = myProfile.mastered.filter(s => user.wantToLearn.includes(s));
    return `
      <div class="card">
        <div class="flex items-center gap-4 mb-4">
          <img src="${user.avatar}" class="w-16 h-16 rounded-full object-cover" alt="">
          <div>
            <h3 class="font-bold text-lg">${user.name}</h3>
            <p class="text-sm text-slate-500">${user.title}</p>
            <p class="text-xs text-slate-400">Temps formateur : ${user.timeTrain} • Temps apprenant : ${user.timeLearn}</p>
          </div>
        </div>
        <p class="text-sm text-teal-700 mb-1"><strong>Il/Elle vous forme sur :</strong> ${teachMe.join(', ')}</p>
        <p class="text-sm text-blue-700 mb-3"><strong>Vous le/la formez sur :</strong> ${iTeach.join(', ')}</p>
        <div class="flex gap-2">
          <button onclick="startChat(${user.id})" class="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm flex-1">Chat</button>
          <button onclick="proposeSession(${user.id}, '${user.name}')" class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex-1">Proposer une formation privée</button>
        </div>
      </div>
    `;
  }).join('');
}

function renderMatches() {
  const mySoftwares = mySkills.map(s => s.software);
  const container = document.getElementById('matches');
  container.innerHTML = otherUsers.map(user => {
    const complementary = user.skills.filter(s => !mySoftwares.includes(s.software));
    const theyWant = mySkills.filter(s => !user.skills.map(us => us.software).includes(s.software));
    return `
      <div class="card">
        <div class="flex items-center gap-4 mb-4">
          <img src="${user.avatar}" class="w-16 h-16 rounded-full object-cover" alt="">
          <div>
            <h3 class="font-bold text-lg">${user.name}</h3>
            <p class="text-sm text-slate-500">${user.title}</p>
          </div>
        </div>
        <div class="mb-3">
          <p class="text-sm font-medium text-slate-600">Ses expertises :</p>
          <div class="flex flex-wrap gap-1 mt-1">
            ${user.skills.map(s => `<span class="badge ${levelClass(s.level)}">${s.software} (${levelLabel(s.level)})</span>`).join('')}
          </div>
        </div>
        ${complementary.length ? `<p class="text-sm text-teal-700 mb-2"><i class="fa-solid fa-arrow-right mr-1"></i> Peut vous former sur : ${complementary.map(s => s.software).join(', ')}</p>` : ''}
        ${theyWant.length ? `<p class="text-sm text-blue-700 mb-3"><i class="fa-solid fa-arrow-left mr-1"></i> Vous pouvez le former sur : ${theyWant.map(s => s.software).join(', ')}</p>` : ''}
        <div class="flex gap-2">
          <button onclick="startChat(${user.id})" class="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm flex-1">Chat</button>
          <button onclick="proposeSession(${user.id}, '${user.name}')" class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex-1">Proposer une formation</button>
        </div>
      </div>
    `;
  }).join('');
}

function renderAstuces() {
  const container = document.getElementById('astuces-list');
  if (!container) return;
  container.innerHTML = astuces.map(a => `
    <div class="card">
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-bold text-lg">${a.title}</h3>
        <span class="badge bg-green-100 text-green-800">${a.software}</span>
      </div>
      <p class="text-slate-700 mb-3">${a.content}</p>
      <div class="text-sm text-slate-500 mb-3">Par <strong>${a.author}</strong> • ${a.date}</div>
      <div class="border-t pt-3">
        <p class="text-sm font-medium mb-2">Commentaires (${a.comments.length})</p>
        <div class="space-y-2 mb-3">
          ${a.comments.map(c => `<div class="text-sm bg-slate-50 p-2 rounded"><strong>${c.author}</strong> : ${c.text} <span class="text-xs text-slate-400">(${c.date})</span></div>`).join('')}
        </div>
        <div class="flex gap-2">
          <input type="text" id="comment-${a.id}" placeholder="Ajouter un commentaire..." class="border rounded-lg px-3 py-1 text-sm flex-1">
          <button onclick="addComment(${a.id})" class="bg-teal-600 text-white px-3 py-1 rounded-lg text-sm">Envoyer</button>
        </div>
      </div>
    </div>
  `).join('');
}

function addComment(id) {
  const input = document.getElementById('comment-' + id);
  const text = input.value.trim();
  if (!text) return;
  const astuce = astuces.find(a => a.id === id);
  if (astuce) {
    astuce.comments.push({ author: 'Moi', text, date: 'À l\'instant' });
    input.value = '';
    renderAstuces();
    saveData();
  }
}

function addAstuce() {
  const title = document.getElementById('astuce-title').value.trim();
  const content = document.getElementById('astuce-content').value.trim();
  const softwareSelect = document.getElementById('astuce-software').value;
  const softwareCustom = document.getElementById('astuce-software-custom')?.value.trim();
  const software = softwareCustom || softwareSelect || 'Général';
  if (!title || !content) return alert('Titre et contenu requis');
  astuces.unshift({
    id: Date.now(),
    title,
    content,
    software,
    author: 'Moi',
    date: 'À l\'instant',
    comments: []
  });
  document.getElementById('astuce-title').value = '';
  document.getElementById('astuce-content').value = '';
  if (document.getElementById('astuce-software-custom')) document.getElementById('astuce-software-custom').value = '';
  renderAstuces();
  addNotification('astuce', 'Nouvelle astuce publiée', title, 'fa-lightbulb');
  saveData();
}
  const container = document.getElementById('docs-list');
  container.innerHTML = documents.map(d => `
    <div class="card flex justify-between items-center">
      <div class="flex items-center gap-3">
        <i class="fa-solid ${d.type === 'Vidéo' ? 'fa-video' : d.type === 'PDF' ? 'fa-file-pdf' : 'fa-file'} text-2xl text-teal-600"></i>
        <div>
          <p class="font-medium">${d.title}</p>
          <p class="text-sm text-slate-500">${d.type} • ${d.software} • par ${d.author}</p>
        </div>
      </div>
      <button class="text-teal-600 hover:text-teal-800"><i class="fa-solid fa-download"></i> Télécharger</button>
    </div>
  `).join('');
}

function renderNews() {
  const container = document.getElementById('news-list');
  if (!container) return;
  container.innerHTML = news.map(n => `
    <div class="card">
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-bold text-lg">${n.title}</h3>
        <span class="badge bg-amber-100 text-amber-800">${n.category}</span>
      </div>
      <p class="text-slate-700 mb-3">${n.content}</p>
      <div class="flex justify-between items-center text-sm text-slate-500">
        <span>Par <strong>${n.author}</strong> • ${n.date}</span>
        <span><i class="fa-regular fa-comment"></i> ${n.comments} commentaires</span>
      </div>
      <div class="mt-3 flex gap-2">
        <button class="text-teal-600 text-sm font-medium hover:underline">Commenter</button>
        <button class="text-blue-600 text-sm font-medium hover:underline">Planifier un live sur ce sujet</button>
      </div>
    </div>
  `).join('');
}

function addNews() {
  const title = document.getElementById('news-title').value.trim();
  const content = document.getElementById('news-content').value.trim();
  const category = document.getElementById('news-category').value;
  if (!title || !content) return alert('Titre et contenu requis');
  news.unshift({
    title,
    content,
    category,
    author: 'Moi',
    date: 'À l\'instant',
    comments: 0
  });
  document.getElementById('news-title').value = '';
  document.getElementById('news-content').value = '';
  renderNews();
  addNotification('news', 'Vous avez publié une nouveauté', title, 'fa-newspaper');
  saveData();
}

function createLiveFromAstuce() {
  const title = document.getElementById('astuce-title').value.trim() || 'Live sur une astuce paie';
  document.getElementById('session-title').value = 'Live Astuce : ' + title;
  showSection('planifier');
  alert('Pré-rempli pour créer un live sur cette astuce. Choisissez la date et invitez des GP.');
}

function createLiveFromNews() {
  const title = document.getElementById('news-title').value.trim() || 'Live sur une nouveauté paie';
  document.getElementById('session-title').value = 'Live Nouveauté : ' + title;
  showSection('planifier');
  alert('Pré-rempli pour créer un live sur cette nouveauté. Choisissez la date et invitez des GP.');
}

function addDocument() {
  const title = document.getElementById('doc-title').value;
  const type = document.getElementById('doc-type').value;
  const software = document.getElementById('doc-software').value || 'Général';
  if (title) {
    documents.unshift({ title, type, software, author: 'Moi' });
    document.getElementById('doc-title').value = '';
    renderDocuments();
    saveData();
    addNotification('document', 'Nouveau document partagé', title, 'fa-file');
  }
}

function renderChatList() {
  const container = document.getElementById('chat-list');
  container.innerHTML = otherUsers.map(u => `
    <div onclick="openChat(${u.id})" class="p-3 rounded-lg hover:bg-slate-100 cursor-pointer flex items-center gap-3 ${currentChatId === u.id ? 'bg-teal-50' : ''}">
      <img src="${u.avatar}" class="w-10 h-10 rounded-full object-cover">
      <div>
        <p class="font-medium">${u.name}</p>
        <p class="text-xs text-slate-500">Cliquez pour discuter</p>
      </div>
    </div>
  `).join('');
}

function openChat(id) {
  currentChatId = id;
  const user = otherUsers.find(u => u.id === id);
  document.getElementById('chat-header').textContent = `Chat avec ${user.name}`;
  renderChatMessages();
  renderChatList();
  showSection('chat');
}

function startChat(id) {
  openChat(id);
}

function renderChatMessages() {
  if (!currentChatId) return;
  const msgs = chats[currentChatId] || [];
  const container = document.getElementById('chat-messages');
  container.innerHTML = msgs.map(m => `
    <div class="flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}">
      <div class="max-w-xs px-3 py-2 rounded-lg ${m.from === 'me' ? 'bg-teal-600 text-white' : 'bg-slate-200'}">
        ${m.text}
        <div class="text-xs opacity-70 mt-1">${m.time}</div>
      </div>
    </div>
  `).join('');
  container.scrollTop = container.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || !currentChatId) return;
  if (!chats[currentChatId]) chats[currentChatId] = [];
  chats[currentChatId].push({ from: 'me', text, time: new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}) });
  input.value = '';
  renderChatMessages();
  // Simulation réponse
  setTimeout(() => {
    chats[currentChatId].push({ from: 'them', text: 'D\'accord, on en parle lors de la session !', time: new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}) });
    renderChatMessages();
  }, 1000);
}

function populateInviteSelect() {
  const select = document.getElementById('session-invite');
  select.innerHTML = otherUsers.map(u => `<option value="${u.id}">${u.name}</option>`).join('');
}

function scheduleSession() {
  const title = document.getElementById('session-title').value;
  const date = document.getElementById('session-date').value;
  const time = document.getElementById('session-time').value;
  const inviteId = document.getElementById('session-invite').value;
  const desc = document.getElementById('session-desc').value;
  if (!title || !date) return alert('Veuillez remplir le titre et la date');
  const invitee = otherUsers.find(u => u.id == inviteId);
  sessions.push({ title, date, time, invitee: invitee.name, desc, status: 'planifiée' });
  invitations.unshift({ from: 'Moi', title, date: `${date} ${time}`, status: 'envoyée à ' + invitee.name, read: false, type: 'invitation' });
  document.getElementById('session-title').value = '';
  document.getElementById('session-desc').value = '';
  renderSessions();
  renderInvitations();
  addNotification('invitation', 'Invitation envoyée', `À ${invitee.name} pour ${title}`, 'fa-calendar-check');
  saveData();
  alert(`Session planifiée et invitation envoyée à ${invitee.name} !`);
  // Refresh calendar if open
  if (document.getElementById('calendrier').classList.contains('active')) renderCalendar();
}

function proposeSession(userId, name) {
  showSection('planifier');
  document.getElementById('session-invite').value = userId;
  document.getElementById('session-title').focus();
}

function renderSessions() {
  const container = document.getElementById('sessions-list');
  if (!sessions.length) {
    container.innerHTML = '<p class="text-slate-500">Aucune session planifiée pour le moment.</p>';
    return;
  }
  container.innerHTML = sessions.map(s => `
    <div class="card flex justify-between items-center">
      <div>
        <p class="font-medium">${s.title}</p>
        <p class="text-sm text-slate-500">${s.date} à ${s.time || '--'} • avec ${s.invitee}</p>
      </div>
      <button onclick="showSection('live')" class="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm">Rejoindre</button>
    </div>
  `).join('');
}

function renderInvitations() {
  const container = document.getElementById('invitations-list');
  container.innerHTML = invitations.map(inv => `
    <div class="card flex justify-between items-center">
      <div>
        <p class="font-medium">${inv.title}</p>
        <p class="text-sm text-slate-500">De ${inv.from} • ${inv.date}</p>
        <span class="badge bg-yellow-100 text-yellow-800 mt-1">${inv.status}</span>
      </div>
      <div class="flex gap-2">
        <button class="bg-green-600 text-white px-4 py-2 rounded-lg text-sm">Accepter</button>
        <button class="bg-slate-400 text-white px-4 py-2 rounded-lg text-sm">Refuser</button>
      </div>
    </div>
  `).join('');
  document.getElementById('notif-count').textContent = invitations.length;
}

let currentCalendarDate = new Date();

function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  const title = document.getElementById('calendar-title');
  const monthSessions = document.getElementById('month-sessions');
  if (!grid) return;

  const year = currentCalendarDate.getFullYear();
  const month = currentCalendarDate.getMonth();
  title.textContent = currentCalendarDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1; // Lundi en premier

  let html = ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map(d => `<div class="font-bold text-slate-500 py-2">${d}</div>`).join('');

  for (let i = 0; i < startOffset; i++) html += '<div></div>';

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const hasSession = sessions.some(s => s.date === dateStr);
    html += `<div class="p-2 rounded ${hasSession ? 'bg-teal-500 text-white font-bold cursor-pointer' : 'hover:bg-slate-100'}" ${hasSession ? `onclick="showSessionsForDate('${dateStr}')"` : ''}>${d}</div>`;
  }
  grid.innerHTML = html;

  const monthSess = sessions.filter(s => s.date && s.date.startsWith(`${year}-${String(month+1).padStart(2,'0')}`));
  monthSessions.innerHTML = monthSess.length 
    ? monthSess.map(s => `<div class="text-sm p-2 bg-slate-50 rounded">${s.date} ${s.time || ''} - ${s.title} (avec ${s.invitee})</div>`).join('')
    : '<p class="text-slate-500 text-sm">Aucune session ce mois</p>';
}

function changeMonth(delta) {
  currentCalendarDate.setMonth(currentCalendarDate.getMonth() + delta);
  renderCalendar();
}

function showSessionsForDate(date) {
  const list = sessions.filter(s => s.date === date);
  alert(list.map(s => `${s.time || ''} - ${s.title} avec ${s.invitee}`).join('\n') || 'Aucune session');
}

function exportCalendarPDF() {
  // Simple export via print (ou jsPDF si souhaité plus tard)
  const printContent = document.getElementById('calendrier').innerHTML;
  const win = window.open('', '', 'height=600,width=800');
  win.document.write('<html><head><title>Calendrier EvoluPaie</title>');
  win.document.write('<style>body{font-family:sans-serif;padding:20px} .grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px} .bg-teal-500{background:#14b8a6;color:white}</style>');
  win.document.write('</head><body>');
  win.document.write('<h1>Calendrier des sessions - EvoluPaie</h1>');
  win.document.write(printContent);
  win.document.write('</body></html>');
  win.document.close();
  win.print();
}

// Appeler le calendrier quand on affiche la section
const originalShowSection = showSection;
showSection = function(id) {
  originalShowSection(id);
  if (id === 'calendrier') renderCalendar();
};
  const input = document.getElementById('live-input');
  const text = input.value.trim();
  if (!text) return;
  const container = document.getElementById('live-chat');
  container.innerHTML += `<div class="text-right"><span class="bg-teal-600 text-white px-2 py-1 rounded text-sm inline-block">${text}</span></div>`;
  input.value = '';
  container.scrollTop = container.scrollHeight;
}

// ========== CHATBOT IA ==========
function toggleChatbot() {
  const panel = document.getElementById('chatbot-panel');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    document.getElementById('chatbot-input').focus();
  }
}

function addChatbotMessage(text, isUser = false) {
  const container = document.getElementById('chatbot-messages');
  const div = document.createElement('div');
  div.className = `flex ${isUser ? 'justify-end' : 'justify-start'}`;
  div.innerHTML = `
    <div class="${isUser ? 'bg-teal-600 text-white' : 'bg-white border border-slate-200'} rounded-2xl ${isUser ? 'rounded-tr-none' : 'rounded-tl-none'} px-4 py-2 max-w-[80%] shadow-sm">
      ${text}
    </div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function getAIResponse(question) {
  const q = question.toLowerCase();
  if (q.includes('openpaye') || q.includes('open paye')) {
    return "OpenPaye est très apprécié des TPE/PME et cabinets pour son tarif accessible et sa simplicité. Points forts : DSN intégrée, paramétrage conventions, et communauté active. Vous voulez des infos sur un module précis ?";
  }
  if (q.includes('nibelis')) {
    return "NIBELIS est une solution française complète Paie + RH, idéale pour les PME/ETI. Elle se distingue par sa conformité légale, les bulletins en temps réel et l’accompagnement. Beaucoup de GP apprécient sa rétroactivité et la gestion multi-conventions.";
  }
  if (q.includes('cegid')) {
    return "Cegid Payroll est robuste pour les PME et ETI, avec une forte capacité de paramétrage conventionnel et multi-sociétés. La rétroactivité et la DSN sont des points forts. Vous cherchez des conseils sur la migration ou un module spécifique ?";
  }
  if (q.includes('adp')) {
    return "ADP est la référence pour les ETI et grands groupes, avec une couverture internationale et des modules avancés. La force d’ADP est sa scalabilité et le support. Beaucoup de formations croisées se font sur les écarts avec Cegid ou NIBELIS.";
  }
  if (q.includes('dsn')) {
    return "La DSN évolue régulièrement (nouvelles rubriques, contrôles renforcés). Les points chauds en 2025-2026 concernent souvent les absences, le PAS et les régularisations. Quel logiciel utilisez-vous pour la DSN ?";
  }
  if (q.includes('nouveaut') || q.includes('actualité') || q.includes('loi') || q.includes('convention')) {
    return "Les nouveautés paie 2026 portent notamment sur les évolutions de la DSN, le SMIC, les heures supplémentaires et certaines conventions. Sur EvoluPaie, la section « Nouveautés Paie » est parfaite pour échanger les retours terrain entre GP !";
  }
  if (q.includes('formation') || q.includes('apprendre') || q.includes('former') || q.includes('matcher')) {
    return "Sur EvoluPaie, vous pouvez matcher avec des GP experts sur d’autres logiciels et organiser des sessions live avec partage d’écran. C’est exactement le concept : chacun forme les autres selon ses compétences ! Allez dans « Trouver un Formateur ».";
  }
  if (q.includes('différence') || q.includes('vs') || q.includes('compar')) {
    return "OpenPaye est plus simple et accessible (TPE/PME), NIBELIS est plus complet Paie+RH avec un fort accompagnement. Cegid et ADP sont orientés ETI/groupes avec plus de paramétrage et scalabilité. Vous voulez un comparatif plus précis ?";
  }
  if (q.includes('bonjour') || q.includes('salut') || q.includes('hello')) {
    return "Bonjour ! Comment puis-je vous aider aujourd’hui sur la paie ou les logiciels ?";
  }
  return "Je suis l’assistant IA d’EvoluPaie. Je peux vous aider sur OpenPaye, NIBELIS, Cegid, ADP, la DSN, les nouveautés légales, ou vous orienter vers une formation croisée. Reformulez votre question ou soyez plus précis !";
}

function askSuggestion(text) {
  document.getElementById('chatbot-input').value = text;
  sendChatbotMessage();
}

function sendChatbotMessage() {
  const input = document.getElementById('chatbot-input');
  const text = input.value.trim();
  if (!text) return;
  addChatbotMessage(text, true);
  input.value = '';
  // Indicateur de frappe
  const typing = document.createElement('div');
  typing.id = 'typing';
  typing.className = 'flex justify-start';
  typing.innerHTML = `<div class="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-4 py-2 text-slate-500 text-sm">L’assistant écrit...</div>`;
  document.getElementById('chatbot-messages').appendChild(typing);
  document.getElementById('chatbot-messages').scrollTop = 9999;
  setTimeout(() => {
    document.getElementById('typing')?.remove();
    const response = getAIResponse(text);
    addChatbotMessage(response, false);
  }, 800);
}

function shareRecordedVideo() {
  const title = prompt('Titre de la vidéo de formation à partager :');
  if (title) {
    documents.unshift({ title: title + ' (formation enregistrée)', type: 'Vidéo', software: 'Formation privée', author: 'Moi' });
    renderDocuments();
    saveData();
    addNotification('document', 'Vidéo de formation partagée', title, 'fa-video');
    alert('Vidéo ajoutée dans la section Vidéos de formations !');
    showSection('documents');
  }
}

// Rendre les fonctions globales
window.showSection = showSection;
window.addSkill = addSkill;
window.removeSkill = removeSkill;
window.addDocument = addDocument;
window.addNews = addNews;
window.startChat = startChat;
window.openChat = openChat;
window.sendMessage = sendMessage;
window.scheduleSession = scheduleSession;
window.proposeSession = proposeSession;
window.sendLiveMessage = sendLiveMessage;
window.toggleChatbot = toggleChatbot;
window.sendChatbotMessage = sendChatbotMessage;
window.toggleDarkMode = toggleDarkMode;
window.askSuggestion = askSuggestion;
window.toggleNotifications = toggleNotifications;
window.markRead = markRead;
window.markAllRead = markAllRead;
window.addAstuce = addAstuce;
window.addComment = addComment;
window.changeMonth = changeMonth;
window.exportCalendarPDF = exportCalendarPDF;
window.showSessionsForDate = showSessionsForDate;
window.addMastered = addMastered;
window.addLearn = addLearn;
window.removeMastered = removeMastered;
window.removeLearn = removeLearn;
window.saveQuestionnaire = saveQuestionnaire;
window.shareRecordedVideo = shareRecordedVideo;
window.createLiveFromAstuce = createLiveFromAstuce;
window.createLiveFromNews = createLiveFromNews;PLACEHOLDER_REMOVED - full content pushed separately
