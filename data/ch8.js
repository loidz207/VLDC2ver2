window.VLDC2_CHAPTERS = window.VLDC2_CHAPTERS || [];
window.VLDC2_CHAPTERS.push({
  "id": "ch8",
  "order": 8,
  "chapterLabel": "Chương 7 & Sóng ĐT",
  "title": "Maxwell, Dao động & Sóng điện từ",
  "subtitle": "Mục 7.1–7.2 & Dao động–Sóng điện từ PH1120 | Halliday Ch. 31–33 & Griffiths Ch. 8",
  "sourceFile": "PH1120_CK_CD_Maxwell_SongDienTu_HS.pdf",
  "constants": "Cho biết: $\\pi = 3{,}14$; $g = 9{,}81\\text{ m/s}^2$; $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$; $\\mu_0 = 4\\pi\\cdot 10^{-7}\\text{ H/m}$; $e = 1{,}60\\cdot 10^{-19}\\text{ C}$; $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$; $c = 3{,}00\\cdot 10^8\\text{ m/s}$.",
  "overview": "Phần Trường điện từ Maxwell, Dao động điện từ và Sóng điện từ khép lại toàn bộ học phần PH1120, thống nhất điện trường và từ trường thành một thực thể duy nhất thông qua bốn phương trình Maxwell, đồng thời liên kết trực tiếp dao động mạch $LC/RLC$, truyền năng lượng qua vectơ Poynting và áp suất bức xạ điện từ.",
  "part1": {
    "title": "PHẦN I. HỆ THỐNG KIẾN THỨC TRỌNG TÂM & LÝ THUYẾT CHUẨN THI CK (Maxwell, Dao động LC/RLC & Sóng điện từ)",
    "sec1_1": {
      "id": "p1_1",
      "title": "1.1. Sơ đồ hệ thống kiến thức & Bảng công thức cốt lõi",
      "mindmap": {
        "rootTitle": "TRƯỜNG ĐIỆN TỪ MAXWELL, DAO ĐỘNG & SÓNG ĐIỆN TỪ (PH1120)",
        "rootSub": "Điện–từ trường biến thiên liên kết $\\longrightarrow$ Truyền sóng điện từ với vận tốc $v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$",
        "branches": [
          {
            "title": "1. Dòng điện dịch & Hệ Maxwell",
            "bullets": [
              "$\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t}$; $I_d = \\varepsilon\\varepsilon_0 \\dfrac{\\mathrm{d}\\Phi_E}{\\mathrm{d}t}$",
              "$\\oint \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = I_{\\text{dẫn}} + I_d$",
              "Hệ 4 phương trình tích phân"
            ]
          },
          {
            "title": "2. Năng lượng & Sóng điện từ",
            "bullets": [
              "$w = w_e + w_m$; $\\vec{S} = \\vec{E}\\times\\vec{H}$",
              "$\\vec{E} \\perp \\vec{B} \\perp \\vec{v}$; $\\sqrt{\\varepsilon}E = \\sqrt{\\mu}cB$",
              "$I = \\langle S\\rangle$; $F = (1+\\rho_r)\\dfrac{P}{c}$"
            ]
          },
          {
            "title": "3. Dao động điện từ $LC$ & $RLC$",
            "bullets": [
              "$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$; $T_0 = 2\\pi\\sqrt{LC}$",
              "$\\beta = \\dfrac{R}{2L}$; $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$",
              "$\\delta = \\beta T$; $Q = \\dfrac{\\pi}{\\delta} \\approx \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}$"
            ]
          }
        ]
      },
      "formulaGroups": [
        {
          "groupTitle": "Bảng công thức nhóm A: Hệ Maxwell, Dòng điện dịch & Năng lượng trường điện từ (1–5)",
          "rows": [
            {
              "num": "1",
              "name": "Dòng điện dịch",
              "formula": "$\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t}$; $I_d = \\varepsilon\\varepsilon_0 \\dfrac{\\mathrm{d}\\Phi_E}{\\mathrm{d}t}$",
              "note": "Tồn tại cả trong chân không; bảo toàn tính liên tục dòng trong tụ nạp/phóng ($I_d = I_{\\text{dẫn}}$)."
            },
            {
              "num": "2",
              "name": "Định lý Maxwell–Ampère",
              "formula": "$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = I_{\\text{dẫn}} + \\iint_{(S)} \\dfrac{\\partial\\vec{D}}{\\partial t}\\cdot\\mathrm{d}\\vec{S}$",
              "note": "Tụ bản tròn bán kính $R$: $B(r) = \\dfrac{\\mu_0 I r}{2\\pi R^2}$ ($r \\le R$); $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$ ($r > R$)."
            },
            {
              "num": "3",
              "name": "Hệ 4 PT Maxwell tích phân",
              "formula": "(1) Gauss $\\vec{D}$; (2) Thông lượng $\\vec{B} = 0$;\n(3) Faraday $\\vec{E}$; (4) Ampère $\\vec{H}$",
              "note": "Kết nối trực tiếp Luận điểm I (Mục 7.1) và Luận điểm II (Mục 7.2) trong chương trình PH1120."
            },
            {
              "num": "4",
              "name": "Mật độ năng lượng điện từ",
              "formula": "$w = w_e + w_m = \\dfrac{1}{2}\\vec{E}\\cdot\\vec{D} + \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H}$",
              "note": "Trong môi trường đẳng hướng: $w = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 + \\dfrac{B^2}{2\\mu\\mu_0}$."
            },
            {
              "num": "5",
              "name": "Vectơ Poynting & Cường độ sóng",
              "formula": "$\\vec{S} = \\vec{E}\\times\\vec{H}$; $I = \\langle S\\rangle = \\dfrac{E_0 B_0}{2\\mu\\mu_0}$",
              "note": "Chiều $\\vec{S}$ chỉ hướng truyền năng lượng ($\\text{W/m}^2$); với sóng chân không $I = \\dfrac{1}{2}\\varepsilon_0 c E_0^2 = \\dfrac{E_0^2}{2\\mu_0 c}$."
            }
          ]
        },
        {
          "groupTitle": "Bảng công thức nhóm B: Dao động điện từ LC/RLC, Sóng điện từ & Áp suất bức xạ (6–10)",
          "rows": [
            {
              "num": "6",
              "name": "Dao động điều hòa $LC$",
              "formula": "$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$; $T_0 = 2\\pi\\sqrt{LC}$; $I_0 = \\omega_0 Q_0$",
              "note": "Bảo toàn năng lượng: $W = \\dfrac{Q_0^2}{2C} = \\dfrac{1}{2}LI_0^2 = \\dfrac{q^2}{2C} + \\dfrac{1}{2}Li^2$."
            },
            {
              "num": "7",
              "name": "Dao động tắt dần $RLC$",
              "formula": "$\\beta = \\dfrac{R}{2L}$; $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$; $\\delta = \\beta T$",
              "note": "Tắt dần khi $\\beta < \\omega_0$ ($R < 2\\sqrt{L/C}$); phẩm chất $Q = \\dfrac{\\pi}{\\delta} \\approx \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}$ (tắt yếu)."
            },
            {
              "num": "8",
              "name": "PT sóng & Vận tốc pha",
              "formula": "$\\nabla^2\\vec{E} = \\varepsilon\\varepsilon_0\\mu\\mu_0 \\dfrac{\\partial^2\\vec{E}}{\\partial t^2}$; $v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$",
              "note": "Chiết suất môi trường $n = \\sqrt{\\varepsilon\\mu}$; trong chân không $c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3{,}00\\cdot 10^8\\text{ m/s}$."
            },
            {
              "num": "9",
              "name": "Sóng phẳng đơn sắc",
              "formula": "$\\vec{E} \\perp \\vec{B} \\perp \\vec{v}$ (tam diện thuận)\n$\\sqrt{\\varepsilon}E = \\sqrt{\\mu}cB$",
              "note": "$\\vec{E}, \\vec{B}$ luôn đồng pha và $\\langle w_e\\rangle = \\langle w_m\\rangle$. Trong chân không: $E = cB$."
            },
            {
              "num": "10",
              "name": "Áp suất & Lực bức xạ",
              "formula": "$p = (1 + \\rho_r)\\dfrac{I}{c}$; $F = (1 + \\rho_r)\\dfrac{P}{c}$",
              "note": "Chiếu vuông góc: hấp thụ toàn phần ($\\rho_r = 0 \\Rightarrow p = I/c$), phản xạ toàn phần ($\\rho_r = 1 \\Rightarrow p = 2I/c$)."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "ch8_p1_1_q1",
          "num": 1,
          "source": "Công thức 1 – Dòng điện dịch",
          "level": "M1",
          "passageId": null,
          "question": "Trong một tụ điện phẳng chứa điện môi đồng chất có hằng số điện môi $\\varepsilon$ đang được nạp điện bởi dòng dẫn $I_{\\text{dẫn}}$, biểu thức chuẩn của vectơ mật độ dòng điện dịch $\\vec{j}_d$ và cường độ dòng điện dịch $I_d$ là",
          "figure": null,
          "options": [
            "$\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t}$ và $I_d = \\varepsilon\\varepsilon_0\\dfrac{\\mathrm{d}\\Phi_E}{\\mathrm{d}t} = I_{\\text{dẫn}}$.",
            "$\\vec{j}_d = \\varepsilon_0\\dfrac{\\partial\\vec{D}}{\\partial t}$ và $I_d = \\dfrac{1}{\\varepsilon}\\dfrac{\\mathrm{d}\\Phi_E}{\\mathrm{d}t}$.",
            "$\\vec{j}_d = \\dfrac{\\partial\\vec{B}}{\\partial t}$ và $I_d = \\mu\\mu_0\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$.",
            "$\\vec{j}_d = \\sigma\\vec{E}$ và $I_d = 0$ nếu tụ đặt trong chân không."
          ],
          "answer": 0,
          "explanation": "Theo công thức (1), mật độ dòng điện dịch là $\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon\\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t}$, từ đó cường độ dòng điện dịch qua tiết diện tụ là $I_d = \\varepsilon\\varepsilon_0\\dfrac{\\mathrm{d}\\Phi_E}{\\mathrm{d}t}$. Dòng điện dịch tồn tại cả trong chân không ($\\varepsilon = 1$) và luôn bảo toàn tính liên tục dòng điện: $I_d = I_{\\text{dẫn}}$."
        },
        {
          "id": "ch8_p1_1_q2",
          "num": 2,
          "source": "Công thức 2 – Định lý Maxwell–Ampère",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng gồm hai bản tròn đồng trục bán kính $R = 10{,}0\\text{ cm}$ đặt trong không khí, đang được nạp bằng dòng không đổi $I = 5{,}00\\text{ A}$. Độ lớn cảm ứng từ $B$ tại điểm nằm trong khe tụ cách trục $r_1 = R/2 = 5{,}0\\text{ cm}$ và tại mép tụ $r_2 = R = 10{,}0\\text{ cm}$ lần lượt bằng",
          "figure": null,
          "options": [
            "$10{,}0\\ \\mu\\text{T}$ và $5{,}00\\ \\mu\\text{T}$.",
            "$20{,}0\\ \\mu\\text{T}$ và $10{,}0\\ \\mu\\text{T}$.",
            "$0\\ \\mu\\text{T}$ và $10{,}0\\ \\mu\\text{T}$.",
            "$5{,}00\\ \\mu\\text{T}$ và $10{,}0\\ \\mu\\text{T}$."
          ],
          "answer": 3,
          "explanation": "Áp dụng định lý Maxwell–Ampère cho tụ bản tròn bán kính $R$ với $r \\le R$: $B(r) = \\dfrac{\\mu_0 I r}{2\\pi R^2}$.\n- Tại mép tụ $r_2 = R = 0{,}10\\text{ m}$: $B(R) = \\dfrac{\\mu_0 I}{2\\pi R} = \\dfrac{2\\cdot 10^{-7} \\cdot 5{,}00}{0{,}10} = 10{,}0\\ \\mu\\text{T}$.\n- Tại $r_1 = R/2$: vì $B(r)$ tỉ lệ thuận với $r$ bên trong khe tụ nên $B(R/2) = \\dfrac{1}{2}B(R) = 5{,}00\\ \\mu\\text{T}$."
        },
        {
          "id": "ch8_p1_1_q3",
          "num": 3,
          "source": "Công thức 3 – Hệ 4 PT Maxwell",
          "level": "M1",
          "passageId": null,
          "question": "Trong hệ bốn phương trình Maxwell dạng tích phân, hai phương trình nào tương ứng trực tiếp với **Luận điểm I (Maxwell–Faraday)** và **Luận điểm II (Maxwell–Ampère)** trong chương trình PH1120?",
          "figure": null,
          "options": [
            "Gauss cho $\\vec{D}$ và Thông lượng từ $\\vec{B} = 0$.",
            "Faraday cho lưu số $\\vec{E}$ và Ampère tổng quát cho lưu số $\\vec{H}$.",
            "Gauss cho $\\vec{D}$ và Faraday cho lưu số $\\vec{E}$.",
            "Thông lượng từ $\\vec{B} = 0$ và Ampère tổng quát cho lưu số $\\vec{H}$."
          ],
          "answer": 1,
          "explanation": "Hệ 4 PT Maxwell gồm: (1) Gauss $\\vec{D}$; (2) Thông lượng $\\vec{B} = 0$; (3) Maxwell–Faraday $\\oint_{(C)}\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$ (Luận điểm I: từ trường biến thiên sinh điện trường xoáy); (4) Maxwell–Ampère $\\oint_{(C)}\\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = I_{\\text{dẫn}} + I_d$ (Luận điểm II: điện trường biến thiên sinh từ trường xoáy)."
        },
        {
          "id": "ch8_p1_1_q4",
          "num": 4,
          "source": "Công thức 4 – Mật độ năng lượng điện từ",
          "level": "M2",
          "passageId": null,
          "question": "Tại một điểm trong chân không có điện trường $E = 300\\text{ V/m}$ và từ trường $B = 1{,}00\\ \\mu\\text{T}$. Mật độ năng lượng điện từ toàn phần $w = w_e + w_m$ tại điểm đó xấp xỉ bằng",
          "figure": null,
          "options": [
            "$399\\text{ nJ/m}^3$.",
            "$199\\text{ nJ/m}^3$.",
            "$797\\text{ nJ/m}^3$.",
            "$1{,}59\\ \\mu\\text{J/m}^3$."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức mật độ năng lượng trong chân không ($\\varepsilon = \\mu = 1$):\n- Mật độ năng lượng điện trường: $w_e = \\dfrac{1}{2}\\varepsilon_0 E^2 = \\dfrac{1}{2}(8{,}86\\cdot 10^{-12})(300)^2 = 398{,}7\\text{ nJ/m}^3$.\n- Mật độ năng lượng từ trường: $w_m = \\dfrac{B^2}{2\\mu_0} = \\dfrac{(1{,}00\\cdot 10^{-6})^2}{2\\cdot 4\\cdot 3{,}14\\cdot 10^{-7}} \\approx 398{,}1\\text{ nJ/m}^3$.\n- Mật độ năng lượng toàn phần: $w = w_e + w_m \\approx 797\\text{ nJ/m}^3$."
        },
        {
          "id": "ch8_p1_1_q5",
          "num": 5,
          "source": "Công thức 5 – Vectơ Poynting & Cường độ sóng",
          "level": "M1",
          "passageId": null,
          "question": "Vectơ Poynting $\\vec{S} = \\vec{E}\\times\\vec{H}$ có đơn vị SI và biểu thức cường độ trung bình $I = \\langle S\\rangle$ của sóng điện từ phẳng đơn sắc trong chân không lần lượt là",
          "figure": null,
          "options": [
            "$\\text{J/m}^3$ và $I = \\varepsilon_0 c E_0^2$.",
            "$\\text{W/m}^2$ và $I = \\dfrac{E_0 B_0}{\\mu_0}$.",
            "$\\text{W/m}^2$ và $I = \\dfrac{E_0 B_0}{2\\mu_0} = \\dfrac{1}{2}\\varepsilon_0 c E_0^2 = \\dfrac{E_0^2}{2\\mu_0 c}$.",
            "$\\text{N/m}^2$ và $I = \\dfrac{E_0^2}{\\mu_0 c}$."
          ],
          "answer": 2,
          "explanation": "Đơn vị của $\\vec{S} = \\vec{E}\\times\\vec{H}$ là $(\\text{V/m})\\cdot(\\text{A/m}) = \\text{W/m}^2$ (công suất truyền qua một đơn vị diện tích vuông góc). Với sóng phẳng đơn sắc trong chân không, trung bình của $\\cos^2(\\omega t - kx)$ bằng $1/2$ nên $I = \\langle S\\rangle = \\dfrac{E_0 B_0}{2\\mu_0} = \\dfrac{1}{2}\\varepsilon_0 c E_0^2 = \\dfrac{E_0^2}{2\\mu_0 c}$."
        },
        {
          "id": "ch8_p1_1_q6",
          "num": 6,
          "source": "Công thức 6 – Dao động điều hòa LC",
          "level": "M2",
          "passageId": null,
          "question": "Một mạch dao động $LC$ lý tưởng có $L = 25{,}0\\text{ mH}$, $C = 10{,}0\\ \\mu\\text{F}$ và điện tích cực đại trên bản tụ $Q_0 = 50{,}0\\ \\mu\\text{C}$. Tần số góc riêng $\\omega_0$, cường độ dòng điện cực đại $I_0$ và năng lượng toàn phần $W$ của mạch lần lượt bằng",
          "figure": null,
          "options": [
            "$\\omega_0 = 1000\\text{ rad/s}$, $I_0 = 50{,}0\\text{ mA}$ và $W = 62{,}5\\ \\mu\\text{J}$.",
            "$\\omega_0 = 2000\\text{ rad/s}$, $I_0 = 50{,}0\\text{ mA}$ và $W = 250\\ \\mu\\text{J}$.",
            "$\\omega_0 = 4000\\text{ rad/s}$, $I_0 = 200\\text{ mA}$ và $W = 125\\ \\mu\\text{J}$.",
            "$\\omega_0 = 2000\\text{ rad/s}$, $I_0 = 100\\text{ mA}$ và $W = 125\\ \\mu\\text{J}$."
          ],
          "answer": 3,
          "explanation": "Áp dụng nhóm công thức (6):\n- $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{25{,}0\\cdot 10^{-3}\\cdot 10{,}0\\cdot 10^{-6}}} = \\dfrac{1}{5{,}00\\cdot 10^{-4}} = 2000\\text{ rad/s}$.\n- $I_0 = \\omega_0 Q_0 = 2000 \\cdot 50{,}0\\cdot 10^{-6} = 0{,}100\\text{ A} = 100\\text{ mA}$.\n- $W = \\dfrac{Q_0^2}{2C} = \\dfrac{(50{,}0\\cdot 10^{-6})^2}{2\\cdot 10{,}0\\cdot 10^{-6}} = 125\\ \\mu\\text{J}$ (kiểm tra: $\\dfrac{1}{2}LI_0^2 = 0{,}5\\cdot 0{,}025\\cdot 0{,}01 = 125\\ \\mu\\text{J}$)."
        },
        {
          "id": "ch8_p1_1_q7",
          "num": 7,
          "source": "Công thức 7 – Dao động tắt dần RLC",
          "level": "M2",
          "passageId": null,
          "question": "Một mạch $RLC$ nối tiếp có $L = 16{,}0\\text{ mH}$ và $C = 10{,}0\\ \\mu\\text{F}$. Điều kiện để trong mạch xảy ra dao động điện từ tắt dần là điện trở toàn phần $R$ của mạch phải thỏa mãn",
          "figure": null,
          "options": [
            "$R < 40{,}0\\ \\Omega$.",
            "$R < 80{,}0\\ \\Omega$.",
            "$R > 80{,}0\\ \\Omega$.",
            "$R < 20{,}0\\ \\Omega$."
          ],
          "answer": 1,
          "explanation": "Điều kiện để mạch $RLC$ thực hiện dao động tắt dần là $\\beta < \\omega_0 \\Leftrightarrow \\dfrac{R}{2L} < \\dfrac{1}{\\sqrt{LC}} \\Leftrightarrow R < 2\\sqrt{\\dfrac{L}{C}}$.\nThay số: $R_{\\text{th}} = 2\\sqrt{\\dfrac{16{,}0\\cdot 10^{-3}}{10{,}0\\cdot 10^{-6}}} = 2\\sqrt{1600} = 2\\cdot 40{,}0 = 80{,}0\\ \\Omega$. Vậy cần $R < 80{,}0\\ \\Omega$."
        },
        {
          "id": "ch8_p1_1_q8",
          "num": 8,
          "source": "Công thức 8 – PT sóng & Vận tốc pha",
          "level": "M1",
          "passageId": null,
          "question": "Trong một môi trường đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon$ và độ từ thẩm $\\mu$, vận tốc pha $v$ và chiết suất tuyệt đối $n$ của sóng điện từ được xác định bởi",
          "figure": null,
          "options": [
            "$v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$ và $n = \\sqrt{\\varepsilon\\mu}$.",
            "$v = c\\sqrt{\\varepsilon\\mu}$ và $n = \\dfrac{1}{\\sqrt{\\varepsilon\\mu}}$.",
            "$v = \\dfrac{c}{\\varepsilon\\mu}$ và $n = \\varepsilon\\mu$.",
            "$v = c\\sqrt{\\dfrac{\\mu}{\\varepsilon}}$ và $n = \\sqrt{\\dfrac{\\varepsilon}{\\mu}}$."
          ],
          "answer": 0,
          "explanation": "Từ phương trình sóng điện từ $\\nabla^2\\vec{E} = \\varepsilon\\varepsilon_0\\mu\\mu_0\\dfrac{\\partial^2\\vec{E}}{\\partial t^2}$, vận tốc pha là $v = \\dfrac{1}{\\sqrt{\\varepsilon\\varepsilon_0\\mu\\mu_0}} = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$ với $c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3{,}00\\cdot 10^8\\text{ m/s}$, suy ra chiết suất tuyệt đối $n = \\dfrac{c}{v} = \\sqrt{\\varepsilon\\mu}$."
        },
        {
          "id": "ch8_p1_1_q9",
          "num": 9,
          "source": "Công thức 9 – Sóng phẳng đơn sắc",
          "level": "M1",
          "passageId": null,
          "question": "Phát biểu nào sau đây là **đúng** về mối liên hệ giữa $\\vec{E}$ và $\\vec{B}$ trong sóng điện từ phẳng đơn sắc truyền trong môi trường đồng chất, đẳng hướng $(\\varepsilon, \\mu)$?",
          "figure": null,
          "options": [
            "$\\vec{E}$ và $\\vec{B}$ vuông pha nhau ($\\Delta\\varphi = \\pi/2$) và $\\langle w_e\\rangle = 2\\langle w_m\\rangle$.",
            "$\\vec{E}$ và $\\vec{B}$ luôn đồng pha nhau, lập với $\\vec{v}$ thành tam diện thuận và thỏa mãn $\\sqrt{\\varepsilon}E = \\sqrt{\\mu}cB$.",
            "$\\vec{E}$ và $\\vec{B}$ ngược pha nhau và luôn thỏa mãn $E = cB$ trong mọi môi trường.",
            "$\\vec{E}$ dọc theo phương truyền sóng $\\vec{v}$, còn $\\vec{B}$ vuông góc với $\\vec{v}$."
          ],
          "answer": 1,
          "explanation": "Sóng điện từ phẳng đơn sắc là sóng ngang: $\\vec{E}\\perp\\vec{B}\\perp\\vec{v}$, bộ ba $(\\vec{E}, \\vec{B}, \\vec{v})$ lập thành tam diện thuận; $\\vec{E}$ và $\\vec{B}$ biến thiên cùng tần số, luôn đồng pha nhau, thỏa mãn $\\sqrt{\\varepsilon}E = \\sqrt{\\mu}cB$ và mật độ năng lượng điện luôn bằng mật độ năng lượng từ ($w_e = w_m$)."
        },
        {
          "id": "ch8_p1_1_q10",
          "num": 10,
          "source": "Công thức 10 – Áp suất & Lực bức xạ",
          "level": "M1",
          "passageId": null,
          "question": "Khi một chùm sóng điện từ có cường độ $I$ và công suất $P$ chiếu vuông góc lên một bề mặt phẳng có hệ số phản xạ $\\rho_r$ ($0 \\le \\rho_r \\le 1$), áp suất bức xạ $p$ và lực bức xạ $F$ tác dụng lên mặt phẳng bằng",
          "figure": null,
          "options": [
            "$p = (1 - \\rho_r)\\dfrac{I}{c}$ và $F = (1 - \\rho_r)\\dfrac{P}{c}$.",
            "$p = \\rho_r\\dfrac{I}{c}$ và $F = \\rho_r\\dfrac{P}{c}$.",
            "$p = (1 + \\rho_r)\\dfrac{I}{c}$ và $F = (1 + \\rho_r)\\dfrac{P}{c}$.",
            "$p = (1 + 2\\rho_r)\\dfrac{I}{c}$ và $F = (1 + 2\\rho_r)\\dfrac{P}{c}$."
          ],
          "answer": 2,
          "explanation": "Phần sóng bị hấp thụ truyền xung lượng $I/c$, còn phần sóng bị phản xạ đảo ngược chiều xung lượng nên truyền thêm $\\rho_r I/c$. Tổng hợp khi chiếu vuông góc: $p = (1 + \\rho_r)\\dfrac{I}{c}$ và $F = (1 + \\rho_r)\\dfrac{P}{c}$. Với mặt hấp thụ toàn phần ($\\rho_r = 0$) thì $p = I/c$; với gương phản xạ toàn phần ($\\rho_r = 1$) thì $p = 2I/c$."
        }
      ]
    },
    "sec1_2": {
      "id": "p1_2",
      "title": "1.2. Trọng tâm Lý thuyết Tự luận chuẩn Ngân hàng Câu hỏi PH1120 (ĐHBK Hà Nội)",
      "intro": "Trong đề thi Cuối kỳ PH1120, các câu hỏi tự luận lý thuyết (1,0 điểm) về phần trường điện từ Maxwell, dao động và sóng điện từ thường yêu cầu trình bày chuẩn xác Luận điểm II Maxwell về dòng điện dịch, hệ 4 phương trình Maxwell, thiết lập dao động $RLC$ tắt dần hoặc tính chất sóng điện từ phẳng đơn sắc kèm vectơ Poynting.",
      "topics": [
        {
          "label": "Chủ điểm A",
          "title": "Luận điểm II Maxwell, Dòng điện dịch & Hệ 4 phương trình Maxwell (Mục 7.1–7.2)",
          "points": [
            {
              "heading": "1. Luận điểm II của Maxwell & Khái niệm dòng điện dịch",
              "content": "Mọi điện trường biến thiên theo thời gian đều sinh ra trong không gian xung quanh (kể cả chân không) một từ trường xoáy giống như tác dụng của một dòng điện. Đại lượng đặc trưng cho tốc độ biến thiên của điện trường về mặt sinh từ được gọi là **vectơ mật độ dòng điện dịch**:\n$$\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon\\varepsilon_0 \\dfrac{\\partial\\vec{E}}{\\partial t} \\quad (\\text{trong môi trường đẳng hướng } \\varepsilon = \\text{const}) \\Longrightarrow I_d = \\iint_{(S)} \\vec{j}_d\\cdot\\mathrm{d}\\vec{S} = \\dfrac{\\mathrm{d}\\Phi_D}{\\mathrm{d}t}.$$\nKhác với dòng điện dẫn $\\vec{j} = \\sigma\\vec{E}$, dòng điện dịch $\\vec{j}_d$ không gắn với chuyển dời có hướng của hạt tải điện tự do và **không gây hiệu ứng tỏa nhiệt Joule** trong chân không, nhưng cùng với $\\vec{j}$ tạo thành **dòng điện toàn phần** $\\vec{j}_{\\text{tp}} = \\vec{j} + \\vec{j}_d$ luôn khép kín ($\\oint \\vec{j}_{\\text{tp}}\\cdot\\mathrm{d}\\vec{S} = 0$). Nhờ đó định lý Ampère được tổng quát hóa thành **định lý Maxwell–Ampère**:\n$$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\iint_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot\\mathrm{d}\\vec{S} = I_{\\text{dẫn}} + I_d.$$"
            },
            {
              "heading": "2. Hệ 4 phương trình Maxwell dạng tích phân",
              "content": "(1) Định lý Gauss cho điện trường: $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\iiint_V \\rho\\,\\mathrm{d}V = \\sum q_{\\text{tự do}}$\n(2) Tính chất xoáy của từ trường: $\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ (không tồn tại từ tích đơn cực)\n(3) Maxwell–Faraday (Luận điểm I): $\\displaystyle\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -\\iint_{(S)} \\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot\\mathrm{d}\\vec{S} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$\n(4) Maxwell–Ampère (Luận điểm II): $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\iint_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot\\mathrm{d}\\vec{S} = I_{\\text{dẫn}} + I_d$"
            }
          ],
          "figure": "assets/figs/ch8_custom_03.png"
        },
        {
          "label": "Chủ điểm B",
          "title": "Vectơ Poynting, Sóng điện từ phẳng đơn sắc & Áp suất bức xạ",
          "points": [
            {
              "heading": "1. Vectơ Poynting & Định luật bảo toàn năng lượng điện từ",
              "content": "Mật độ dòng năng lượng điện từ (năng lượng truyền qua một đơn vị diện tích vuông góc với phương truyền trong một đơn vị thời gian) được cho bởi **vectơ Poynting**:\n$$\\vec{S} = \\vec{E}\\times\\vec{H} = \\dfrac{1}{\\mu\\mu_0}(\\vec{E}\\times\\vec{B}) \\quad (\\text{đơn vị: W/m}^2).$$\nVới một thể tích $V$ bao kín bởi mặt $(S)$, công suất năng lượng điện từ chảy vào qua mặt $(S)$ bằng tổng tốc độ tăng năng lượng trường điện từ trong $V$ và công suất tỏa nhiệt Joule:\n$$-\\oint_{(S)} \\vec{S}\\cdot\\mathrm{d}\\vec{S} = \\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\iiint_V (w_e + w_m)\\,\\mathrm{d}V + \\iiint_V \\vec{j}\\cdot\\vec{E}\\,\\mathrm{d}V.$$"
            },
            {
              "heading": "2. Tính chất sóng điện từ phẳng đơn sắc (truyền theo $+\\vec{v}$ trong môi trường đẳng hướng $\\varepsilon, \\mu$ không có điện tích tự do và dòng dẫn)",
              "content": "• **Là sóng ngang:** $\\vec{E}\\perp\\vec{B}\\perp\\vec{v}$ và ba vectơ $(\\vec{E}, \\vec{B}, \\vec{v})$ theo đúng thứ tự lập thành một **tam diện thuận** (chiều truyền $\\vec{v}$ cùng chiều $\\vec{E}\\times\\vec{B}$).\n• **Đồng pha:** $\\vec{E}$ và $\\vec{B}$ biến thiên điều hòa cùng tần số và luôn **đồng pha** với nhau: $E = E_0\\cos(\\omega t - kx)$, $B = B_0\\cos(\\omega t - kx)$.\n• **Liên hệ biên độ và vận tốc pha:** $\\sqrt{\\varepsilon\\varepsilon_0}E = \\sqrt{\\mu\\mu_0}H \\Longleftrightarrow \\sqrt{\\varepsilon}E = \\sqrt{\\mu}cB$; kết hợp với $v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$ suy ra $\\dfrac{E}{B} = \\dfrac{\\sqrt{\\mu}}{\\sqrt{\\varepsilon}}c = \\mu v$ (trong điện môi không từ tính $\\mu = 1$ thì $E = vB$; trong chân không $E = cB$).\n• **Năng lượng & Cường độ sóng:** Mật độ năng lượng điện và từ bằng nhau tại mọi điểm: $w_e = w_m \\Rightarrow \\langle w\\rangle = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E_0^2 = \\dfrac{B_0^2}{2\\mu\\mu_0}$; cường độ sóng $I = \\langle S\\rangle = \\langle w\\rangle v = \\dfrac{E_0 B_0}{2\\mu\\mu_0}$."
            },
            {
              "heading": "3. Áp suất bức xạ điện từ",
              "content": "Sóng điện từ mang xung lượng (động lượng) trên mỗi đơn vị thể tích $g_p = \\dfrac{w}{c} = \\dfrac{S}{c^2}$. Khi chùm sóng cường độ $I$ chiếu vuông góc lên mặt phẳng có hệ số phản xạ $\\rho_r$ ($0 \\le \\rho_r \\le 1$): phần hấp thụ truyền xung lượng $I/c$, phần phản xạ đổi chiều truyền thêm $\\rho_r I/c$, tổng hợp cho áp suất bức xạ $p = (1 + \\rho_r)\\dfrac{I}{c}$ và lực bức xạ $F = (1 + \\rho_r)\\dfrac{P}{c}$ (với $P = IS$)."
            }
          ],
          "figure": "assets/figs/ch8_custom_04.png"
        },
        {
          "label": "Chủ điểm C",
          "title": "Mạch dao động điện từ $LC$ điều hòa & $RLC$ tắt dần",
          "points": [
            {
              "heading": "Thiết lập phương trình vi phân mạch $RLC$ nối tiếp",
              "content": "Xét mạch kín nối tiếp gồm điện trở $R$, cuộn cảm thuần $L$ và tụ điện $C$. Áp dụng định luật Kirchhoff cho vòng kín tại thời điểm $t$ (với $i = \\dfrac{\\mathrm{d}q}{\\mathrm{d}t}$ và $u_C = \\dfrac{q}{C}$):\n$$u_C + iR + L\\dfrac{\\mathrm{d}i}{\\mathrm{d}t} = 0 \\Longrightarrow \\dfrac{\\mathrm{d}^2 q}{\\mathrm{d}t^2} + \\dfrac{R}{L}\\dfrac{\\mathrm{d}q}{\\mathrm{d}t} + \\dfrac{1}{LC}q = 0.$$\nĐặt hệ số tắt dần $\\beta = \\dfrac{R}{2L}$ và tần số góc riêng $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$:"
            },
            {
              "heading": "Trường hợp $R = 0$ (mạch $LC$ lý tưởng)",
              "content": "$\\beta = 0 \\Rightarrow q(t) = Q_0\\cos(\\omega_0 t + \\varphi)$ dao động điều hòa với chu kỳ $T_0 = 2\\pi\\sqrt{LC}$, bảo toàn năng lượng $W = \\dfrac{q^2}{2C} + \\dfrac{1}{2}Li^2 = \\dfrac{Q_0^2}{2C} = \\dfrac{1}{2}LI_0^2$."
            },
            {
              "heading": "Trường hợp tắt dần ($\\beta < \\omega_0 \\Leftrightarrow R < 2\\sqrt{L/C}$)",
              "content": "Nghiệm có dạng $q(t) = q_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$ với tần số góc $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$ và chu kỳ $T = \\dfrac{2\\pi}{\\omega}$."
            },
            {
              "heading": "Giảm lượng logarit & Hệ số phẩm chất",
              "content": "$\\delta = \\ln\\dfrac{q(t)}{q(t+T)} = \\beta T$; hệ số phẩm chất $Q = \\dfrac{\\pi}{\\delta} = 2\\pi\\dfrac{W}{|\\Delta W|_T}$. Khi tắt yếu ($\\beta \\ll \\omega_0$, tức $Q \\gg 1$), $\\omega \\approx \\omega_0$ nên $Q \\approx \\dfrac{\\omega_0}{2\\beta} = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}$ và $W(t) \\approx W_0 e^{-2\\beta t}$."
            }
          ],
          "figure": null
        }
      ],
      "summaryTable": {
        "caption": "Bảng tổng hợp Hệ 4 phương trình Maxwell dạng tích phân & Ý nghĩa vật lý chuẩn thi CK PH1120",
        "headers": [
          "TT",
          "Tên định luật",
          "Phương trình dạng tích phân",
          "Ý nghĩa vật lý cốt lõi"
        ],
        "rows": [
          [
            "1",
            "Định lý Gauss cho điện trường",
            "$\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\iiint_V \\rho\\,\\mathrm{d}V = \\sum q_{\\text{tự do}}$",
            "Điện tích tự do là nguồn gốc của điện trường tĩnh (đường sức điện trường tĩnh hở, bắt đầu từ $+q$ và kết thúc ở $-q$)."
          ],
          [
            "2",
            "Định lý Gauss cho từ trường",
            "$\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$",
            "Từ trường là trường xoáy (đường sức từ luôn khép kín), không tồn tại từ tích đơn cực trong tự nhiên."
          ],
          [
            "3",
            "Maxwell–Faraday (Luận điểm I)",
            "$\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -\\iint_{(S)} \\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot\\mathrm{d}\\vec{S} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$",
            "Từ trường biến thiên theo thời gian sinh ra điện trường xoáy (có đường sức khép kín, không phải trường thế)."
          ],
          [
            "4",
            "Maxwell–Ampère (Luận điểm II)",
            "$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\iint_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot\\mathrm{d}\\vec{S} = I_{\\text{dẫn}} + I_d$",
            "Cả dòng điện dẫn và điện trường biến thiên (dòng điện dịch) đều sinh ra từ trường xoáy; dòng toàn phần luôn khép kín."
          ]
        ]
      },
      "questions": [
        {
          "id": "ch8_p1_2_q1",
          "num": 1,
          "source": "Chủ điểm A – Dòng điện toàn phần",
          "level": "M1",
          "passageId": null,
          "question": "Theo Luận điểm II của Maxwell, đại lượng nào sau đây luôn có đường dòng khép kín (thỏa mãn $\\oint_{(S)} \\vec{j}_{\\text{tp}}\\cdot\\mathrm{d}\\vec{S} = 0$) kể cả trong mạch chứa tụ điện đang nạp hoặc phóng điện?",
          "figure": null,
          "options": [
            "Chỉ riêng dòng điện dẫn $\\vec{j} = \\sigma\\vec{E}$.",
            "Chỉ riêng dòng điện dịch $\\vec{j}_d = \\partial\\vec{D}/\\partial t$.",
            "Dòng điện toàn phần $\\vec{j}_{\\text{tp}} = \\vec{j} + \\vec{j}_d$.",
            "Dòng điện phân cực trong điện môi."
          ],
          "answer": 2,
          "explanation": "Trong mạch tụ điện đang nạp/phóng, dòng dẫn $\\vec{j}$ bị gián đoạn tại khe tụ, còn dòng dịch $\\vec{j}_d$ chỉ tồn tại trong khe tụ. Tổng của chúng là dòng điện toàn phần $\\vec{j}_{\\text{tp}} = \\vec{j} + \\vec{j}_d$ luôn liên tục và khép kín qua mọi mặt kín ($\\oint \\vec{j}_{\\text{tp}}\\cdot\\mathrm{d}\\vec{S} = 0$)."
        },
        {
          "id": "ch8_p1_2_q2",
          "num": 2,
          "source": "Chủ điểm A – Hệ 4 PT Maxwell",
          "level": "M1",
          "passageId": null,
          "question": "Trong hệ 4 phương trình Maxwell dạng tích phân, phương trình $\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ biểu thị trực tiếp tính chất vật lý nào?",
          "figure": null,
          "options": [
            "Từ trường biến thiên sinh ra điện trường xoáy.",
            "Không tồn tại từ tích đơn cực trong tự nhiên; đường sức từ luôn khép kín.",
            "Cảm ứng từ luôn bằng không trên mọi mặt phẳng đối xứng.",
            "Điện trường biến thiên sinh ra từ trường xoáy."
          ],
          "answer": 1,
          "explanation": "Từ thông gửi qua bất kỳ mặt kín $(S)$ nào luôn bằng không ($\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$), điều này khẳng định không có nguồn điểm (từ tích đơn cực) của từ trường: mọi đường sức đi vào mặt kín đều phải đi ra, tức từ trường là trường xoáy."
        },
        {
          "id": "ch8_p1_2_q3",
          "num": 3,
          "source": "Chủ điểm B – Định lý Poynting",
          "level": "M2",
          "passageId": null,
          "question": "Xét một thể tích $V$ bao kín bởi mặt $(S)$ có chứa vật dẫn mang dòng điện $\\vec{j}$. Phương trình bảo toàn năng lượng điện từ (định lý Poynting) viết cho thể tích $V$ là",
          "figure": null,
          "options": [
            "$-\\oint_{(S)} \\vec{S}\\cdot\\mathrm{d}\\vec{S} = \\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\iiint_V (w_e + w_m)\\,\\mathrm{d}V + \\iiint_V \\vec{j}\\cdot\\vec{E}\\,\\mathrm{d}V$.",
            "$+\\oint_{(S)} \\vec{S}\\cdot\\mathrm{d}\\vec{S} = \\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\iiint_V (w_e + w_m)\\,\\mathrm{d}V + \\iiint_V \\vec{j}\\cdot\\vec{E}\\,\\mathrm{d}V$.",
            "$-\\oint_{(S)} \\vec{S}\\cdot\\mathrm{d}\\vec{S} = \\iiint_V (w_e - w_m)\\,\\mathrm{d}V$.",
            "$\\oint_{(S)} \\vec{S}\\cdot\\mathrm{d}\\vec{S} = 0$ trong mọi trường hợp có tỏa nhiệt Joule."
          ],
          "answer": 0,
          "explanation": "Do pháp tuyến $\\mathrm{d}\\vec{S}$ của mặt kín hướng ra ngoài nên $-\\oint_{(S)} \\vec{S}\\cdot\\mathrm{d}\\vec{S}$ là công suất năng lượng điện từ **chảy vào** thể tích $V$. Theo định luật bảo toàn năng lượng, công suất chảy vào này bằng tốc độ tăng năng lượng trường điện từ trong $V$ cộng với công suất tỏa nhiệt Joule $\\iiint_V \\vec{j}\\cdot\\vec{E}\\,\\mathrm{d}V$."
        },
        {
          "id": "ch8_p1_2_q4",
          "num": 4,
          "source": "Chủ điểm B – Sóng ĐT trong môi trường $(\\varepsilon, \\mu)$",
          "level": "M2",
          "passageId": null,
          "question": "Trong một môi trường đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon$ và độ từ thẩm $\\mu$, tỉ số $E/B$ giữa độ lớn cường độ điện trường và cảm ứng từ của sóng điện từ phẳng đơn sắc bằng",
          "figure": null,
          "options": [
            "$\\dfrac{E}{B} = c$ (không phụ thuộc vào $\\varepsilon, \\mu$).",
            "$\\dfrac{E}{B} = \\dfrac{v}{\\mu}$.",
            "$\\dfrac{E}{B} = \\sqrt{\\dfrac{\\varepsilon}{\\mu}}\\,c = \\varepsilon v$.",
            "$\\dfrac{E}{B} = \\sqrt{\\dfrac{\\mu}{\\varepsilon}}\\,c = \\mu v$."
          ],
          "answer": 3,
          "explanation": "Trong sóng phẳng đơn sắc, ta có $\\sqrt{\\varepsilon\\varepsilon_0}E = \\sqrt{\\mu\\mu_0}H \\Leftrightarrow \\sqrt{\\varepsilon}E = \\sqrt{\\mu}cB$, suy ra $\\dfrac{E}{B} = \\dfrac{\\sqrt{\\mu}}{\\sqrt{\\varepsilon}}c$. Vì $v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$ nên $\\dfrac{\\sqrt{\\mu}}{\\sqrt{\\varepsilon}}c = \\mu\\dfrac{c}{\\sqrt{\\varepsilon\\mu}} = \\mu v$. Khi $\\mu = 1$ thì $E/B = v$."
        },
        {
          "id": "ch8_p1_2_q5",
          "num": 5,
          "source": "Chủ điểm B – Xung lượng & Áp suất bức xạ",
          "level": "M2",
          "passageId": null,
          "question": "Sóng điện từ truyền trong chân không có mật độ năng lượng $w$ và độ lớn vectơ Poynting $S$ mang mật độ xung lượng (động lượng trên mỗi đơn vị thể tích) $g_p$ bằng",
          "figure": null,
          "options": [
            "$g_p = wc = S$.",
            "$g_p = \\dfrac{w}{c} = \\dfrac{S}{c^2}$.",
            "$g_p = \\dfrac{w}{c^2} = \\dfrac{S}{c}$.",
            "$g_p = 0$ vì sóng điện từ không có khối lượng nghỉ."
          ],
          "answer": 1,
          "explanation": "Tuy không có khối lượng nghỉ, sóng điện từ vẫn mang năng lượng và xung lượng với mật độ xung lượng thể tích $g_p = \\dfrac{w}{c} = \\dfrac{S}{c^2}$ (vì $S = wc$). Nhờ mang xung lượng này, khi chiếu vào vật chất, sóng điện từ gây ra áp suất bức xạ $p = (1 + \\rho_r)\\dfrac{I}{c}$."
        },
        {
          "id": "ch8_p1_2_q6",
          "num": 6,
          "source": "Chủ điểm C – Phương trình vi phân mạch RLC",
          "level": "M1",
          "passageId": null,
          "question": "Áp dụng định luật Kirchhoff cho vòng kín $RLC$ nối tiếp không có nguồn ngoài (với $i = \\mathrm{d}q/\\mathrm{d}t$, $u_C = q/C$), phương trình vi phân mô tả dao động tắt dần của điện tích $q(t)$ trên tụ điện là",
          "figure": null,
          "options": [
            "$\\dfrac{\\mathrm{d}^2 q}{\\mathrm{d}t^2} + \\dfrac{R}{L}\\dfrac{\\mathrm{d}q}{\\mathrm{d}t} + \\dfrac{1}{LC}q = 0$.",
            "$\\dfrac{\\mathrm{d}^2 q}{\\mathrm{d}t^2} + \\dfrac{R}{2L}\\dfrac{\\mathrm{d}q}{\\mathrm{d}t} + \\dfrac{1}{LC}q = 0$.",
            "$\\dfrac{\\mathrm{d}^2 q}{\\mathrm{d}t^2} - \\dfrac{R}{L}\\dfrac{\\mathrm{d}q}{\\mathrm{d}t} + \\dfrac{1}{LC}q = 0$.",
            "$\\dfrac{\\mathrm{d}^2 q}{\\mathrm{d}t^2} + RC\\dfrac{\\mathrm{d}q}{\\mathrm{d}t} + LC\\,q = 0$."
          ],
          "answer": 0,
          "explanation": "Từ $u_C + iR + L\\dfrac{\\mathrm{d}i}{\\mathrm{d}t} = 0$, thay $u_C = q/C$, $i = \\mathrm{d}q/\\mathrm{d}t$ và $\\mathrm{d}i/\\mathrm{d}t = \\mathrm{d}^2 q/\\mathrm{d}t^2$, sau đó chia hai vế cho $L$ ta thu được $\\dfrac{\\mathrm{d}^2 q}{\\mathrm{d}t^2} + \\dfrac{R}{L}\\dfrac{\\mathrm{d}q}{\\mathrm{d}t} + \\dfrac{1}{LC}q = 0$, hay $\\ddot{q} + 2\\beta\\dot{q} + \\omega_0^2 q = 0$ với $\\beta = \\dfrac{R}{2L}$."
        },
        {
          "id": "ch8_p1_2_q7",
          "num": 7,
          "source": "Chủ điểm C – Hệ số phẩm chất Q",
          "level": "M2",
          "passageId": null,
          "question": "Trong mạch dao động $RLC$ tắt dần yếu ($\\beta \\ll \\omega_0$), phát biểu nào sau đây về hệ số phẩm chất $Q$ và sự suy giảm năng lượng $W(t)$ là **đúng**?",
          "figure": null,
          "options": [
            "$Q = \\dfrac{\\delta}{\\pi} \\approx R\\sqrt{\\dfrac{C}{L}}$ và $W(t) \\approx W_0 e^{-\\beta t}$.",
            "$Q$ càng nhỏ thì dao động càng kéo dài và tổn hao năng lượng sau mỗi chu kỳ càng ít.",
            "$Q = \\dfrac{2\\pi}{\\delta}$ và năng lượng giảm tuyến tính theo thời gian.",
            "$Q = \\dfrac{\\pi}{\\delta} = 2\\pi\\dfrac{W}{|\\Delta W|_T} \\approx \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}$ và $W(t) \\approx W_0 e^{-2\\beta t}$."
          ],
          "answer": 3,
          "explanation": "Theo Chủ điểm C, $Q = \\dfrac{\\pi}{\\delta} = 2\\pi\\dfrac{W}{|\\Delta W|_T}$. Khi tắt yếu ($\\beta \\ll \\omega_0$), $\\omega \\approx \\omega_0$ nên $Q \\approx \\dfrac{\\omega_0}{2\\beta} = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}$. Vì năng lượng tỉ lệ với bình phương biên độ ($A(t) = A_0 e^{-\\beta t}$), nên $W(t) \\approx W_0 e^{-2\\beta t}$."
        },
        {
          "id": "ch8_p1_2_q8",
          "num": 8,
          "source": "Chủ điểm C – Chu kỳ dao động tắt dần",
          "level": "M2",
          "passageId": null,
          "question": "Xét một mạch $RLC$ nối tiếp đang dao động tắt dần ($0 < R < 2\\sqrt{L/C}$). Nếu giữ nguyên $L, C$ và tăng nhẹ điện trở $R$ (vẫn nhỏ hơn $2\\sqrt{L/C}$) thì tần số góc $\\omega$ và chu kỳ $T$ của dao động thay đổi như thế nào so với mạch $LC$ lý tưởng ($\\omega_0, T_0$)?",
          "figure": null,
          "options": [
            "$\\omega$ tăng lên ($\\omega > \\omega_0$) và $T$ giảm đi ($T < T_0$).",
            "$\\omega$ không đổi ($\\omega = \\omega_0$) và $T = T_0$.",
            "$\\omega$ giảm đi ($\\omega < \\omega_0$) và $T$ tăng lên ($T > T_0$).",
            "$\\omega$ giảm đi nhưng $T$ vẫn bằng $T_0$."
          ],
          "answer": 2,
          "explanation": "Ta có $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$ với $\\beta = \\dfrac{R}{2L}$. Khi tăng $R$, hệ số tắt dần $\\beta$ tăng lên nên $\\omega = \\sqrt{\\omega_0^2 - \\beta^2} < \\omega_0$ giảm xuống, dẫn đến chu kỳ $T = \\dfrac{2\\pi}{\\omega} > T_0$ tăng lên."
        }
      ]
    },
    "sec1_3": {
      "id": "p1_3",
      "title": "1.3. Cảnh báo 6 bẫy tư duy kinh điển từ đề thi & giáo trình quốc tế",
      "traps": [
        {
          "num": 1,
          "title": "Bẫy dòng điện dịch không gây tỏa nhiệt Joule",
          "source": "Halliday Ch. 32 & Giancoli Ch. 22",
          "detail": "Trong khe tụ điện chân không đang nạp điện, dòng điện dịch $I_d = I_{\\text{dẫn}} \\neq 0$ và sinh từ trường $\\vec{B}$ hoàn toàn bình thường, nhưng $\\vec{j}_d$ không phải dòng chuyển dời hạt mang điện nên **không sinh nhiệt Joule** trong chân không."
        },
        {
          "num": 2,
          "title": "Bẫy phân bố từ trường $B(r)$ trong tụ điện bản tròn đang nạp",
          "source": "Halliday Ch. 32 – SP 32.02",
          "detail": "Tại vùng bên trong khe tụ ($r \\le R$), cảm ứng từ $B(r) = \\dfrac{\\mu_0 I r}{2\\pi R^2}$ **tăng tuyến tính** theo $r$ (không bằng $0$ và không tỉ lệ $1/r$!); chỉ khi ra ngoài mép tụ ($r > R$) mới giảm theo $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$."
        },
        {
          "num": 3,
          "title": "Bẫy hướng của vectơ Poynting $\\vec{S}$ ở dây dẫn mang dòng không đổi",
          "source": "Halliday Ch. 33 – P94 & Griffiths Ch. 8",
          "detail": "Khi dòng điện không đổi chạy dọc theo một dây dẫn trụ có điện trở, năng lượng nhiệt Joule tỏa ra trên dây không chảy dọc bên trong lõi đồng mà đi theo vectơ Poynting $\\vec{S} = \\vec{E}\\times\\vec{H}$ **hướng vuông góc từ không gian bên ngoài vào mặt trụ ngoài của dây!**"
        },
        {
          "num": 4,
          "title": "Bẫy thiếu hệ số $1/2$ hoặc nhầm giá trị hiệu dụng trong cường độ sóng $I$",
          "source": "Halliday Ch. 33 – §33-2",
          "detail": "Với sóng điều hòa, trung bình của $\\cos^2(\\omega t - kx)$ bằng $1/2$, nên $I = \\langle S\\rangle = \\dfrac{E_0 B_0}{2\\mu_0} = \\dfrac{1}{2}\\varepsilon_0 c E_0^2$; nếu biểu diễn theo giá trị hiệu dụng $E_{\\text{hd}} = E_0/\\sqrt{2}$ thì $I = \\dfrac{E_{\\text{hd}} B_{\\text{hd}}}{\\mu_0}$."
        },
        {
          "num": 5,
          "title": "Bẫy tỉ số $E/B$ trong môi trường điện môi",
          "source": "Giancoli Ch. 22 & Halliday Ch. 33",
          "detail": "Trong chân không $E = cB$, nhưng trong điện môi không từ tính ($\\mu = 1, \\varepsilon > 1$) vận tốc truyền sóng là $v = \\dfrac{c}{\\sqrt{\\varepsilon}}$ và $\\sqrt{\\varepsilon}E = cB$, nghĩa là $\\dfrac{E}{B} = v = \\dfrac{c}{\\sqrt{\\varepsilon}}$ **nhỏ hơn $c$!** (Trong môi trường có cả $\\varepsilon$ và $\\mu$ thì $\\sqrt{\\varepsilon}E = \\sqrt{\\mu}cB$)."
        },
        {
          "num": 6,
          "title": "Bẫy chùm tia hẹp vs chùm tia rộng khi chiếu xiên trong áp suất bức xạ",
          "source": "Halliday Ch. 33 – §33-3",
          "detail": "Nếu một chùm laser hẹp công suất $P$ nằm trọn trên mặt gương nghiêng góc $\\theta$ (pháp tuyến hợp tia tới góc $\\theta$), công suất nhận vẫn là $P$ nên $F_\\perp = (1 + \\rho_r)\\dfrac{P\\cos\\theta}{c}$; ngược lại nếu mặt phẳng diện tích $A$ nằm trong chùm bức xạ rộng có cường độ $I$ đều, công suất hứng được giảm còn $P = IA\\cos\\theta$ nên $F_\\perp = (1 + \\rho_r)\\dfrac{IA\\cos^2\\theta}{c}$!"
        }
      ],
      "questions": [
        {
          "id": "ch8_p1_3_q1",
          "num": 1,
          "source": "Phá Bẫy #1 – Dòng điện dịch & Nhiệt Joule",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng chân không có hai bản tròn đang được nạp điện bởi dòng điện không đổi $I = 4{,}0\\text{ A}$. Xét phần không gian chân không nằm giữa hai bản tụ, kết luận nào sau đây là **đúng**?",
          "figure": null,
          "options": [
            "Có dòng điện dịch $I_d = 4{,}0\\text{ A}$, sinh từ trường $\\vec{B}$ và tỏa nhiệt Joule với công suất tỉ lệ $I_d^2$.",
            "Có dòng điện dịch $I_d = 4{,}0\\text{ A}$, có từ trường xoáy $\\vec{B} \\neq \\vec{0}$ nhưng công suất tỏa nhiệt Joule trong khe tụ bằng $0$.",
            "Vì là chân không nên $I_d = 0$, không có từ trường và không tỏa nhiệt Joule.",
            "Dòng điện dịch có cường độ nhỏ hơn $4{,}0\\text{ A}$ do bị mất mát nhiệt trong chân không."
          ],
          "answer": 1,
          "explanation": "**Phá Bẫy #1:** Dòng điện dịch $I_d = I_{\\text{dẫn}} = 4{,}0\\text{ A}$ tồn tại ngay cả trong chân không và sinh ra từ trường xoáy $\\vec{B}$ giống như dòng dẫn, nhưng vì không có hạt mang điện tự do chuyển dời va chạm mạng tinh thể nên **không gây hiệu ứng tỏa nhiệt Joule** ($P_J = 0$)."
        },
        {
          "id": "ch8_p1_3_q2",
          "num": 2,
          "source": "Phá Bẫy #2 – Phân bố từ trường B(r) trong tụ bản tròn",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng gồm hai bản tròn đồng trục bán kính $R$ đang được nạp điện bởi dòng $I$ không đổi. Gọi $B_1, B_2, B_3$ lần lượt là độ lớn cảm ứng từ tại các điểm nằm trên mặt phẳng trung trực khe tụ cách trục tụ $r_1 = R/3$, $r_2 = R$ và $r_3 = 3R$. Mối quan hệ đúng giữa $B_1, B_2, B_3$ là",
          "figure": null,
          "options": [
            "$B_1 = 3B_2 = 9B_3$.",
            "$B_1 = 0 < B_3 < B_2$.",
            "$B_1 = B_3 = \\dfrac{1}{3}B_2$.",
            "$B_1 = B_2 = 3B_3$."
          ],
          "answer": 2,
          "explanation": "**Phá Bẫy #2:** Bên trong khe tụ ($r \\le R$), $B(r) = \\dfrac{\\mu_0 I r}{2\\pi R^2}$ tăng tuyến tính theo $r$; bên ngoài ($r > R$), $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$ giảm tỉ lệ $1/r$.\n- Tại $r_2 = R$: $B_2 = \\dfrac{\\mu_0 I}{2\\pi R}$ (cực đại).\n- Tại $r_1 = R/3$: $B_1 = \\dfrac{1}{3}B_2$.\n- Tại $r_3 = 3R$: $B_3 = \\dfrac{1}{3}B_2$.\nSuy ra $B_1 = B_3 = \\dfrac{1}{3}B_2$!"
        },
        {
          "id": "ch8_p1_3_q3",
          "num": 3,
          "source": "Phá Bẫy #3 – Hướng vectơ Poynting ở dây dẫn",
          "level": "M2",
          "passageId": null,
          "question": "Một dây dẫn trụ đồng chất có điện trở thuần $R$ mang dòng điện không đổi $I$ chạy từ trái sang phải. Theo lý thuyết điện từ trường Maxwell, năng lượng cung cấp cho quá trình tỏa nhiệt Joule trên đoạn dây đi vào dây theo đường nào?",
          "figure": null,
          "options": [
            "Chảy dọc bên trong lõi kim loại theo đúng chiều dòng điện từ trái sang phải.",
            "Chảy dọc bên trong lõi kim loại ngược chiều dòng điện (theo chiều chuyển động electron).",
            "Đi từ trục dây hướng vuông góc ra không gian bên ngoài mặt trụ.",
            "Đi từ không gian điện–từ trường bên ngoài vuông góc xuyên qua mặt trụ ngoài vào trục dây theo vectơ Poynting $\\vec{S} = \\vec{E}\\times\\vec{H}$."
          ],
          "answer": 3,
          "explanation": "**Phá Bẫy #3:** Trên bề mặt ngoài dây dẫn, điện trường $\\vec{E}$ dọc theo chiều dòng điện $I$, còn cường độ từ trường $\\vec{H}$ tiếp tuyến quấn quanh mặt trụ theo quy tắc nắm tay phải. Tích có hướng $\\vec{S} = \\vec{E}\\times\\vec{H}$ luôn hướng **vuông góc từ không gian bên ngoài vào trục dây**, với thông lượng vào đúng bằng công suất nhiệt Joule $\\Phi_S = S\\cdot 2\\pi a\\ell = I^2 R$."
        },
        {
          "id": "ch8_p1_3_q4",
          "num": 4,
          "source": "Phá Bẫy #4 – Hệ số 1/2 & Giá trị hiệu dụng trong I",
          "level": "M2",
          "passageId": null,
          "question": "Một sóng điện từ phẳng đơn sắc truyền trong chân không có **giá trị hiệu dụng** của cường độ điện trường là $E_{\\text{hd}} = 30{,}0\\text{ V/m}$. Cường độ sóng điện từ $I$ của sóng này xấp xỉ bằng",
          "figure": null,
          "options": [
            "$2{,}39\\text{ W/m}^2$.",
            "$1{,}20\\text{ W/m}^2$.",
            "$4{,}78\\text{ W/m}^2$.",
            "$0{,}60\\text{ W/m}^2$."
          ],
          "answer": 0,
          "explanation": "**Phá Bẫy #4:** Với biên độ $E_0$, ta có $I = \\dfrac{1}{2}\\varepsilon_0 c E_0^2$. Vì đề bài cho **giá trị hiệu dụng** $E_{\\text{hd}} = E_0/\\sqrt{2} \\Rightarrow E_0^2 = 2 E_{\\text{hd}}^2$, nên hệ số $1/2$ bị triệt tiêu:\n$$I = \\varepsilon_0 c E_{\\text{hd}}^2 = (8{,}86\\cdot 10^{-12})(3{,}00\\cdot 10^8)(30{,}0)^2 \\approx 2{,}39\\text{ W/m}^2.$$\n(Nếu nhầm nhân thêm $1/2$ sẽ ra đáp án nhiễu $1{,}20\\text{ W/m}^2$!)"
        },
        {
          "id": "ch8_p1_3_q5",
          "num": 5,
          "source": "Phá Bẫy #5 – Tỉ số E/B trong điện môi",
          "level": "M2",
          "passageId": null,
          "question": "Một sóng điện từ phẳng đơn sắc truyền trong một chất điện môi không từ tính ($\\mu = 1{,}00$) có hằng số điện môi $\\varepsilon = 9{,}00$. Nếu biên độ cường độ điện trường trong điện môi là $E_0 = 90{,}0\\text{ V/m}$ thì biên độ cảm ứng từ $B_0$ trong điện môi bằng",
          "figure": null,
          "options": [
            "$0{,}300\\ \\mu\\text{T}$.",
            "$0{,}100\\ \\mu\\text{T}$.",
            "$0{,}900\\ \\mu\\text{T}$.",
            "$2{,}70\\ \\mu\\text{T}$."
          ],
          "answer": 2,
          "explanation": "**Phá Bẫy #5:** Trong điện môi không từ tính ($\\mu = 1$), vận tốc sóng giảm xuống $v = \\dfrac{c}{\\sqrt{\\varepsilon}} = \\dfrac{3{,}00\\cdot 10^8}{\\sqrt{9{,}00}} = 1{,}00\\cdot 10^8\\text{ m/s}$. Từ $\\sqrt{\\varepsilon}E_0 = cB_0 \\Leftrightarrow E_0 = vB_0$, ta có:\n$$B_0 = \\dfrac{E_0}{v} = \\dfrac{90{,}0}{1{,}00\\cdot 10^8} = 0{,}900\\ \\mu\\text{T}.$$\n(Nếu mắc bẫy lấy $B_0 = E_0/c$ sẽ ra sai $0{,}300\\ \\mu\\text{T}$!)"
        },
        {
          "id": "ch8_p1_3_q6",
          "num": 6,
          "source": "Phá Bẫy #6 – Chùm tia hẹp vs Chùm tia rộng khi chiếu xiên",
          "level": "M3",
          "passageId": null,
          "question": "Xét hai tấm gương phẳng cùng hệ số phản xạ $\\rho_r$ ban đầu đặt vuông góc với chùm bức xạ chiếu tới, sau đó xoay cả hai gương một góc $\\theta = 60^\\circ$ so với pháp tuyến: Gương (1) hứng trọn một **chùm laser hẹp** có công suất không đổi $P$; Gương (2) có diện tích $A$ nằm trọn trong một **chùm ánh sáng rộng** có cường độ đều $I$. So với lực bức xạ ban đầu khi chiếu vuông góc, thành phần lực pháp tuyến $F_\\perp$ tác dụng lên Gương (1) và Gương (2) sau khi xoay lần lượt giảm đi còn",
          "figure": null,
          "options": [
            "$\\dfrac{1}{4}$ lần ở Gương (1) và $\\dfrac{1}{2}$ lần ở Gương (2).",
            "$\\dfrac{1}{2}$ lần ở Gương (1) và $\\dfrac{1}{4}$ lần ở Gương (2).",
            "$\\dfrac{1}{2}$ lần ở cả hai gương.",
            "$\\dfrac{1}{4}$ lần ở cả hai gương."
          ],
          "answer": 1,
          "explanation": "**Phá Bẫy #6:**\n- Gương (1) hứng trọn chùm laser hẹp nên công suất nhận vẫn là $P$: $F_{\\perp 1} = (1 + \\rho_r)\\dfrac{P\\cos\\theta}{c} = F_{01}\\cos 60^\\circ = \\dfrac{1}{2}F_{01}$.\n- Gương (2) nằm trong chùm sáng rộng cường độ đều $I$ nên công suất hứng được giảm theo tiết diện chiếu $P_{\\text{nhận}} = IA\\cos\\theta$: $F_{\\perp 2} = (1 + \\rho_r)\\dfrac{IA\\cos^2\\theta}{c} = F_{02}\\cos^2 60^\\circ = \\dfrac{1}{4}F_{02}$."
        }
      ]
    }
  },
  "part2": {
    "title": "PHẦN II. HỆ THỐNG CÁC DẠNG BÀI TẬP TRỌNG TÂM & VÍ DỤ MẪU (6 Dạng bài chuẩn PH1120)",
    "types": [
      {
        "id": "p2_d1",
        "num": 1,
        "title": "Dạng 1: Dòng điện dịch & Từ trường cảm ứng trong tụ điện đang nạp/phóng",
        "methods": [
          "**Bước 1 (Tính dòng điện dịch):** Với tụ phẳng tiết diện $S$, khoảng cách $d$, chứa điện môi $\\varepsilon$ đặt dưới hiệu điện thế $u(t)$: điện trường $E(t) = \\dfrac{u(t)}{d}$, mật độ dòng điện dịch $j_d = \\varepsilon\\varepsilon_0 \\dfrac{\\mathrm{d}E}{\\mathrm{d}t}$ và $I_d = j_d S = C\\dfrac{\\mathrm{d}u}{\\mathrm{d}t} = I_{\\text{dẫn}}$.",
          "**Bước 2 (Áp dụng định lý Maxwell–Ampère cho vòng tròn đồng trục bán kính $r$):** Trong khe tụ không có dòng dẫn ($I_{\\text{dẫn}} = 0$), đối xứng trụ cho $H(r)\\cdot 2\\pi r = I_d(r)$. Với bản tụ tròn bán kính $R$: $$B(r) = \\dfrac{\\mu_0 I_d r}{2\\pi R^2} \\quad (r \\le R); \\qquad B(r) = \\dfrac{\\mu_0 I_d}{2\\pi r} \\quad (r > R).$$ (Chú ý: trong công thức tính $B(r)$ tại $r$ qua định lý Maxwell–Ampère $\\oint \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = I_d(r)$, trong tụ điện chứa điện môi không từ tính $\\mu = 1$ nên $\\vec{B} = \\mu_0\\vec{H}$!)"
        ],
        "questions": [
          {
            "id": "ch8_p2_d1_q1",
            "num": 1,
            "source": "Ví dụ 1 [Halliday Ch. 32 – SP 32.01–32.02, P14, P26 & P63]",
            "level": "M2",
            "passageId": null,
            "question": "Một tụ điện phẳng gồm hai bản tròn đồng trục đặt trong không khí, mỗi bản có bán kính $R = 10{,}0\\text{ cm}$ và cách nhau $d = 4{,}0\\text{ mm}$. Tụ đang được nạp điện bởi một dòng điện dẫn không đổi $I = 2{,}00\\text{ A}$ (như hình vẽ). Bỏ qua hiệu ứng mép của điện trường. Tốc độ biến thiên cường độ điện trường $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t}$ giữa hai bản tụ và độ lớn cảm ứng từ $B_M$ (tại $r_1 = 5{,}0\\text{ cm}$), $B_N$ (tại $r_2 = 15{,}0\\text{ cm}$) lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p05_f03.png",
            "options": [
              "$7{,}19\\cdot 10^{12}\\text{ V/(m}\\cdot\\text{s)}$, $B_M = 8{,}00\\ \\mu\\text{T}$ và $B_N = 2{,}67\\ \\mu\\text{T}$.",
              "$7{,}19\\cdot 10^{12}\\text{ V/(m}\\cdot\\text{s)}$, $B_M = 2{,}00\\ \\mu\\text{T}$ và $B_N = 2{,}67\\ \\mu\\text{T}$.",
              "$3{,}59\\cdot 10^{12}\\text{ V/(m}\\cdot\\text{s)}$, $B_M = 2{,}00\\ \\mu\\text{T}$ và $B_N = 4{,}00\\ \\mu\\text{T}$.",
              "$7{,}19\\cdot 10^{12}\\text{ V/(m}\\cdot\\text{s)}$, $B_M = 0\\ \\mu\\text{T}$ và $B_N = 2{,}67\\ \\mu\\text{T}$."
            ],
            "answer": 1,
            "explanation": "**Lời giải chi tiết Ví dụ 1:**\n**a)** Bảo toàn tính liên tục dòng điện: $I_d = I = 2{,}00\\text{ A}$.\n- Diện tích bản tụ: $S = \\pi R^2 = 3{,}14\\cdot (0{,}10)^2 = 0{,}0314\\text{ m}^2$.\n- Mật độ dòng điện dịch: $j_d = \\dfrac{I_d}{S} = \\dfrac{2{,}00}{0{,}0314} \\approx 63{,}7\\text{ A/m}^2$.\n- Tốc độ biến thiên điện trường: $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} = \\dfrac{j_d}{\\varepsilon_0} = \\dfrac{63{,}69}{8{,}86\\cdot 10^{-12}} \\approx 7{,}19\\cdot 10^{12}\\text{ V/(m}\\cdot\\text{s)}$.\n**b)** Cảm ứng từ theo định lý Maxwell–Ampère:\n- Tại $M$ nằm trong khe tụ ($r_1 = 5{,}0\\text{ cm} < R$):\n$$B_M = \\dfrac{\\mu_0 I r_1}{2\\pi R^2} = \\dfrac{2\\cdot 10^{-7} \\cdot 2{,}00 \\cdot 0{,}05}{(0{,}10)^2} = 2{,}00\\ \\mu\\text{T}.$$\n- Tại $N$ nằm ngoài mép tụ ($r_2 = 15{,}0\\text{ cm} > R$):\n$$B_N = \\dfrac{\\mu_0 I}{2\\pi r_2} = \\dfrac{2\\cdot 10^{-7} \\cdot 2{,}00}{0{,}15} \\approx 2{,}67\\ \\mu\\text{T}.$$"
          },
          {
            "id": "ch8_p2_d1_q2",
            "num": 2,
            "source": "Ví dụ 2 [Halliday Ch. 32 – P11 & §32-3]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một tụ điện phẳng gồm hai bản tròn đồng trục bán kính $R = 8{,}0\\text{ cm}$, đặt cách nhau $d = 2{,}0\\text{ mm}$. Khoảng không gian giữa hai bản được lấp đầy bởi chất điện môi đồng chất có hằng số điện môi $\\varepsilon = 4{,}0$ (bỏ qua dòng rò). Đặt vào hai bản tụ hiệu điện thế xoay chiều $u(t) = 200\\sqrt{2}\\sin(100\\pi t)\\text{ V}$ (như hình bên). Biên độ mật độ dòng điện dịch $j_{d0}$, biên độ dòng điện dịch toàn phần $I_{d0}$ và cảm ứng từ cực đại $B_0$ tại mép ngoài khe tụ ($r = R$) lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p05_f04.png",
            "options": [
              "$j_{d0} \\approx 1{,}57\\text{ mA/m}^2$, $I_{d0} \\approx 31{,}6\\ \\mu\\text{A}$ và $B_0 \\approx 316\\text{ pT}$.",
              "$j_{d0} \\approx 0{,}394\\text{ mA/m}^2$, $I_{d0} \\approx 7{,}91\\ \\mu\\text{A}$ và $B_0 \\approx 19{,}8\\text{ pT}$.",
              "$j_{d0} \\approx 1{,}57\\text{ mA/m}^2$, $I_{d0} \\approx 31{,}6\\ \\mu\\text{A}$ và $B_0 \\approx 79{,}1\\text{ pT}$.",
              "$j_{d0} \\approx 1{,}11\\text{ mA/m}^2$, $I_{d0} \\approx 22{,}4\\ \\mu\\text{A}$ và $B_0 \\approx 55{,}9\\text{ pT}$."
            ],
            "answer": 2,
            "explanation": "**Lời giải chi tiết Ví dụ 2:**\n**a)** Điện trường trong lớp điện môi: $E(t) = \\dfrac{u(t)}{d} = \\dfrac{U_0}{d}\\sin(\\omega t)$ với $U_0 = 200\\sqrt{2}\\text{ V}$, $\\omega = 100\\pi\\text{ rad/s}$.\n- Mật độ dòng điện dịch: $j_d(t) = \\varepsilon\\varepsilon_0\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} = \\varepsilon\\varepsilon_0\\dfrac{U_0\\omega}{d}\\cos(\\omega t)$, nên biên độ là:\n$$j_{d0} = \\dfrac{4{,}0 \\cdot 8{,}86\\cdot 10^{-12} \\cdot 200\\sqrt{2} \\cdot 100\\cdot 3{,}14}{2{,}0\\cdot 10^{-3}} \\approx 1{,}57\\cdot 10^{-3}\\text{ A/m}^2 = 1{,}57\\text{ mA/m}^2.$$\n- Biên độ dòng điện dịch toàn phần:\n$$I_{d0} = j_{d0}\\cdot \\pi R^2 = (1{,}574\\cdot 10^{-3}) \\cdot 3{,}14 \\cdot (0{,}08)^2 \\approx 31{,}6\\ \\mu\\text{A}.$$\n**b)** Cảm ứng từ cực đại tại mép khe tụ ($r = R$, môi trường không từ tính $\\mu = 1 \\Rightarrow B = \\mu_0 H$):\n$$B_0 = \\dfrac{\\mu_0 I_{d0}}{2\\pi R} = \\dfrac{2\\cdot 10^{-7} \\cdot 31{,}63\\cdot 10^{-6}}{0{,}08} \\approx 79{,}1\\text{ pT}.$$"
          },
          {
            "id": "ch8_p2_d1_q3",
            "num": 3,
            "source": "Luyện tập 1 [Halliday Ch. 32 – P15 & P24]",
            "level": "M2",
            "passageId": null,
            "question": "Một tụ điện phẳng gồm hai bản tròn đồng trục bán kính $R = 6{,}0\\text{ cm}$, khoảng cách $d = 3{,}0\\text{ mm}$, đặt trong không khí (như hình bên). Nối tụ với nguồn sao cho hiệu điện thế giữa hai bản tăng tuyến tính theo quy luật $u(t) = 1{,}50\\cdot 10^4\\,t\\text{ (V, với } t \\text{ tính bằng s)}$. Cường độ dòng điện dịch $I_d$ và độ lớn cảm ứng từ tại $M$ ($r_M = 3{,}0\\text{ cm}$) và $N$ ($r_N = 9{,}0\\text{ cm}$) lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p05_f05.png",
            "options": [
              "$I_d \\approx 501\\text{ nA}$, $B_M \\approx 0{,}835\\text{ pT}$ và $B_N \\approx 1{,}11\\text{ pT}$.",
              "$I_d \\approx 501\\text{ nA}$, $B_M \\approx 3{,}34\\text{ pT}$ và $B_N \\approx 1{,}11\\text{ pT}$.",
              "$I_d \\approx 250\\text{ nA}$, $B_M \\approx 0{,}417\\text{ pT}$ và $B_N \\approx 0{,}556\\text{ pT}$.",
              "$I_d \\approx 501\\text{ nA}$, $B_M \\approx 1{,}67\\text{ pT}$ và $B_N \\approx 1{,}11\\text{ pT}$."
            ],
            "answer": 0,
            "explanation": "**Lời giải chi tiết Luyện tập 1:**\n**a)** Tốc độ biến thiên điện trường: $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} = \\dfrac{1}{d}\\dfrac{\\mathrm{d}u}{\\mathrm{d}t} = \\dfrac{1{,}50\\cdot 10^4}{3{,}0\\cdot 10^{-3}} = 5{,}00\\cdot 10^6\\text{ V/(m}\\cdot\\text{s)}$.\n- Mật độ dòng điện dịch: $j_d = \\varepsilon_0\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} = 8{,}86\\cdot 10^{-12} \\cdot 5{,}00\\cdot 10^6 = 44{,}3\\ \\mu\\text{A/m}^2$.\n- Cường độ dòng điện dịch: $I_d = j_d\\pi R^2 = (44{,}3\\cdot 10^{-6}) \\cdot 3{,}14 \\cdot (0{,}06)^2 \\approx 501\\text{ nA}$.\n**b)** Độ lớn cảm ứng từ:\n- Tại $M$ ($r_M = 3{,}0\\text{ cm} < R$): $B_M = \\dfrac{\\mu_0 I_d r_M}{2\\pi R^2} = \\dfrac{2\\cdot 10^{-7}\\cdot 500{,}8\\cdot 10^{-9}\\cdot 0{,}03}{(0{,}06)^2} \\approx 0{,}835\\text{ pT}$.\n- Tại $N$ ($r_N = 9{,}0\\text{ cm} > R$): $B_N = \\dfrac{\\mu_0 I_d}{2\\pi r_N} = \\dfrac{2\\cdot 10^{-7}\\cdot 500{,}8\\cdot 10^{-9}}{0{,}09} \\approx 1{,}11\\text{ pT}$."
          }
        ]
      },
      {
        "id": "p2_d2",
        "num": 2,
        "title": "Dạng 2: Năng lượng trường điện từ & Vectơ Poynting $\\vec{S} = \\vec{E}\\times\\vec{H}$ trong dây dẫn và tụ điện",
        "methods": [
          "**Dây dẫn trụ dài bán kính $a$, chiều dài $\\ell$, điện trở $R$, mang dòng không đổi $I$:** Điện trường $\\vec{E}$ dọc theo dây ($E = \\dfrac{IR}{\\ell}$), từ trường tại mặt ngoài $H(a) = \\dfrac{I}{2\\pi a}$ quấn quanh dây. Khi đó $\\vec{S} = \\vec{E}\\times\\vec{H}$ **hướng vào trục dây**, có thông lượng qua mặt trụ xung quanh bằng $\\Phi_S = S(a)\\cdot 2\\pi a\\ell = I^2 R$.",
          "**Tụ điện đang nạp/phóng:** $\\vec{E}$ hướng từ bản $+$ sang bản $-$, $\\vec{H}$ quấn quanh trục tụ theo chiều $I_d \\Rightarrow$ khi tụ đang nạp ($\\vec{E}$ tăng), $\\vec{S} = \\vec{E}\\times\\vec{H}$ hướng **từ ngoài vào trong khe tụ** (bơm năng lượng vào khe tụ với công suất $\\Phi_S = \\dfrac{\\mathrm{d}W_e}{\\mathrm{d}t}$)."
        ],
        "questions": [
          {
            "id": "ch8_p2_d2_q1",
            "num": 1,
            "source": "Ví dụ 3 [Halliday Ch. 33 – P94]",
            "level": "M3",
            "passageId": null,
            "question": "Một đoạn dây dẫn đồng hình trụ thẳng dài có bán kính tiết diện $a = 1{,}00\\text{ mm}$, chiều dài $\\ell = 2{,}00\\text{ m}$ và điện trở thuần $R = 0{,}0110\\ \\Omega$, mang dòng điện không đổi $I = 10{,}0\\text{ A}$ hướng từ trái sang phải dọc theo trục dây (như hình bên). Độ lớn vectơ Poynting $S$ tại mặt trụ ngoài ($r = a$) và thông lượng $\\Phi_S$ chảy vào qua toàn bộ mặt trụ xung quanh đoạn dây lần lượt bằng",
            "figure": "assets/figs/ch8_p06_f06.png",
            "options": [
              "$S \\approx 175\\text{ W/m}^2$ (hướng ra ngoài dây) và $\\Phi_S = 2{,}20\\text{ W}$.",
              "$S \\approx 87{,}6\\text{ W/m}^2$ (hướng dọc theo dây) và $\\Phi_S = 1{,}10\\text{ W} = I^2 R$.",
              "$S \\approx 43{,}8\\text{ W/m}^2$ (hướng vào trục dây) và $\\Phi_S = 0{,}550\\text{ W}$.",
              "$S \\approx 87{,}6\\text{ W/m}^2$ (hướng vào trục dây) và $\\Phi_S = 1{,}10\\text{ W} = I^2 R$."
            ],
            "answer": 3,
            "explanation": "**Lời giải chi tiết Ví dụ 3:**\n**a)** Tại điểm ngay trên mặt trụ ngoài ($r = a = 1{,}00\\cdot 10^{-3}\\text{ m}$):\n- Điện trường dọc trục dây (từ trái sang phải): $E = \\dfrac{U}{\\ell} = \\dfrac{IR}{\\ell} = \\dfrac{10{,}0\\cdot 0{,}0110}{2{,}00} = 0{,}0550\\text{ V/m}$.\n- Cường độ từ trường tiếp tuyến quấn quanh dây (quy tắc nắm tay phải): $H = \\dfrac{I}{2\\pi a} = \\dfrac{10{,}0}{2\\cdot 3{,}14\\cdot 1{,}00\\cdot 10^{-3}} \\approx 1592\\text{ A/m}$.\n- Do $\\vec{E}\\perp\\vec{H}$, vectơ Poynting $\\vec{S} = \\vec{E}\\times\\vec{H}$ hướng **vuông góc từ ngoài vào trục dây** với độ lớn:\n$$S = EH = 0{,}0550 \\cdot 1592{,}36 \\approx 87{,}6\\text{ W/m}^2.$$\n**b)** Thông lượng $\\Phi_S$ đi vào qua diện tích mặt trụ xung quanh $S_{\\text{xq}} = 2\\pi a\\ell$:\n$$\\Phi_S = S\\cdot 2\\pi a\\ell = \\dfrac{IR}{\\ell}\\cdot\\dfrac{I}{2\\pi a}\\cdot 2\\pi a\\ell = I^2 R = (10{,}0)^2\\cdot 0{,}0110 = 1{,}10\\text{ W} = P_J.$$"
          },
          {
            "id": "ch8_p2_d2_q2",
            "num": 2,
            "source": "Luyện tập 2 [Griffiths Ch. 8 – P8.2]",
            "level": "M3",
            "passageId": null,
            "question": "Một tụ điện phẳng gồm hai bản tròn đồng trục bán kính $R = 5{,}0\\text{ cm}$, đặt trong chân không cách nhau $d = 4{,}0\\text{ mm}$, đang được nạp điện sao cho cường độ điện trường giữa hai bản đều và tăng tuyến tính $E(t) = k_0 t$ với $k_0 = 1{,}00\\cdot 10^{10}\\text{ V/(m}\\cdot\\text{s)}$ (hình bên). Độ lớn cảm ứng từ $B(R)$ tại mặt trụ biên và thông lượng $\\Phi_S$ chảy vào khe tụ tại thời điểm $t = 0{,}50\\text{ ms}$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p06_f07.png",
            "options": [
              "$B(R) \\approx 5{,}57\\text{ nT}$ và $\\Phi_S \\approx 27{,}8\\text{ W}$ ($\\vec{S}$ hướng từ trong ra ngoài).",
              "$B(R) \\approx 2{,}78\\text{ nT}$ và $\\Phi_S \\approx 13{,}9\\text{ W} = \\dfrac{\\mathrm{d}W_e}{\\mathrm{d}t}$ ($\\vec{S}$ hướng từ ngoài vào khe tụ).",
              "$B(R) \\approx 2{,}78\\text{ nT}$ và $\\Phi_S \\approx 6{,}96\\text{ W}$ ($\\vec{S}$ hướng từ ngoài vào khe tụ).",
              "$B(R) \\approx 1{,}39\\text{ nT}$ và $\\Phi_S \\approx 13{,}9\\text{ W}$ ($\\vec{S}$ song song $\\vec{E}$)."
            ],
            "answer": 1,
            "explanation": "**Lời giải chi tiết Luyện tập 2:**\n**a)** Tại mặt trụ biên $r = R = 0{,}05\\text{ m}$:\n- Dòng điện dịch: $I_d = \\varepsilon_0\\dfrac{\\mathrm{d}E}{\\mathrm{d}t}(\\pi R^2) = \\varepsilon_0 k_0 \\pi R^2$.\n- Cường độ từ trường $H(R) = \\dfrac{I_d}{2\\pi R} = \\dfrac{1}{2}\\varepsilon_0 k_0 R = \\dfrac{1}{2}(8{,}86\\cdot 10^{-12})(10^{10})(0{,}05) = 2{,}215\\text{ mA/m}$.\n- Cảm ứng từ: $B(R) = \\mu_0 H(R) = 4\\cdot 3{,}14\\cdot 10^{-7}\\cdot 2{,}215\\cdot 10^{-3} \\approx 2{,}78\\text{ nT}$.\n- Khi $\\vec{E}$ đang tăng, $\\vec{j}_d \\uparrow\\uparrow \\vec{E}$, nên $\\vec{H}$ quấn quanh chiều $\\vec{E}$ theo quy tắc nắm tay phải $\\Rightarrow \\vec{S} = \\vec{E}\\times\\vec{H}$ hướng **vuông góc từ ngoài vào trong khe tụ**.\n**b)** Tại $t = 0{,}50\\text{ ms} = 5{,}0\\cdot 10^{-4}\\text{ s}$: $E(t) = 1{,}00\\cdot 10^{10}\\cdot 5{,}0\\cdot 10^{-4} = 5{,}0\\cdot 10^6\\text{ V/m}$.\n- Độ lớn vectơ Poynting: $S = E(t)H(R) = 5{,}0\\cdot 10^6 \\cdot 2{,}215\\cdot 10^{-3} = 11\\,075\\text{ W/m}^2 \\approx 11{,}1\\text{ kW/m}^2$.\n- Thông lượng chảy vào qua mặt trụ biên $S_{\\text{xq}} = 2\\pi R d$: $\\Phi_S = S\\cdot 2\\pi R d = 11\\,075 \\cdot 2(3{,}14)(0{,}05)(4{,}0\\cdot 10^{-3}) \\approx 13{,}9\\text{ W}$.\n- Kiểm tra tốc độ tăng năng lượng điện trường: $\\dfrac{\\mathrm{d}W_e}{\\mathrm{d}t} = \\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\dfrac{1}{2}\\varepsilon_0 k_0^2 t^2\\cdot \\pi R^2 d\\right) = \\varepsilon_0 k_0^2 t\\pi R^2 d \\approx 13{,}9\\text{ W} = \\Phi_S$!"
          }
        ]
      },
      {
        "id": "p2_d3",
        "num": 3,
        "title": "Dạng 3: Mạch dao động điện từ điều hòa $LC$ & Bảo toàn năng lượng",
        "methods": [
          "**Các thông số dao động riêng:** $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, $T_0 = 2\\pi\\sqrt{LC}$, $Q_0 = CU_0$, $I_0 = \\omega_0 Q_0 = U_0\\sqrt{\\dfrac{C}{L}}$.",
          "**Bảo toàn năng lượng tức thời:** $W = \\dfrac{Q_0^2}{2C} = \\dfrac{1}{2}CU_0^2 = \\dfrac{1}{2}LI_0^2 = \\dfrac{1}{2}Cu_C^2 + \\dfrac{1}{2}Li^2$. Từ đây suy ra nhanh $i = \\pm\\sqrt{\\dfrac{C}{L}(U_0^2 - u_C^2)}$ và tỉ số năng lượng $W_m/W_e$."
        ],
        "questions": [
          {
            "id": "ch8_p2_d3_q1",
            "num": 1,
            "source": "Ví dụ 4 [Halliday Ch. 31 – SP 31.01 & P1, P15]",
            "level": "M2",
            "passageId": null,
            "question": "Một mạch dao động điện từ lý tưởng gồm cuộn cảm thuần có độ tự cảm $L = 20{,}0\\text{ mH}$ và tụ điện có điện dung $C = 5{,}00\\ \\mu\\text{F}$ (như hình bên). Ban đầu ($t = 0$), tích điện cho tụ đến hiệu điện thế cực đại $U_0 = 12{,}0\\text{ V}$ rồi đóng khóa cho mạch dao động tự do. Cường độ dòng điện cực đại $I_0$ và bộ giá trị $(W_m, |i|)$ tại thời điểm $|u_C| = 6{,}00\\text{ V}$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p06_f08.png",
            "options": [
              "$I_0 \\approx 95{,}0\\text{ mA}$; $W_m = 270\\ \\mu\\text{J}$ và $|i| \\approx 82{,}2\\text{ mA}$.",
              "$I_0 \\approx 190\\text{ mA}$; $W_m = 180\\ \\mu\\text{J}$ và $|i| \\approx 134\\text{ mA}$.",
              "$I_0 \\approx 190\\text{ mA}$; $W_m = 270\\ \\mu\\text{J}$ và $|i| \\approx 164\\text{ mA}$.",
              "$I_0 \\approx 190\\text{ mA}$; $W_m = 90{,}0\\ \\mu\\text{J}$ và $|i| \\approx 94{,}9\\text{ mA}$."
            ],
            "answer": 2,
            "explanation": "**Lời giải chi tiết Ví dụ 4:**\n**a)** Các thông số dao động riêng:\n- $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{20{,}0\\cdot 10^{-3}\\cdot 5{,}00\\cdot 10^{-6}}} \\approx 3162\\text{ rad/s}$; chu kỳ $T_0 = \\dfrac{2\\pi}{\\omega_0} \\approx 1{,}99\\text{ ms}$.\n- $Q_0 = CU_0 = 5{,}00\\cdot 10^{-6}\\cdot 12{,}0 = 60{,}0\\ \\mu\\text{C}$.\n- $I_0 = \\omega_0 Q_0 = U_0\\sqrt{\\dfrac{C}{L}} = 12{,}0\\sqrt{\\dfrac{5{,}00\\cdot 10^{-6}}{20{,}0\\cdot 10^{-3}}} \\approx 0{,}1897\\text{ A} \\approx 190\\text{ mA}$.\n**b)** Tại thời điểm $|u_C| = 6{,}00\\text{ V} = U_0/2$:\n- Năng lượng toàn phần: $W = \\dfrac{1}{2}CU_0^2 = 0{,}5\\cdot 5{,}00\\cdot 10^{-6}\\cdot 144 = 360\\ \\mu\\text{J}$.\n- Năng lượng điện trường: $W_e = \\dfrac{1}{2}Cu_C^2 = \\dfrac{1}{4}W = 90{,}0\\ \\mu\\text{J}$.\n- Năng lượng từ trường: $W_m = W - W_e = 270\\ \\mu\\text{J}$.\n- Cường độ dòng tức thời: $|i| = \\sqrt{\\dfrac{2W_m}{L}} = \\sqrt{\\dfrac{2\\cdot 270\\cdot 10^{-6}}{20{,}0\\cdot 10^{-3}}} = \\dfrac{\\sqrt{3}}{2}I_0 \\approx 164\\text{ mA}$."
          },
          {
            "id": "ch8_p2_d3_q2",
            "num": 2,
            "source": "Luyện tập 3 [Halliday Ch. 31 – §31-1 & Ch. 25 – §25-5]",
            "level": "M3",
            "passageId": null,
            "question": "Một mạch dao động $LC$ lý tưởng gồm cuộn cảm thuần $L = 4{,}00\\text{ mH}$ và tụ điện phẳng không khí có điện dung $C_1 = 10{,}0\\text{ nF}$. Khi mạch đang dao động tự do với hiệu điện thế cực đại $U_{01} = 50{,}0\\text{ V}$, đúng vào thời điểm dòng điện đạt cực đại $I_0$ (hình vẽ), lấp đầy nhanh khe tụ bằng lớp điện môi đồng chất $\\varepsilon = 4{,}0$ (bỏ qua tổn hao). Chu kỳ mới $T_2$ và hiệu điện thế cực đại mới $U_{02}$ trên tụ lần lượt bằng",
            "figure": "assets/figs/ch8_p06_f09.png",
            "options": [
              "$T_2 \\approx 39{,}7\\ \\mu\\text{s}$ và $U_{02} = 50{,}0\\text{ V}$.",
              "$T_2 \\approx 79{,}4\\ \\mu\\text{s}$ và $U_{02} = 12{,}5\\text{ V}$.",
              "$T_2 \\approx 159\\ \\mu\\text{s}$ và $U_{02} = 25{,}0\\text{ V}$.",
              "$T_2 \\approx 79{,}4\\ \\mu\\text{s}$ và $U_{02} = 25{,}0\\text{ V}$."
            ],
            "answer": 3,
            "explanation": "**Lời giải chi tiết Luyện tập 3:**\n**a)** Trước khi đưa điện môi vào:\n- Chu kỳ $T_1 = 2\\pi\\sqrt{LC_1} = 2(3{,}14)\\sqrt{4{,}00\\cdot 10^{-3}\\cdot 10{,}0\\cdot 10^{-9}} \\approx 39{,}7\\ \\mu\\text{s}$.\n- Năng lượng toàn phần $W = \\dfrac{1}{2}C_1 U_{01}^2 = 0{,}5\\cdot 10{,}0\\cdot 10^{-9}\\cdot (50{,}0)^2 = 12{,}5\\ \\mu\\text{J}$.\n- Dòng điện cực đại $I_0 = \\sqrt{\\dfrac{2W}{L}} = \\sqrt{\\dfrac{25{,}0\\cdot 10^{-6}}{4{,}00\\cdot 10^{-3}}} \\approx 79{,}1\\text{ mA}$.\n**b)** Đúng lúc $i = I_0$, điện tích và điện trường trong tụ bằng $0$ ($q = 0, u_C = 0$), toàn bộ năng lượng nằm ở từ trường cuộn cảm ($W = \\dfrac{1}{2}LI_0^2$). Do đó việc đưa nhanh điện môi vào không sinh công và **bảo toàn nguyên vẹn năng lượng $W$**!\n- Điện dung mới $C_2 = \\varepsilon C_1 = 40{,}0\\text{ nF} \\Rightarrow T_2 = 2\\pi\\sqrt{LC_2} = 2T_1 \\approx 79{,}4\\ \\mu\\text{s}$.\n- Từ $\\dfrac{1}{2}C_2 U_{02}^2 = W = \\dfrac{1}{2}C_1 U_{01}^2 \\Rightarrow U_{02} = \\dfrac{U_{01}}{\\sqrt{\\varepsilon}} = \\dfrac{50{,}0}{\\sqrt{4{,}0}} = 25{,}0\\text{ V}$."
          }
        ]
      },
      {
        "id": "p2_d4",
        "num": 4,
        "title": "Dạng 4: Mạch dao động điện từ tắt dần $RLC$, Giảm lượng logarit $\\delta$ & Hệ số phẩm chất $Q$",
        "methods": [
          "**Bộ thông số tắt dần:** $\\beta = \\dfrac{R}{2L}$, $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$, $T = \\dfrac{2\\pi}{\\omega}$.",
          "**Độ tắt theo thời gian và theo chu kỳ:** Đường bao biên độ $A(t) = A_0 e^{-\\beta t}$. Sau $N$ chu kỳ: $\\ln\\dfrac{A_0}{A_N} = N\\delta$ với giảm lượng logarit $\\delta = \\beta T$; năng lượng giảm theo quy luật $W(t) \\approx W_0 e^{-2\\beta t}$ (tức sau $N$ chu kỳ $W_N/W_0 \\approx e^{-2N\\delta}$).",
          "**Hệ số phẩm chất:** $Q = \\dfrac{\\pi}{\\delta}$; khi tắt yếu ($\\beta \\ll \\omega_0$) dùng $Q \\approx \\dfrac{\\omega_0}{2\\beta} = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}$."
        ],
        "questions": [
          {
            "id": "ch8_p2_d4_q1",
            "num": 1,
            "source": "Ví dụ 5 [Halliday Ch. 31 – §31-2, SP 31.02 & P24, P26]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một mạch dao động $RLC$ nối tiếp gồm điện trở $R = 4{,}00\\ \\Omega$, cuộn cảm thuần $L = 40{,}0\\text{ mH}$ và tụ điện $C = 1{,}00\\ \\mu\\text{F}$. Ban đầu tích điện cho tụ đến hiệu điện thế $U_0 = 20{,}0\\text{ V}$ rồi đóng mạch tại $t = 0$ (đồ thị $u_C(t)$ như hình vẽ). Hệ số phẩm chất $Q$, thời gian $\\tau$ để biên độ hiệu điện thế giảm đi $e$ lần và phần trăm năng lượng còn lại sau $N = 10$ chu kỳ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p07_f10.png",
            "options": [
              "$Q = 50{,}0$; $\\tau = 20{,}0\\text{ ms}$ và $W_{10}/W_0 \\approx 28{,}5\\%$.",
              "$Q = 50{,}0$; $\\tau = 10{,}0\\text{ ms}$ và $W_{10}/W_0 \\approx 53{,}4\\%$.",
              "$Q = 25{,}0$; $\\tau = 20{,}0\\text{ ms}$ và $W_{10}/W_0 \\approx 28{,}5\\%$.",
              "$Q = 50{,}0$; $\\tau = 20{,}0\\text{ ms}$ và $W_{10}/W_0 \\approx 53{,}4\\%$."
            ],
            "answer": 0,
            "explanation": "**Lời giải chi tiết Ví dụ 5:**\n**a)** Bộ thông số tắt dần:\n- Hệ số tắt dần: $\\beta = \\dfrac{R}{2L} = \\dfrac{4{,}00}{2\\cdot 0{,}040} = 50{,}0\\text{ s}^{-1}$.\n- Tần số góc riêng: $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{40{,}0\\cdot 10^{-3}\\cdot 1{,}00\\cdot 10^{-6}}} = 5000\\text{ rad/s}$.\n- Tần số góc tắt dần: $\\omega = \\sqrt{\\omega_0^2 - \\beta^2} = \\sqrt{5000^2 - 50^2} \\approx 4999{,}75\\text{ rad/s} \\approx \\omega_0$.\n- Chu kỳ: $T = \\dfrac{2\\pi}{\\omega} \\approx 1{,}256\\text{ ms}$; giảm lượng logarit: $\\delta = \\beta T \\approx 0{,}0628$.\n- Hệ số phẩm chất: $Q = \\dfrac{\\pi}{\\delta} \\approx \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}} = \\dfrac{1}{4{,}00}\\sqrt{\\dfrac{40{,}0\\cdot 10^{-3}}{1{,}00\\cdot 10^{-6}}} = 50{,}0$.\n**b)** Độ tắt biên độ và năng lượng:\n- Biên độ giảm $e$ lần: $e^{-\\beta\\tau} = e^{-1} \\Rightarrow \\tau = \\dfrac{1}{\\beta} = \\dfrac{1}{50{,}0} = 0{,}0200\\text{ s} = 20{,}0\\text{ ms}$.\n- Phần trăm năng lượng còn lại sau $N = 10$ chu kỳ:\n$$\\dfrac{W_{10}}{W_0} = e^{-2N\\delta} = e^{-2\\cdot 10\\cdot 0{,}0628} = e^{-1{,}256} \\approx 0{,}285 = 28{,}5\\%.$$"
          },
          {
            "id": "ch8_p2_d4_q2",
            "num": 2,
            "source": "Luyện tập 4 [Halliday Ch. 31 – P24 & P25]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một mạch dao động tắt dần $RLC$ nối tiếp có $L = 25{,}0\\text{ mH}$ và $C = 2{,}50\\ \\mu\\text{F}$ (như hình bên). Quan sát trên dao động ký thấy sau đúng $N = 20$ chu kỳ dao động, biên độ hiệu điện thế trên tụ giảm từ $U_0 = 10{,}0\\text{ V}$ xuống còn $U_{20} = 4{,}00\\text{ V}$ (mạch tắt dần yếu $\\omega \\approx \\omega_0$). Điện trở toàn phần $R$, hệ số phẩm chất $Q$ và tổng nhiệt lượng $Q_{\\text{nhiệt}}$ tỏa ra trên $R$ trong $20$ chu kỳ đó lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p07_f11.png",
            "options": [
              "$R \\approx 1{,}46\\ \\Omega$; $Q \\approx 68{,}5$ và $Q_{\\text{nhiệt}} = 75{,}0\\ \\mu\\text{J}$.",
              "$R \\approx 2{,}92\\ \\Omega$; $Q \\approx 34{,}3$ và $Q_{\\text{nhiệt}} = 105\\ \\mu\\text{J}$.",
              "$R \\approx 1{,}46\\ \\Omega$; $Q \\approx 68{,}5$ và $Q_{\\text{nhiệt}} = 105\\ \\mu\\text{J}$.",
              "$R \\approx 0{,}730\\ \\Omega$; $Q \\approx 137$ và $Q_{\\text{nhiệt}} = 125\\ \\mu\\text{J}$."
            ],
            "answer": 2,
            "explanation": "**Lời giải chi tiết Luyện tập 4:**\n**a)** Giảm lượng logarit: $\\delta = \\dfrac{1}{N}\\ln\\dfrac{U_0}{U_{20}} = \\dfrac{1}{20}\\ln\\dfrac{10{,}0}{4{,}00} = \\dfrac{\\ln 2{,}5}{20} \\approx 0{,}0458$.\n- Tần số góc riêng: $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{25{,}0\\cdot 10^{-3}\\cdot 2{,}50\\cdot 10^{-6}}} = 4000\\text{ rad/s} \\Rightarrow T_0 = \\dfrac{2\\pi}{\\omega_0} \\approx 1{,}57\\text{ ms}$.\n- Hệ số tắt dần: $\\beta = \\dfrac{\\delta}{T_0} \\approx \\dfrac{0{,}04581}{1{,}570\\cdot 10^{-3}} \\approx 29{,}2\\text{ s}^{-1}$ (thỏa mãn $\\beta \\ll \\omega_0$!).\n- Điện trở toàn phần: $R = 2L\\beta = 2(25{,}0\\cdot 10^{-3})(29{,}18) \\approx 1{,}46\\ \\Omega$.\n**b)** Hệ số phẩm chất và nhiệt lượng tỏa ra:\n- $Q = \\dfrac{\\pi}{\\delta} \\approx \\dfrac{3{,}14}{0{,}04581} \\approx 68{,}5$.\n- Tổng nhiệt lượng tỏa ra trên $R$ bằng độ giảm năng lượng điện từ của mạch:\n$$Q_{\\text{nhiệt}} = W_0 - W_{20} = \\dfrac{1}{2}C(U_0^2 - U_{20}^2) = 0{,}5\\cdot 2{,}50\\cdot 10^{-6}\\cdot (10{,}0^2 - 4{,}00^2) = 105\\ \\mu\\text{J}.$$"
          }
        ]
      },
      {
        "id": "p2_d5",
        "num": 5,
        "title": "Dạng 5: Sóng điện từ phẳng đơn sắc, Biểu thức $\\vec{E}(x,t), \\vec{B}(x,t)$ & Cường độ sóng $I$",
        "methods": [
          "**Phương trình sóng & Hướng tam diện thuận:** Viết $\\vec{E}(\\vec{r}, t) = \\vec{E}_0\\cos(\\omega t - \\vec{k}\\cdot\\vec{r})$ và $\\vec{B}(\\vec{r}, t) = \\vec{B}_0\\cos(\\omega t - \\vec{k}\\cdot\\vec{r})$, trong đó $\\vec{E}_0\\times\\vec{B}_0$ cùng hướng vectơ sóng $\\vec{k}$ (hướng truyền $\\vec{v}$), $k = \\dfrac{2\\pi}{\\lambda} = \\dfrac{\\omega}{v}$ và $B_0 = \\dfrac{\\sqrt{\\varepsilon}}{\\sqrt{\\mu}c}E_0$.",
          "**Mật độ năng lượng & Cường độ sóng:** $\\langle w\\rangle = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E_0^2 = \\dfrac{B_0^2}{2\\mu\\mu_0}$ và $I = \\langle S\\rangle = \\langle w\\rangle v = \\dfrac{E_0 B_0}{2\\mu\\mu_0}$. Với nguồn phát đẳng hướng công suất $P$ ở khoảng cách $r$: $I = \\dfrac{P}{4\\pi r^2}$."
        ],
        "questions": [
          {
            "id": "ch8_p2_d5_q1",
            "num": 1,
            "source": "Ví dụ 6 [Halliday Ch. 33 – §33-1 & P10, P11]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một sóng điện từ phẳng đơn sắc tần số $f = 50{,}0\\text{ MHz}$ truyền trong chân không dọc theo chiều dương trục $+Oy$. Tại thời điểm và vị trí có pha dao động bằng $0$, vectơ cường độ điện trường hướng dọc $+Oz$ với biên độ $E_0 = 120\\text{ V/m}$ (hệ trục thuận tay phải $Oxyz$ như hình vẽ). Biểu thức cảm ứng từ $\\vec{B}(y,t)$ và cường độ sóng điện từ $I$ lần lượt là",
            "figure": "assets/figs/ch8_custom_05.png",
            "options": [
              "$\\vec{B}(y,t) = -0{,}400\\cdot 10^{-6}\\cos(3{,}14\\cdot 10^8 t - 1{,}05 y)\\,\\vec{i}\\text{ (T)}$ và $I \\approx 19{,}1\\text{ W/m}^2$.",
              "$\\vec{B}(y,t) = 0{,}400\\cdot 10^{-6}\\cos(3{,}14\\cdot 10^8 t - 1{,}05 y)\\,\\vec{i}\\text{ (T)}$ và $I \\approx 19{,}1\\text{ W/m}^2$.",
              "$\\vec{B}(y,t) = 0{,}400\\cdot 10^{-6}\\cos(3{,}14\\cdot 10^8 t - 1{,}05 y)\\,\\vec{i}\\text{ (T)}$ và $I \\approx 38{,}3\\text{ W/m}^2$.",
              "$\\vec{B}(y,t) = 0{,}400\\cdot 10^{-6}\\cos(3{,}14\\cdot 10^8 t + 1{,}05 y)\\,\\vec{k}\\text{ (T)}$ và $I \\approx 19{,}1\\text{ W/m}^2$."
            ],
            "answer": 1,
            "explanation": "**Lời giải chi tiết Ví dụ 6:**\n**a)** Các thông số sóng:\n- Bước sóng: $\\lambda = \\dfrac{c}{f} = \\dfrac{3{,}00\\cdot 10^8}{50{,}0\\cdot 10^6} = 6{,}00\\text{ m}$.\n- Số sóng: $k = \\dfrac{2\\pi}{\\lambda} = \\dfrac{2\\cdot 3{,}14}{6{,}00} \\approx 1{,}05\\text{ rad/m}$; tần số góc $\\omega = 2\\pi f = 3{,}14\\cdot 10^8\\text{ rad/s}$.\n- Biên độ cảm ứng từ: $B_0 = \\dfrac{E_0}{c} = \\dfrac{120}{3{,}00\\cdot 10^8} = 0{,}400\\ \\mu\\text{T}$.\n- Hướng tam diện thuận: $\\vec{E} \\uparrow\\uparrow +Oz$ ($\\vec{k}$), $\\vec{v} \\uparrow\\uparrow +Oy$ ($\\vec{j}$). Vì $\\vec{k}\\times\\vec{i} = \\vec{j}$ nên $\\vec{B}$ hướng dọc $+Ox$ ($\\vec{i}$).\n- Biểu thức sóng truyền theo $+Oy$: $\\vec{E}(y,t) = 120\\cos(3{,}14\\cdot 10^8 t - 1{,}05 y)\\,\\vec{k}\\text{ (V/m)}$ và $\\vec{B}(y,t) = 0{,}400\\cdot 10^{-6}\\cos(3{,}14\\cdot 10^8 t - 1{,}05 y)\\,\\vec{i}\\text{ (T)}$.\n**b)** Mật độ năng lượng trung bình và cường độ sóng:\n- $\\langle w\\rangle = \\dfrac{1}{2}\\varepsilon_0 E_0^2 = 0{,}5\\cdot 8{,}86\\cdot 10^{-12}\\cdot (120)^2 \\approx 63{,}8\\text{ nJ/m}^3$.\n- $I = \\langle w\\rangle c \\approx 63{,}79\\cdot 10^{-9}\\cdot 3{,}00\\cdot 10^8 \\approx 19{,}1\\text{ W/m}^2$."
          },
          {
            "id": "ch8_p2_d5_q2",
            "num": 2,
            "source": "Ví dụ 7 [Halliday Ch. 33 – P15 & P17]",
            "level": "M2",
            "passageId": null,
            "question": "Một ăng-ten của vệ tinh truyền thông phát sóng điện từ đẳng hướng ra không gian chân không xung quanh với công suất bức xạ trung bình $P = 20{,}0\\text{ kW}$. Tại một trạm thu cách nguồn $r = 10{,}0\\text{ km}$ có chảo thu diện tích hứng hiệu dụng $S_{\\text{thu}} = 2{,}50\\text{ m}^2$ hướng vuông góc với phương truyền sóng (hình bên). Cường độ sóng $I$, biên độ $E_0$ tại trạm và tổng năng lượng $W_{\\text{thu}}$ chảo thu được trong $\\Delta t = 1{,}00\\text{ phút}$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_custom_06.png",
            "options": [
              "$I \\approx 15{,}9\\ \\mu\\text{W/m}^2$, $E_0 \\approx 109\\text{ mV/m}$ và $W_{\\text{thu}} \\approx 39{,}8\\ \\mu\\text{J}$.",
              "$I \\approx 15{,}9\\ \\mu\\text{W/m}^2$, $E_0 \\approx 77{,}4\\text{ mV/m}$ và $W_{\\text{thu}} \\approx 2{,}39\\text{ mJ}$.",
              "$I \\approx 63{,}7\\ \\mu\\text{W/m}^2$, $E_0 \\approx 219\\text{ mV/m}$ và $W_{\\text{thu}} \\approx 9{,}55\\text{ mJ}$.",
              "$I \\approx 15{,}9\\ \\mu\\text{W/m}^2$, $E_0 \\approx 109\\text{ mV/m}$ và $W_{\\text{thu}} \\approx 2{,}39\\text{ mJ}$."
            ],
            "answer": 3,
            "explanation": "**Lời giải chi tiết Ví dụ 7:**\n**a)** Sóng phát đẳng hướng qua mặt cầu diện tích $4\\pi r^2$:\n- Cường độ sóng: $I = \\dfrac{P}{4\\pi r^2} = \\dfrac{20{,}0\\cdot 10^3}{4\\cdot 3{,}14\\cdot (10{,}0\\cdot 10^3)^2} \\approx 15{,}9\\ \\mu\\text{W/m}^2$.\n- Biên độ điện trường: $E_0 = \\sqrt{\\dfrac{2I}{\\varepsilon_0 c}} = \\sqrt{\\dfrac{2\\cdot 15{,}92\\cdot 10^{-6}}{8{,}86\\cdot 10^{-12}\\cdot 3{,}00\\cdot 10^8}} \\approx 0{,}1095\\text{ V/m} \\approx 109\\text{ mV/m}$ (và $B_0 = E_0/c \\approx 365\\text{ pT}$).\n**b)** Năng lượng thu được trong $\\Delta t = 1{,}00\\text{ phút} = 60{,}0\\text{ s}$:\n$$W_{\\text{thu}} = I\\cdot S_{\\text{thu}}\\cdot\\Delta t = (15{,}92\\cdot 10^{-6})(2{,}50)(60{,}0) \\approx 2{,}39\\cdot 10^{-3}\\text{ J} = 2{,}39\\text{ mJ}.$$"
          },
          {
            "id": "ch8_p2_d5_q3",
            "num": 3,
            "source": "Luyện tập 5 [Giancoli Ch. 22 – §22-3 & Halliday Ch. 33 – §33-1, §33-5]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một sóng điện từ phẳng đơn sắc có bước sóng trong chân không $\\lambda_0 = 600\\text{ nm}$ truyền vào một khối thủy tinh đồng chất trong suốt có hằng số điện môi $\\varepsilon = 2{,}25$ (coi $\\mu = 1{,}00$). Tại một điểm bên trong khối thủy tinh, cường độ sóng đo được là $I = 1{,}50\\text{ kW/m}^2$ (hình vẽ). Bước sóng $\\lambda$, biên độ điện trường $E_0$ và biên độ cảm ứng từ $B_0$ bên trong khối thủy tinh lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p08_f14.png",
            "options": [
              "$\\lambda = 400\\text{ nm}$, $E_0 \\approx 868\\text{ V/m}$ và $B_0 \\approx 4{,}34\\ \\mu\\text{T}$.",
              "$\\lambda = 400\\text{ nm}$, $E_0 \\approx 868\\text{ V/m}$ và $B_0 \\approx 2{,}89\\ \\mu\\text{T}$.",
              "$\\lambda = 267\\text{ nm}$, $E_0 \\approx 1063\\text{ V/m}$ và $B_0 \\approx 3{,}54\\ \\mu\\text{T}$.",
              "$\\lambda = 400\\text{ nm}$, $E_0 \\approx 614\\text{ V/m}$ và $B_0 \\approx 3{,}07\\ \\mu\\text{T}$."
            ],
            "answer": 0,
            "explanation": "**Lời giải chi tiết Luyện tập 5:**\n**a)** Chiết suất thủy tinh: $n = \\sqrt{\\varepsilon\\mu} = \\sqrt{2{,}25} = 1{,}50$.\n- Vận tốc truyền sóng: $v = \\dfrac{c}{n} = \\dfrac{3{,}00\\cdot 10^8}{1{,}50} = 2{,}00\\cdot 10^8\\text{ m/s}$.\n- Bước sóng trong thủy tinh: $\\lambda = \\dfrac{\\lambda_0}{n} = \\dfrac{600}{1{,}50} = 400\\text{ nm}$.\n**b)** Biên độ trường trong thủy tinh ($I = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 v E_0^2 = \\dfrac{E_0^2}{2\\mu_0 v}$):\n- $E_0 = \\sqrt{\\dfrac{2I}{\\varepsilon\\varepsilon_0 v}} = \\sqrt{\\dfrac{2\\cdot 1500}{2{,}25\\cdot 8{,}86\\cdot 10^{-12}\\cdot 2{,}00\\cdot 10^8}} \\approx 867{,}4\\text{ V/m}$ (dùng $E_0 = \\sqrt{2\\mu_0 v I}$ cho $868{,}1\\text{ V/m} \\approx 868\\text{ V/m}$).\n- Cảnh giác Bẫy #5 ($B_0 = E_0/v$, không chia cho $c$!): $B_0 = \\dfrac{E_0}{v} \\approx \\dfrac{868}{2{,}00\\cdot 10^8} \\approx 4{,}34\\ \\mu\\text{T}$."
          }
        ]
      },
      {
        "id": "p2_d6",
        "num": 6,
        "title": "Dạng 6: Áp suất bức xạ & Lực bức xạ điện từ (Hấp thụ, Phản xạ toàn phần & Phản xạ một phần)",
        "methods": [
          "**Chiếu vuông góc ($\\theta = 0^\\circ$):** Với chùm bức xạ cường độ $I$, công suất $P$ chiếu vuông góc lên mặt có hệ số phản xạ $\\rho_r$ ($0 \\le \\rho_r \\le 1$): $$p = (1 + \\rho_r)\\dfrac{I}{c}; \\qquad F = (1 + \\rho_r)\\dfrac{P}{c}.$$ (Hấp thụ toàn phần $\\rho_r = 0 \\Rightarrow p = I/c$; phản xạ toàn phần $\\rho_r = 1 \\Rightarrow p = 2I/c$.)",
          "**Chiếu xiên góc $\\theta$ so với pháp tuyến — Phân biệt 2 tình huống:**\n• **Chùm tia hẹp công suất $P$ nằm trọn trên gương:** Công suất hứng không đổi là $P$, thành phần lực pháp tuyến $F_\\perp = (1 + \\rho_r)\\dfrac{P\\cos\\theta}{c}$.\n• **Tấm phẳng diện tích $A$ nằm trong chùm sáng rộng cường độ đều $I$:** Công suất hứng giảm còn $P_{\\text{nhận}} = IA\\cos\\theta$, do đó $F_\\perp = (1 + \\rho_r)\\dfrac{IA\\cos^2\\theta}{c}$."
        ],
        "questions": [
          {
            "id": "ch8_p2_d6_q1",
            "num": 1,
            "source": "Ví dụ 8 [Halliday Ch. 33 – §33-3 & P19, P25]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một chùm tia laser liên tục có công suất $P = 12{,}0\\text{ W}$ và tiết diện tròn đường kính $d = 2{,}00\\text{ mm}$ chiếu vuông góc lên một tấm gương phẳng đặt trong chân không có hệ số phản xạ $\\rho_r = 0{,}80$. Áp suất bức xạ $p$, lực bức xạ $F$ khi chiếu vuông góc và thành phần lực vuông góc $F_\\perp$ khi xoay gương góc $\\theta = 30^\\circ$ (vẫn hứng trọn chùm tia như hình vẽ) lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p08_f15.png",
            "options": [
              "$p \\approx 22{,}9\\text{ mPa}$, $F = 72{,}0\\text{ nN}$ và $F_\\perp = 54{,}0\\text{ nN}$.",
              "$p \\approx 22{,}9\\text{ mPa}$, $F = 72{,}0\\text{ nN}$ và $F_\\perp \\approx 62{,}4\\text{ nN}$.",
              "$p \\approx 12{,}7\\text{ mPa}$, $F = 40{,}0\\text{ nN}$ và $F_\\perp \\approx 34{,}6\\text{ nN}$.",
              "$p \\approx 25{,}5\\text{ mPa}$, $F = 80{,}0\\text{ nN}$ và $F_\\perp \\approx 69{,}3\\text{ nN}$."
            ],
            "answer": 1,
            "explanation": "**Lời giải chi tiết Ví dụ 8:**\n**a)** Khi chiếu vuông góc:\n- Tiết diện chùm laser: $S = \\dfrac{\\pi d^2}{4} = \\dfrac{3{,}14\\cdot (2{,}00\\cdot 10^{-3})^2}{4} = 3{,}14\\cdot 10^{-6}\\text{ m}^2$.\n- Cường độ sóng: $I = \\dfrac{P}{S} = \\dfrac{12{,}0}{3{,}14\\cdot 10^{-6}} \\approx 3{,}82\\cdot 10^6\\text{ W/m}^2$.\n- Áp suất bức xạ: $p = (1 + \\rho_r)\\dfrac{I}{c} = (1 + 0{,}80)\\dfrac{3{,}822\\cdot 10^6}{3{,}00\\cdot 10^8} \\approx 22{,}9\\text{ mPa}$.\n- Lực bức xạ: $F = (1 + \\rho_r)\\dfrac{P}{c} = 1{,}80\\cdot\\dfrac{12{,}0}{3{,}00\\cdot 10^8} = 72{,}0\\text{ nN}$.\n**b)** Khi xoay gương góc $\\theta = 30^\\circ$ nhưng vẫn hứng trọn chùm tia hẹp công suất $P$:\n$$F_\\perp = (1 + \\rho_r)\\dfrac{P\\cos 30^\\circ}{c} = F\\cos 30^\\circ = 72{,}0 \\cdot \\dfrac{\\sqrt{3}}{2} \\approx 62{,}4\\text{ nN}.$$"
          },
          {
            "id": "ch8_p2_d6_q2",
            "num": 2,
            "source": "Luyện tập 6 [Halliday Ch. 33 – P23 & P26]",
            "level": "M3",
            "passageId": null,
            "question": "Một đĩa tròn phẳng siêu nhẹ có khối lượng $m = 2{,}00\\text{ mg}$ và bán kính $R = 5{,}0\\text{ mm}$, mặt dưới của đĩa được phủ lớp phản xạ có hệ số phản xạ $\\rho_r = 0{,}90$. Chiếu một chùm tia laser thẳng đứng từ dưới lên trùm kín toàn bộ mặt dưới của đĩa để giữ cho đĩa lơ lửng cân bằng ổn định trong chân không (như hình bên). Công suất tối thiểu $P$ và cường độ sóng điện từ $I$ của chùm laser tại mặt dưới đĩa lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch8_p08_f16.png",
            "options": [
              "$P \\approx 2{,}94\\text{ kW}$ và $I \\approx 37{,}5\\text{ MW/m}^2$.",
              "$P \\approx 5{,}89\\text{ kW}$ và $I \\approx 75{,}0\\text{ MW/m}^2$.",
              "$P \\approx 3{,}10\\text{ kW}$ và $I \\approx 39{,}5\\text{ MW/m}^2$.",
              "$P \\approx 3{,}10\\text{ kW}$ và $I \\approx 19{,}7\\text{ MW/m}^2$."
            ],
            "answer": 2,
            "explanation": "**Lời giải chi tiết Luyện tập 6:**\n**a)** Điều kiện cân bằng lơ lửng của đĩa: lực bức xạ hướng lên cân bằng trọng lực hướng xuống:\n- $F = mg = (2{,}00\\cdot 10^{-6})(9{,}81) = 19{,}62\\ \\mu\\text{N}$.\n- Từ $F = (1 + \\rho_r)\\dfrac{P}{c} \\Rightarrow P = \\dfrac{Fc}{1 + \\rho_r} = \\dfrac{19{,}62\\cdot 10^{-6}\\cdot 3{,}00\\cdot 10^8}{1 + 0{,}90} \\approx 3098\\text{ W} \\approx 3{,}10\\text{ kW}$.\n**b)** Áp suất bức xạ và cường độ sóng tại mặt dưới đĩa (diện tích $A = \\pi R^2 = 3{,}14\\cdot (5{,}0\\cdot 10^{-3})^2 = 7{,}85\\cdot 10^{-5}\\text{ m}^2$):\n- $p = \\dfrac{F}{A} = \\dfrac{19{,}62\\cdot 10^{-6}}{7{,}85\\cdot 10^{-5}} \\approx 0{,}250\\text{ Pa}$.\n- $I = \\dfrac{P}{A} = \\dfrac{3097{,}9}{7{,}85\\cdot 10^{-5}} \\approx 39{,}5\\cdot 10^6\\text{ W/m}^2 = 39{,}5\\text{ MW/m}^2$."
          }
        ]
      }
    ]
  },
  "part3": {
    "id": "p3",
    "title": "PHẦN III. TRẮC NGHIỆM TỔNG HỢP CHUẨN FORM THI CK (16 CÂU) (12 Câu độc lập & 02 Chùm ngữ cảnh)",
    "passages": {
      "g1": {
        "title": "Dữ kiện dùng chung cho Câu 13 và Câu 14 (Sóng điện từ phẳng đơn sắc truyền qua môi trường điện môi)",
        "text": "Một sóng điện từ phẳng đơn sắc tần số $f = 3{,}00\\cdot 10^{14}\\text{ Hz}$ truyền từ chân không vào bên trong một khối điện môi đồng chất không từ tính ($\\mu = 1{,}00$) có hằng số điện môi $\\varepsilon = 4{,}00$ (như hình bên). Cường độ sóng điện từ đo được bên trong môi trường điện môi là $I = 12{,}0\\text{ W/m}^2$.",
        "figure": "assets/figs/ch8_p10_f18.png"
      },
      "g2": {
        "title": "Dữ kiện dùng chung cho Câu 15 và Câu 16 (Áp suất & Lực bức xạ của chùm tia laser)",
        "text": "Một chùm tia laser có công suất không đổi $P = 30{,}0\\text{ W}$ và tiết diện chùm tia đều $S = 6{,}00\\text{ mm}^2$ chiếu vào một tấm phẳng đặt trong chân không. Khi tấm đặt nghiêng, toàn bộ tiết diện chùm tia vẫn rơi trọn lên bề mặt tấm (như hình bên).",
        "figure": "assets/figs/ch8_p10_f19.png"
      }
    },
    "questions": [
      {
        "id": "ch8_p3_q1",
        "num": 1,
        "source": "Luận điểm II Maxwell",
        "level": "M1",
        "passageId": null,
        "question": "Phát biểu nào sau đây là **đúng** khi nói về bản chất và tính chất của dòng điện dịch $\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t}$ theo lý thuyết trường điện từ Maxwell?",
        "figure": null,
        "options": [
          "Dòng điện dịch luôn gắn liền với chuyển động có hướng của các hạt mang điện tự do và tỏa nhiệt Joule.",
          "Dòng điện dịch sinh ra từ trường xoáy tương tự dòng điện dẫn nhưng không tỏa nhiệt Joule trong chân không.",
          "Dòng điện dịch chỉ tồn tại bên trong chất điện môi có phân cực, luôn bằng không trong chân không.",
          "Đường sức từ trường do dòng điện dịch sinh ra luôn là các đường cong hở xuất phát từ bản dương sang bản âm."
        ],
        "answer": 1,
        "explanation": "Theo Luận điểm II Maxwell, dòng điện dịch $\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t}$ tồn tại ở mọi nơi có điện trường biến thiên (kể cả trong chân không), sinh ra từ trường xoáy (đường sức khép kín) tương tự dòng điện dẫn nhưng không gắn với chuyển động của hạt mang điện tự do nên không gây tỏa nhiệt Joule trong chân không."
      },
      {
        "id": "ch8_p3_q2",
        "num": 2,
        "source": "Halliday Ch. 32 – P26 & P63",
        "level": "M2",
        "passageId": null,
        "question": "Một tụ điện phẳng gồm hai bản tròn đồng trục bán kính $R = 10{,}0\\text{ cm}$ đặt trong không khí, đang được nạp điện bằng dòng điện dẫn không đổi $I = 3{,}14\\text{ A}$. Bỏ qua hiệu ứng mép, mật độ dòng điện dịch $j_d$ và tốc độ biến thiên cường độ điện trường $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t}$ trong khe tụ lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$j_d = 100\\text{ A/m}^2$ và $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} \\approx 5{,}64\\cdot 10^{12}\\text{ V/(m}\\cdot\\text{s)}$.",
          "$j_d = 50{,}0\\text{ A/m}^2$ và $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} \\approx 1{,}13\\cdot 10^{13}\\text{ V/(m}\\cdot\\text{s)}$.",
          "$j_d = 200\\text{ A/m}^2$ và $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} \\approx 2{,}26\\cdot 10^{13}\\text{ V/(m}\\cdot\\text{s)}$.",
          "$j_d = 100\\text{ A/m}^2$ và $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} \\approx 1{,}13\\cdot 10^{13}\\text{ V/(m}\\cdot\\text{s)}$."
        ],
        "answer": 3,
        "explanation": "Ta có $I_d = I = 3{,}14\\text{ A}$, diện tích bản tụ $S = \\pi R^2 = 3{,}14\\cdot (0{,}10)^2 = 0{,}0314\\text{ m}^2$.\n- Mật độ dòng điện dịch: $j_d = \\dfrac{I_d}{S} = \\dfrac{3{,}14}{0{,}0314} = 100\\text{ A/m}^2$.\n- Tốc độ biến thiên điện trường: $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} = \\dfrac{j_d}{\\varepsilon_0} = \\dfrac{100}{8{,}86\\cdot 10^{-12}} \\approx 1{,}13\\cdot 10^{13}\\text{ V/(m}\\cdot\\text{s)}$."
      },
      {
        "id": "ch8_p3_q3",
        "num": 3,
        "source": "Hệ 4 phương trình Maxwell",
        "level": "M1",
        "passageId": null,
        "question": "Trong hệ bốn phương trình Maxwell dạng tích phân, phương trình nào sau đây biểu diễn trực tiếp Luận điểm II của Maxwell (định lý Maxwell–Ampère về dòng điện toàn phần sinh từ trường)?",
        "figure": null,
        "options": [
          "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\iint_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot\\mathrm{d}\\vec{S}$.",
          "$\\displaystyle\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -\\iint_{(S)} \\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot\\mathrm{d}\\vec{S}$.",
          "$\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\iiint_V \\rho\\,\\mathrm{d}V$.",
          "$\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$."
        ],
        "answer": 0,
        "explanation": "Định lý Maxwell–Ampère (Luận điểm II) cho lưu số cường độ từ trường $\\vec{H}$ dọc đường cong kín $(C)$ bằng dòng điện toàn phần (dòng dẫn + dòng dịch) xuyên qua mặt $(S)$ tựa lên $(C)$: $\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\iint_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot\\mathrm{d}\\vec{S}$."
      },
      {
        "id": "ch8_p3_q4",
        "num": 4,
        "source": "Từ trường trong tụ điện bản tròn",
        "level": "M2",
        "passageId": null,
        "question": "Một tụ điện phẳng gồm hai bản tròn đồng trục bán kính $R = 12{,}0\\text{ cm}$ đặt trong không khí, đang phóng điện với cường độ dòng tức thời $I = 6{,}00\\text{ A}$. Gọi $B_1$ là độ lớn cảm ứng từ tại điểm $M$ nằm trong khe tụ cách trục tụ khoảng $r_1 = 4{,}0\\text{ cm}$ và $B_2$ là độ lớn cảm ứng từ tại điểm $N$ nằm ngoài khe tụ cách trục tụ khoảng $r_2 = 18{,}0\\text{ cm}$. Tỉ số $\\dfrac{B_1}{B_2}$ bằng",
        "figure": null,
        "options": [
          "$0{,}22$.",
          "$0{,}33$.",
          "$0{,}50$.",
          "$1{,}50$."
        ],
        "answer": 2,
        "explanation": "Áp dụng định lý Maxwell–Ampère cho hai vùng:\n- Bên trong khe tụ ($r_1 = 4{,}0\\text{ cm} < R$): $B_1 = \\dfrac{\\mu_0 I r_1}{2\\pi R^2}$.\n- Bên ngoài khe tụ ($r_2 = 18{,}0\\text{ cm} > R$): $B_2 = \\dfrac{\\mu_0 I}{2\\pi r_2}$.\nLập tỉ số:\n$$\\dfrac{B_1}{B_2} = \\dfrac{r_1 r_2}{R^2} = \\dfrac{4{,}0 \\cdot 18{,}0}{(12{,}0)^2} = \\dfrac{72}{144} = 0{,}50.$$"
      },
      {
        "id": "ch8_p3_q5",
        "num": 5,
        "source": "Hướng vectơ Poynting trên dây dẫn",
        "level": "M2",
        "passageId": null,
        "question": "Một dây dẫn trụ thẳng dài bán kính $a$ đặt dọc theo trục $Oz$ mang dòng điện không đổi $I$ chạy theo chiều dương $+Oz$ dưới tác dụng của điện trường $\\vec{E}$ cùng hướng $+Oz$ (như hình bên). Tại một điểm $M$ nằm ngay trên mặt trụ ngoài của dây dẫn, vectơ Poynting $\\vec{S} = \\vec{E}\\times\\vec{H}$ có hướng",
        "figure": "assets/figs/ch8_custom_01.png",
        "options": [
          "dọc theo chiều dòng điện $+Oz$.",
          "vuông góc hướng vào trục dây dẫn (từ ngoài vào lõi).",
          "vuông góc hướng từ trục dây dẫn ra không gian ngoài.",
          "tiếp tuyến với chu vi mặt cắt ngang theo quy tắc nắm tay phải."
        ],
        "answer": 1,
        "explanation": "Theo quy tắc nắm tay phải với dòng điện hướng dọc $+Oz$, tại điểm $M$ trên mặt trụ ngoài, vectơ $\\vec{H}$ tiếp tuyến với chu vi mặt trụ theo chiều ngược kim đồng hồ nhìn từ $+z$ xuống. Áp dụng quy tắc vặn nút chai cho $\\vec{S} = \\vec{E}\\times\\vec{H}$ (với $\\vec{E}$ dọc $+Oz$), ta thu được $\\vec{S}$ hướng **vuông góc từ không gian ngoài vào trục dây dẫn**."
      },
      {
        "id": "ch8_p3_q6",
        "num": 6,
        "source": "Halliday Ch. 33 – P94",
        "level": "M2",
        "passageId": null,
        "question": "Một đoạn dây dẫn thẳng đồng chất chiều dài $\\ell = 5{,}00\\text{ m}$, bán kính tiết diện $a = 1{,}50\\text{ mm}$, điện trở $R = 0{,}20\\ \\Omega$, mang dòng điện không đổi $I = 15{,}0\\text{ A}$. Độ lớn vectơ Poynting $S$ tại bề mặt ngoài của dây dẫn xấp xỉ bằng",
        "figure": null,
        "options": [
          "$955\\text{ W/m}^2$.",
          "$478\\text{ W/m}^2$.",
          "$1\\,910\\text{ W/m}^2$.",
          "$191\\text{ W/m}^2$."
        ],
        "answer": 0,
        "explanation": "Công suất tỏa nhiệt Joule trên đoạn dây bằng thông lượng Poynting đi vào qua diện tích mặt trụ xung quanh $2\\pi a\\ell$:\n$$S = \\dfrac{P_J}{2\\pi a\\ell} = \\dfrac{I^2 R}{2\\pi a\\ell} = \\dfrac{(15{,}0)^2 \\cdot 0{,}20}{2\\cdot 3{,}14\\cdot (1{,}50\\cdot 10^{-3})\\cdot 5{,}00} = \\dfrac{45{,}0}{0{,}0471} \\approx 955\\text{ W/m}^2.$$"
      },
      {
        "id": "ch8_p3_q7",
        "num": 7,
        "source": "Mạch dao động LC",
        "level": "M2",
        "passageId": null,
        "question": "Một mạch dao động điện từ lý tưởng $LC$ có độ tự cảm $L = 25{,}0\\text{ mH}$ và điện dung $C = 40{,}0\\ \\mu\\text{F}$. Khi hiệu điện thế cực đại trên tụ điện là $U_0 = 25{,}0\\text{ V}$, cường độ dòng điện cực đại $I_0$ và chu kỳ dao động riêng $T_0$ của mạch xấp xỉ bằng",
        "figure": null,
        "options": [
          "$I_0 = 0{,}50\\text{ A}$ và $T_0 = 6{,}28\\text{ ms}$.",
          "$I_0 = 1{,}00\\text{ A}$ và $T_0 = 3{,}14\\text{ ms}$.",
          "$I_0 = 2{,}00\\text{ A}$ và $T_0 = 1{,}00\\text{ ms}$.",
          "$I_0 = 1{,}00\\text{ A}$ và $T_0 = 6{,}28\\text{ ms}$."
        ],
        "answer": 3,
        "explanation": "Áp dụng công thức mạch dao động $LC$ lý tưởng:\n- Cường độ dòng điện cực đại: $I_0 = U_0\\sqrt{\\dfrac{C}{L}} = 25{,}0\\sqrt{\\dfrac{40{,}0\\cdot 10^{-6}}{25{,}0\\cdot 10^{-3}}} = 25{,}0\\cdot 0{,}0400 = 1{,}00\\text{ A}$.\n- Chu kỳ dao động riêng: $T_0 = 2\\pi\\sqrt{LC} = 2(3{,}14)\\sqrt{25{,}0\\cdot 10^{-3}\\cdot 40{,}0\\cdot 10^{-6}} = 6{,}28\\cdot 10^{-3}\\text{ s} = 6{,}28\\text{ ms}$."
      },
      {
        "id": "ch8_p3_q8",
        "num": 8,
        "source": "Năng lượng mạch LC",
        "level": "M1–M2",
        "passageId": null,
        "question": "Trong một mạch dao động điện từ $LC$ lý tưởng đang dao động tự do, tại thời điểm hiệu điện thế tức thời trên hai bản tụ điện có độ lớn bằng một nửa hiệu điện thế cực đại ($|u_C| = \\dfrac{1}{2}U_0$), tỉ số giữa năng lượng từ trường $W_m$ trong cuộn cảm và năng lượng điện trường $W_e$ trong tụ điện bằng",
        "figure": null,
        "options": [
          "$\\dfrac{1}{3}$.",
          "$2$.",
          "$3$.",
          "$4$."
        ],
        "answer": 2,
        "explanation": "Ta có $W_e = \\dfrac{1}{2}Cu_C^2 = \\dfrac{1}{2}C\\left(\\dfrac{U_0}{2}\\right)^2 = \\dfrac{1}{4}W$. Theo định luật bảo toàn năng lượng, $W_m = W - W_e = \\dfrac{3}{4}W$. Do đó $\\dfrac{W_m}{W_e} = \\dfrac{3/4}{1/4} = 3$."
      },
      {
        "id": "ch8_p3_q9",
        "num": 9,
        "source": "Dao động tắt dần RLC",
        "level": "M3",
        "passageId": null,
        "question": "Một mạch dao động $RLC$ nối tiếp tắt dần yếu có $L = 10{,}0\\text{ mH}$ và $C = 10{,}0\\ \\mu\\text{F}$. Đồ thị dao động của điện tích $q(t)$ trên một bản tụ điện có hai đỉnh cực đại liên tiếp cùng phía đo được là $q_1 = 40{,}0\\ \\mu\\text{C}$ và $q_2 = 24{,}0\\ \\mu\\text{C}$ (như hình bên; biết $\\ln(5/3) \\approx 0{,}5108$). Giảm lượng logarit $\\delta$ và hệ số phẩm chất $Q$ của mạch xấp xỉ bằng",
        "figure": "assets/figs/ch8_p10_f17.png",
        "options": [
          "$\\delta \\approx 0{,}511$ và $Q \\approx 6{,}15$.",
          "$\\delta \\approx 0{,}255$ và $Q \\approx 12{,}3$.",
          "$\\delta \\approx 0{,}511$ và $Q \\approx 12{,}3$.",
          "$\\delta \\approx 0{,}600$ và $Q \\approx 5{,}23$."
        ],
        "answer": 0,
        "explanation": "Hai đỉnh cực đại liên tiếp cùng phía cách nhau đúng $1$ chu kỳ $T$:\n- Giảm lượng logarit: $\\delta = \\ln\\dfrac{q_1}{q_2} = \\ln\\dfrac{40{,}0}{24{,}0} = \\ln\\dfrac{5}{3} \\approx 0{,}5108 \\approx 0{,}511$.\n- Hệ số phẩm chất: $Q = \\dfrac{\\pi}{\\delta} \\approx \\dfrac{3{,}14}{0{,}5108} \\approx 6{,}15$."
      },
      {
        "id": "ch8_p3_q10",
        "num": 10,
        "source": "Thông số tắt dần RLC",
        "level": "M2",
        "passageId": null,
        "question": "Một mạch dao động tắt dần $RLC$ nối tiếp gồm điện trở $R = 8{,}00\\ \\Omega$, cuộn cảm thuần $L = 80{,}0\\text{ mH}$ và tụ điện $C = 0{,}500\\ \\mu\\text{F}$. Hệ số tắt dần $\\beta$ và hệ số phẩm chất $Q$ (ở chế độ tắt yếu) của mạch lần lượt bằng",
        "figure": null,
        "options": [
          "$\\beta = 100\\text{ s}^{-1}$ và $Q = 50{,}0$.",
          "$\\beta = 50{,}0\\text{ s}^{-1}$ và $Q = 25{,}0$.",
          "$\\beta = 25{,}0\\text{ s}^{-1}$ và $Q = 100$.",
          "$\\beta = 50{,}0\\text{ s}^{-1}$ và $Q = 50{,}0$."
        ],
        "answer": 3,
        "explanation": "Áp dụng công thức dao động tắt dần $RLC$:\n- Hệ số tắt dần: $\\beta = \\dfrac{R}{2L} = \\dfrac{8{,}00}{2\\cdot 80{,}0\\cdot 10^{-3}} = 50{,}0\\text{ s}^{-1}$.\n- Hệ số phẩm chất (tắt yếu vì $\\omega_0 = 5000\\text{ rad/s} \\gg \\beta$): $Q \\approx \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}} = \\dfrac{1}{8{,}00}\\sqrt{\\dfrac{80{,}0\\cdot 10^{-3}}{0{,}500\\cdot 10^{-6}}} = \\dfrac{400}{8{,}00} = 50{,}0$."
      },
      {
        "id": "ch8_p3_q11",
        "num": 11,
        "source": "Tam diện thuận sóng điện từ",
        "level": "M2",
        "passageId": null,
        "question": "Một sóng điện từ phẳng đơn sắc truyền trong chân không dọc theo chiều dương trục $+Oy$ (trong hệ trục thuận tay phải $Oxyz$ như hình bên). Tại thời điểm $t$ và điểm $M$ trên phương truyền, vectơ cảm ứng từ $\\vec{B}$ đang hướng dọc theo chiều dương trục $+Ox$. Khi đó, vectơ cường độ điện trường $\\vec{E}$ tại $M$ hướng",
        "figure": "assets/figs/ch8_custom_02.png",
        "options": [
          "dọc theo chiều âm trục $-Oz$.",
          "dọc theo chiều dương trục $+Oz$.",
          "dọc theo chiều dương trục $+Oy$.",
          "dọc theo chiều âm trục $-Ox$."
        ],
        "answer": 1,
        "explanation": "Trong sóng điện từ phẳng đơn sắc, bộ ba $(\\vec{E}, \\vec{B}, \\vec{v})$ lập thành một **tam diện thuận**, tức $\\vec{E}\\times\\vec{B} \\uparrow\\uparrow \\vec{v}$.\nỞ đây $\\vec{v}$ dọc $+Oy$ ($\\vec{j}$) và $\\vec{B}$ dọc $+Ox$ ($\\vec{i}$). Trong hệ trục thuận tay phải $Oxyz$, ta có $\\vec{k}\\times\\vec{i} = \\vec{j}$, do đó $\\vec{E}$ phải hướng dọc theo chiều dương trục **$+Oz$**."
      },
      {
        "id": "ch8_p3_q12",
        "num": 12,
        "source": "Halliday Ch. 33 – P10",
        "level": "M2",
        "passageId": null,
        "question": "Trong không khí, một sóng điện từ phẳng đơn sắc có biên độ cường độ điện trường $E_0 = 60{,}0\\text{ V/m}$. Biên độ cảm ứng từ $B_0$ và cường độ sóng điện từ $I$ của sóng này lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$B_0 = 0{,}200\\ \\mu\\text{T}$ và $I \\approx 9{,}55\\text{ W/m}^2$.",
          "$B_0 = 0{,}100\\ \\mu\\text{T}$ và $I \\approx 4{,}78\\text{ W/m}^2$.",
          "$B_0 = 0{,}200\\ \\mu\\text{T}$ và $I \\approx 4{,}78\\text{ W/m}^2$.",
          "$B_0 = 2{,}00\\ \\mu\\text{T}$ và $I \\approx 2{,}39\\text{ W/m}^2$."
        ],
        "answer": 2,
        "explanation": "Trong không khí ($\\varepsilon \\approx 1, \\mu \\approx 1$):\n- Biên độ cảm ứng từ: $B_0 = \\dfrac{E_0}{c} = \\dfrac{60{,}0}{3{,}00\\cdot 10^8} = 0{,}200\\ \\mu\\text{T}$.\n- Cường độ sóng điện từ: $I = \\dfrac{1}{2}\\varepsilon_0 c E_0^2 = 0{,}5\\cdot 8{,}86\\cdot 10^{-12}\\cdot 3{,}00\\cdot 10^8\\cdot (60{,}0)^2 \\approx 4{,}78\\text{ W/m}^2$ (hoặc $I = \\dfrac{E_0 B_0}{2\\mu_0} \\approx 4{,}78\\text{ W/m}^2$)."
      },
      {
        "id": "ch8_p3_q13",
        "num": 13,
        "source": "Chùm ngữ cảnh 1 – Sóng ĐT trong điện môi",
        "level": "M2",
        "passageId": "g1",
        "question": "Vận tốc truyền sóng $v$ và bước sóng $\\lambda$ của sóng điện từ bên trong khối điện môi bằng",
        "figure": null,
        "options": [
          "$v = 1{,}50\\cdot 10^8\\text{ m/s}$ và $\\lambda = 500\\text{ nm}$.",
          "$v = 3{,}00\\cdot 10^8\\text{ m/s}$ và $\\lambda = 1\\,000\\text{ nm}$.",
          "$v = 0{,}75\\cdot 10^8\\text{ m/s}$ và $\\lambda = 250\\text{ nm}$.",
          "$v = 1{,}50\\cdot 10^8\\text{ m/s}$ và $\\lambda = 1\\,000\\text{ nm}$."
        ],
        "answer": 0,
        "explanation": "Chiết suất của khối điện môi: $n = \\sqrt{\\varepsilon\\mu} = \\sqrt{4{,}00\\cdot 1{,}00} = 2{,}00$.\n- Vận tốc truyền sóng: $v = \\dfrac{c}{n} = \\dfrac{3{,}00\\cdot 10^8}{2{,}00} = 1{,}50\\cdot 10^8\\text{ m/s}$.\n- Tần số $f$ không đổi khi truyền qua môi trường, nên bước sóng trong điện môi: $\\lambda = \\dfrac{v}{f} = \\dfrac{1{,}50\\cdot 10^8}{3{,}00\\cdot 10^{14}} = 5{,}00\\cdot 10^{-7}\\text{ m} = 500\\text{ nm}$."
      },
      {
        "id": "ch8_p3_q14",
        "num": 14,
        "source": "Chùm ngữ cảnh 1 – Sóng ĐT trong điện môi",
        "level": "M3",
        "passageId": "g1",
        "question": "Biên độ cường độ điện trường $E_0$ và biên độ cảm ứng từ $B_0$ bên trong khối điện môi đó xấp xỉ bằng",
        "figure": null,
        "options": [
          "$E_0 \\approx 95{,}1\\text{ V/m}$ và $B_0 \\approx 0{,}317\\ \\mu\\text{T}$.",
          "$E_0 \\approx 67{,}2\\text{ V/m}$ và $B_0 \\approx 0{,}224\\ \\mu\\text{T}$.",
          "$E_0 \\approx 47{,}5\\text{ V/m}$ và $B_0 \\approx 0{,}448\\ \\mu\\text{T}$.",
          "$E_0 \\approx 67{,}2\\text{ V/m}$ và $B_0 \\approx 0{,}448\\ \\mu\\text{T}$."
        ],
        "answer": 3,
        "explanation": "Bên trong khối điện môi ($\\varepsilon = 4{,}00, \\mu = 1{,}00, v = 1{,}50\\cdot 10^8\\text{ m/s}$):\n- Từ $I = \\langle w\\rangle v = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E_0^2 v$, suy ra:\n$$E_0 = \\sqrt{\\dfrac{2I}{\\varepsilon\\varepsilon_0 v}} = \\sqrt{\\dfrac{2\\cdot 12{,}0}{4{,}00\\cdot 8{,}86\\cdot 10^{-12}\\cdot 1{,}50\\cdot 10^8}} \\approx 67{,}2\\text{ V/m}.$$\n- Lưu ý Bẫy #5: trong điện môi không từ tính, $E_0 = v B_0$ (không phải $c B_0$!):\n$$B_0 = \\dfrac{E_0}{v} = \\dfrac{67{,}2}{1{,}50\\cdot 10^8} \\approx 0{,}448\\ \\mu\\text{T}.$$"
      },
      {
        "id": "ch8_p3_q15",
        "num": 15,
        "source": "Chùm ngữ cảnh 2 – Áp suất & Lực bức xạ",
        "level": "M2",
        "passageId": "g2",
        "question": "Khi chùm tia chiếu vuông góc ($\\theta = 0^\\circ$) lên một tấm đen tuyệt đối (hấp thụ hoàn toàn bức xạ tới), áp suất bức xạ $p$ và lực bức xạ $F$ tác dụng lên tấm lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$p \\approx 33{,}3\\text{ mPa}$ và $F = 0{,}200\\ \\mu\\text{N}$.",
          "$p \\approx 16{,}7\\text{ mPa}$ và $F = 0{,}200\\ \\mu\\text{N}$.",
          "$p \\approx 16{,}7\\text{ mPa}$ và $F = 0{,}100\\ \\mu\\text{N}$.",
          "$p \\approx 8{,}33\\text{ mPa}$ và $F = 0{,}050\\ \\mu\\text{N}$."
        ],
        "answer": 2,
        "explanation": "Với tấm đen tuyệt đối ($\\rho_r = 0$) và chiếu vuông góc:\n- Cường độ chùm laser: $I = \\dfrac{P}{S} = \\dfrac{30{,}0}{6{,}00\\cdot 10^{-6}} = 5{,}00\\cdot 10^6\\text{ W/m}^2$.\n- Áp suất bức xạ: $p = \\dfrac{I}{c} = \\dfrac{5{,}00\\cdot 10^6}{3{,}00\\cdot 10^8} \\approx 16{,}7\\text{ mPa}$.\n- Lực bức xạ: $F = \\dfrac{P}{c} = \\dfrac{30{,}0}{3{,}00\\cdot 10^8} = 0{,}100\\ \\mu\\text{N}$."
      },
      {
        "id": "ch8_p3_q16",
        "num": 16,
        "source": "Chùm ngữ cảnh 2 – Áp suất & Lực bức xạ",
        "level": "M3",
        "passageId": "g2",
        "question": "Nếu thay tấm đen bằng một gương phẳng có hệ số phản xạ $\\rho_r = 0{,}75$ đặt nghiêng sao cho pháp tuyến $\\vec{n}$ hợp với phương chùm tia tới một góc $\\theta = 30^\\circ$, độ lớn thành phần lực bức xạ vuông góc lên mặt gương xấp xỉ bằng",
        "figure": null,
        "options": [
          "$0{,}175\\ \\mu\\text{N}$.",
          "$0{,}152\\ \\mu\\text{N}$.",
          "$0{,}0875\\ \\mu\\text{N}$.",
          "$0{,}131\\ \\mu\\text{N}$."
        ],
        "answer": 1,
        "explanation": "Chú ý dữ kiện chung: toàn bộ tiết diện chùm tia laser hẹp vẫn rơi trọn lên gương nên công suất nhận vẫn là $P = 30{,}0\\text{ W}$ (Bẫy #6 — dùng $\\cos\\theta$, không dùng $\\cos^2\\theta$!):\n$$F_\\perp = (1 + \\rho_r)\\dfrac{P\\cos\\theta}{c} = (1 + 0{,}75)\\cdot\\dfrac{30{,}0\\cdot\\cos 30^\\circ}{3{,}00\\cdot 10^8} = 0{,}175\\cdot\\dfrac{\\sqrt{3}}{2}\\ \\mu\\text{N} \\approx 0{,}152\\ \\mu\\text{N}.$$"
      }
    ]
  },
  "part4": {
    "id": "p4",
    "title": "PHẦN IV. BÀI TẬP TỰ LUẬN CHUẨN FORM THI CK PH1120 (04 BÀI) (Mỗi bài 2,0 điểm: a) Lý thuyết + b) Bài tập)",
    "essays": [
      {
        "num": 1,
        "title": "BÀI 1 (2,0 điểm – Mục 7.2 Maxwell–Ampère & Halliday Ch. 32)",
        "partA_prompt": "Trình bày Luận điểm II của Maxwell, định nghĩa vectơ mật độ dòng điện dịch $\\vec{j}_d$ và viết đầy đủ hệ bốn phương trình Maxwell dạng tích phân (nêu ngắn gọn ý nghĩa vật lý của từng phương trình).",
        "partA_solution": "**1. Luận điểm II của Maxwell & Dòng điện dịch (0,4 điểm):**\n- Mọi điện trường biến thiên theo thời gian đều sinh ra trong không gian xung quanh (kể cả chân không) một từ trường xoáy tương tự như tác dụng của dòng điện dẫn.\n- Vectơ mật độ dòng điện dịch được định nghĩa là tốc độ biến thiên của vectơ cảm ứng điện $\\vec{D}$ theo thời gian:\n$$\\vec{j}_d = \\dfrac{\\partial\\vec{D}}{\\partial t} = \\varepsilon\\varepsilon_0\\dfrac{\\partial\\vec{E}}{\\partial t} \\quad (\\varepsilon = \\text{const}), \\qquad I_d = \\iint_{(S)} \\vec{j}_d\\cdot\\mathrm{d}\\vec{S} = \\dfrac{\\mathrm{d}\\Phi_D}{\\mathrm{d}t}.$$\n- Dòng điện dịch không gắn với chuyển dời hạt mang điện nên không tỏa nhiệt Joule trong chân không, nhưng kết hợp với dòng dẫn $\\vec{j}$ tạo thành dòng điện toàn phần $\\vec{j}_{\\text{tp}} = \\vec{j} + \\vec{j}_d$ luôn khép kín.\n\n**2. Hệ 4 phương trình Maxwell dạng tích phân & Ý nghĩa vật lý (0,6 điểm):**\n(1) **Gauss điện trường:** $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\iiint_V \\rho\\,\\mathrm{d}V = \\sum q_{\\text{tự do}}$ — Điện tích tự do là nguồn gốc của điện trường tĩnh.\n(2) **Gauss từ trường:** $\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ — Từ trường là trường xoáy, không tồn tại từ tích đơn cực.\n(3) **Maxwell–Faraday (Luận điểm I):** $\\displaystyle\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -\\iint_{(S)} \\dfrac{\\partial\\vec{B}}{\\partial t}\\cdot\\mathrm{d}\\vec{S} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$ — Từ trường biến thiên sinh điện trường xoáy.\n(4) **Maxwell–Ampère (Luận điểm II):** $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\iint_{(S)} \\left(\\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot\\mathrm{d}\\vec{S} = I_{\\text{dẫn}} + I_d$ — Dòng điện dẫn và điện trường biến thiên (dòng điện dịch) cùng sinh ra từ trường xoáy.",
        "partB_prompt": "Một tụ điện phẳng gồm hai bản tròn đồng trục bán kính $R = 12{,}0\\text{ cm}$, khoảng cách giữa hai bản $d = 5{,}0\\text{ mm}$, đặt trong không khí, được nối với nguồn biến đổi sao cho hiệu điện thế giữa hai bản biến thiên theo quy luật $u(t) = 8{,}00\\cdot 10^5\\,t^2\\text{ (V, với } t \\ge 0 \\text{ tính bằng s)}$. Tại thời điểm $t = 2{,}50\\text{ ms}$, tính:\n(i) Tốc độ biến thiên cường độ điện trường $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t}$, mật độ dòng điện dịch $j_d$ và cường độ dòng điện dịch toàn phần $I_d$ giữa hai bản tụ.\n(ii) Độ lớn cảm ứng từ $B$ tại điểm $M$ nằm trong khe tụ cách trục $r_1 = 6{,}0\\text{ cm}$ và điểm $N$ nằm ngoài mép tụ cách trục $r_2 = 15{,}0\\text{ cm}$.",
        "partB_figure": "assets/figs/ch8_p11_f20.png",
        "partB_solution": "**(i) Tính $\\dfrac{\\mathrm{d}E}{\\mathrm{d}t}$, $j_d$ và $I_d$ tại $t = 2{,}50\\text{ ms} = 2{,}50\\cdot 10^{-3}\\text{ s}$ (0,5 điểm):**\n- Tốc độ biến thiên hiệu điện thế: $\\dfrac{\\mathrm{d}u}{\\mathrm{d}t} = 2\\cdot (8{,}00\\cdot 10^5)\\,t = 1{,}60\\cdot 10^6\\cdot (2{,}50\\cdot 10^{-3}) = 4000\\text{ V/s}$.\n- Tốc độ biến thiên cường độ điện trường:\n$$\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} = \\dfrac{1}{d}\\dfrac{\\mathrm{d}u}{\\mathrm{d}t} = \\dfrac{4000}{5{,}0\\cdot 10^{-3}} = 8{,}00\\cdot 10^5\\text{ V/(m}\\cdot\\text{s)}.$$\n- Mật độ dòng điện dịch (trong không khí $\\varepsilon \\approx 1$):\n$$j_d = \\varepsilon_0\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} = (8{,}86\\cdot 10^{-12})(8{,}00\\cdot 10^5) = 7{,}088\\cdot 10^{-6}\\text{ A/m}^2 \\approx 7{,}09\\ \\mu\\text{A/m}^2.$$\n- Cường độ dòng điện dịch toàn phần:\n$$I_d = j_d\\cdot \\pi R^2 = (7{,}088\\cdot 10^{-6})\\cdot 3{,}14\\cdot (0{,}12)^2 \\approx 320{,}5\\text{ nA}.$$\n\n**(ii) Tính cảm ứng từ $B_M$ và $B_N$ (0,5 điểm):**\n- Tại $M$ nằm trong khe tụ ($r_1 = 6{,}0\\text{ cm} = 0{,}060\\text{ m} < R$):\n$$B_M = \\dfrac{\\mu_0 I_d r_1}{2\\pi R^2} = \\dfrac{2\\cdot 10^{-7}\\cdot (320{,}5\\cdot 10^{-9})\\cdot 0{,}060}{(0{,}12)^2} \\approx 0{,}267\\text{ pT}.$$\n- Tại $N$ nằm ngoài mép tụ ($r_2 = 15{,}0\\text{ cm} = 0{,}150\\text{ m} > R$):\n$$B_N = \\dfrac{\\mu_0 I_d}{2\\pi r_2} = \\dfrac{2\\cdot 10^{-7}\\cdot (320{,}5\\cdot 10^{-9})}{0{,}150} \\approx 0{,}427\\text{ pT}.$$"
      },
      {
        "num": 2,
        "title": "BÀI 2 (2,0 điểm – Dao động điện từ tắt dần $RLC$)",
        "partA_prompt": "Thiết lập phương trình vi phân của mạch dao động điện từ tắt dần $RLC$ nối tiếp. Viết nghiệm $q(t)$ ở chế độ tắt dần yếu ($\\beta < \\omega_0$), định nghĩa giảm lượng logarit $\\delta$ và hệ số phẩm chất $Q$.",
        "partA_solution": "**1. Thiết lập phương trình vi phân (0,4 điểm):**\nXét mạch kín $RLC$ nối tiếp không có nguồn ngoài. Áp dụng định luật Kirchhoff cho vòng kín tại thời điểm $t$ với $u_C = \\dfrac{q}{C}$ và $i = \\dfrac{\\mathrm{d}q}{\\mathrm{d}t}$:\n$$u_C + iR + L\\dfrac{\\mathrm{d}i}{\\mathrm{d}t} = 0 \\Longrightarrow \\dfrac{\\mathrm{d}^2 q}{\\mathrm{d}t^2} + \\dfrac{R}{L}\\dfrac{\\mathrm{d}q}{\\mathrm{d}t} + \\dfrac{1}{LC}q = 0.$$\nĐặt hệ số tắt dần $\\beta = \\dfrac{R}{2L}$ và tần số góc riêng $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, ta viết lại: $\\ddot{q} + 2\\beta\\dot{q} + \\omega_0^2 q = 0$.\n\n**2. Nghiệm tắt dần, giảm lượng logarit $\\delta$ và hệ số phẩm chất $Q$ (0,6 điểm):**\n- Ở chế độ dao động tắt dần ($\\beta < \\omega_0 \\Leftrightarrow R < 2\\sqrt{L/C}$), nghiệm tổng quát là:\n$$q(t) = q_0 e^{-\\beta t}\\cos(\\omega t + \\varphi), \\qquad \\omega = \\sqrt{\\omega_0^2 - \\beta^2}, \\quad T = \\dfrac{2\\pi}{\\omega}.$$\n- **Giảm lượng logarit** $\\delta$ là logarit tự nhiên của tỉ số hai biên độ liên tiếp cách nhau đúng một chu kỳ $T$: $\\delta = \\ln\\dfrac{A(t)}{A(t+T)} = \\beta T$.\n- **Hệ số phẩm chất** $Q$ đặc trưng cho mức độ ít tổn hao năng lượng của mạch: $Q = \\dfrac{\\pi}{\\delta} = 2\\pi\\dfrac{W}{|\\Delta W|_T}$. Khi tắt yếu ($\\beta \\ll \\omega_0$): $Q \\approx \\dfrac{\\omega_0}{2\\beta} = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}$.",
        "partB_prompt": "Cho mạch dao động $RLC$ nối tiếp gồm cuộn cảm thuần $L = 16{,}0\\text{ mH}$, tụ điện $C = 4{,}00\\ \\mu\\text{F}$ và điện trở thuần $R = 2{,}00\\ \\Omega$ (như hình bên). Tụ được tích điện đến hiệu điện thế $U_0 = 30{,}0\\text{ V}$ rồi đóng khóa cho mạch dao động ở $t = 0$. Tính:\n(i) Hệ số tắt dần $\\beta$, tần số góc $\\omega$, chu kỳ $T$ và hệ số phẩm chất $Q$ của mạch.\n(ii) Giảm lượng logarit $\\delta$, khoảng thời gian để biên độ hiệu điện thế trên tụ giảm xuống còn $U_0/e^2$ và tổng nhiệt lượng tỏa ra trên điện trở $R$ trong khoảng thời gian đó.",
        "partB_figure": "assets/figs/ch8_p11_f21.png",
        "partB_solution": "**(i) Các thông số dao động tắt dần (0,5 điểm):**\n- Hệ số tắt dần: $\\beta = \\dfrac{R}{2L} = \\dfrac{2{,}00}{2\\cdot 16{,}0\\cdot 10^{-3}} = 62{,}5\\text{ s}^{-1}$.\n- Tần số góc riêng: $\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{16{,}0\\cdot 10^{-3}\\cdot 4{,}00\\cdot 10^{-6}}} \\approx 3952{,}8\\text{ rad/s}$.\n- Tần số góc tắt dần: $\\omega = \\sqrt{\\omega_0^2 - \\beta^2} = \\sqrt{3952{,}8^2 - 62{,}5^2} \\approx 3952{,}4\\text{ rad/s}$.\n- Chu kỳ dao động: $T = \\dfrac{2\\pi}{\\omega} = \\dfrac{2\\cdot 3{,}14}{3952{,}4} \\approx 1{,}59\\text{ ms}$.\n- Hệ số phẩm chất (tắt yếu vì $\\beta \\ll \\omega_0$): $Q = \\dfrac{\\pi}{\\delta} \\approx \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}} = \\dfrac{1}{2{,}00}\\sqrt{\\dfrac{16{,}0\\cdot 10^{-3}}{4{,}00\\cdot 10^{-6}}} \\approx 31{,}6$.\n\n**(ii) Tính $\\delta$, thời gian $t$ và nhiệt lượng tỏa ra trên $R$ (0,5 điểm):**\n- Giảm lượng logarit: $\\delta = \\beta T = 62{,}5\\cdot (1{,}589\\cdot 10^{-3}) \\approx 0{,}0993$.\n- Biên độ hiệu điện thế giảm còn $U_0/e^2$: $U_0 e^{-\\beta t} = U_0 e^{-2} \\Rightarrow \\beta t = 2 \\Rightarrow t = \\dfrac{2}{\\beta} = \\dfrac{2}{62{,}5} = 0{,}0320\\text{ s} = 32{,}0\\text{ ms}$.\n- Năng lượng ban đầu: $W_0 = \\dfrac{1}{2}CU_0^2 = 0{,}5\\cdot 4{,}00\\cdot 10^{-6}\\cdot (30{,}0)^2 = 1{,}80\\text{ mJ}$.\n- Năng lượng còn lại ở thời điểm $t$: $W(t) = W_0 e^{-2\\beta t} = W_0 e^{-4} \\approx 0{,}0330\\text{ mJ}$.\n- Tổng nhiệt lượng tỏa ra trên $R$: $Q_{\\text{tỏa}} = W_0 - W(t) = W_0(1 - e^{-4}) \\approx 1{,}80\\cdot 0{,}9817 \\approx 1{,}77\\text{ mJ}$."
      },
      {
        "num": 3,
        "title": "BÀI 3 (2,0 điểm – Vectơ Poynting & Sóng điện từ phẳng đơn sắc)",
        "partA_prompt": "Định nghĩa mật độ năng lượng trường điện từ $w$ và vectơ Poynting $\\vec{S}$. Nêu 4 tính chất cơ bản của sóng điện từ phẳng đơn sắc (tính ngang, pha, vận tốc pha và liên hệ giữa $\\vec{E}, \\vec{B}$).",
        "partA_solution": "**1. Mật độ năng lượng & Vectơ Poynting (0,4 điểm):**\n- Mật độ năng lượng trường điện từ tại một điểm trong môi trường đồng chất, đẳng hướng $(\\varepsilon, \\mu)$:\n$$w = w_e + w_m = \\dfrac{1}{2}\\vec{E}\\cdot\\vec{D} + \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H} = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 + \\dfrac{B^2}{2\\mu\\mu_0} \\quad (\\text{J/m}^3).$$\n- Vectơ Poynting (mật độ dòng năng lượng điện từ, chỉ hướng và công suất truyền qua một đơn vị diện tích vuông góc):\n$$\\vec{S} = \\vec{E}\\times\\vec{H} = \\dfrac{1}{\\mu\\mu_0}(\\vec{E}\\times\\vec{B}) \\quad (\\text{W/m}^2).$$\n\n**2. Bốn tính chất cơ bản của sóng điện từ phẳng đơn sắc (0,6 điểm):**\n1. **Tính ngang:** $\\vec{E} \\perp \\vec{B} \\perp \\vec{v}$, bộ ba $(\\vec{E}, \\vec{B}, \\vec{v})$ theo đúng thứ tự lập thành một **tam diện thuận** ($\\vec{v} \\uparrow\\uparrow \\vec{E}\\times\\vec{B}$).\n2. **Tính đồng pha:** $\\vec{E}$ và $\\vec{B}$ dao động điều hòa cùng tần số $\\omega$ và luôn **đồng pha** tại mọi điểm.\n3. **Vận tốc pha:** $v = \\dfrac{1}{\\sqrt{\\varepsilon\\varepsilon_0\\mu\\mu_0}} = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$ (trong chân không $v = c \\approx 3{,}00\\cdot 10^8\\text{ m/s}$).\n4. **Liên hệ biên độ & năng lượng:** $\\sqrt{\\varepsilon}E = \\sqrt{\\mu}cB$ (trong chân không $E = cB$), suy ra $w_e = w_m$ tại mọi điểm và cường độ sóng $I = \\langle S\\rangle = \\langle w\\rangle v = \\dfrac{E_0 B_0}{2\\mu\\mu_0}$.",
        "partB_prompt": "Một sóng điện từ phẳng đơn sắc truyền trong chân không dọc theo chiều dương trục $+Ox$ (hệ trục thuận tay phải $Oxyz$ như hình vẽ) có biểu thức điện trường $\\vec{E}(x, t) = 120\\cos(6{,}00\\cdot 10^8\\,t - kx)\\,\\vec{j}\\text{ (V/m)}$.\n(i) Xác định số sóng $k$, bước sóng $\\lambda$, tần số $f$ và viết biểu thức đầy đủ của vectơ cảm ứng từ $\\vec{B}(x, t)$.\n(ii) Tính mật độ năng lượng trung bình $\\langle w\\rangle$, cường độ sóng $I = \\langle S\\rangle$ và tổng năng lượng truyền qua một mặt phẳng vuông góc trục $Ox$ có diện tích $S_0 = 5{,}00\\text{ cm}^2$ trong thời gian $10{,}0\\text{ s}$.",
        "partB_figure": "assets/figs/ch8_custom_07.png",
        "partB_solution": "**(i) Xác định $k, \\lambda, f$ và viết $\\vec{B}(x, t)$ (0,5 điểm):**\nTừ biểu thức điện trường: $E_0 = 120\\text{ V/m}$, $\\omega = 6{,}00\\cdot 10^8\\text{ rad/s}$, sóng truyền theo $+Ox$ ($\\vec{i}$), $\\vec{E}$ dọc $+Oy$ ($\\vec{j}$).\n- Số sóng: $k = \\dfrac{\\omega}{c} = \\dfrac{6{,}00\\cdot 10^8}{3{,}00\\cdot 10^8} = 2{,}00\\text{ rad/m}$.\n- Bước sóng: $\\lambda = \\dfrac{2\\pi}{k} = \\dfrac{2\\cdot 3{,}14}{2{,}00} = 3{,}14\\text{ m}$.\n- Tần số: $f = \\dfrac{\\omega}{2\\pi} = \\dfrac{6{,}00\\cdot 10^8}{2\\cdot 3{,}14} \\approx 95{,}5\\text{ MHz}$.\n- Biên độ cảm ứng từ: $B_0 = \\dfrac{E_0}{c} = \\dfrac{120}{3{,}00\\cdot 10^8} = 0{,}400\\ \\mu\\text{T}$.\n- Hướng của $\\vec{B}$: tam diện thuận $(\\vec{E}, \\vec{B}, \\vec{v}) \\Rightarrow \\vec{j}\\times\\vec{k} = \\vec{i}$, vậy $\\vec{B}$ hướng dọc $+Oz$ ($\\vec{k}$) và đồng pha với $\\vec{E}$:\n$$\\vec{B}(x, t) = 0{,}400\\cdot 10^{-6}\\cos(6{,}00\\cdot 10^8\\,t - 2{,}00\\,x)\\,\\vec{k}\\text{ (T)}.$$\n\n**(ii) Tính $\\langle w\\rangle$, $I$ và tổng năng lượng $W$ (0,5 điểm):**\n- Mật độ năng lượng trung bình: $\\langle w\\rangle = \\dfrac{1}{2}\\varepsilon_0 E_0^2 = 0{,}5\\cdot 8{,}86\\cdot 10^{-12}\\cdot (120)^2 \\approx 63{,}8\\text{ nJ/m}^3$.\n- Cường độ sóng: $I = \\langle w\\rangle c = (63{,}79\\cdot 10^{-9})(3{,}00\\cdot 10^8) \\approx 19{,}1\\text{ W/m}^2$.\n- Tổng năng lượng truyền qua diện tích $S_0 = 5{,}00\\text{ cm}^2 = 5{,}00\\cdot 10^{-4}\\text{ m}^2$ trong $\\Delta t = 10{,}0\\text{ s}$:\n$$W = I\\cdot S_0\\cdot\\Delta t = 19{,}14\\cdot (5{,}00\\cdot 10^{-4})\\cdot 10{,}0 \\approx 95{,}7\\text{ mJ}.$$"
      },
      {
        "num": 4,
        "title": "BÀI 4 (2,0 điểm – Áp suất bức xạ & Cánh buồm ánh sáng)",
        "partA_prompt": "Giải thích ngắn gọn nguyên nhân xuất hiện áp suất bức xạ điện từ và viết biểu thức áp suất bức xạ $p$ cùng lực bức xạ $F$ khi chùm bức xạ cường độ $I$, công suất $P$ chiếu vuông góc lên mặt phẳng có hệ số phản xạ $\\rho_r$ (nêu rõ 2 trường hợp giới hạn $\\rho_r = 0$ và $\\rho_r = 1$).",
        "partA_solution": "**1. Nguyên nhân xuất hiện áp suất bức xạ điện từ (0,4 điểm):**\n- Sóng điện từ không chỉ mang năng lượng mà còn mang **xung lượng (động lượng)** với mật độ xung lượng thể tích $g_p = \\dfrac{w}{c} = \\dfrac{S}{c^2}$.\n- Khi sóng chiếu tới bề mặt vật chất, các điện tích trong vật bị điện trường sóng kích thích dao động và chịu lực từ Lorentz của từ trường sóng hướng theo chiều truyền sóng, hoặc nhìn theo bảo toàn động lượng: bề mặt nhận xung lượng truyền từ sóng bị hấp thụ và phản xạ, nên chịu một lực và áp suất gọi là **áp suất bức xạ**.\n\n**2. Biểu thức áp suất và lực bức xạ khi chiếu vuông góc (0,6 điểm):**\n- Phần năng lượng tới có cường độ $I$ truyền xung lượng $I/c$; phần phản xạ (tỉ lệ $\\rho_r$) đổi ngược chiều chuyển động nên truyền thêm xung lượng $\\rho_r I/c$. Tổng hợp:\n$$p = (1 + \\rho_r)\\dfrac{I}{c}, \\qquad F = pA = (1 + \\rho_r)\\dfrac{P}{c} \\quad (P = IA).$$\n- **Hai trường hợp giới hạn:**\n  • Mặt hấp thụ hoàn toàn (vật đen tuyệt đối, $\\rho_r = 0$): $p = \\dfrac{I}{c}$, $F = \\dfrac{P}{c}$.\n  • Mặt phản xạ hoàn toàn (gương lý tưởng, $\\rho_r = 1$): $p = \\dfrac{2I}{c}$, $F = \\dfrac{2P}{c}$.",
        "partB_prompt": "Một vệ tinh không gian sử dụng cánh buồm ánh sáng phẳng diện tích $A = 200\\text{ m}^2$, bề mặt có hệ số phản xạ $\\rho_r = 0{,}85$, đặt trong chân không tại vị trí nhận được ánh sáng Mặt Trời với cường độ $I = 1\\,360\\text{ W/m}^2$.\n(i) Khi cánh buồm đặt vuông góc với tia sáng tới, tính áp suất bức xạ $p$ và lực bức xạ $F_1$ tác dụng lên cánh buồm.\n(ii) Coi gần đúng ánh sáng Mặt Trời tại đó như sóng đơn sắc cùng cường độ $I$, tính biên độ $E_0$ và $B_0$. Nếu xoay cánh buồm sao cho pháp tuyến $\\vec{n}$ hợp với tia sáng tới góc $\\theta = 30^\\circ$ (hình vẽ), tính lực bức xạ vuông góc lên mặt cánh buồm $F_\\perp$.",
        "partB_figure": "assets/figs/ch8_custom_08.png",
        "partB_solution": "**(i) Khi cánh buồm đặt vuông góc với tia sáng tới (0,4 điểm):**\n- Áp suất bức xạ:\n$$p = (1 + \\rho_r)\\dfrac{I}{c} = (1 + 0{,}85)\\cdot\\dfrac{1360}{3{,}00\\cdot 10^8} \\approx 8{,}39\\ \\mu\\text{Pa}.$$\n- Lực bức xạ tác dụng lên toàn bộ cánh buồm:\n$$F_1 = pA = (8{,}387\\cdot 10^{-6})\\cdot 200 \\approx 1{,}68\\text{ mN}.$$\n\n**(ii) Tính $E_0, B_0$ và lực pháp tuyến $F_\\perp$ khi xoay góc $\\theta = 30^\\circ$ (0,6 điểm):**\n- Biên độ điện trường và cảm ứng từ của ánh sáng Mặt Trời:\n$$E_0 = \\sqrt{\\dfrac{2I}{\\varepsilon_0 c}} = \\sqrt{\\dfrac{2\\cdot 1360}{8{,}86\\cdot 10^{-12}\\cdot 3{,}00\\cdot 10^8}} \\approx 1{,}01\\cdot 10^3\\text{ V/m} = 1{,}01\\text{ kV/m},$$\n$$B_0 = \\dfrac{E_0}{c} = \\dfrac{1012}{3{,}00\\cdot 10^8} \\approx 3{,}37\\ \\mu\\text{T}.$$\n- **Cảnh giác Bẫy #6:** Cánh buồm diện tích $A$ nằm trong **chùm ánh sáng Mặt Trời rộng** có cường độ đều $I$, nên khi nghiêng góc $\\theta = 30^\\circ$, công suất hứng giảm còn $P_{\\text{nhận}} = IA\\cos\\theta$, do đó thành phần lực pháp tuyến tỉ lệ với $\\cos^2\\theta$:\n$$F_\\perp = (1 + \\rho_r)\\dfrac{IA\\cos^2 30^\\circ}{c} = F_1\\cos^2 30^\\circ = 1{,}677\\cdot 0{,}75 \\approx 1{,}26\\text{ mN}.$$"
      }
    ],
    "questions": [
      {
        "id": "ch8_p4_q1",
        "num": 1,
        "source": "Tự luận Bài 1 – Ý a (Lý thuyết)",
        "level": "M1",
        "passageId": null,
        "question": "Trong câu hỏi tự luận Bài 1a về hệ 4 phương trình Maxwell dạng tích phân, ghép cặp **đúng** giữa phương trình và ý nghĩa vật lý của nó là",
        "figure": null,
        "options": [
          "$\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$ (điện tích tự do là nguồn điện trường) và $\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ (không có từ tích đơn cực).",
          "$\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -\\mathrm{d}\\Phi_B/\\mathrm{d}t$ là Luận điểm II Maxwell và $\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = I_{\\text{dẫn}} + I_d$ là Luận điểm I Maxwell.",
          "$\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = 0$ biểu thị không có điện tích tự do.",
          "$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = I_{\\text{dẫn}}$ đầy đủ cho cả mạch tụ điện đang nạp."
        ],
        "answer": 0,
        "explanation": "Trong hệ 4 PT Maxwell tích phân: (1) $\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$ (Gauss điện trường); (2) $\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ (không có từ tích đơn cực); (3) Faraday là Luận điểm I; (4) Maxwell–Ampère ($I_{\\text{dẫn}} + I_d$) là Luận điểm II."
      },
      {
        "id": "ch8_p4_q2",
        "num": 2,
        "source": "Tự luận Bài 1 – Ý b (Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Trong Bài tập tự luận 1b (tụ bản tròn $R = 12{,}0\\text{ cm}, d = 5{,}0\\text{ mm}$, $u(t) = 8{,}00\\cdot 10^5\\,t^2\\text{ V}$, xét tại $t = 2{,}50\\text{ ms}$), cường độ dòng điện dịch $I_d$ và độ lớn cảm ứng từ tại $M$ ($r_1 = 6{,}0\\text{ cm}$) và $N$ ($r_2 = 15{,}0\\text{ cm}$) lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch8_p11_f20.png",
        "options": [
          "$I_d \\approx 320{,}5\\text{ nA}$, $B_M \\approx 1{,}07\\text{ pT}$ và $B_N \\approx 0{,}427\\text{ pT}$.",
          "$I_d \\approx 160{,}3\\text{ nA}$, $B_M \\approx 0{,}134\\text{ pT}$ và $B_N \\approx 0{,}214\\text{ pT}$.",
          "$I_d \\approx 320{,}5\\text{ nA}$, $B_M \\approx 0{,}267\\text{ pT}$ và $B_N \\approx 0{,}427\\text{ pT}$.",
          "$I_d \\approx 320{,}5\\text{ nA}$, $B_M \\approx 0{,}534\\text{ pT}$ và $B_N \\approx 0{,}427\\text{ pT}$."
        ],
        "answer": 2,
        "explanation": "Tại $t = 2{,}50\\text{ ms}$: $\\dfrac{\\mathrm{d}u}{\\mathrm{d}t} = 1{,}60\\cdot 10^6 t = 4000\\text{ V/s} \\Rightarrow \\dfrac{\\mathrm{d}E}{\\mathrm{d}t} = 8{,}00\\cdot 10^5\\text{ V/(m}\\cdot\\text{s)}$, $j_d = \\varepsilon_0\\dfrac{\\mathrm{d}E}{\\mathrm{d}t} \\approx 7{,}09\\ \\mu\\text{A/m}^2$, $I_d = j_d\\pi R^2 \\approx 320{,}5\\text{ nA}$. Suy ra $B_M = \\dfrac{\\mu_0 I_d r_1}{2\\pi R^2} \\approx 0{,}267\\text{ pT}$ và $B_N = \\dfrac{\\mu_0 I_d}{2\\pi r_2} \\approx 0{,}427\\text{ pT}$."
      },
      {
        "id": "ch8_p4_q3",
        "num": 3,
        "source": "Tự luận Bài 2 – Ý a (Lý thuyết)",
        "level": "M1–M2",
        "passageId": null,
        "question": "Trong câu hỏi tự luận Bài 2a về mạch dao động tắt dần $RLC$ nối tiếp, nghiệm điện tích $q(t)$ ở chế độ tắt dần ($\\beta < \\omega_0$) và định nghĩa giảm lượng logarit $\\delta$ chuẩn là",
        "figure": null,
        "options": [
          "$q(t) = q_0 e^{-2\\beta t}\\cos(\\omega_0 t + \\varphi)$ và $\\delta = 2\\beta T$.",
          "$q(t) = q_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$ với $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$ và $\\delta = \\ln\\dfrac{A(t)}{A(t+T)} = \\beta T$.",
          "$q(t) = q_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$ với $\\omega = \\sqrt{\\omega_0^2 + \\beta^2}$ và $\\delta = \\dfrac{\\beta}{T}$.",
          "$q(t) = q_0(1 - \\beta t)\\cos(\\omega t + \\varphi)$ và $\\delta = \\dfrac{\\pi}{Q}$."
        ],
        "answer": 1,
        "explanation": "Nghiệm dao động tắt dần của $\\ddot{q} + 2\\beta\\dot{q} + \\omega_0^2 q = 0$ (khi $\\beta < \\omega_0$) là $q(t) = q_0 e^{-\\beta t}\\cos(\\omega t + \\varphi)$ với $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$, chu kỳ $T = 2\\pi/\\omega$ và giảm lượng logarit $\\delta = \\ln\\dfrac{A(t)}{A(t+T)} = \\beta T$."
      },
      {
        "id": "ch8_p4_q4",
        "num": 4,
        "source": "Tự luận Bài 2 – Ý b (Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Trong Bài tập tự luận 2b (mạch $RLC$ có $L = 16{,}0\\text{ mH}, C = 4{,}00\\ \\mu\\text{F}, R = 2{,}00\\ \\Omega, U_0 = 30{,}0\\text{ V}$), hệ số phẩm chất $Q$, thời gian $t$ để biên độ điện áp giảm xuống còn $U_0/e^2$ và tổng nhiệt lượng tỏa ra trên $R$ trong thời gian đó lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch8_p11_f21.png",
        "options": [
          "$Q \\approx 31{,}6$; $t = 32{,}0\\text{ ms}$ và $Q_{\\text{tỏa}} \\approx 1{,}56\\text{ mJ}$.",
          "$Q \\approx 31{,}6$; $t = 16{,}0\\text{ ms}$ và $Q_{\\text{tỏa}} \\approx 1{,}56\\text{ mJ}$.",
          "$Q \\approx 63{,}2$; $t = 32{,}0\\text{ ms}$ và $Q_{\\text{tỏa}} \\approx 1{,}77\\text{ mJ}$.",
          "$Q \\approx 31{,}6$; $t = 32{,}0\\text{ ms}$ và $Q_{\\text{tỏa}} \\approx 1{,}77\\text{ mJ}$."
        ],
        "answer": 3,
        "explanation": "Ta có $\\beta = \\dfrac{R}{2L} = 62{,}5\\text{ s}^{-1}$, $Q \\approx \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}} = \\dfrac{1}{2}\\sqrt{4000} \\approx 31{,}6$. Biên độ giảm còn $U_0/e^2 \\Rightarrow \\beta t = 2 \\Rightarrow t = \\dfrac{2}{62{,}5} = 32{,}0\\text{ ms}$. Năng lượng ban đầu $W_0 = \\dfrac{1}{2}CU_0^2 = 1{,}80\\text{ mJ}$; nhiệt lượng tỏa ra $Q_{\\text{tỏa}} = W_0(1 - e^{-4}) \\approx 1{,}77\\text{ mJ}$."
      },
      {
        "id": "ch8_p4_q5",
        "num": 5,
        "source": "Tự luận Bài 3 – Ý a (Lý thuyết)",
        "level": "M1",
        "passageId": null,
        "question": "Trong câu hỏi tự luận Bài 3a về 4 tính chất cơ bản của sóng điện từ phẳng đơn sắc, phát biểu nào sau đây là **sai**?",
        "figure": null,
        "options": [
          "Là sóng ngang với $\\vec{E}\\perp\\vec{B}\\perp\\vec{v}$, bộ ba $(\\vec{E}, \\vec{B}, \\vec{v})$ lập thành tam diện thuận.",
          "$\\vec{E}$ và $\\vec{B}$ dao động điều hòa cùng tần số và luôn đồng pha tại mọi điểm.",
          "Vận tốc pha trong môi trường đẳng hướng $(\\varepsilon, \\mu)$ là $v = c/\\sqrt{\\varepsilon\\mu}$.",
          "Trong sóng điện từ phẳng đơn sắc, $\\vec{E}$ và $\\vec{B}$ lệch pha nhau $\\pi/2$ nên khi $E$ cực đại thì $B = 0$."
        ],
        "answer": 3,
        "explanation": "Trong sóng điện từ phẳng đơn sắc (sóng chạy), $\\vec{E}$ và $\\vec{B}$ **luôn đồng pha** tại mọi điểm (khi $E$ cực đại thì $B$ cũng cực đại, $w_e = w_m$). Phát biểu cho rằng $\\vec{E}$ và $\\vec{B}$ lệch pha $\\pi/2$ là **sai**."
      },
      {
        "id": "ch8_p4_q6",
        "num": 6,
        "source": "Tự luận Bài 3 – Ý b (Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Trong Bài tập tự luận 3b (sóng phẳng đơn sắc chân không truyền dọc $+Ox$, $\\vec{E}(x,t) = 120\\cos(6{,}00\\cdot 10^8 t - kx)\\,\\vec{j}\\text{ V/m}$), biểu thức đúng của $\\vec{B}(x,t)$ và tổng năng lượng $W$ truyền qua diện tích $S_0 = 5{,}00\\text{ cm}^2$ vuông góc $Ox$ trong $10{,}0\\text{ s}$ lần lượt là",
        "figure": "assets/figs/ch8_custom_07.png",
        "options": [
          "$\\vec{B}(x,t) = -0{,}400\\cdot 10^{-6}\\cos(6{,}00\\cdot 10^8 t - 2{,}00 x)\\,\\vec{k}\\text{ (T)}$ và $W \\approx 95{,}7\\text{ mJ}$.",
          "$\\vec{B}(x,t) = 0{,}400\\cdot 10^{-6}\\cos(6{,}00\\cdot 10^8 t - 2{,}00 x)\\,\\vec{k}\\text{ (T)}$ và $W \\approx 95{,}7\\text{ mJ}$.",
          "$\\vec{B}(x,t) = 0{,}400\\cdot 10^{-6}\\cos(6{,}00\\cdot 10^8 t - 2{,}00 x)\\,\\vec{k}\\text{ (T)}$ và $W \\approx 191\\text{ mJ}$.",
          "$\\vec{B}(x,t) = 0{,}400\\cdot 10^{-6}\\cos(6{,}00\\cdot 10^8 t - 0{,}500 x)\\,\\vec{k}\\text{ (T)}$ và $W \\approx 95{,}7\\text{ mJ}$."
        ],
        "answer": 1,
        "explanation": "Ta có $k = \\omega/c = 2{,}00\\text{ rad/m}$, $B_0 = E_0/c = 0{,}400\\ \\mu\\text{T}$; vì $\\vec{E}\\uparrow\\uparrow\\vec{j}$, $\\vec{v}\\uparrow\\uparrow\\vec{i}$ và $\\vec{j}\\times\\vec{k} = \\vec{i}$ nên $\\vec{B}\\uparrow\\uparrow\\vec{k}$ ($+Oz$). Cường độ sóng $I = \\dfrac{1}{2}\\varepsilon_0 c E_0^2 \\approx 19{,}14\\text{ W/m}^2$, nên $W = I S_0\\Delta t = 19{,}14\\cdot (5{,}00\\cdot 10^{-4})\\cdot 10{,}0 \\approx 95{,}7\\text{ mJ}$."
      },
      {
        "id": "ch8_p4_q7",
        "num": 7,
        "source": "Tự luận Bài 4 – Ý a (Lý thuyết)",
        "level": "M1",
        "passageId": null,
        "question": "Trong câu hỏi tự luận Bài 4a về áp suất bức xạ điện từ khi chiếu vuông góc cùng một chùm sáng cường độ $I$, tỉ số giữa áp suất bức xạ lên một mặt gương phản xạ toàn phần ($\\rho_r = 1$) và áp suất bức xạ lên một mặt đen hấp thụ hoàn toàn ($\\rho_r = 0$) bằng",
        "figure": null,
        "options": [
          "$1$.",
          "$\\dfrac{1}{2}$.",
          "$2$.",
          "$4$."
        ],
        "answer": 2,
        "explanation": "Từ $p = (1 + \\rho_r)\\dfrac{I}{c}$, với gương phản xạ toàn phần ($\\rho_r = 1$) thì $p_{\\text{px}} = \\dfrac{2I}{c}$, còn với mặt hấp thụ toàn phần ($\\rho_r = 0$) thì $p_{\\text{ht}} = \\dfrac{I}{c}$. Do đó tỉ số $p_{\\text{px}}/p_{\\text{ht}} = 2$ (vì photon phản xạ bị đảo chiều động lượng nên độ biến thiên động lượng gấp đôi)."
      },
      {
        "id": "ch8_p4_q8",
        "num": 8,
        "source": "Tự luận Bài 4 – Ý b (Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Trong Bài tập tự luận 4b (cánh buồm ánh sáng $A = 200\\text{ m}^2, \\rho_r = 0{,}85$ trong ánh sáng Mặt Trời cường độ $I = 1\\,360\\text{ W/m}^2$), lực bức xạ $F_1$ khi cánh buồm đặt vuông góc và lực pháp tuyến $F_\\perp$ khi xoay cánh buồm nghiêng góc $\\theta = 30^\\circ$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch8_custom_08.png",
        "options": [
          "$F_1 \\approx 1{,}68\\text{ mN}$ và $F_\\perp \\approx 1{,}26\\text{ mN}$.",
          "$F_1 \\approx 1{,}68\\text{ mN}$ và $F_\\perp \\approx 1{,}45\\text{ mN}$.",
          "$F_1 \\approx 0{,}907\\text{ mN}$ và $F_\\perp \\approx 0{,}680\\text{ mN}$.",
          "$F_1 \\approx 1{,}81\\text{ mN}$ và $F_\\perp \\approx 1{,}36\\text{ mN}$."
        ],
        "answer": 0,
        "explanation": "Khi vuông góc: $F_1 = (1 + \\rho_r)\\dfrac{IA}{c} = 1{,}85\\cdot\\dfrac{1360\\cdot 200}{3{,}00\\cdot 10^8} \\approx 1{,}68\\text{ mN}$. Khi xoay góc $\\theta = 30^\\circ$ trong **chùm ánh sáng Mặt Trời rộng** (cường độ đều $I$), công suất hứng giảm theo $\\cos 30^\\circ$ nên $F_\\perp = F_1\\cos^2 30^\\circ = 1{,}677\\cdot 0{,}75 \\approx 1{,}26\\text{ mN}$."
      }
    ]
  }
});
