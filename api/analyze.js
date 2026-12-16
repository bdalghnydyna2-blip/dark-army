<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
  <title>محلل لغة الجسد الذكي</title>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0f172a;
      --surface: #1e293b;
      --surface-2: #334155;
      --primary: #38bdf8;
      --primary-dark: #0284c7;
      --text: #f8fafc;
      --muted: #94a3b8;
      --user-bubble: #0369a1;
      --bot-bubble: #1e293b;
      --danger: #ef4444;
      --border: rgba(148, 163, 184, 0.2);
    }

    * {
      box-sizing: border-box;
      font-family: 'Tajawal', sans-serif;
    }

    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      display: flex;
      flex-direction: column;
      height: 100dvh;
      overflow: hidden;
    }

    /* رأس الصفحة */
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }

    .header-title {
      font-size: 18px;
      font-weight: 800;
      color: var(--primary);
      margin: 0;
    }

    .header-sub {
      font-size: 13px;
      color: var(--muted);
    }

    .reset-btn {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--muted);
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 14px;
      cursor: pointer;
    }

    .reset-btn:hover {
      border-color: var(--primary);
      color: var(--text);
    }

    /* منطقة عرض الصورة الحالية أعلى الشات */
    .image-bar {
      background: rgba(30, 41, 59, 0.85);
      border-bottom: 1px solid var(--border);
      padding: 8px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-shrink: 0;
    }

    .image-bar.hidden {
      display: none;
    }

    .preview-info {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .preview-thumb {
      width: 46px;
      height: 46px;
      object-fit: cover;
      border-radius: 8px;
      border: 1px solid var(--primary);
    }

    .change-img-btn {
      background: var(--surface-2);
      border: none;
      color: var(--text);
      padding: 6px 10px;
      border-radius: 8px;
      font-size: 13px;
      cursor: pointer;
    }

    /* منطقة الرسائل */
    .chat-container {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .welcome-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 18px;
      text-align: center;
      margin: auto;
      max-width: 440px;
    }

    .welcome-card h2 {
      margin: 0 0 8px;
      font-size: 19px;
      color: var(--primary);
    }

    .welcome-card p {
      margin: 0 0 14px;
      color: var(--muted);
      font-size: 15px;
      line-height: 1.6;
    }

    .big-upload-btn {
      background: var(--primary-dark);
      color: #fff;
      border: none;
      padding: 12px 20px;
      border-radius: 10px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      width: 100%;
    }

    .bubble {
      max-width: 85%;
      padding: 12px 14px;
      border-radius: 14px;
      font-size: 15.5px;
      line-height: 1.65;
      white-space: pre-wrap;
      word-wrap: break-word;
    }

    .bubble.user {
      align-self: flex-start;
      background: var(--user-bubble);
      color: #fff;
      border-bottom-right-radius: 4px;
    }

    .bubble.bot {
      align-self: flex-end;
      background: var(--bot-bubble);
      border: 1px solid var(--border);
      color: var(--text);
      border-bottom-left-radius: 4px;
    }

    .bubble.error {
      align-self: center;
      background: rgba(239, 68, 68, 0.15);
      border: 1px solid var(--danger);
      color: #fca5a5;
      text-align: center;
      max-width: 95%;
    }

    .bubble img.msg-photo {
      display: block;
      max-width: 220px;
      max-height: 220px;
      border-radius: 10px;
      margin-bottom: 8px;
    }

    .suggestions {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding: 6px 16px;
      flex-shrink: 0;
    }

    .suggestions.hidden {
      display: none;
    }

    .chip {
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--primary);
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 13.5px;
      white-space: nowrap;
      cursor: pointer;
    }

    /* شريط الإدخال السفلي */
    .input-bar {
      background: var(--surface);
      border-top: 1px solid var(--border);
      padding: 10px 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .icon-btn {
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--primary);
      width: 44px;
      height: 44px;
      border-radius: 10px;
      font-size: 20px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .text-input {
      flex: 1;
      background: var(--bg);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 11px 14px;
      border-radius: 10px;
      font-size: 15.5px;
      outline: none;
    }

    .text-input:focus {
      border-color: var(--primary);
    }

    .send-btn {
      background: var(--primary-dark);
      border: none;
      color: #fff;
      padding: 0 16px;
      height: 44px;
      border-radius: 10px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      flex-shrink: 0;
    }

    .send-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  </style>
</head>
<body>
  <header>
    <div>
      <h1 class="header-title">محلل لغة الجسد</h1>
      <div class="header-sub">ارفع صورة شخص واسأل عن لغة جسده</div>
    </div>
    <button id="newChatBtn" class="reset-btn" type="button">صورة جديدة</button>
  </header>

  <div id="activeImageBar" class="image-bar hidden">
    <div class="preview-info">
      <img id="previewThumb" class="preview-thumb" src="" alt="الصورة المرفوعة" />
      <div>
        <div style="font-size:14px; font-weight:700;">الصورة جاهزة للتحليل</div>
        <div id="imageSizeLabel" style="font-size:12px; color:var(--muted);"></div>
      </div>
    </div>
    <button id="changeImgBtn" class="change-img-btn" type="button">تغيير الصورة</button>
  </div>

  <main id="chatContainer" class="chat-container">
    <div id="welcomeCard" class="welcome-card">
      <h2>تحليل لغة الجسد بالذكاء الاصطناعي</h2>
      <p>
        اختر صورة واضحة لشخص، ثم اكتب سؤالك مثل: "إيه لغة جسده؟" أو "هل وقفته بتدل على التوتر؟".
        <br><small style="color:#64748b;">لا يتم تخزين صورك على السيرفر بعد التحليل.</small>
      </p>
      <button id="welcomeUploadBtn" class="big-upload-btn" type="button">اختيار صورة من الجهاز</button>
    </div>
  </main>

  <div id="quickSuggestions" class="suggestions hidden">
    <button type="button" class="chip" data-q="إيه لغة جسده في الصورة؟">إيه لغة جسده؟</button>
    <button type="button" class="chip" data-q="ماذا تعني وضعية اليدين والكتفين هنا؟">وضعية اليدين والكتفين</button>
    <button type="button" class="chip" data-q="هل يبدو مرتاحاً أم متوتراً حسب زاوية وقفته؟">مرتاح أم متوتر؟</button>
  </div>

  <div class="input-bar">
    <input id="fileInput" type="file" accept="image/jpeg,image/png,image/webp" hidden />
    <button id="attachBtn" class="icon-btn" type="button" title="رفع صورة">📷</button>
    <input id="questionInput" class="text-input" type="text" placeholder="اكتب سؤالك عن الصورة هنا..." />
    <button id="sendBtn" class="send-btn" type="button">إرسال</button>
  </div>

  <script>
    const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 ميجابايت

    let currentImageBase64 = "";
    let currentMediaType = "";
    let currentPreviewUrl = "";
    let imageSentInChat = false;
    let conversationHistory = [];
    let isSending = false;

    const fileInput = document.getElementById("fileInput");
    const chatContainer = document.getElementById("chatContainer");
    const welcomeCard = document.getElementById("welcomeCard");
    const activeImageBar = document.getElementById("activeImageBar");
    const previewThumb = document.getElementById("previewThumb");
    const imageSizeLabel = document.getElementById("imageSizeLabel");
    const quickSuggestions = document.getElementById("quickSuggestions");
    const questionInput = document.getElementById("questionInput");
    const sendBtn = document.getElementById("sendBtn");

    function triggerFilePick() {
      fileInput.click();
    }

    document.getElementById("welcomeUploadBtn").addEventListener("click", triggerFilePick);
    document.getElementById("attachBtn").addEventListener("click", triggerFilePick);
    document.getElementById("changeImgBtn").addEventListener("click", triggerFilePick);

    document.getElementById("newChatBtn").addEventListener("click", () => {
      currentImageBase64 = "";
      currentMediaType = "";
      currentPreviewUrl = "";
      imageSentInChat = false;
      conversationHistory = [];
      fileInput.value = "";
      activeImageBar.classList.add("hidden");
      quickSuggestions.classList.add("hidden");
      chatContainer.innerHTML = "";
      chatContainer.appendChild(welcomeCard);
      welcomeCard.classList.remove("hidden");
    });

    // ضغط الصورة تلقائياً إذا كانت كبيرة على الموبايل لتسريع الرفع والالتزام بالحد الأقصى
    function compressAndEncodeImage(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            const maxDim = 1280;
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
              if (w > h) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
              } else {
                w = Math.round((w * maxDim) / h);
                h = maxDim;
              }
            }

            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, w, h);

            const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
            const base64 = dataUrl.split(",")[1];
            const byteLen = Math.ceil((base64.length * 3) / 4);

            if (byteLen > MAX_FILE_BYTES) {
              reject(new Error("حجم الصورة يتجاوز الحد الأقصى (4 ميجابايت). اختر صورة أصغر."));
              return;
            }

            resolve({
              base64,
              mediaType: "image/jpeg",
              previewUrl: dataUrl,
              sizeKB: Math.round(byteLen / 1024)
            });
          };
          img.onerror = () => reject(new Error("تعذر قراءة ملف الصورة."));
          img.src = e.target.result;
        };
        reader.onerror = () => reject(new Error("حدث خطأ أثناء فتح الصورة."));
        reader.readAsDataURL(file);
      });
    }

    fileInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      try {
        const processed = await compressAndEncodeImage(file);
        currentImageBase64 = processed.base64;
        currentMediaType = processed.mediaType;
        currentPreviewUrl = processed.previewUrl;
        imageSentInChat = false;
        conversationHistory = [];

        previewThumb.src = currentPreviewUrl;
        imageSizeLabel.textContent = `الحجم بعد التحسين: ${processed.sizeKB} كيلوبايت`;
        activeImageBar.classList.remove("hidden");
        quickSuggestions.classList.remove("hidden");
        welcomeCard.classList.add("hidden");

        chatContainer.innerHTML = "";
        addBubble("bot", "تم تجهيز الصورة. اكتب سؤالك عنها في الأسفل أو اختر سؤالاً جاهزاً.");
        questionInput.focus();
      } catch (err) {
        addBubble("error", err.message);
      }
    });

    function addBubble(type, text, imgUrl = "") {
      const div = document.createElement("div");
      div.className = `bubble ${type}`;
      if (imgUrl) {
        const img = document.createElement("img");
        img.src = imgUrl;
        img.className = "msg-photo";
        div.appendChild(img);
      }
      const span = document.createElement("span");
      span.textContent = text;
      div.appendChild(span);
      chatContainer.appendChild(div);
      chatContainer.scrollTop = chatContainer.scrollHeight;
      return div;
    }

    async function sendQuestion(customText) {
      if (isSending) return;
      const question = (customText !== undefined ? customText : questionInput.value).trim();

      if (!currentImageBase64) {
        addBubble("error", "من فضلك ارفع صورة شخص أولاً بالضغط على زر الكاميرا 📷.");
        return;
      }

      if (!question) return;

      isSending = true;
      sendBtn.disabled = true;
      questionInput.value = "";

      const showPhotoInBubble = !imageSentInChat ? currentPreviewUrl : "";
      imageSentInChat = true;

      addBubble("user", question, showPhotoInBubble);
      conversationHistory.push({ role: "user", content: question });

      const loadingBubble = addBubble("bot", "جاري تحليل لغة الجسد...");

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            imageBase64: currentImageBase64,
            mediaType: currentMediaType,
            messages: conversationHistory
          })
        });

        const data = await res.json();
        loadingBubble.remove();

        if (!res.ok) {
          conversationHistory.pop();
          addBubble("error", data.error || "حدث خطأ أثناء الاتصال بالسيرفر.");
        } else {
          conversationHistory.push({ role: "assistant", content: data.reply });
          addBubble("bot", data.reply);
        }
      } catch (err) {
        loadingBubble.remove();
        conversationHistory.pop();
        addBubble("error", "تعذر الاتصال بالسيرفر. تأكد من الإنترنت وحاول مرة أخرى.");
      } finally {
        isSending = false;
        sendBtn.disabled = false;
      }
    }

    sendBtn.addEventListener("click", () => sendQuestion());
    questionInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendQuestion();
      }
    });

    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => sendQuestion(chip.dataset.q));
    });
  </script>
</body>
</html>
