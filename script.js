const sections = [
    { icon:"📢", title:"Announcement", desc:"Latest scholarship updates", file:"announcement.html", btn:"View Announcements" },
    { icon:"✓", title:"Eligibility Checker", desc:"Check eligibility before applying", file:"eligibility.html", btn:"Check Eligibility" },
    { icon:"🔗", title:"Bank Aadhaar Seeding", desc:"Check Aadhaar-bank link", file:"bank-aadhaar-seeding.html", btn:"Check Status" },
    { icon:"✏️", title:"Aadhaar Correction", desc:"Update Aadhaar details", file:"aadhaar.html", btn:"Correct Aadhaar" },
    { icon:"🏛️", title:"Apply via UMIS", desc:"College-based application", file:"apply-umis.html", btn:"Apply Now" },
    { icon:"❌", title:"Application Rejection", desc:"Know rejection reasons", file:"rejection.html", btn:"View Rejections" },
    { icon:"🔄", title:"Application Renewal", desc:"Renew scholarship", file:"renewal.html", btn:"Renew Application" },
    { icon:"🌐", title:"NSP Portal", desc:"National Scholarship Portal", file:"nsp.html", btn:"Go to NSP" }
];

const container = document.getElementById("cardsContainer");

sections.forEach(item => {
    const div = document.createElement("div");
    div.className = "section";
    div.innerHTML = `
        <div class="section-icon">${item.icon}</div>
        <h2>${item.title}</h2>
        <p>${item.desc}</p>
        <button class="login-btn" onclick="location.href='${item.file}'">${item.btn}</button>
    `;
    container.appendChild(div);
});
