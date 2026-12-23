
"use strict";

// เปลี่ยนหน้าเว็บไซต์
function showPage(pageId) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(page => {
    page.classList.remove("active");
  });

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.add("active");
  }

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageId
    );
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// กดเมนูเพื่อเปลี่ยนหน้า
document.querySelectorAll(".nav-btn").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

// ปุ่มค้นหางานจากหน้าแรก
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

// ข้อมูลข่าวสารตัวอย่าง
const newsData = [
  {
    title: "ประชาสัมพันธ์กิจกรรมภายในโรงเรียน",
    detail: "ติดตามข่าวสารและกิจกรรมต่าง ๆ ของโรงเรียนได้ที่ Student Connect"
  },
  {
    title: "เปิดรับสมัครนักเรียนเข้าร่วมกิจกรรม",
    detail: "นักเรียนที่สนใจสามารถติดตามรายละเอียดและกำหนดการได้"
  },
  {
    title: "ข่าวประชาสัมพันธ์สำหรับนักเรียน",
    detail: "ติดตามข้อมูลข่าวสารที่เป็นประโยชน์ผ่านเว็บไซต์ของเรา"
  }
];

// แสดงข่าวสาร
function renderNews() {
  const list = document.getElementById("newsList");

  list.innerHTML = newsData.map(news => `
    <div class="news-card">
      <h3>${news.title}</h3>
      <p>${news.detail}</p>
    </div>
  `).join("");
}

// ข้อมูลงานตัวอย่าง
const jobData = [
  {
    title: "พนักงานร้านกาแฟ",
    detail: "ชงเครื่องดื่มและบริการลูกค้า",
    salary: "วันละ 350 บาท",
    place: "ร้านกาแฟใกล้โรงเรียน"
  },
  {
    title: "พนักงานร้านอาหาร",
    detail: "ช่วยเสิร์ฟอาหารและดูแลความเรียบร้อย",
    salary: "วันละ 400 บาท",
    place: "ร้านอาหารในตัวเมือง"
  },
  {
    title: "พนักงานจัดเรียงสินค้า",
    detail: "จัดเรียงสินค้าและตรวจสอบสินค้า",
    salary: "วันละ 380 บาท",
    place: "ร้านค้าทั่วไป"
  }
];

// แสดงงานพาร์ทไทม์
function renderJobs() {
  const list = document.getElementById("jobList");
  const keyword = document.getElementById("searchJob").value
    .trim()
    .toLowerCase();

  const filteredJobs = jobData.filter(job =>
    job.title.toLowerCase().includes(keyword)
  );

  if (filteredJobs.length === 0) {
    list.innerHTML = "<p>ไม่พบงานที่ค้นหา</p>";
    return;
  }

  list.innerHTML = filteredJobs.map((job, index) => `
    <div class="job-card">
      <h3>${job.title}</h3>
      <p>รายละเอียด: ${job.detail}</p>
      <p>ค่าตอบแทน: ${job.salary}</p>
      <p>สถานที่: ${job.place}</p>
      <button type="button" data-job-index="${jobData.indexOf(job)}">
        สมัครงานนี้
      </button>
    </div>
  `).join("");

  list.querySelectorAll("[data-job-index]").forEach(button => {
    button.addEventListener("click", () => {
      const job = jobData[Number(button.dataset.jobIndex)];

      document.getElementById("position").value = job.title;
      showPage("apply");
    });
  });
}

// ค้นหางาน
document.getElementById("searchJob").addEventListener("input", renderJobs);

// โหลดข้อมูลผู้สมัครที่เคยบันทึกไว้
let applicants = [];

try {
  applicants = JSON.parse(
    localStorage.getItem("studentConnectApplicants")
  ) || [];
} catch (error) {
  applicants = [];
}

// บันทึกข้อมูลผู้สมัคร
function saveApplicants() {
  try {
    localStorage.setItem(
      "studentConnectApplicants",
      JSON.stringify(applicants)
    );
    return true;
  } catch (error) {
    alert("ไม่สามารถบันทึกข้อมูลได้");
    return false;
  }
}

// ป้องกันข้อความที่ผู้ใช้กรอก
function safeText(value) {
  const element = document.createElement("span");
  element.textContent = String(value ?? "");
  return element.innerHTML;
}

// ส่งใบสมัคร
document.getElementById("applyForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const position = document.getElementById("position").value.trim();
  const resumeFile = document.getElementById("resume").files[0];

  const applicant = {
    id: Date.now(),
    fullname: fullname,
    phone: phone,
    position: position,
    resume: resumeFile ? resumeFile.name : "ไม่ได้แนบไฟล์",
    status: "รอพิจารณา"
  };

  applicants.push(applicant);

  if (!saveApplicants()) {
    applicants.pop();
    return;
  }

  renderApplicants();

  document.getElementById("applyMessage").textContent =
    "ส่งใบสมัครเรียบร้อยแล้ว!";

  this.reset();
});

// แสดงรายชื่อผู้สมัคร
function renderApplicants() {
  const list = document.getElementById("applicantList");

  if (applicants.length === 0) {
    list.innerHTML = "<p>ยังไม่มีผู้สมัครงาน</p>";
    return;
  }

  list.innerHTML = applicants.map(applicant => `
    <div class="applicant-card">
      <h3>${safeText(applicant.fullname)}</h3>
      <p>เบอร์โทร: ${safeText(applicant.phone)}</p>
      <p>ตำแหน่ง: ${safeText(applicant.position)}</p>
      <p>Resume: ${safeText(applicant.resume)}</p>
      <p>สถานะ: <strong>${safeText(applicant.status)}</strong></p>
      <button
        type="button"
        data-select-id="${applicant.id}"
        ${applicant.status === "ได้รับการเลือก" ? "disabled" : ""}
      >
        ${applicant.status === "ได้รับการเลือก" ? "เลือกแล้ว" : "เลือกผู้สมัคร"}
      </button>
    </div>
  `).join("");

  list.querySelectorAll("[data-select-id]").forEach(button => {
    button.addEventListener("click", () => {
      chooseApplicant(Number(button.dataset.selectId));
    });
  });
}

// ผู้ประกอบการเลือกผู้สมัคร
function chooseApplicant(id) {
  const applicant = applicants.find(item => item.id === id);

  if (!applicant) return;

  applicant.status = "ได้รับการเลือก";

  if (saveApplicants()) {
    renderApplicants();
    alert("เลือกผู้สมัครเรียบร้อยแล้ว");
  }
}

// เริ่มต้นเว็บไซต์
renderNews();
renderJobs();
renderApplicants();
showPage("home");

