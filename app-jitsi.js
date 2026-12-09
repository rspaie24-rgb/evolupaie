Warning: truncated output (original token count: 17326)
Total output lines: 1355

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
  { id: 2, title: 'Astuce rétroactivité NIBELIS', content: 'Activez le mode simulation avant d’appliquer une rétro sur …16326 tokens truncated…ction('documents');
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

