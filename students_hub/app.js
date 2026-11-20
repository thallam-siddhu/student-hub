/* StudentHub AP — application logic
   Official links open in a new tab. StudentHub AP does not collect student credentials. */

const serviceInfo = {
  exam: {
    icon: '↗', eyebrow: 'EXAM SERVICES', title: 'Andhra Pradesh entrance exams',
    description: 'Choose your entrance examination. Check the current notification, eligibility, syllabus, application dates and hall-ticket details on the official website.',
    links: [
      ['AP EAPCET — Engineering, Agriculture & Pharmacy', 'https://cets.apsche.ap.gov.in/EAPCET/'],
      ['AP ECET — Engineering lateral entry', 'https://cets.apsche.ap.gov.in/ECET/ECET/ECET_HomePage'],
      ['AP ICET — MBA & MCA', 'https://cets.apsche.ap.gov.in/icet/ICET/ICET_HomePage.aspx'],
      ['AP LAWCET / PGLCET — Law', 'https://cets.apsche.ap.gov.in/LAWCET/'],
      ['AP EdCET — B.Ed admissions', 'https://cets.apsche.ap.gov.in/EDCET/Edcet/EDCET_HomePage'],
      ['AP PGECET — M.Tech / M.Pharmacy', 'https://cets.apsche.ap.gov.in/PGECET/'],
      ['AP PECET — Physical Education', 'https://cets.apsche.ap.gov.in/PECET/'],
      ['AP PGCET — Postgraduate courses', 'https://cets.apsche.ap.gov.in/PGCET/'],
      ['All AP Common Entrance Tests — APSCHE', 'https://cets.apsche.ap.gov.in/APSCHE/APSCHEHome.aspx']
    ],
    note: 'The APSCHE portal is the official directory for Andhra Pradesh common entrance tests. Some exam pages or application windows may be inactive outside their admission cycle.'
  },

  results: {
    icon: '↗', eyebrow: 'RESULTS', title: 'Official examination results',
    description: 'Open the relevant board or examination authority. Keep your hall-ticket details private and enter them only on the official website.',
    links: [
      ['AP SSC (10th Class) — Board of Secondary Education', 'https://bse.ap.gov.in/'],
      ['AP Intermediate — Board of Intermediate Education', 'https://bie.ap.gov.in/'],
      ['AP EAPCET results and rank card', 'https://cets.apsche.ap.gov.in/EAPCET/'],
      ['AP ECET results and rank card', 'https://cets.apsche.ap.gov.in/ECET/ECET/ECET_HomePage'],
      ['AP ICET results and rank card', 'https://cets.apsche.ap.gov.in/icet/ICET/ICET_HomePage.aspx'],
      ['AP LAWCET results and rank card', 'https://cets.apsche.ap.gov.in/LAWCET/'],
      ['APSCHE — Higher education information', 'https://apsche.ap.gov.in/']
    ],
    note: 'Result pages may be activated only during result announcements. StudentHub AP never asks for hall-ticket numbers, passwords or OTPs.'
  },

  admissions: {
    icon: '↗', eyebrow: 'ADMISSIONS', title: 'College admissions & counselling',
    description: 'Find Andhra Pradesh degree admissions, entrance-test counselling and higher-education information.',
    links: [
      ['AP Common Admissions Portal (CAP)', 'https://cap.apcfss.in/'],
      ['AP State Council of Higher Education (APSCHE)', 'https://apsche.ap.gov.in/'],
      ['AP Common Entrance Tests (CETs)', 'https://cets.apsche.ap.gov.in/APSCHE/APSCHEHome.aspx'],
      ['AP Degree Online Admissions — OAMDC', 'https://oamdc.ap.gov.in/'],
      ['AP Polytechnic admissions — POLYCET', 'https://polycetap.nic.in/'],
      ['University Grants Commission (UGC)', 'https://www.ugc.gov.in/']
    ],
    note: 'Admission schedules and counselling portals can change each academic year. Confirm the active year, eligibility, certificates and fee details before applying.'
  },

  certificates: {
    icon: '↗', eyebrow: 'STUDENT DOCUMENTS', title: 'Certificates & digital documents',
    description: 'Use the issuing board, university or government service for certificates. The correct authority depends on the document you need.',
    links: [
      ['AP Seva — Government citizen services', 'https://vswsonline.ap.gov.in/'],
      ['MeeSeva Andhra Pradesh', 'https://ap.meeseva.gov.in/'],
      ['DigiLocker — Digital certificates and documents', 'https://www.digilocker.gov.in/'],
      ['APAAR / Academic Bank of Credits information', 'https://www.abc.gov.in/'],
      ['BSEAP — SSC board services', 'https://bse.ap.gov.in/'],
      ['BIEAP — Intermediate board services', 'https://bie.ap.gov.in/'],
      ['APSCHE — Universities and higher education', 'https://apsche.ap.gov.in/']
    ],
    note: 'Study, bonafide, transfer and migration certificates may be issued by different institutions. Ask your school, college or university which authority handles your document. Never upload documents to an unofficial website.'
  },

  buspass: {
    icon: '↗', eyebrow: 'STUDENT TRAVEL', title: 'APSRTC student bus passes',
    description: 'Open the dedicated APSRTC online bus-pass portal for student applications, registration and pass-related services.',
    links: [
      ['APSRTC Student Bus Pass Portal', 'https://buspassonline.apsrtconline.in/'],
      ['APSRTC official website', 'https://www.apsrtconline.in/']
    ],
    note: 'Check the current academic year, eligibility, required photo and documents, route details and application instructions on APSRTC. Contact APSRTC for payment or application problems.'
  },

  scholarships: {
    icon: '↗', eyebrow: 'SCHOLARSHIPS', title: 'Scholarships & student financial support',
    description: 'Explore state and central scholarship portals. Check eligibility and deadlines for your category, course and academic year.',
    links: [
      ['AP JnanaBhumi — State scholarship information', 'https://jnanabhumi.ap.gov.in/'],
      ['National Scholarship Portal (NSP)', 'https://scholarships.gov.in/Students'],
      ['UGC scholarships and fellowships', 'https://www.ugc.gov.in/Home/student_Corner'],
      ['AICTE — Student schemes and support', 'https://www.aicte-india.org/']
    ],
    note: 'Scholarship rules, income limits, required certificates and deadlines differ by scheme. Apply only through the official portal and never pay an agent who promises guaranteed approval.'
  },

  careers: {
    icon: '↗', eyebrow: 'CAREERS & JOBS', title: 'Jobs, internships & career learning',
    description: 'Explore government recruitment, verified career services and learning resources for students.',
    links: [
      ['APPSC — Andhra Pradesh Public Service Commission', 'https://portal-psc.ap.gov.in/'],
      ['National Career Service (NCS)', 'https://www.ncs.gov.in/'],
      ['AICTE Internship Portal', 'https://internship.aicte-india.org/'],
      ['NATS — National Apprenticeship Training Scheme', 'https://nats.education.gov.in/'],
      ['NAPS — Apprenticeship India', 'https://www.apprenticeshipindia.gov.in/'],
      ['SWAYAM — Free online courses', 'https://swayam.gov.in/'],
      ['NPTEL — Online courses', 'https://nptel.ac.in/']
    ],
    note: 'Check the employer, eligibility, stipend, location and application terms independently. Do not pay a recruiter to guarantee a job or internship.'
  },

  updates: {
    icon: '↗', eyebrow: 'ANDHRA PRADESH', title: 'Official government information',
    description: 'Use official state websites for government announcements, department information and citizen services.',
    links: [
      ['Government of Andhra Pradesh', 'https://www.ap.gov.in/'],
      ['AP State Portal — Departments and services', 'https://www.ap.gov.in/'],
      ['AP Seva — Citizen services', 'https://vswsonline.ap.gov.in/'],
      ['MeeSeva Andhra Pradesh', 'https://ap.meeseva.gov.in/'],
      ['APSCHE — Higher education notices', 'https://apsche.ap.gov.in/']
    ],
    note: 'StudentHub AP is an independent directory, not a government website. Confirm every announcement with the department that issued it.'
  },

  notifications: {
    icon: '↗', eyebrow: 'OFFICIAL NOTIFICATIONS', title: 'Recruitment & examination notifications',
    description: 'Check recruitment advertisements, examination schedules and official notices directly from the relevant authority.',
    links: [
      ['APPSC recruitment portal', 'https://portal-psc.ap.gov.in/'],
      ['APPSC main website', 'https://psc.ap.gov.in/'],
      ['AP Government portal', 'https://www.ap.gov.in/'],
      ['SSC — Staff Selection Commission', 'https://ssc.gov.in/'],
      ['UPSC — Union Public Service Commission', 'https://upsc.gov.in/'],
      ['Railway Recruitment Boards', 'https://www.rrbapply.gov.in/']
    ],
    note: 'Always read the original notification PDF for qualifications, age limits, fees, dates and application instructions.'
  },

  learning: {
    icon: '↗', eyebrow: 'LEARNING RESOURCES', title: 'Learn new skills online',
    description: 'Use trusted learning platforms to improve your subject knowledge, programming skills and career readiness.',
    links: [
      ['SWAYAM — Government online courses', 'https://swayam.gov.in/'],
      ['NPTEL — Engineering and technology courses', 'https://nptel.ac.in/'],
      ['AICTE — Learning resources', 'https://www.aicte-india.org/'],
      ['National Digital Library of India', 'https://ndl.iitkgp.ac.in/'],
      ['DIKSHA — Digital learning', 'https://diksha.gov.in/'],
      ['e-PG Pathshala — Higher education resources', 'https://epgp.inflibnet.ac.in/']
    ],
    note: 'Course availability, certificates and fees are set by each platform. Read course details before enrolling.'
  },

  studenttools: {
    icon: '↗', eyebrow: 'STUDENT TOOLS', title: 'Useful student digital services',
    description: 'Access official digital document, academic identity and education information services.',
    links: [
      ['DigiLocker', 'https://www.digilocker.gov.in/'],
      ['Academic Bank of Credits (ABC)', 'https://www.abc.gov.in/'],
      ['APAAR ID information', 'https://apaar.education.gov.in/'],
      ['UGC Student Corner', 'https://www.ugc.gov.in/Home/student_Corner'],
      ['National Digital Library of India', 'https://ndl.iitkgp.ac.in/']
    ],
    note: 'Use only official websites for identity and academic records. Keep your login credentials and OTPs private.'
  },

  help: {
    icon: '?', eyebrow: 'HELP CENTRE', title: 'How can we help?',
    description: 'StudentHub AP is an independent directory that helps you find official student services. For application, payment or result problems, contact the authority that operates the portal.',
    links: [
      ['AP MeeSeva', 'https://ap.meeseva.gov.in/'],
      ['AP Seva', 'https://vswsonline.ap.gov.in/'],
      ['APSCHE', 'https://apsche.ap.gov.in/'],
      ['UGC Student Corner', 'https://www.ugc.gov.in/Home/student_Corner']
    ],
    note: 'Never share passwords, OTPs, Aadhaar details, bank details or hall-ticket numbers with unofficial people or websites.'
  },

  saved: {
    icon: '♡', eyebrow: 'SAVED ITEMS', title: 'Your saved services',
    description: 'Your bookmarked StudentHub categories are stored only in this browser.',
    links: [],
    note: 'Saved items stay on this device and are not uploaded to a server.'
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const backdrop = $('#modalBackdrop');
const dialogTitle = $('#dialogTitle');
const dialogDescription = $('#dialogDescription');
const dialogEyebrow = $('#dialogEyebrow');
const dialogIcon = $('#dialogIcon');
const dialogBody = $('#dialogBody');
const toast = $('#toast');

let toastTimer;
let lastFocusedElement = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');

  window.clearTimeout(toastTimer);

  toastTimer = window.setTimeout(() => {
    toast.classList.remove('visible');
  }, 3000);
}

function openExternal(url) {
  const opened = window.open(url, '_blank', 'noopener,noreferrer');

  if (!opened) {
    showToast('Your browser blocked the new tab. Please allow pop-ups for this site.');
  }
}

function getSaved() {
  try {
    const value = JSON.parse(localStorage.getItem('studenthub-saved') || '[]');

    return Array.isArray(value)
      ? value.filter(item =>
          item &&
          typeof item.action === 'string' &&
          typeof item.title === 'string'
        )
      : [];

  } catch (error) {
    console.warn('Could not read saved services:', error);
    return [];
  }
}

function saveCurrentService(action) {
  const info = serviceInfo[action];

  if (!info) return;

  const saved = getSaved();

  if (saved.some(item => item.action === action)) {
    showToast('This service is already saved.');
    return;
  }

  saved.push({
    action,
    title: info.title
  });

  try {
    localStorage.setItem('studenthub-saved', JSON.stringify(saved));
    showToast('Service saved on this device.');

  } catch (error) {
    showToast('Browser storage is unavailable. Please check your browser settings.');
  }
}

function removeSavedService(action) {
  const updated = getSaved().filter(item => item.action !== action);

  localStorage.setItem('studenthub-saved', JSON.stringify(updated));

  openDialog({
    ...serviceInfo.saved,
    saved: updated
  });

  showToast('Saved item removed.');
}

function renderLink(label, url) {
  const link = document.createElement('a');

  link.className = 'dialog-link';
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  link.append(document.createTextNode(label));

  const arrow = document.createElement('span');
  arrow.textContent = '↗';

  link.append(arrow);

  return link;
}

function openDialog(info) {
  lastFocusedElement = document.activeElement;

  dialogEyebrow.textContent = info.eyebrow || 'STUDENTHUB AP';
  dialogIcon.textContent = info.icon || '✦';
  dialogTitle.textContent = info.title || 'StudentHub AP';
  dialogDescription.textContent = info.description || '';

  dialogBody.replaceChildren();

  if (Array.isArray(info.links) && info.links.length) {
    info.links.forEach(([label, url]) => {
      dialogBody.append(renderLink(label, url));
    });
  }

  if (Array.isArray(info.saved)) {
    if (!info.saved.length) {
      const empty = document.createElement('p');

      empty.className = 'dialog-note';
      empty.textContent = 'No saved services yet. Open a category and choose “Save this category” to add it here.';

      dialogBody.append(empty);

    } else {
      info.saved.forEach(item => {
        const row = document.createElement('div');
        row.className = 'saved-row';

        const open = document.createElement('button');
        open.className = 'dialog-link saved-open';
        open.type = 'button';
        open.textContent = item.title;

        open.addEventListener('click', () => {
          handleAction(item.action);
        });

        const remove = document.createElement('button');
        remove.className = 'saved-remove';
        remove.type = 'button';
        remove.textContent = 'Remove';

        remove.addEventListener('click', () => {
          removeSavedService(item.action);
        });

        row.append(open, remove);
        dialogBody.append(row);
      });
    }
  }

  if (info.note) {
    const note = document.createElement('p');

    note.className = 'dialog-note';
    note.textContent = info.note;

    dialogBody.append(note);
  }

  const saveButton = document.createElement('button');

  saveButton.type = 'button';
  saveButton.className = 'dialog-save';

  saveButton.textContent = getSaved().some(item => item.action === info.action)
    ? '✓ Saved on this device'
    : '♡ Save this category';

  saveButton.disabled =
    !info.action ||
    info.action === 'help' ||
    info.action === 'saved' ||
    getSaved().some(item => item.action === info.action);

  if (info.action && info.action !== 'help' && info.action !== 'saved') {
    saveButton.addEventListener('click', () => {
      saveCurrentService(info.action);

      saveButton.textContent = '✓ Saved on this device';
      saveButton.disabled = true;
    });

    dialogBody.append(saveButton);
  }

  backdrop.hidden = false;

  $('#dialogClose').focus();
}

function closeDialog() {
  backdrop.hidden = true;

  if (lastFocusedElement?.isConnected) {
    lastFocusedElement.focus();
  }
}

function handleAction(action) {
  if (serviceInfo[action] && action !== 'saved') {
    openDialog({
      ...serviceInfo[action],
      action
    });

  } else if (action === 'saved') {
    openDialog({
      ...serviceInfo.saved,
      saved: getSaved()
    });
  }
}

function getReminders() {
  try {
    const data = JSON.parse(localStorage.getItem('studenthub-reminders') || '[]');

    return Array.isArray(data)
      ? data.filter(item => item && item.title && item.date)
      : [];

  } catch {
    return [];
  }
}

function showReminderDialog() {
  const title = window.prompt(
    'Reminder title (example: EAPCET application deadline):'
  );

  if (!title?.trim()) return;

  const date = window.prompt('Reminder date (YYYY-MM-DD):');

  if (
    !date ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(Date.parse(`${date}T00:00:00`))
  ) {
    showToast('Please enter a valid date in YYYY-MM-DD format.');
    return;
  }

  const reminders = getReminders();

  reminders.push({
    title: title.trim(),
    date
  });

  try {
    localStorage.setItem('studenthub-reminders', JSON.stringify(reminders));

    showToast(`Reminder saved for ${date}.`);

    showReminders();

  } catch {
    showToast('Could not save the reminder in this browser.');
  }
}

function showReminders() {
  const reminders = getReminders().sort((a, b) => {
    return a.date.localeCompare(b.date);
  });

  openDialog({
    icon: '◷',
    eyebrow: 'YOUR REMINDERS',
    title: 'Student reminders',
    description: 'These reminders are saved in this browser. They do not send automatic notifications.',
    links: [],
    note: reminders.length
      ? reminders.map(item => `${item.date} — ${item.title}`).join('\n')
      : 'You have no reminders yet. Use “Set a reminder” to add an important date.'
  });

  if (reminders.length) {
    const clear = document.createElement('button');

    clear.className = 'dialog-save';
    clear.type = 'button';
    clear.textContent = 'Clear all reminders';

    clear.addEventListener('click', () => {
      localStorage.removeItem('studenthub-reminders');

      showToast('All reminders cleared.');

      closeDialog();
    });

    dialogBody.append(clear);
  }
}

function setActiveNavigation(link) {
  $$('.nav-link').forEach(item => {
    item.classList.toggle('active', item === link);
  });

  const label = link.querySelector('span')?.textContent?.trim();

  if (label) {
    $('#currentPage').textContent = label;
  }

  $('#sidebar').classList.remove('open');

  $('#menuToggle').setAttribute('aria-expanded', 'false');
}

/* Handle category buttons and save buttons */
document.addEventListener('click', event => {
  const saveLink = event.target.closest('[data-save-action]');

  if (saveLink) {
    event.preventDefault();

    saveCurrentService(saveLink.dataset.saveAction);

    return;
  }

  const actionLink = event.target.closest('[data-action]');

  if (actionLink) {
    const action = actionLink.dataset.action;

    if (serviceInfo[action] || action === 'saved') {
      event.preventDefault();

      handleAction(action);
    }
  }
});

/* Dialog controls */
$('#dialogPrimary').addEventListener('click', closeDialog);

$('#dialogClose').addEventListener('click', closeDialog);

backdrop.addEventListener('click', event => {
  if (event.target === backdrop) {
    closeDialog();
  }
});

/* Keyboard controls */
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !backdrop.hidden) {
    closeDialog();
  }

  if (
    event.key === '/' &&
    !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)
  ) {
    event.preventDefault();

    $('#siteSearch').focus();
  }
});

/* Sidebar navigation */
$$('.nav-link').forEach(link => {
  link.addEventListener('click', event => {
    const section = link.dataset.section;

    setActiveNavigation(link);

    if (section === 'saved' || section === 'help') {
      event.preventDefault();

      handleAction(section);
    }
  });
});

/* Mobile menu */
$('#menuToggle').addEventListener('click', event => {
  const open = $('#sidebar').classList.toggle('open');

  event.currentTarget.setAttribute('aria-expanded', String(open));
});

/* Search services */
const searchInput = $('#siteSearch');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();

  let visible = 0;

  $$('.service-card').forEach(card => {
    const matches = !query ||
      card.textContent.toLowerCase().includes(query);

    card.hidden = !matches;

    if (matches) {
      visible++;
    }
  });

  $$('.portal-section').forEach(section => {
    section.hidden = !section.querySelector('.service-card:not([hidden])');
  });

  $('#emptySearch').hidden = visible !== 0;
});

/* Save a service */
$('#saveService').addEventListener('click', () => {
  const choices = Object.entries(serviceInfo)
    .filter(([action]) => !['saved', 'help'].includes(action));

  openDialog({
    icon: '♡',
    eyebrow: 'QUICK ACCESS',
    title: 'Save a service',
    description: 'Choose a category to save it on this device.',
    links: [],
    note: 'Saved items are stored only in this browser.'
  });

  choices.forEach(([action, info]) => {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'dialog-link';
    button.textContent = info.title;

    button.addEventListener('click', () => {
      saveCurrentService(action);

      button.textContent = `✓ ${info.title}`;
      button.disabled = true;
    });

    dialogBody.insertBefore(button, dialogBody.firstChild);
  });
});

/* Reminder buttons */
$$('#setReminder').forEach(button => {
  button.addEventListener('click', showReminderDialog);
});

$('#notificationsButton').addEventListener('click', showReminders);

/* Profile button */
$('#profileButton').addEventListener('click', () => {
  showToast('You are browsing as a guest. No sign-in is required.');
});

/* Today's date button */
$('#todayDate').addEventListener('click', () => {
  showToast('You are viewing today’s student dashboard.');
});

/* View all services */
$('#viewAllServices').addEventListener('click', event => {
  event.preventDefault();

  searchInput.value = '';

  searchInput.dispatchEvent(new Event('input'));

  $('#services').scrollIntoView({
    behavior: 'smooth'
  });
});

/* Display current date and year */
const now = new Date();

$('#dateValue').textContent = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric'
}).format(now);

$('#currentYear').textContent = String(now.getFullYear());