// Phân hệ Dạy học Online, Khóa học, Lịch học Live & Quản trị mở rộng — Toán Thầy Mạnh

let activeCourseId = null;
let activeLessonId = null;

function getCourses() {
  return loadJson('ttm_courses', DEFAULT_COURSES);
}
function saveCourses(list) {
  saveJson('ttm_courses', list);
}

function getSchedule() {
  return loadJson('ttm_schedule', DEFAULT_SCHEDULE);
}
function saveSchedule(list) {
  saveJson('ttm_schedule', list);
}

function getProgressMap() {
  const email = currentUser ? currentUser.email : 'guest';
  const all = loadJson('ttm_progress', {});
  return all[email] || {};
}
function saveProgressMap(map) {
  const email = currentUser ? currentUser.email : 'guest';
  const all = loadJson('ttm_progress', {});
  all[email] = map;
  saveJson('ttm_progress', all);
}

function getCourseCompletion(course) {
  const progress = getProgressMap();
  const total = (course.lessons || []).length;
  if (!total) return { done: 0, total: 0, pct: 0 };
  const done = course.lessons.filter(l => progress[l.id]).length;
  return { done, total, pct: Math.round((done / total) * 100) };
}

function toYoutubeEmbed(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (trimmed.includes('youtube.com/embed/')) return trimmed;
  let vid = '';
  const watchMatch = trimmed.match(/[?&]v=([^&#]+)/);
  if (watchMatch) vid = watchMatch[1];
  const shortMatch = trimmed.match(/youtu\.be\/([^?&#]+)/);
  if (shortMatch) vid = shortMatch[1];
  return vid ? `https://www.youtube.com/embed/${vid}` : trimmed;
}

// ===== DASHBOARD TỔNG QUAN =====
function renderDashboard() {
  const courses = getCourses();
  const exams = getExams();
  const docs = loadJson('ttm_docs', DEFAULT_DOCS);
  const schedule = getSchedule();
  const scores = loadJson('ttm_scores', []);
  const progress = getProgressMap();

  const totalLessons = courses.reduce((s, c) => s + (c.lessons ? c.lessons.length : 0), 0);
  const doneLessons = Object.values(progress).filter(Boolean).length;

  const elCourses = document.getElementById('stat-courses');
  const elExams = document.getElementById('stat-exams');
  const elDocs = document.getElementById('stat-docs');
  const elDone = document.getElementById('stat-lessons');
  if (elCourses) elCourses.textContent = courses.length;
  if (elExams) elExams.textContent = exams.length;
  if (elDocs) elDocs.textContent = docs.length;
  if (elDone) elDone.textContent = `${doneLessons}/${totalLessons}`;

  const upBox = document.getElementById('dash-upcoming-schedule');
  if (upBox) {
    upBox.innerHTML = schedule.slice(0, 3).map(s => `
      <div class="group p-4 rounded-2xl bg-slate-50/80 hover:bg-emerald-50/50 border border-slate-200/80 hover:border-emerald-200 flex items-center justify-between gap-3 transition">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2 mb-1.5">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100/80 text-[#1f6f54]">${s.category}</span>
            <span class="text-xs font-medium text-slate-500">${s.dayOfWeek} · ${s.time}</span>
          </div>
          <div class="font-bold text-sm text-[#0f2342] truncate">${s.title}</div>
        </div>
        ${s.meetLink ? `<a href="${s.meetLink}" target="_blank" class="shrink-0 px-3.5 py-2 rounded-xl bg-[#1f6f54] hover:bg-[#175741] text-white text-xs font-semibold shadow-sm transition">Vào lớp</a>` : ''}
      </div>
    `).join('') || '<p class="text-xs text-slate-500">Chưa có lịch học trực tuyến.</p>';
  }

  const recentBox = document.getElementById('dash-recent-scores');
  if (recentBox) {
    recentBox.innerHTML = scores.slice(0, 4).map(sc => `
      <div class="flex items-center justify-between py-3 border-b border-slate-100 last:border-0 text-sm">
        <div class="min-w-0 pr-3">
          <div class="font-semibold text-[#0f2342] truncate">${sc.exam}</div>
          <div class="text-xs text-slate-400 mt-0.5">${sc.name} · ${sc.time}</div>
        </div>
        <span class="px-3 py-1 rounded-full bg-emerald-50 text-[#1f6f54] font-extrabold text-xs shrink-0 border border-emerald-200/70">${sc.score}</span>
      </div>
    `).join('') || '<div class="py-8 text-center text-xs text-slate-400">Chưa có bài thi nào được nộp. Hãy vào Phòng thi để bắt đầu!</div>';
  }
  if (typeof renderPackages === 'function') renderPackages();
}

// ===== KHÓA HỌC & BÀI GIẢNG ONLINE =====
function renderCourses() {
  const allCourses = getCourses();
  if (typeof renderCategoryPills === 'function') renderCategoryPills('course-cat-filters', allCourses, 'category');
  const kw = (document.getElementById('course-search')?.value || '').trim().toLowerCase();
  const list = allCourses.filter(c =>
    (currentCatFilter === 'ALL' || c.category === currentCatFilter) &&
    (!kw || c.title.toLowerCase().includes(kw) || (c.description || '').toLowerCase().includes(kw))
  );
  const grid = document.getElementById('courses-grid');
  if (!grid) return;

  grid.innerHTML = list.map(c => {
    const comp = getCourseCompletion(c);
    return `
      <div class="card-hover bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between gap-5">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3.5">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#1f6f54] border border-emerald-200/70">${c.category}</span>
            <span class="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">${c.level || 'Online'}</span>
          </div>
          <h3 class="font-bold text-[#0f2342] text-base leading-snug">${c.title}</h3>
          <p class="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2">${c.description || ''}</p>
          <div class="mt-4 pt-3 border-t border-slate-100 space-y-2">
            <div class="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Tiến độ: ${comp.done}/${comp.total} bài</span>
              <span class="text-[#1f6f54] font-bold">${comp.pct}%</span>
            </div>
            <div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-[#2e7d5b] to-[#10b981] rounded-full transition-all duration-300" style="width:${comp.pct}%"></div>
            </div>
          </div>
        </div>
        <button type="button" onclick="openCoursePlayer('${c.id}')" class="w-full btn-primary py-2.5 rounded-xl text-sm font-semibold shadow-sm flex items-center justify-center gap-2">
          <span>Vào học ngay</span>
          <span class="text-xs opacity-80">(${(c.lessons || []).length} bài)</span>
        </button>
      </div>`;
  }).join('') || '<div class="text-sm text-slate-500 col-span-full bg-white p-8 rounded-2xl border border-slate-200 text-center">Chưa có khóa học phù hợp trong mục này.</div>';
}

function openCoursePlayer(courseId, lessonId) {
  const course = getCourses().find(c => c.id === courseId);
  if (!course) return;
  activeCourseId = courseId;
  const lessons = course.lessons || [];
  if (!lessons.length) {
    alert('Khóa học này hiện chưa có bài giảng nào.');
    return;
  }
  activeLessonId = lessonId && lessons.some(l => l.id === lessonId) ? lessonId : lessons[0].id;
  switchTab('course-player');
  renderCoursePlayer();
}

function renderCoursePlayer() {
  const course = getCourses().find(c => c.id === activeCourseId);
  if (!course) return;
  const lessons = course.lessons || [];
  const lesson = lessons.find(l => l.id === activeLessonId) || lessons[0];
  if (!lesson) return;
  activeLessonId = lesson.id;

  const progress = getProgressMap();
  const comp = getCourseCompletion(course);

  document.getElementById('cp-course-title').textContent = course.title;
  document.getElementById('cp-course-meta').textContent = `${course.category} · ${course.teacher || 'Thầy Lê Văn Mạnh'} · Hoàn thành ${comp.done}/${comp.total} bài (${comp.pct}%)`;
  document.getElementById('cp-lesson-title').textContent = lesson.title;
  document.getElementById('cp-lesson-duration').textContent = `${lesson.duration || '30 phút'}`;

  const videoBox = document.getElementById('cp-video-box');
  if (lesson.videoUrl) {
    const embed = toYoutubeEmbed(lesson.videoUrl);
    videoBox.innerHTML = `<iframe class="w-full h-full rounded-2xl" src="${embed}" title="${lesson.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    videoBox.innerHTML = `
      <div class="w-full h-full flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-[#0f2342] via-[#153459] to-[#1f6f54] text-white rounded-2xl">
        <div class="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center mb-3">
          <svg class="w-7 h-7 text-emerald-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <div class="font-bold text-base">Video bài giảng đang được cập nhật</div>
        <p class="text-xs text-slate-300 mt-1.5 max-w-md leading-relaxed">Học sinh có thể xem phần tóm tắt trọng tâm bên dưới và vào làm đề luyện tập trực tuyến.</p>
      </div>`;
  }

  const sumEl = document.getElementById('cp-lesson-summary');
  sumEl.innerHTML = lesson.summary || 'Chưa có ghi chú tóm tắt cho bài học này.';
  renderMath(sumEl);

  const isDone = !!progress[lesson.id];
  const btnDone = document.getElementById('cp-btn-complete');
  if (isDone) {
    btnDone.textContent = '✓ Đã hoàn thành';
    btnDone.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-emerald-100 text-[#1f6f54] border border-emerald-300 transition';
  } else {
    btnDone.textContent = 'Đánh dấu đã học xong';
    btnDone.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-emerald-50 text-slate-700 border border-slate-200 transition';
  }

  const resBox = document.getElementById('cp-lesson-resources');
  const docs = loadJson('ttm_docs', DEFAULT_DOCS);
  const exams = getExams();
  const linkedDoc = lesson.docId ? docs.find(d => d.id === lesson.docId) : null;
  const linkedExam = lesson.examId ? exams.find(e => e.id === lesson.examId) : null;

  let resHtml = '';
  if (linkedDoc) {
    resHtml += linkedDoc.link
      ? `<a href="${linkedDoc.link}" target="_blank" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 text-xs font-semibold hover:bg-sky-100 transition">Xem tài liệu: ${linkedDoc.title} ↗</a>`
      : `<button type="button" onclick="switchTab('docs')" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 text-xs font-semibold hover:bg-sky-100 transition">Xem tài liệu: ${linkedDoc.title}</button>`;
  }
  if (linkedExam) {
    resHtml += `<button type="button" onclick="startExam('${linkedExam.id}')" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-[#1f6f54] border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition">Làm đề luyện tập: ${linkedExam.title}</button>`;
  }
  resBox.innerHTML = resHtml || '<span class="text-xs text-slate-400">Không có tài liệu hoặc đề thi đính kèm cho bài này.</span>';

  document.getElementById('cp-lesson-list').innerHTML = lessons.map((l, idx) => {
    const active = l.id === lesson.id;
    const done = !!progress[l.id];
    return `
      <button type="button" onclick="openCoursePlayer('${course.id}', '${l.id}')"
        class="w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 ${active ? 'bg-emerald-50/80 border-emerald-300 text-[#0f2342] shadow-sm' : 'bg-white border-slate-200/80 hover:bg-slate-50 text-slate-700'}">
        <span class="w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${done ? 'bg-[#1f6f54] text-white' : (active ? 'bg-[#0f2342] text-white' : 'bg-slate-100 text-slate-600')}">
          ${done ? '✓' : idx + 1}
        </span>
        <div class="min-w-0">
          <div class="text-xs font-bold leading-snug">${l.title}</div>
          <div class="text-[11px] text-slate-400 mt-1">${l.duration || '30 phút'}</div>
        </div>
      </button>`;
  }).join('');
}

function toggleLessonComplete() {
  if (!activeLessonId) return;
  const map = getProgressMap();
  map[activeLessonId] = !map[activeLessonId];
  saveProgressMap(map);
  renderCoursePlayer();
  renderCourses();
  renderDashboard();
}

// ===== LỊCH HỌC TRỰC TUYẾN (LIVE) =====
function renderSchedule() {
  const allSch = getSchedule();
  if (typeof renderCategoryPills === 'function') renderCategoryPills('schedule-cat-filters', allSch, 'category');
  const list = allSch.filter(s => currentCatFilter === 'ALL' || s.category === currentCatFilter);
  const grid = document.getElementById('schedule-grid');
  if (!grid) return;

  grid.innerHTML = list.map(s => `
    <div class="card-hover bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between gap-4">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#1f6f54] border border-emerald-200/70">${s.category}</span>
          <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/70">${s.platform || 'Zoom'}</span>
        </div>
        <h3 class="font-bold text-[#0f2342] text-base leading-snug">${s.title}</h3>
        <div class="mt-3.5 space-y-1.5 text-xs text-slate-600">
          <div class="flex items-center gap-2"><span class="font-semibold text-[#0f2342]">Ngày học:</span> ${s.dayOfWeek}</div>
          <div class="flex items-center gap-2"><span class="font-semibold text-[#0f2342]">Khung giờ:</span> ${s.time}</div>
        </div>
        ${s.note ? `<p class="text-xs text-slate-500 mt-3 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">${s.note}</p>` : ''}
      </div>
      ${s.meetLink
        ? `<a href="${s.meetLink}" target="_blank" class="w-full text-center btn-primary py-2.5 rounded-xl text-sm font-semibold shadow-sm">Vào phòng học ${s.platform || ''} ↗</a>`
        : `<span class="text-center text-xs text-slate-400 py-2">Chưa có link phòng học</span>`}
    </div>
  `).join('') || '<div class="text-sm text-slate-500 col-span-full bg-white p-8 rounded-2xl border border-slate-200 text-center">Chưa có lịch học trực tuyến trong mục này.</div>';
}

// ===== ADMIN: QUẢN LÝ KHÓA HỌC, BÀI GIẢNG & LỊCH HỌC =====
function renderManageTeaching() {
  const courses = getCourses();
  const cBox = document.getElementById('manage-courses-list');
  const selCourse = document.getElementById('new-lesson-course');

  if (selCourse) {
    selCourse.innerHTML = courses.map(c => `<option value="${c.id}">${c.title} (${c.category})</option>`).join('');
  }

  if (cBox) {
    cBox.innerHTML = courses.map((c, ci) => `
      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-[#1f6f54] border border-emerald-200/70">${c.category}</span>
            <h4 class="font-bold text-[#0f2342] text-sm mt-1.5">${c.title}</h4>
          </div>
          <button type="button" onclick="deleteCourse(${ci})" class="text-xs text-red-600 hover:underline font-semibold">Xóa khóa học</button>
        </div>
        <div class="space-y-1.5 pl-3 border-l-2 border-emerald-200">
          ${(c.lessons || []).map((l, li) => `
            <div class="flex items-center justify-between gap-2 text-xs py-1">
              <span class="text-slate-700 font-medium">${li + 1}. ${l.title} <span class="text-slate-400">(${l.duration || '30p'})</span></span>
              <button type="button" onclick="deleteLesson(${ci}, ${li})" class="text-red-500 hover:underline shrink-0">Xóa</button>
            </div>
          `).join('') || '<div class="text-xs text-slate-400">Chưa có bài giảng</div>'}
        </div>
      </div>
    `).join('');
  }

  const schBox = document.getElementById('manage-schedule-list');
  if (schBox) {
    const schedule = getSchedule();
    schBox.innerHTML = schedule.map((s, idx) => `
      <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
        <div>
          <span class="font-bold text-[#1f6f54]">[${s.category}]</span>
          <strong class="text-[#0f2342]">${s.title}</strong>
          <span class="text-slate-500 ml-2">${s.dayOfWeek} · ${s.time} (${s.platform})</span>
        </div>
        <button type="button" onclick="deleteScheduleItem(${idx})" class="text-red-600 hover:underline font-semibold">Xóa</button>
      </div>
    `).join('') || '<p class="text-xs text-slate-400">Chưa có lịch học.</p>';
  }
}

function createCourse(ev) {
  ev.preventDefault();
  const list = getCourses();
  list.unshift({
    id: 'course-' + Date.now(),
    title: document.getElementById('new-course-title').value.trim(),
    category: document.getElementById('new-course-cat').value,
    teacher: 'Thầy Lê Văn Mạnh',
    level: document.getElementById('new-course-level').value.trim() || 'Trực tuyến',
    description: document.getElementById('new-course-desc').value.trim(),
    lessons: []
  });
  saveCourses(list);
  ev.target.reset();
  renderManageTeaching();
  renderCourses();
  renderDashboard();
  alert('Đã thêm khóa học mới!');
  return false;
}

function deleteCourse(idx) {
  if (!confirm('Thầy có chắc muốn xóa khóa học này không?')) return;
  const list = getCourses();
  list.splice(idx, 1);
  saveCourses(list);
  renderManageTeaching();
  renderCourses();
  renderDashboard();
}

function addLessonToCourse(ev) {
  ev.preventDefault();
  const courseId = document.getElementById('new-lesson-course').value;
  const list = getCourses();
  const course = list.find(c => c.id === courseId);
  if (!course) return false;
  course.lessons = course.lessons || [];
  course.lessons.push({
    id: 'l-' + Date.now(),
    title: document.getElementById('new-lesson-title').value.trim(),
    duration: document.getElementById('new-lesson-duration').value.trim() || '40 phút',
    videoUrl: document.getElementById('new-lesson-video').value.trim(),
    summary: document.getElementById('new-lesson-summary').value.trim(),
    docId: '',
    examId: ''
  });
  saveCourses(list);
  ev.target.reset();
  renderManageTeaching();
  renderCourses();
  renderDashboard();
  alert('Đã thêm bài giảng vào khóa học!');
  return false;
}

function deleteLesson(courseIdx, lessonIdx) {
  const list = getCourses();
  if (!list[courseIdx] || !list[courseIdx].lessons) return;
  list[courseIdx].lessons.splice(lessonIdx, 1);
  saveCourses(list);
  renderManageTeaching();
  renderCourses();
  renderDashboard();
}

function addScheduleItem(ev) {
  ev.preventDefault();
  const list = getSchedule();
  list.unshift({
    id: 'sch-' + Date.now(),
    title: document.getElementById('new-sch-title').value.trim(),
    category: document.getElementById('new-sch-cat').value,
    dayOfWeek: document.getElementById('new-sch-day').value.trim(),
    time: document.getElementById('new-sch-time').value.trim(),
    platform: document.getElementById('new-sch-platform').value,
    meetLink: document.getElementById('new-sch-link').value.trim(),
    note: document.getElementById('new-sch-note').value.trim()
  });
  saveSchedule(list);
  ev.target.reset();
  renderManageTeaching();
  renderSchedule();
  renderDashboard();
  alert('Đã thêm lịch học trực tuyến!');
  return false;
}

function deleteScheduleItem(idx) {
  const list = getSchedule();
  list.splice(idx, 1);
  saveSchedule(list);
  renderManageTeaching();
  renderSchedule();
  renderDashboard();
}

// ===== SAO LƯU & KHÔI PHỤC DỮ LIỆU JSON =====
function exportAllData() {
  const payload = {
    exportedAt: new Date().toISOString(),
    ttm_exams_v2: getExams(),
    ttm_docs: loadJson('ttm_docs', DEFAULT_DOCS),
    ttm_courses: getCourses(),
    ttm_schedule: getSchedule(),
    ttm_students: loadJson('ttm_students', []),
    ttm_scores: loadJson('ttm_scores', [])
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `toanthaymanh-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function importAllData(ev) {
  const file = ev.target.files && ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.ttm_exams_v2) saveJson('ttm_exams_v2', data.ttm_exams_v2);
      if (data.ttm_docs) saveJson('ttm_docs', data.ttm_docs);
      if (data.ttm_courses) saveJson('ttm_courses', data.ttm_courses);
      if (data.ttm_schedule) saveJson('ttm_schedule', data.ttm_schedule);
      if (data.ttm_students) saveJson('ttm_students', data.ttm_students);
      if (data.ttm_scores) saveJson('ttm_scores', data.ttm_scores);
      enterApp();
      alert('Khôi phục dữ liệu thành công!');
    } catch (e) {
      alert('File JSON không hợp lệ.');
    }
  };
  reader.readAsText(file);
  ev.target.value = '';
}
