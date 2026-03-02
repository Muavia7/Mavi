document.addEventListener('DOMContentLoaded', () => {
    // Login handle
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const pass = document.getElementById('admin-password').value;
            if (pass === 'admin') {
                document.getElementById('login-overlay').style.display = 'none';
                renderAdmissions();
            } else {
                document.getElementById('login-error').classList.remove('hidden');
            }
        });
    }

    // We can use the dummy data existing in app.js because we included it in admin.html before admin.js
    if (typeof courses !== 'undefined') {
        renderAdminCourses();
    }
    if (typeof faculty !== 'undefined') {
        renderAdminFaculty();
    }
});

function switchTab(tabId) {
    // Update Title
    const titles = {
        'dashboard': 'Dashboard Overview',
        'courses': 'Manage Courses',
        'faculty': 'Update Faculty Profiles',
        'admissions': 'Admissions Information'
    };
    document.getElementById('page-title').textContent = titles[tabId];

    // Hide all view panels
    document.querySelectorAll('.view-panel').forEach(panel => {
        panel.classList.add('hidden');
        panel.classList.remove('block');
    });

    // Show correct view panel
    const activePanel = document.getElementById(`view-${tabId}`);
    if (activePanel) {
        activePanel.classList.remove('hidden');
        activePanel.classList.add('block');
    }

    // Update Nav Buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-gold', 'text-navy');
        btn.classList.add('text-slate-300', 'hover:bg-white/10', 'hover:text-white');
    });

    // Highlight current nav button (based on calling context)
    const activeBtn = event.currentTarget;
    if (activeBtn) {
        activeBtn.classList.remove('text-slate-300', 'hover:bg-white/10', 'hover:text-white');
        activeBtn.classList.add('bg-gold', 'text-navy');
    }
}

function renderAdminCourses() {
    const list = document.getElementById('admin-course-list');
    if (!list) return;

    list.innerHTML = courses.map(course => `
        <tr class="border-b last:border-0 hover:bg-slate-50 transition">
            <td class="p-4 text-sm text-slate-500">#${course.id}</td>
            <td class="p-4 font-semibold text-navy"><i class="fa-solid ${course.icon} text-gold mr-2 text-xs"></i> ${course.title}</td>
            <td class="p-4 text-sm text-slate-600">${course.duration}</td>
            <td class="p-4 text-sm text-slate-600">
                <span class="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-semibold">${course.type}</span>
            </td>
            <td class="p-4 text-right">
                <button class="text-blue-600 hover:text-blue-800 mx-1" title="Edit"><i class="fa-solid fa-pen-to-square"></i></button>
                <button onclick="removeAdminCourse(this)" class="text-red-500 hover:text-red-700 mx-1" title="Delete"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderAdminFaculty() {
    const list = document.getElementById('admin-faculty-list');
    if (!list) return;

    list.innerHTML = faculty.map(member => `
        <tr class="border-b last:border-0 hover:bg-slate-50 transition">
            <td class="p-4">
                <img src="${member.photo}" alt="${member.name}" class="w-10 h-10 rounded-full border-2 border-slate-200">
            </td>
            <td class="p-4 font-semibold text-navy">${member.name}</td>
            <td class="p-4 text-sm text-slate-600">${member.specialization}</td>
            <td class="p-4 text-right">
                <button class="text-blue-600 hover:text-blue-800 mx-1" title="Edit"><i class="fa-solid fa-pen-to-square"></i></button>
                <button onclick="removeAdminFaculty(this)" class="text-red-500 hover:text-red-700 mx-1" title="Delete"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

// Dummy Delete Functions
function removeAdminCourse(btn) {
    if (confirm('Are you sure you want to delete this course?')) {
        btn.closest('tr').remove();
    }
}

function removeAdminFaculty(btn) {
    if (confirm('Are you sure you want to remove this faculty member?')) {
        btn.closest('tr').remove();
    }
}

function renderAdmissions() {
    const list = document.getElementById('admin-admissions-list');
    if (!list) return;

    const admissions = JSON.parse(localStorage.getItem('mavi_admissions') || '[]');

    // Update total applicants count
    document.getElementById('total-applicants-count').textContent = admissions.length;

    // Breakdown by subject
    const counts = {};
    admissions.forEach(a => {
        counts[a.program] = (counts[a.program] || 0) + 1;
    });

    document.getElementById('program-breakdown').innerHTML = Object.keys(counts).map(prog => `
        <div class="flex justify-between items-center bg-slate-50 p-2 rounded border border-slate-100">
            <span>${prog}</span>
            <span class="bg-gold text-navy px-2 py-0.5 rounded-full text-xs font-bold">${counts[prog]}</span>
        </div>
    `).join('') || '<p class="text-slate-400 font-normal">No applications yet.</p>';

    // Render list
    if (admissions.length === 0) {
        list.innerHTML = '<tr><td colspan="4" class="p-4 text-center text-slate-500">No recent submissions found.</td></tr>';
    } else {
        list.innerHTML = admissions.slice().reverse().map(a => `
            <tr class="border-b last:border-0 hover:bg-slate-50 transition">
                <td class="p-4 text-sm text-slate-500">${new Date(a.date).toLocaleDateString()}</td>
                <td class="p-4 font-semibold text-navy">${a.name}</td>
                <td class="p-4 text-sm text-slate-600">${a.email}</td>
                <td class="p-4 text-sm text-slate-600"><span class="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-semibold">${a.program}</span></td>
            </tr>
        `).join('');
    }
}
