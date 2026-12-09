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
  headline: '',
  mastered: ['OpenPaye', 'NIBELIS'],
  wantToLearn: ['Cegid', 'ADP'],
  timeTrain: '2h/semaine',
  timeLearn: '2h/semaine'
};

let otherUsers = [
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

let documents = [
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
    comments: []
  },
  {
    title: 'Mise à jour Cegid Payroll - module rétroactivité',
    content: 'La nouvelle version améliore nettement la gestion de la rétro. Quelqu\'un a déjà migré en production ?',
    category: 'Logiciel (OpenPaye, NIBELIS...)',
    author: 'Thomas Leroy',
    date: 'Il y a 2 jours',
    comments: []
  },
  {
    title: 'Bonne pratique : contrôle croisé bulletins multi-logiciels',
    content: 'Quand on gère plusieurs logiciels, voici comment j\'organise mes contrôles pour éviter les écarts.',
    category: 'Bonne pratique',
    author: 'Moi',
    date: 'Il y a 3 jours',
    comments: []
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
  initialiseSupabase();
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

async function initialiseSupabase() {
  if (!window.supabaseClient) return;
  const { data: { session } } = await window.supabaseClient.auth.getSession();
  if (!session) return;
  currentUserId = session.user.id;
  const { data: profile } = await window.supabaseClient
    .from('profiles').select('display_name,time_train,time_learn,avatar_path').eq('id', session.user.id).maybeSingle();
  if (profile) {
    document.getElementById('user-name').textContent = profile.display_name;
    const button = document.getElementById('auth-button');
    button.textContent = 'Déconnexion';
    button.onclick = signOutCurrentUser;
    myProfile.timeTrain = profile.time_train || myProfile.timeTrain;
    myProfile.timeLearn = profile.time_learn || myProfile.timeLearn;
    myProfile.headline = profile.headline || '';
    const headlineInput = document.getElementById('profile-headline'); if (headlineInput) headlineInput.value = myProfile.headline;
    if (profile.avatar_path) {
      const { data } = await window.supabaseClient.storage.from('documents').createSignedUrl(profile.avatar_path, 3600);
      if (data?.signedUrl) {
        document.getElementById('user-avatar').src = data.signedUrl;
        document.getElementById('account-avatar-preview').src = data.signedUrl;
      }
    }
  }
  const { data: skills } = await window.supabaseClient.from('skills').select('name,kind').eq('profile_id', session.user.id);
  if (skills) {
    myProfile.mastered = skills.filter(skill => skill.kind === 'mastered').map(skill => skill.name);
    myProfile.wantToLearn = skills.filter(skill => skill.kind === 'learning').map(skill => skill.name);
    renderMySkills(); renderQuestionnaireLists(); renderMatches();
  }
  const { data: members } = await window.supabaseClient.from('profiles')
    .select('id,display_name,headline,time_train,time_learn').neq('id', session.user.id);
  if (members) {
    otherUsers = members.map(member => ({
      id: member.id, name: member.display_name, title: member.headline || 'Gestionnaire de paie',
      avatar: 'assets/avatar2.jpg', mastered: [], wantToLearn: [],
      timeTrain: member.time_train || 'Non renseigné', timeLearn: member.time_learn || 'Non renseigné'
    }));
    const memberIds = otherUsers.map(member => member.id);
    if (memberIds.length) {
      const { data: memberSkills } = await window.supabaseClient.from('skills').select('profile_id,name,kind').in('profile_id', memberIds);
      (memberSkills || []).forEach(skill => {
        const member = otherUsers.find(item => item.id === skill.profile_id);
        if (member) (skill.kind === 'mastered' ? member.mastered : member.wantToLearn).push(skill.name);
      });
    }
    renderMatches(); renderChatList(); populateInviteSelect();
  }
  const { data: sharedPosts } = await window.supabaseClient.from('posts')
    .select('id,author_id,title,content,software,category,kind,image_path,media_paths,created_at,profiles!posts_author_id_fkey(display_name)')
    .order('created_at', { ascending: false });
  if (sharedPosts?.length) {
    const hydratedPosts = await Promise.all(sharedPosts.map(async post => {
      const paths = post.media_paths?.length ? post.media_paths : (post.image_path ? [post.image_path] : []);
      const media_urls = await Promise.all(paths.map(async path => { const { data } = await window.supabaseClient.storage.from('documents').createSignedUrl(path, 3600); return { url: data?.signedUrl || '', video: /\.(mp4|webm)$/i.test(path), html: /\.html?$/i.test(path) }; }));
      return { ...post, media_urls: media_urls.filter(item => item.url), image_url: media_urls[0]?.url || '' };
    }));
    astuces = hydratedPosts.filter(post => post.kind === 'tip').map(post => ({ ...post, author: post.profiles?.display_name || 'Membre', date: new Date(post.created_at).toLocaleDateString('fr-FR'), comments: [] }));
    news = hydratedPosts.filter(post => post.kind === 'news').map(post => ({ ...post, author: post.profiles?.display_name || 'Membre', date: new Date(post.created_at).toLocaleDateString('fr-FR'), comments: [] }));
    const postIds = [...astuces, ...news].map(post => post.id);
    if (postIds.length) {
      const { data: remoteComments } = await window.supabaseClient.from('post_comments')
        .select('post_id,content,created_at,profiles!post_comments_author_id_fkey(display_name)').in('post_id', postIds).order('created_at');
      (remoteComments || []).forEach(comment => {
        const post = [...astuces, ...news].find(item => item.id === comment.post_id);
        if (post) post.comments.push({ author: comment.profiles?.display_name || 'Membre', text: comment.content, date: new Date(comment.created_at).toLocaleDateString('fr-FR') });
      });
    }
    renderAstuces(); renderNews();
  }
  const { data: sharedDocuments } = await window.supabaseClient.from('documents')
    .select('title,type,software,storage_path,profiles!documents_owner_id_fkey(display_name)').order('created_at', { ascending: false });
  if (sharedDocuments?.length) {
    documents = sharedDocuments.map(documentItem => ({ ...documentItem, author: documentItem.profiles?.display_name || 'Membre' }));
    renderDocuments();
  }
  const { data: remoteSessions } = await window.supabaseClient.from('sessions')
    .select('id,title,description,starts_at,status').eq('organizer_id', session.user.id).order('starts_at');
  if (remoteSessions) {
    sessions = remoteSessions.map(item => {
      const date = new Date(item.starts_at);
      return { id: item.id, room: jitsiRoomForSession(item.id), title: item.title, date: date.toISOString().slice(0, 10), time: date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), invitee: 'Vous', desc: item.description, status: item.status };
    });
    renderSessions();
  }
  const { data: remoteInvitations } = await window.supabaseClient.from('session_participants')
    .select('session_id,status,sessions(title,starts_at,description)').eq('profile_id', session.user.id);
  if (remoteInvitations) {
    invitations = remoteInvitations.map(item => ({
      remoteId: item.session_id, from: 'Un membre', title: item.sessions?.title || 'Formation',
      date: item.sessions?.starts_at ? new Date(item.sessions.starts_at).toLocaleString('fr-FR') : '',
      status: item.status === 'pending' ? 'en attente' : item.status === 'accepted' ? 'acceptée' : 'refusée', read: false, type: 'invitation'
    }));
    renderInvitations();
  }
  const { data: remoteNotifications } = await window.supabaseClient.from('notifications')
    .select('id,type,title,body,read_at,created_at').eq('profile_id', session.user.id).order('created_at', { ascending: false });
  if (remoteNotifications) {
    notifications = remoteNotifications.map(item => ({
      id: item.id, type: item.type, title: item.title, text: item.body || '', read: !!item.read_at,
      icon: 'fa-bell', time: new Date(item.created_at).toLocaleDateString('fr-FR')
    }));
    renderNotifications(); updateNotifCount();
  }
  subscribeRealtime(session.user.id);
}

let realtimeChannel;
let currentUserId = null;
function subscribeRealtime(userId) {
  if (!window.supabaseClient || realtimeChannel) return;
  realtimeChannel = window.supabaseClient.channel('evolupaie-live')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, () => {
      // Reprend les publications et leurs commentaires avec les mêmes règles RLS.
      initialiseSupabase();
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'post_comments' }, () => {
      // Recharge le fil et les auteurs associés, sans dupliquer de logique de rendu.
      initialiseSupabase();
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
      const message = payload.new;
      if (currentChatId && (message.sender_id === currentChatId || message.recipient_id === currentChatId)) loadRemoteMessages(currentChatId);
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications', filter: `profile_id=eq.${userId}` }, async () => {
      const { data } = await window.supabaseClient.from('notifications').select('id,type,title,body,read_at,created_at').eq('profile_id', userId).order('created_at', { ascending: false });
      if (data) {
        notifications = data.map(item => ({ id: item.id, type: item.type, title: item.title, text: item.body || '', read: !!item.read_at, icon: 'fa-bell', time: new Date(item.created_at).toLocaleDateString('fr-FR') }));
        renderNotifications(); updateNotifCount();
      }
    }).subscribe();
}

let authIsSignup = false;
function openAuthModal() { document.getElementById('auth-modal').classList.remove('hidden'); }
function closeAuthModal() { document.getElementById('auth-modal').classList.add('hidden'); }
function toggleAuthMode() {
  authIsSignup = !authIsSignup;
  document.getElementById('auth-title').textContent = authIsSignup ? 'Créer un compte' : 'Connexion';
  document.getElementById('auth-name-label').classList.toggle('hidden', !authIsSignup);
  document.getElementById('auth-submit').textContent = authIsSignup ? 'Créer mon compte' : 'Se connecter';
  document.getElementById('auth-switch').textContent = authIsSignup ? 'J’ai déjà un compte' : 'Créer un compte';
}
async function submitAuth(event) {
  event.preventDefault();
  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;
  const name = document.getElementById('auth-name').value.trim();
  const result = authIsSignup ? await signUpEvoluPaie(email, password, name || email.split('@')[0]) : await signInEvoluPaie(email, password);
  if (result.error) return alert(result.error.message);
  if (authIsSignup && !result.data.session) return alert('Vérifiez votre e-mail pour confirmer votre compte.');
  closeAuthModal(); location.reload();
}
async function signOutCurrentUser() { await signOutEvoluPaie(); location.reload(); }
async function requestPasswordReset() {
  const email = document.getElementById('auth-email').value.trim();
  if (!email) return alert('Saisissez votre e-mail dans le champ ci-dessus, puis cliquez de nouveau sur « Mot de passe oublié ? ».');
  const { error } = await window.supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
  if (error) return alert(error.message);
  alert('Un lien de réinitialisation vient d’être envoyé à votre adresse e-mail.');
}
async function changePassword() {
  const password = document.getElementById('new-password').value;
  if (password.length < 6) return alert('Le mot de passe doit comporter au moins 6 caractères.');
  const { error } = await window.supabaseClient.auth.updateUser({ password });
  if (error) return alert(error.message);
  document.getElementById('new-password').value = '';
  alert('Votre mot de passe a été modifié.');
}
async function updateAvatar() {
  const file = document.getElementById('avatar-file').files[0];
  if (!file) return alert('Sélectionnez une image.');
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) return alert('Choisissez une image JPG, PNG ou WebP de 2 Mo maximum.');
  const { data: { session } } = await window.supabaseClient.auth.getSession();
  if (!session) return alert('Connectez-vous avant de modifier votre avatar.');
  const path = `${session.user.id}/avatars/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const { error: uploadError } = await window.supabaseClient.storage.from('documents').upload(path, file, { contentType: file.type });
  if (uploadError) return alert(uploadError.message);
  const { error: profileError } = await window.supabaseClient.from('profiles').update({ avatar_path: path }).eq('id', session.user.id);
  if (profileError) return alert(profileError.message);
  const { data } = await window.supabaseClient.storage.from('documents').createSignedUrl(path, 3600);
  if (data?.signedUrl) { document.getElementById('user-avatar').src = data.signedUrl; document.getElementById('account-avatar-preview').src = data.signedUrl; }
  document.getElementById('avatar-file').value = '';
  alert('Votre avatar a été mis à jour.');
}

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

async function markRead(id) {
  const n = notifications.find(x => x.id === id);
  if (n) n.read = true;
  if (typeof id === 'string' && window.supabaseClient) await window.supabaseClient.from('notifications').update({ read_at: new Date().toISOString() }).eq('id', id);
  saveData();
  renderNotifications();
}

async function markAllRead() {
  notifications.forEach(n => n.read = true);
  if (window.supabaseClient) { const { data: { session } } = await window.supabaseClient.auth.getSession(); if (session) await window.supabaseClient.from('notifications').update({ read_at: new Date().toISOString() }).eq('profile_id', session.user.id).is('read_at', null); }
  saveData();
  renderNotifications();
}

async function addNotification(type, title, text, icon = 'fa-bell') {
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
  if (window.supabaseClient) { const { data: { session } } = await window.supabaseClient.auth.getSession(); if (session) await window.supabaseClient.from('notifications').insert({ profile_id: session.user.id, type, title, body: text }); }
  renderNotifications();
}

function updateStats() {
  const skillsEl = document.getElementById('stat-skills');
  const newsEl = document.getElementById('stat-news');
  const sessionsEl = document.getElementById('stat-sessions');
  if (skillsEl) skillsEl.textContent = myProfile.mastered.length;
  if (newsEl) newsEl.textContent = news.length;
  if (sessionsEl) sessionsEl.textContent = sessions.length;
  renderPersonalDashboard();
}

function renderPersonalDashboard() {
  const sessionBox = document.getElementById('dashboard-sessions');
  const invitationBox = document.getElementById('dashboard-invitations');
  const postBox = document.getElementById('dashboard-posts');
  if (!sessionBox || !invitationBox || !postBox) return;
  const upcoming = sessions.slice(0, 3);
  const pending = invitations.filter(item => item.status === 'en attente').slice(0, 3);
  const mine = news.filter(item => item.author_id === currentUserId || (!currentUserId && item.author === 'Moi')).slice(0, 3);
  sessionBox.innerHTML = upcoming.length ? upcoming.map(item => `<p class="mb-1"><strong>${escapeHtml(item.title)}</strong><br><span class="text-slate-500">${escapeHtml(item.date)} ${escapeHtml(item.time || '')}</span></p>`).join('') : 'Aucune session planifiée.';
  invitationBox.innerHTML = pending.length ? pending.map(item => `<p class="mb-1"><strong>${escapeHtml(item.title)}</strong><br><span class="text-slate-500">${escapeHtml(item.date)}</span></p>`).join('') : 'Aucune invitation en attente.';
  postBox.innerHTML = mine.length ? mine.map(item => `<p class="mb-1">${escapeHtml(item.title)}</p>`).join('') : 'Aucune publication.';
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

function addMastered() {
  const input = document.getElementById('mastered-input');
  const val = input.value.trim();
  if (val && !myProfile.mastered.includes(val)) {
    myProfile.mastered.push(val);
    input.value = '';
    renderQuestionnaireLists();
  }
}

// Compatibilité avec le bouton « Ajouter une compétence » de l'écran dédié.
function addSkill() {
  const input = document.getElementById('new-software');
  const software = input?.value.trim();
  if (!software) return alert('Indiquez le nom du logiciel.');
  if (!myProfile.mastered.includes(software)) {
    myProfile.mastered.push(software);
    saveData();
    renderQuestionnaireLists();
    renderMatches();
  }
  input.value = '';
}

function renderMySkills() {
  const container = document.getElementById('my-skills');
  if (!container) return;
  container.innerHTML = myProfile.mastered.length
    ? myProfile.mastered.map(software => `
        <div class="card flex items-center justify-between">
          <span class="font-medium">${software}</span>
          <span class="badge skill-expert">Maîtrisé</span>
        </div>`).join('')
    : '<p class="text-slate-500">Ajoutez vos premiers logiciels maîtrisés.</p>';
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

async function saveQuestionnaire() {
  myProfile.headline = document.getElementById('profile-headline')?.value.trim() || '';
  myProfile.timeTrain = document.getElementById('time-train').value;
  myProfile.timeLearn = document.getElementById('time-learn').value;
  saveData();
  if (window.supabaseClient) {
    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (session) {
      const profileId = session.user.id;
      const { error } = await window.supabaseClient.from('profiles').update({
        time_train: myProfile.timeTrain, time_learn: myProfile.timeLearn, headline: myProfile.headline || null
      }).eq('id', profileId);
      if (!error) {
        await window.supabaseClient.from('skills').delete().eq('profile_id', profileId);
        const skills = [
          ...myProfile.mastered.map(name => ({ profile_id: profileId, name, kind: 'mastered' })),
          ...myProfile.wantToLearn.map(name => ({ profile_id: profileId, name, kind: 'learning' }))
        ];
        if (skills.length) await window.supabaseClient.from('skills').insert(skills);
      } else alert('Impossible de synchroniser votre espace : ' + error.message);
    }
  }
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
          ${typeof user.id === 'string' ? `<button onclick="blockUser('${user.id}', '${escapeHtml(user.name).replace(/'/g, '&#039;')}')" class="text-slate-600 px-2 py-2 text-sm">Bloquer</button>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function renderAstuces() {
  const container = document.getElementById('astuces-list');
  if (!container) return;
  const search = document.getElementById('astuce-search')?.value.trim().toLowerCase() || '';
  const software = document.getElementById('astuce-software-filter')?.value || '';
  const filtered = astuces.filter(a => (!software || a.software === software) && (!search || `${a.title} ${a.content} ${a.software}`.toLowerCase().includes(search)));
  container.innerHTML = filtered.map(a => `
    <div class="card">
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-bold text-lg">${escapeHtml(a.title)}</h3>
        <span class="badge bg-green-100 text-green-800">${a.software}</span>
      </div>
      <p class="text-slate-700 mb-3">${escapeHtml(a.content)}</p>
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

async function addComment(id) {
  const input = document.getElementById('comment-' + id);
  const text = input.value.trim();
  if (!text) return;
  const astuce = astuces.find(a => a.id === id);
  if (astuce) {
    if (window.supabaseClient && typeof id === 'string') {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      if (session) {
        const { error } = await window.supabaseClient.from('post_comments').insert({ post_id: id, author_id: session.user.id, content: text });
        if (error) return alert(error.message);
      }
    }
    astuce.comments.push({ author: 'Moi', text, date: 'À l\'instant' });
    input.value = '';
    renderAstuces();
    saveData();
  }
}

async function addAstuce() {
  const title = document.getElementById('astuce-title').value.trim();
  const content = document.getElementById('astuce-content').value.trim();
  const softwareCustom = document.getElementById('astuce-software-custom')?.value.trim();
  const software = softwareCustom || 'Général';
  if (!title || !content) return alert('Titre et contenu requis');
  const { data: { session } } = window.supabaseClient ? await window.supabaseClient.auth.getSession() : { data: {} };
  if (session) {
    const { error } = await window.supabaseClient.from('posts').insert({ author_id: session.user.id, kind: 'tip', title, content, software });
    if (error) return alert(error.message);
  }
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
function renderDocuments() {
  const container = document.getElementById('docs-list');
  if (!container) return;
  container.innerHTML = documents.map((d, index) => `
    <div class="card flex justify-between items-center">
      <div class="flex items-center gap-3">
        <i class="fa-solid ${d.type === 'Vidéo' ? 'fa-video' : d.type === 'PDF' ? 'fa-file-pdf' : 'fa-file'} text-2xl text-teal-600"></i>
        <div>
          <p class="font-medium">${escapeHtml(d.title)}</p>
          <p class="text-sm text-slate-500">${escapeHtml(d.type)} • ${escapeHtml(d.software)} • par ${escapeHtml(d.author)}</p>
        </div>
      </div>
      <button onclick="openDocument(${index})" class="text-teal-600 hover:text-teal-800"><i class="fa-solid fa-download"></i> Ouvrir</button>
    </div>
  `).join('');
}

function escapeHtml(value) {
  return String(value || '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
}

function formatPostContent(content) {
  const links = [];
  let text = String(content || '').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    links.push({ label, url });
    return `@@LINK${links.length - 1}@@`;
  });
  text = text
    .replace(/\s*(📢|🔎|⚠️|▪️)/g, '\n$1')
    .replace(/\s*(Sources officielles\s*:)/gi, '\n$1')
    .replace(/\s*(Décret SMIC\s*:|Service Public[^:]*:|Décret RGDU 2026\s*:)/gi, '\n$1');
  text = escapeHtml(text)
    .replace(/(https?:\/\/[^\s<]+)/g, url => `<a href="${url}" target="_blank" rel="noopener noreferrer" class="break-all text-teal-700 underline hover:text-teal-900">${url}</a>`)
    .replace(/@@LINK(\d+)@@/g, (_, index) => {
      const link = links[Number(index)];
      return `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="break-all text-teal-700 underline hover:text-teal-900">${escapeHtml(link.label)}</a>`;
    });
  return text.split(/\n+/).filter(Boolean).map(line => {
    const isEmphasis = /^(📢|🔎|⚠️)/.test(line);
    const isBullet = /^▪️/.test(line);
    const isSource = /^(Sources officielles|Décret SMIC|Service Public|Décret RGDU)/i.test(line);
    return `<p class="${isEmphasis ? 'mt-4 font-medium text-slate-800' : isBullet ? 'ml-3 mt-2 text-slate-700' : isSource ? 'mt-3 text-sm text-slate-600' : 'mt-3 text-slate-700'}">${isSource ? `<strong>${line}</strong>` : line}</p>`;
  }).join('');
}

function renderNews() {
  const container = document.getElementById('news-list');
  if (!container) return;
  const search = document.getElementById('news-search')?.value.trim().toLowerCase() || '';
  const category = document.getElementById('news-category-filter')?.value || '';
  const filtered = news.map((n, index) => ({ n, index })).filter(({ n }) => (!category || n.category === category) && (!search || `${n.title} ${n.content} ${n.category}`.toLowerCase().includes(search)));
  container.innerHTML = filtered.map(({ n, index }) => `
    <div class="card">
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-bold text-lg">${escapeHtml(n.title)}</h3>
        <span class="badge bg-amber-100 text-amber-800">${n.category}</span>
      </div>
      <div class="mb-4 leading-7">${formatPostContent(n.content)}</div>
      ${n.media_urls?.length ? `<div class="mb-4 flex gap-3 overflow-x-auto snap-x">${n.media_urls.map(media => media.html ? `<iframe sandbox="allow-scripts" referrerpolicy="no-referrer" src="${media.url}" title="Carrousel interactif" class="snap-center shrink-0 h-[720px] w-full max-w-[650px] rounded-lg border bg-white"></iframe>` : media.video ? `<video controls class="snap-center shrink-0 max-h-[60vh] max-w-full rounded-lg border"><source src="${media.url}"></video>` : `<img src="${media.url}" alt="Média de la publication" class="snap-center shrink-0 max-h-[60vh] max-w-full rounded-lg border object-contain bg-slate-50">`).join('')}</div>` : n.image_url ? `<img src="${n.image_url}" alt="Illustration de la publication : ${n.title}" class="mb-4 w-full rounded-lg border" style="max-height:70vh;object-fit:contain;background:#f8fafc">` : ''}
      <div class="flex justify-between items-center text-sm text-slate-500">
        <span>Par <strong>${n.author}</strong> • ${n.date}</span>
        <span><i class="fa-regular fa-comment"></i> ${n.comments.length} commentaire${n.comments.length > 1 ? 's' : ''}</span>
      </div>
      <div class="mt-3 space-y-3">
        ${n.comments.length ? `<div class="space-y-2">${n.comments.map(c => `<div class="text-sm bg-slate-50 p-2 rounded"><strong>${escapeHtml(c.author)}</strong> : ${escapeHtml(c.text)} <span class="text-xs text-slate-400">(${escapeHtml(c.date)})</span></div>`).join('')}</div>` : ''}
        <div class="flex gap-2">
          <input type="text" id="news-comment-${index}" placeholder="Ajouter un commentaire..." class="border rounded-lg px-3 py-1 text-sm flex-1">
          <button onclick="commentOnNews(${index})" class="bg-teal-600 text-white px-3 py-1 rounded-lg text-sm">Envoyer</button>
        </div>
        <div class="flex gap-2">
        <button onclick="planNewsLive(${index})" class="text-blue-600 text-sm font-medium hover:underline">Planifier un live sur ce sujet</button>
        ${n.author_id && n.author_id !== currentUserId ? `<button onclick="reportNews(${index})" class="text-amber-700 text-sm font-medium hover:underline">Signaler</button>` : ''}
        ${n.author_id && n.author_id === currentUserId ? `<button onclick="editNews(${index})" class="text-slate-700 text-sm font-medium hover:underline">Modifier</button><button onclick="deleteNews(${index})" class="text-red-600 text-sm font-medium hover:underline">Supprimer</button>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

async function addNews() {
  const title = document.getElementById('news-title').value.trim();
  const content = document.getElementById('news-content').value.trim();
  const category = document.getElementById('news-category').value;
  const media = [...(document.getElementById('news-media')?.files || [])];
  if (!title || !content) return alert('Titre et contenu requis');
  if (media.length > 10) return alert('Choisissez au maximum 10 médias.');
  if (media.some(file => !['image/jpeg','image/png','image/webp','video/mp4','video/webm'].includes(file.type) || file.size > (file.type.startsWith('video/') ? 25 : 5) * 1024 * 1024)) return alert('Images : 5 Mo. Vidéos MP4/WebM : 25 Mo.');
  const { data: { session } } = window.supabaseClient ? await window.supabaseClient.auth.getSession() : { data: {} };
  const media_paths = [];
  if (media.some(file => !['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'text/html'].includes(file.type) || file.size > (file.type.startsWith('video/') ? 25 : file.type === 'text/html' ? 3 : 5) * 1024 * 1024)) return alert('Formats acceptés : image (5 Mo), vidéo MP4/WebM (25 Mo) ou carrousel HTML (3 Mo).');
  const media_urls = media.map(file => ({ url: URL.createObjectURL(file), video: file.type.startsWith('video/'), html: file.type === 'text/html' }));
  if (session) {
    for (const file of media) { const path = `${session.user.id}/posts/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`; const { error } = await window.supabaseClient.storage.from('documents').upload(path, file, { contentType: file.type }); if (error) return alert(error.message); media_paths.push(path); }
    const { error } = await window.supabaseClient.from('posts').insert({ author_id: session.user.id, kind: 'news', title, content, category, image_path: media_paths[0] || null, media_paths });
    if (error) return alert(error.message);
  }
  news.unshift({
    author_id: session?.user?.id || null,
    id: Date.now(),
    title,
    content,
    category,
    image_path: media_paths[0] || '', media_urls,
    author: 'Moi',
    date: 'À l\'instant',
    comments: []
  });
  document.getElementById('news-title').value = '';
  document.getElementById('news-content').value = '';
  if (document.getElementById('news-media')) document.getElementById('news-media').value = '';
  renderNews();
  addNotification('news', 'Vous avez publié une nouveauté', title, 'fa-newspaper');
  saveData();
}

async function editNews(index) {
  const item = news[index];
  if (!item || item.author_id !== currentUserId) return alert('Vous pouvez uniquement modifier vos propres publications.');
  const title = prompt('Titre de la publication :', item.title);
  if (title === null || !title.trim()) return;
  const content = prompt('Texte de la publication :', item.content);
  if (content === null || !content.trim()) return;
  const category = prompt('Catégorie :', item.category || 'Bonne pratique');
  if (category === null || !category.trim()) return;
  const { error } = await window.supabaseClient.from('posts')
    .update({ title: title.trim(), content: content.trim(), category: category.trim(), updated_at: new Date().toISOString() })
    .eq('id', item.id);
  if (error) return alert(error.message);
  Object.assign(item, { title: title.trim(), content: content.trim(), category: category.trim() });
  renderNews();
}

async function deleteNews(index) {
  const item = news[index];
  if (!item || item.author_id !== currentUserId) return alert('Vous pouvez uniquement supprimer vos propres publications.');
  if (!confirm(`Supprimer définitivement la publication « ${item.title} » ?`)) return;
  const { error } = await window.supabaseClient.from('posts').delete().eq('id', item.id);
  if (error) return alert(error.message);
  if (item.image_path) await window.supabaseClient.storage.from('documents').remove([item.image_path]);
  news.splice(index, 1);
  renderNews();
}

async function commentOnNews(index) {
  const item = news[index];
  if (!item) return;
  const input = document.getElementById(`news-comment-${index}`);
  const comment = input?.value.trim();
  if (!comment) return;
  if (!window.supabaseClient || typeof item.id !== 'string') return alert('Connectez-vous pour publier un commentaire.');
  const { data: { session } } = await window.supabaseClient.auth.getSession();
  if (!session) return alert('Connectez-vous pour publier un commentaire.');
  const { error } = await window.supabaseClient.from('post_comments').insert({ post_id: item.id, author_id: session.user.id, content: comment });
  if (error) return alert(error.message);
  item.comments.push({ author: 'Moi', text: comment, date: 'À l\'instant' });
  renderNews();
}

async function reportNews(index) {
  const item = news[index];
  if (!item?.author_id || !window.supabaseClient) return alert('Connectez-vous pour signaler une publication.');
  const reason = prompt('Motif du signalement (contenu inapproprié, données personnelles, autre) :');
  if (!reason?.trim()) return;
  const { data: { session } } = await window.supabaseClient.auth.getSession();
  if (!session) return alert('Connectez-vous pour signaler une publication.');
  const { error } = await window.supabaseClient.from('content_reports').insert({ reporter_id: session.user.id, reported_user_id: item.author_id, content_type: 'post', content_id: item.id, reason: reason.trim() });
  if (error) return alert(error.message);
  alert('Merci, votre signalement a été transmis à la modération.');
}

function planNewsLive(index) {
  const item = news[index];
  if (!item) return;
  document.getElementById('session-title').value = `Live Nouveauté : ${item.title}`;
  showSection('planifier');
  document.getElementById('session-date').focus();
}

async function openDocument(index) {
  const documentItem = documents[index];
  if (!documentItem) return;
  if (documentItem.storage_path && window.supabaseClient) {
    const { data, error } = await window.supabaseClient.storage.from('documents').createSignedUrl(documentItem.storage_path, 60);
    if (!error) return window.open(data.signedUrl, '_blank', 'noopener');
  }
  alert(`Le fichier « ${documentItem.title} » n’est plus disponible. Demandez à son auteur de le republier.`);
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

async function addDocument() {
  const title = document.getElementById('doc-title').value;
  const type = document.getElementById('doc-type').value;
  const software = document.getElementById('doc-software').value || 'Général';
  const file = document.getElementById('doc-file').files[0];
  if (title) {
    const { data: { session } } = window.supabaseClient ? await window.supabaseClient.auth.getSession() : { data: {} };
    let storage_path;
    if (session && !file) return alert('Sélectionnez un fichier à partager.');
    if (session && file) {
      storage_path = `${session.user.id}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const { error: uploadError } = await window.supabaseClient.storage.from('documents').upload(storage_path, file);
      if (uploadError) return alert(uploadError.message);
      const { error: documentError } = await window.supabaseClient.from('documents').insert({ owner_id: session.user.id, title, type, software, storage_path });
      if (documentError) return alert(documentError.message);
    }
    documents.unshift({ title, type, software, author: 'Moi', storage_path });
    document.getElementById('doc-title').value = '';
    document.getElementById('doc-file').value = '';
    renderDocuments();
    saveData();
    addNotification('document', 'Nouveau document partagé', title, 'fa-file');
  }
}

async function addAstuceDocument() {
  const title = document.getElementById('astuce-doc-title').value.trim();
  const type = document.getElementById('astuce-doc-type').value;
  const software = document.getElementById('astuce-doc-software').value.trim() || 'Général';
  const file = document.getElementById('astuce-doc-file').files[0];
  if (!title || !file) return alert('Indiquez un titre et sélectionnez un fichier.');
  if (file.size > 25 * 1024 * 1024) return alert('Pour fiabiliser le partage, choisissez un fichier de 25 Mo maximum.');
  if (!window.supabaseClient) return alert('Le service de partage est indisponible.');
  const { data: { session } } = await window.supabaseClient.auth.getSession();
  if (!session) return alert('Connectez-vous avant de publier un document ou une vidéo.');
  const storage_path = `${session.user.id}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const { error: uploadError } = await window.supabaseClient.storage.from('documents').upload(storage_path, file, { contentType: file.type || undefined });
  if (uploadError) return alert(uploadError.message);
  const { error: documentError } = await window.supabaseClient.from('documents').insert({ owner_id: session.user.id, title, type, software, storage_path });
  if (documentError) return alert(documentError.message);
  documents.unshift({ title, type, software, author: 'Moi', storage_path });
  document.getElementById('astuce-doc-title').value = '';
  document.getElementById('astuce-doc-software').value = '';
  document.getElementById('astuce-doc-file').value = '';
  renderDocuments();
  addNotification('document', 'Nouveau fichier partagé', title, type === 'Vidéo' ? 'fa-video' : 'fa-file');
  alert('Votre fichier est publié dans la bibliothèque.');
}

function renderChatList() {
  const container = document.getElementById('chat-list');
  container.innerHTML = otherUsers.map(u => `
    <div onclick="openChat(${u.id})" class="p-3 rounded-lg hover:bg-slate-100 cursor-pointer flex items-center gap-3 ${currentChatId === u.id ? 'bg-teal-50' : ''}">
      <img src="${u.avatar}" class="w-10 h-10 rounded-full object-cover">
      <div>
        <p class="font-medium">${escapeHtml(u.name)}</p>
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
  loadRemoteMessages(id);
  renderChatList();
  showSection('chat');
}

async function loadRemoteMessages(recipientId) {
  if (!window.supabaseClient) return;
  const { data: { session } } = await window.supabaseClient.auth.getSession();
  if (!session) return;
  const myId = session.user.id;
  const { data, error } = await window.supabaseClient.from('messages')
    .select('sender_id,body,created_at')
    .or(`and(sender_id.eq.${myId},recipient_id.eq.${recipientId}),and(sender_id.eq.${recipientId},recipient_id.eq.${myId})`)
    .order('created_at');
  if (!error) {
    chats[recipientId] = data.map(message => ({
      from: message.sender_id === myId ? 'me' : 'them', text: message.body,
      time: new Date(message.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    }));
    renderChatMessages();
  }
}

function startChat(id) {
  openChat(id);
}

async function blockUser(userId, name) {
  if (!confirm(`Bloquer ${name} ? Vous ne verrez plus ses contenus dans vos échanges.`)) return;
  const { data: { session } } = await window.supabaseClient.auth.getSession();
  if (!session) return alert('Connectez-vous pour bloquer un membre.');
  const { error } = await window.supabaseClient.from('user_blocks').insert({ blocker_id: session.user.id, blocked_id: userId });
  if (error) return alert(error.code === '23505' ? 'Ce membre est déjà bloqué.' : error.message);
  otherUsers = otherUsers.filter(user => user.id !== userId);
  renderMatches(); populateInviteSelect();
  alert(`${name} est bloqué.`);
}

function renderChatMessages() {
  if (!currentChatId) return;
  const msgs = chats[currentChatId] || [];
  const container = document.getElementById('chat-messages');
  container.innerHTML = msgs.map(m => `
    <div class="flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}">
      <div class="max-w-xs px-3 py-2 rounded-lg ${m.from === 'me' ? 'bg-teal-600 text-white' : 'bg-slate-200'}">
        ${escapeHtml(m.text)}
        <div class="text-xs opacity-70 mt-1">${escapeHtml(m.time)}</div>
      </div>
    </div>
  `).join('');
  container.scrollTop = container.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || !currentChatId) return;
  if (window.supabaseClient) {
    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (session) {
      const { error } = await window.supabaseClient.from('messages').insert({
        sender_id: session.user.id, recipient_id: currentChatId, body: text
      });
      if (error) return alert(error.message);
    }
  }
  if (!chats[currentChatId]) chats[currentChatId] = [];
  chats[currentChatId].push({ from: 'me', text, time: new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}) });
  input.value = '';
  renderChatMessages();
  // Réponse simulée uniquement en mode démo.
  if (!window.supabaseClient || !(await window.supabaseClient.auth.getSession()).data.session) setTimeout(() => {
    chats[currentChatId].push({ from: 'them', text: 'D\'accord, on en parle lors de la session !', time: new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}) });
    renderChatMessages();
  }, 1000);
}

function populateInviteSelect() {
  const select = document.getElementById('session-invite');
  select.innerHTML = otherUsers.map(u => `<option value="${u.id}">${u.name}</option>`).join('');
}

async function scheduleSession() {
  const title = document.getElementById('session-title').value;
  const date = document.getElementById('session-date').value;
  const time = document.getElementById('session-time').value;
  const inviteId = document.getElementById('session-invite').value;
  const desc = document.getElementById('session-desc').value;
  if (!title || !date) return alert('Veuillez remplir le titre et la date');
  const invitee = otherUsers.find(u => u.id == inviteId);
  const { data: { session } } = window.supabaseClient ? await window.supabaseClient.auth.getSession() : { data: {} };
  let remoteSession = null;
  if (session) {
    const startsAt = new Date(`${date}T${time || '09:00'}`).toISOString();
    const { data, error } = await window.supabaseClient.from('sessions').insert({
      organizer_id: session.user.id, title, description: desc || null, starts_at: startsAt
    }).select('id').single();
    if (error) return alert(error.message);
    remoteSession = data;
    if (invitee?.id && remoteSession) await window.supabaseClient.from('session_participants').insert({ session_id: remoteSession.id, profile_id: invitee.id });
  }
  const roomSeed = remoteSession?.id || crypto.randomUUID();
  sessions.push({ id: remoteSession?.id || null, room: jitsiRoomForSession(roomSeed), title, date, time, invitee: invitee.name, desc, status: 'planifiée' });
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
      <button onclick="joinSession('${s.room || jitsiRoomForSession(s.id || s.title)}', '${escapeHtml(s.title).replace(/'/g, '&#039;')}')" class="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm">Rejoindre la visioconférence</button>
    </div>
  `).join('');
}

function renderInvitations() {
  const container = document.getElementById('invitations-list');
  container.innerHTML = invitations.map((inv, index) => `
    <div class="card flex justify-between items-center">
      <div>
        <p class="font-medium">${inv.title}</p>
        <p class="text-sm text-slate-500">De ${inv.from} • ${inv.date}</p>
        <span class="badge bg-yellow-100 text-yellow-800 mt-1">${inv.status}</span>
      </div>
      <div class="flex gap-2">
        <button onclick="respondToInvitation(${index}, true)" class="bg-green-600 text-white px-4 py-2 rounded-lg text-sm">Accepter</button>
        <button onclick="respondToInvitation(${index}, false)" class="bg-slate-400 text-white px-4 py-2 rounded-lg text-sm">Refuser</button>
        ${inv.remoteId ? `<button onclick="joinSession('${jitsiRoomForSession(inv.remoteId)}', '${escapeHtml(inv.title).replace(/'/g, '&#039;')}')" class="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm">Rejoindre</button>` : ''}
      </div>
    </div>
  `).join('');
}

async function respondToInvitation(index, accepted) {
  const invitation = invitations[index];
  if (!invitation) return;
  if (invitation.remoteId && window.supabaseClient) {
    const { error } = await window.supabaseClient.from('session_participants')
      .update({ status: accepted ? 'accepted' : 'declined' }).eq('session_id', invitation.remoteId);
    if (error) return alert(error.message);
  }
  invitation.status = accepted ? 'acceptée' : 'refusée';
  invitation.read = true;
  addNotification('invitation', accepted ? 'Invitation acceptée' : 'Invitation refusée', invitation.title, 'fa-calendar-check');
  saveData();
  renderInvitations();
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

let currentMeetingUrl = '';
function jitsiRoomForSession(seed) {
  return `EvoluPaie-${String(seed || crypto.randomUUID()).replace(/[^a-zA-Z0-9-]/g, '')}`;
}
function joinSession(room, title = 'Session EvoluPaie') {
  const safeRoom = String(room || jitsiRoomForSession(title)).replace(/[^a-zA-Z0-9-]/g, '');
  currentMeetingUrl = `https://meet.jit.si/${encodeURIComponent(safeRoom)}#config.prejoinPageEnabled=true`;
  document.getElementById('live-jitsi').src = currentMeetingUrl;
  document.getElementById('live-jitsi').classList.remove('hidden');
  document.getElementById('live-placeholder').classList.add('hidden');
  document.getElementById('open-jitsi').classList.remove('hidden');
  document.getElementById('copy-meeting-link').classList.remove('hidden');
  document.querySelector('#live h2').textContent = `Session privée - ${title}`;
  showSection('live');
}
function openJitsiMeeting() {
  if (currentMeetingUrl) window.open(currentMeetingUrl, '_blank', 'noopener,noreferrer');
}
async function copyMeetingLink() {
  if (!currentMeetingUrl) return;
  try { await navigator.clipboard.writeText(currentMeetingUrl); alert('Lien de visioconférence copié.'); }
  catch { prompt('Copiez ce lien :', currentMeetingUrl); }
}
function sendLiveMessage() {
  const input = document.getElementById('live-input');
  const text = input.value.trim();
  if (!text) return;
  const container = document.getElementById('live-chat');
  container.innerHTML += `<div class="text-right"><span class="bg-teal-600 text-white px-2 py-1 rounded text-sm inline-block">${escapeHtml(text)}</span></div>`;
  input.value = '';
  container.scrollTop = container.scrollHeight;
}

function toggleLiveControl(button, label) {
  const active = button.dataset.active === 'true';
  button.dataset.active = String(!active);
  button.classList.toggle('bg-teal-600', !active);
  button.classList.toggle('bg-slate-600', active);
  addNotification('live', `${label} ${active ? 'désactivé' : 'activé'}`, 'Session privée', 'fa-video');
}

function leaveLive() {
  const frame = document.getElementById('live-jitsi');
  frame.src = '';
  frame.classList.add('hidden');
  document.getElementById('live-placeholder').classList.remove('hidden');
  document.getElementById('open-jitsi').classList.add('hidden');
  document.getElementById('copy-meeting-link').classList.add('hidden');
  currentMeetingUrl = '';
  showSection('home');
  alert('Vous avez quitté la session privée.');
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
window.addDocument = addDocument;
window.addNews = addNews;
window.editNews = editNews;
window.deleteNews = deleteNews;
window.startChat = startChat;
window.blockUser = blockUser;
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
window.addAstuceDocument = addAstuceDocument;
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
window.createLiveFromNews = createLiveFromNews;
window.commentOnNews = commentOnNews;
window.reportNews = reportNews;
window.planNewsLive = planNewsLive;
window.openDocument = openDocument;
window.respondToInvitation = respondToInvitation;
window.toggleLiveControl = toggleLiveControl;
window.leaveLive = leaveLive;
window.joinSession = joinSession;
window.openJitsiMeeting = openJitsiMeeting;
window.copyMeetingLink = copyMeetingLink;
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.toggleAuthMode = toggleAuthMode;
window.submitAuth = submitAuth;
window.requestPasswordReset = requestPasswordReset;
window.changePassword = changePassword;
window.updateAvatar = updateAvatar;

