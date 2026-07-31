const API = "https://script.google.com/macros/s/AKfycbwyACJMQRED2Q2hPpeXJXF5Rba7ZOMkQpkK9PQUNyhlwRw-3qaWdvNziY0HAn5wBwW-/exec";

document
    .getElementById("searchBtn")
    .addEventListener("click", searchStudent);

async function searchStudent() {

    const code = document
        .getElementById("studentCode")
        .value
        .trim();

    const result = document.getElementById("result");
    const loading = document.getElementById("loading");

    if (!code) {
        alert("يرجى إدخال كود الطالب");
        return;
    }

    loading.classList.remove("hidden");
    result.innerHTML = "";

    try {

        const response = await fetch(`${API}?code=${encodeURIComponent(code)}`);
        const data = await response.json();

        loading.classList.add("hidden");

        if (!data.success) {
            result.innerHTML = `
                <div style="color:red;font-weight:bold;text-align:center;margin-top:20px;">
                    ${data.message}
                </div>
            `;
            return;
        }

        const s = data.student;

        result.innerHTML = `
            <div style="
                margin-top:20px;
                border:1px solid #ddd;
                border-radius:15px;
                padding:20px;
                text-align:right;
                background:#fff;
                box-shadow:0 3px 10px rgba(0,0,0,.08);
            ">

                <h2 style="color:#009dc4;">${s.name}</h2>

                <hr>

                <p><b>🏫 الصف:</b> ${s.grade}</p>

                <p><b>👥 المجموعة:</b> ${s.group}</p>

                <p><b>✅ الحضور:</b> ${s.present}</p>

                <p><b>❌ الغياب:</b> ${s.absent}</p>

                <p><b>📝 آخر اختبار:</b> ${s.lastExam || "-"}</p>

                <p><b>📊 الدرجة:</b> ${s.lastDegree || "-"}</p>

                <p><b>📅 شهر السداد:</b> ${s.paymentMonth || "-"}</p>

                <p><b>💰 حالة المصروفات:</b> ${s.paymentStatus || "-"}</p>

            </div>
        `;

    } catch (err) {

        loading.classList.add("hidden");

        result.innerHTML = `
            <div style="color:red;font-weight:bold;text-align:center;margin-top:20px;">
                حدث خطأ أثناء الاتصال بالخادم.
            </div>
        `;

        console.error(err);
    }
}