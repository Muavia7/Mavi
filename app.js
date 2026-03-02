// --- Dummy Data ---
const courses = [
    { id: 1, title: 'Advanced AI & Machine Learning', duration: '6 Months', type: 'On-Campus / Online', icon: 'fa-robot' },
    { id: 2, title: 'Full-Stack Web Engineering', duration: '4 Months', type: 'On-Campus / Online', icon: 'fa-code' },
    { id: 3, title: 'Cloud Architecture & DevOps', duration: '5 Months', type: 'Online', icon: 'fa-cloud' },
    { id: 4, title: 'Data Science & Analytics', duration: '6 Months', type: 'On-Campus', icon: 'fa-chart-pie' },
    { id: 5, title: 'Cybersecurity Mastery', duration: '4 Months', type: 'Online', icon: 'fa-shield-halved' },
    { id: 6, title: 'Business Leadership', duration: '3 Months', type: 'On-Campus', icon: 'fa-user-tie' }
];

const faculty = [
    {
        id: 1,
        name: 'Dr. Sarah Jenkins',
        specialization: 'AI Expert',
        photo: 'assets/expert_1.png',
        bio: 'Dr. Jenkins holds a Ph.D. in Computer Science from MIT. She has over 15 years of experience researching Neural Networks and leading AI teams at top tech firms.',
        experience: '15+ Years Industry Experience'
    },
    {
        id: 2,
        name: 'Marcus Mavi',
        specialization: 'Lead Gen Specialist',
        photo: 'assets/expert_2.png',
        bio: 'Marcus is an elite growth hacker and lead generation specialist who has helped scale 50+ startups to multi-million dollar valuations.',
        experience: '10+ Years Growth Hacking'
    },
    {
        id: 3,
        name: 'Elena Rostova',
        specialization: 'Full-Stack Architect',
        photo: 'assets/expert_3.png',
        bio: 'Elena is a former Google engineer with an exceptional track record in building scalable web architectures and mentoring the next generation of engineers.',
        experience: '12+ Years Software Engineering'
    },
    {
        id: 4,
        name: 'David Chen',
        specialization: 'Data Scientist',
        photo: 'assets/expert_4.png',
        bio: 'David transforms complex datasets into actionable business intelligence. He consults for Fortune 500 companies on predictive analytics.',
        experience: '8+ Years Data Science'
    }
];

// --- Render Logic ---
document.addEventListener('DOMContentLoaded', () => {
    renderCourses();
    renderFaculty();

    // Admission Form Setup
    const adminForm = document.getElementById('admission-form');
    if (adminForm) {
        adminForm.addEventListener('submit', handleAdmission);
    }

    // Initialize Chatbot if on main site
    if (!window.location.pathname.includes('admin.html')) {
        initChatbot();
    }
});

function renderCourses() {
    const list = document.getElementById('course-list');
    if (!list) return;

    list.innerHTML = courses.map(course => `
        <div class="glass-card p-8 rounded-2xl group hover:border-gold transition-all duration-300">
            <div class="w-14 h-14 bg-navy/5 text-navy group-hover:bg-gold group-hover:text-white rounded-xl flex items-center justify-center text-2xl transition-all duration-300 mb-6">
                <i class="fa-solid ${course.icon}"></i>
            </div>
            <h4 class="text-xl font-bold text-navy mb-3 line-clamp-2">${course.title}</h4>
            <div class="flex items-center text-sm text-slate-500 mb-2">
                <i class="fa-regular fa-clock mr-2 text-gold"></i> ${course.duration}
            </div>
            <div class="flex items-center text-sm text-slate-500 mb-6">
                <i class="fa-solid fa-location-dot mr-2 text-gold"></i> ${course.type}
            </div>
            <a href="#admissions" class="text-sm font-semibold text-navy group-hover:text-gold transition-colors inline-flex items-center">
                Enroll Now <i class="fa-solid fa-arrow-right ml-2 text-xs"></i>
            </a>
        </div>
    `).join('');
}

function renderFaculty() {
    const list = document.getElementById('faculty-list');
    if (!list) return;

    list.innerHTML = faculty.map(member => `
        <div class="glass-card rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full bg-white">
            <div class="aspect-square w-full relative overflow-hidden bg-slate-100 p-6 flex items-center justify-center">
                <div class="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent z-10 hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img src="${member.photo}" alt="${member.name}" class="w-32 h-32 rounded-full border-4 border-gold shadow-md object-cover relative z-20">
            </div>
            <div class="p-6 text-center flex-grow flex flex-col justify-between">
                <div>
                    <h4 class="text-xl font-bold text-navy mb-1">${member.name}</h4>
                    <p class="text-gold font-medium text-sm uppercase tracking-wide mb-4">${member.specialization}</p>
                </div>
                <button onclick="openFacultyModal(${member.id})" class="w-full py-2.5 rounded border-2 border-slate-200 text-slate-600 font-semibold hover:border-navy hover:bg-navy hover:text-white transition-all text-sm">
                    View Details
                </button>
            </div>
        </div>
    `).join('');
}

// --- Modal Logic ---
const modal = document.getElementById('faculty-modal');
const modalBody = document.getElementById('modal-body');

function openFacultyModal(id) {
    const member = faculty.find(f => f.id === id);
    if (!member) return;

    modalBody.innerHTML = `
        <div class="flex flex-col sm:flex-row h-full">
            <div class="sm:w-2/5 bg-navy p-8 flex flex-col items-center justify-center text-center text-white relative">
                <div class="absolute inset-0 bg-gold/10 z-0 opacity-50 block top-0 bottom-0 left-0 right-0"></div>
                <img src="${member.photo}" alt="${member.name}" class="w-40 h-40 rounded-full border-4 border-gold shadow-2xl z-10 mb-6">
                <h3 class="text-2xl font-bold mb-1 z-10">${member.name}</h3>
                <p class="text-gold font-medium uppercase tracking-widest text-xs z-10">${member.specialization}</p>
            </div>
            <div class="sm:w-3/5 p-8 flex flex-col justify-center">
                <h4 class="text-lg font-bold text-navy mb-4 border-b pb-2">Professional Biography</h4>
                <p class="text-slate-600 leading-relaxed mb-6">${member.bio}</p>

                <div class="bg-slate-50 border-l-4 border-gold p-4 rounded-r">
                    <p class="text-sm font-semibold text-slate-700">EXPERIENCE</p>
                    <p class="text-navy font-bold text-lg">${member.experience}</p>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// --- Form Validation & Handlers ---
function handleAdmission(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const msg = document.getElementById('form-msg');

    // Capture form values
    const inputs = e.target.querySelectorAll('input');
    const fname = inputs[0]?.value || '';
    const lname = inputs[1]?.value || '';
    const email = inputs[2]?.value || '';
    const program = e.target.querySelector('select')?.value || 'Unknown';

    const originalText = btn.innerHTML;

    // Simple Validation / Simulation
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Processing...';
    btn.disabled = true;
    msg.classList.add('hidden');

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;

        // Save to LocalStorage for Admin Panel
        try {
            const admissions = JSON.parse(localStorage.getItem('mavi_admissions') || '[]');
            admissions.push({
                id: Date.now(),
                name: `${fname} ${lname}`.trim(),
                email: email,
                program: program,
                date: new Date().toISOString()
            });
            localStorage.setItem('mavi_admissions', JSON.stringify(admissions));
        } catch (err) { console.error('Error saving admission data:', err); }

        msg.textContent = 'Application submitted successfully! Our admissions team will contact you.';
        msg.classList.remove('hidden');

        e.target.reset();

        setTimeout(() => {
            msg.classList.add('hidden');
        }, 5000);
    }, 1500);
}

// --- Certificate Verification ---
window.verifyCertificate = function () {
    const input = document.getElementById('cert-id');
    const msg = document.getElementById('verify-msg');
    const val = input.value.trim();

    if (!val) {
        msg.innerHTML = '<span class="text-red-500 font-medium"><i class="fa-solid fa-circle-exclamation mr-1"></i> Please enter a Certificate ID.</span>';
        return;
    }

    // Simulate network request
    msg.innerHTML = '<span class="text-slate-500"><i class="fa-solid fa-spinner fa-spin mr-1"></i> Verifying...</span>';

    setTimeout(() => {
        if (val.toUpperCase().startsWith('MAVI-')) {
            msg.innerHTML = '<span class="text-green-600 font-bold p-3 bg-green-50 rounded border border-green-200 block"><i class="fa-solid fa-check-circle mr-2"></i> Valid! This certificate was issued by Mavi Excellence.</span>';
        } else {
            msg.innerHTML = '<span class="text-red-600 font-bold p-3 bg-red-50 rounded border border-red-200 block"><i class="fa-solid fa-xmark-circle mr-2"></i> Invalid Certificate ID. Not found in records.</span>';
        }
    }, 1000);
};

// --- Live Chatbot Widget ---
function initChatbot() {
    const chatHtml = `
        <div id="chatbot-widget" class="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
            <!-- Chat Window -->
            <div id="chat-window" class="hidden w-80 bg-white shadow-2xl rounded-2xl border border-slate-200 overflow-hidden mb-4 transition-all duration-300 transform origin-bottom-right scale-95 opacity-0">
                <div class="bg-navy p-4 text-white flex justify-between items-center">
                    <div class="flex items-center gap-2">
                        <i class="fa-solid fa-robot text-gold"></i>
                        <span class="font-bold text-sm">Mavi Support Bot</span>
                    </div>
                    <button onclick="toggleChat()" class="text-slate-300 hover:text-white"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <div id="chat-messages" class="h-64 p-4 overflow-y-auto bg-slate-50 flex flex-col gap-3 text-sm">
                    <div class="bg-white p-3 rounded-xl rounded-tl-none border border-slate-200 self-start max-w-[85%]">
                        Hello! 👋 I'm the Mavi Educational Assistant. Do you have any issues or questions about admissions or courses?
                    </div>
                </div>
                <form id="chat-form" class="p-3 bg-white border-t border-slate-200 flex gap-2">
                    <input type="text" id="chat-input" placeholder="Type a message..." class="flex-1 px-3 py-2 rounded-lg bg-slate-100 outline-none focus:ring-2 focus:ring-gold text-sm" required autocomplete="off">
                    <button type="submit" class="w-10 h-10 bg-navy text-white rounded-lg flex items-center justify-center hover:bg-gold hover:text-navy transition"><i class="fa-solid fa-paper-plane"></i></button>
                </form>
            </div>

            <!-- Floating Button -->
            <button onclick="toggleChat()" class="w-14 h-14 bg-gold text-navy rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition flex items-center justify-center text-2xl group relative">
                <i class="fa-solid fa-comment-dots group-hover:hidden"></i>
                <i class="fa-solid fa-headphones hidden group-hover:block"></i>
                <span class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', chatHtml);

    document.getElementById('chat-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('chat-input');
        const text = input.value.trim();
        if (!text) return;

        appendMessage(text, 'user');
        input.value = '';

        // Bot Response simulation
        setTimeout(() => {
            const reply = autoReply(text);
            appendMessage(reply, 'bot');
        }, 800);
    });
}

window.toggleChat = function () {
    const win = document.getElementById('chat-window');
    if (win.classList.contains('hidden')) {
        win.classList.remove('hidden');
        setTimeout(() => {
            win.classList.remove('scale-95', 'opacity-0');
            win.classList.add('scale-100', 'opacity-100');
        }, 10);
    } else {
        win.classList.remove('scale-100', 'opacity-100');
        win.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            win.classList.add('hidden');
        }, 300);
    }
}

function appendMessage(text, sender) {
    const msgs = document.getElementById('chat-messages');
    const isBot = sender === 'bot';

    const msgDiv = document.createElement('div');
    msgDiv.className = isBot
        ? 'bg-white p-3 rounded-xl rounded-tl-none border border-slate-200 self-start max-w-[85%]'
        : 'bg-navy text-white p-3 rounded-xl rounded-tr-none border border-navy self-end max-w-[85%]';
    msgDiv.textContent = text;

    msgs.appendChild(msgDiv);
    msgs.scrollTop = msgs.scrollHeight;
}

function autoReply(userMsg) {
    const low = userMsg.toLowerCase();
    if (low.includes('fee') || low.includes('price') || low.includes('cost')) {
        return "Our program fees vary by track. The Full-Stack course is $8,500 and AI Mastery is $12,000. Scholarships are available!";
    }
    if (low.includes('admiss') || low.includes('apply') || low.includes('register')) {
        return "You can apply right here on the website! Just scroll to the Admissions section, fill the form, and our team will contact you.";
    }
    if (low.includes('issue') || low.includes('problem') || low.includes('help') || low.includes('error')) {
        return "I'm sorry you're experiencing an issue. Please email tech-support@maviexcellence.edu, and our engineers will resolve it immediately.";
    }
    return "Thank you for reaching out! A human representative will take over this chat shortly. Meanwhile, is there anything else I can assist with?";
}
