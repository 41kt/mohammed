// 1. تسجيل الحضور (محاكاة البصمة)
document.getElementById('checkIn').addEventListener('click', () => {
  const time = new Date().toLocaleTimeString();
  const date = new Date().toLocaleDateString();
  saveRecord(date, time, 'checkIn');
  alert(`تم تسجيل الدخول الساعة ${time}`);
});

// 2. تسجيل الانصراف
document.getElementById('checkOut').addEventListener('click', () => {
  const time = new Date().toLocaleTimeString();
  const date = new Date().toLocaleDateString();
  saveRecord(date, time, 'checkOut');
  alert(`تم تسجيل الخروج الساعة ${time}`);
});

// 3. حفظ البيانات في localStorage
function saveRecord(date, time, type) {
  let records = JSON.parse(localStorage.getItem('attendance')) || [];
  const todayRecord = records.find(record => record.date === date) || { date };
  
  todayRecord[type] = time;
  records = records.filter(record => record.date !== date).concat(todayRecord);
  localStorage.setItem('attendance', JSON.stringify(records));
  updateTable();
}

// 4. تحديث الجدول
function updateTable() {
  const records = JSON.parse(localStorage.getItem('attendance')) || [];
  const tableBody = document.querySelector('#recordsTable tbody');
  tableBody.innerHTML = records.map(record => `
    <tr>
      <td>${record.date}</td>
      <td>${record.checkIn || '-'}</td>
      <td>${record.checkOut || '-'}</td>
    </tr>
  `).join('');
}

// 5. إرسال التقرير (محاكاة)
document.getElementById('sendReport').addEventListener('click', () => {
  const records = JSON.parse(localStorage.getItem('attendance')) || [];
  const report = records.map(record => 
    `Date: ${record.date}, Check-In: ${record.checkIn || 'N/A'}, Check-Out: ${record.checkOut || 'N/A'}`
  ).join('\n');
  
  alert("تم إرسال التقرير (محاكاة):\n" + report);
  // في الواقع: استخدم EmailJS لإرسال البريد
});

// تحديث الجدول عند التحميل
updateTable();
// أضف هذا في نهاية الملف
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}