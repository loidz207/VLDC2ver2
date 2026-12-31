window.VLDC2_CHAPTERS = window.VLDC2_CHAPTERS || [];
window.VLDC2_CHAPTERS.push({
  "id": "ch7",
  "order": 7,
  "chapterLabel": "Chương 6",
  "title": "Vật liệu từ & Từ trường trong vật chất",
  "subtitle": "Chương 6 Đề cương PH1120 | Halliday (11th Ed., Ch. 32), Giancoli (Ch. 20), Griffiths (Ch. 6), Irodov & Feynman",
  "sourceFile": "PH1120_CK_CD_VatLieuTu_HS.pdf",
  "constants": "Cho biết: $\\pi = 3{,}14$; $g = 9{,}81\\text{ m/s}^2$; $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$; $\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ H/m}$; $e = 1{,}60 \\cdot 10^{-19}\\text{ C}$; $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9 \\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$.",
  "overview": "Chuyên đề **Vật liệu từ & Từ trường trong vật chất** (Chương 6 học phần PH1120) mở rộng lý thuyết từ trường từ chân không sang môi trường vật chất bị từ hóa. Trọng tâm ôn tập gồm: mômen từ nguyên tử và dòng điện phân tử, vectơ từ hóa $\\vec{M}$ cùng mật độ dòng từ hóa ($\\vec{j}_m, i_m$), định lý Ampère cho vectơ cường độ từ trường $\\vec{H}$, cơ chế và phân loại nghịch từ – thuận từ (định luật Curie) – sắt từ (đômen, chu trình từ trễ, nhiệt độ Curie), mạch từ có khe hở không khí và điều kiện biên – khúc xạ đường sức từ tại mặt phân cách.",
  "part1": {
    "title": "PHẦN I. HỆ THỐNG KIẾN THỨC TRỌNG TÂM & LÝ THUYẾT CHUẨN THI CK (Chương 6 – Vật liệu từ)",
    "sec1_1": {
      "id": "p1_1",
      "title": "1.1. Sơ đồ hệ thống kiến thức & Bảng công thức cốt lõi",
      "mindmap": {
        "rootTitle": "VẬT LIỆU TỪ & TỪ TRƯỜNG TRONG VẬT CHẤT (CHƯƠNG 6 PH1120)",
        "rootSub": "Dòng tự do $I \\longrightarrow$ Cường độ $\\vec{H} \\longrightarrow$ Từ hóa $\\vec{M}$ & Dòng từ hóa $I_m \\longrightarrow$ Cảm ứng từ $\\vec{B} = \\mu_0(\\vec{H} + \\vec{M})$",
        "branches": [
          {
            "title": "1. Từ hóa $\\vec{M}$ & Định lý Ampère",
            "bullets": [
              "$\\vec{M} = \\dfrac{\\sum \\vec{p}_{mi}}{\\Delta V}$; $\\vec{j}_m = \\nabla \\times \\vec{M}$; $i_m = M_t$",
              "$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu\\mu_0\\vec{H}$; $\\mu = 1 + \\chi_m$",
              "$\\displaystyle\\oint_{(C)} \\vec{H} \\cdot \\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$"
            ]
          },
          {
            "title": "2. Phân loại từ tính & Sắt từ",
            "bullets": [
              "Nghịch từ ($\\chi_m < 0$); Thuận từ ($\\chi_m = C/T$)",
              "Sắt từ: miền đômen, $T_C$, từ trễ ($B_r, H_c$)",
              "Tổn hao từ trễ: $w_{\\text{trễ}} = \\displaystyle\\oint H\\,\\mathrm{d}B$"
            ]
          },
          {
            "title": "3. Mạch từ & Điều kiện biên",
            "bullets": [
              "Khe không khí: $B_0 = B_s$; $\\dfrac{w_{m0}}{w_{ms}} = \\mu$",
              "Mặt phân cách: $B_{1n} = B_{2n}$; $H_{1t} = H_{2t}$",
              "Khúc xạ: $\\dfrac{\\tan\\theta_1}{\\tan\\theta_2} = \\dfrac{\\mu_1}{\\mu_2}$"
            ]
          }
        ]
      },
      "formulaGroups": [
        {
          "groupTitle": "Bảng công thức nhóm A: Từ hóa vật chất, Định lý Ampère cho $\\vec{H}$ & Phân loại từ tính (1–5)",
          "rows": [
            {
              "num": 1,
              "name": "Vectơ từ hóa $\\vec{M}$",
              "formula": "$\\vec{M} = \\dfrac{\\sum \\vec{p}_{mi}}{\\Delta V}$",
              "note": "Tổng mômen từ nguyên tử trong một đơn vị thể tích; đơn vị $\\text{A/m}$."
            },
            {
              "num": 2,
              "name": "Mật độ dòng từ hóa",
              "formula": "$\\vec{j}_m = \\nabla \\times \\vec{M}; \\quad \\vec{i}_m = \\vec{M} \\times \\vec{n}$",
              "note": "Lõi trụ từ hóa đều dọc trục: dòng mặt $i_m = M$ (đơn vị $\\text{A/m}$), $\\vec{j}_m = \\vec{0}$."
            },
            {
              "num": 3,
              "name": "Quan hệ $\\vec{B}, \\vec{H}, \\vec{M}$",
              "formula": "$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu\\mu_0\\vec{H}$",
              "note": "Với môi trường đẳng hướng: $\\vec{M} = \\chi_m\\vec{H}$ và $\\mu = 1 + \\chi_m$."
            },
            {
              "num": 4,
              "name": "Định lý Ampère cho $\\vec{H}$",
              "formula": "$\\displaystyle\\oint_{(C)} \\vec{H} \\cdot \\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$",
              "note": "Vế phải chỉ gồm dòng điện dẫn tự do (không chứa dòng từ hóa $I_m$)."
            },
            {
              "num": 5,
              "name": "Định luật Curie (thuận từ)",
              "formula": "$\\chi_m = \\dfrac{C}{T} \\quad \\left(T > T_C : \\chi_m = \\dfrac{C}{T - T_C}\\right)$",
              "note": "Nghịch từ: $\\chi_m < 0$ (không phụ thuộc $T$); thuận từ: $\\chi_m > 0$ tỉ lệ nghịch $T$."
            }
          ]
        },
        {
          "groupTitle": "Bảng công thức nhóm B: Mạch từ có khe hở, Chu trình từ trễ & Điều kiện biên (6–10)",
          "rows": [
            {
              "num": 6,
              "name": "Mạch từ toroid xẻ khe $\\ell_0$",
              "formula": "$H_s\\ell_s + H_0\\ell_0 = NI; \\quad B_s = B_0$",
              "note": "Bỏ qua phình từ thông: $H_0 = \\mu H_s \\Rightarrow B = \\dfrac{\\mu_0 NI}{\\ell_0 + \\ell_s/\\mu}$."
            },
            {
              "num": 7,
              "name": "Năng lượng & Tự cảm mạch từ",
              "formula": "$\\dfrac{w_{m0}}{w_{ms}} = \\mu; \\quad L = \\dfrac{\\mu_0 N^2 S}{\\ell_0 + \\ell_s/\\mu}$",
              "note": "Mật độ năng lượng trong khe không khí lớn gấp $\\mu$ lần trong lõi sắt từ."
            },
            {
              "num": 8,
              "name": "Tổn hao từ trễ",
              "formula": "$w_{\\text{trễ}} = \\displaystyle\\oint H\\,\\mathrm{d}B; \\quad P_{\\text{trễ}} = V f w_{\\text{trễ}}$",
              "note": "$w_{\\text{trễ}}$ ($\\text{J/m}^3$) bằng diện tích chu trình $B$–$H$ mỗi chu kỳ; $f$ là tần số."
            },
            {
              "num": 9,
              "name": "Điều kiện biên $\\vec{B}, \\vec{H}$",
              "formula": "$B_{1n} = B_{2n}; \\quad H_{1t} = H_{2t}$",
              "note": "Đúng trên mặt phân cách không có dòng tự do mặt ($i_{\\text{tự do}} = 0$)."
            },
            {
              "num": 10,
              "name": "Khúc xạ đường sức từ",
              "formula": "$\\dfrac{\\tan\\theta_1}{\\tan\\theta_2} = \\dfrac{\\mu_1}{\\mu_2} \\iff \\mu_1\\cot\\theta_1 = \\mu_2\\cot\\theta_2$",
              "note": "$\\theta_1, \\theta_2$ là góc hợp với pháp tuyến $\\vec{n}$ (nếu dùng góc $\\varphi$ với mặt phân cách: $\\mu_1\\tan\\varphi_1 = \\mu_2\\tan\\varphi_2$)."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "ch7_p1_1_q1",
          "num": 1,
          "source": "Công thức #1 – Vectơ từ hóa M",
          "level": "M1",
          "passageId": null,
          "question": "Theo định nghĩa $\\vec{M} = \\dfrac{\\sum \\vec{p}_{mi}}{\\Delta V}$, trong hệ đo lường SI, đơn vị của vectơ từ hóa $\\vec{M}$ và cường độ từ trường $\\vec{H}$ là",
          "figure": null,
          "options": [
            "cả hai đều có đơn vị là $\\text{A/m}$.",
            "$M$ có đơn vị $\\text{A}\\cdot\\text{m}^2$, còn $H$ có đơn vị $\\text{T}$.",
            "$M$ có đơn vị $\\text{T}$, còn $H$ có đơn vị $\\text{A/m}$.",
            "$M$ có đơn vị $\\text{A/m}^2$, còn $H$ có đơn vị $\\text{Wb/m}^2$."
          ],
          "answer": 0,
          "explanation": "Mômen từ nguyên tử $p_m = I S$ có đơn vị $\\text{A}\\cdot\\text{m}^2$, thể tích $\\Delta V$ có đơn vị $\\text{m}^3$, nên $M = \\dfrac{\\sum p_{mi}}{\\Delta V}$ có đơn vị $\\dfrac{\\text{A}\\cdot\\text{m}^2}{\\text{m}^3} = \\text{A/m}$. Từ hệ thức $\\vec{B} = \\mu_0(\\vec{H} + \\vec{M})$, $\\vec{H}$ và $\\vec{M}$ có cùng thứ nguyên và cùng đơn vị $\\text{A/m}$."
        },
        {
          "id": "ch7_p1_1_q2",
          "num": 2,
          "source": "Công thức #2 – Mật độ dòng từ hóa",
          "level": "M2",
          "passageId": null,
          "question": "Một ống dây solenoid dài có mật độ vòng $n = 1\\,000\\text{ vòng/m}$ mang dòng điện $I = 2{,}00\\text{ A}$, bên trong lấp đầy lõi trụ đồng chất có độ từ thẩm $\\mu = 201$. Mật độ dòng từ hóa khối $\\vec{j}_m$ bên trong lõi và mật độ dòng từ hóa mặt $i_m$ trên mặt trụ lõi lần lượt bằng",
          "figure": null,
          "options": [
            "$j_m = 4{,}00 \\cdot 10^5\\text{ A/m}^2$; $i_m = 0$.",
            "$j_m = 0$; $i_m = 4{,}00 \\cdot 10^5\\text{ A/m}$.",
            "$j_m = 0$; $i_m = 4{,}02 \\cdot 10^5\\text{ A/m}$.",
            "$j_m = 2{,}00 \\cdot 10^3\\text{ A/m}^2$; $i_m = 2{,}00 \\cdot 10^3\\text{ A/m}$."
          ],
          "answer": 1,
          "explanation": "Trong solenoid dài, $\\vec{H}$ và $\\vec{M}$ đều dọc trục nên $\\vec{j}_m = \\nabla \\times \\vec{M} = \\vec{0}$.\nCường độ từ trường $H = nI = 1\\,000 \\cdot 2{,}00 = 2\\,000\\text{ A/m}$.\nĐộ cảm từ $\\chi_m = \\mu - 1 = 201 - 1 = 200$.\nMật độ dòng từ hóa mặt trên mặt trụ lõi: $i_m = |\\vec{M} \\times \\vec{n}| = M = \\chi_m H = 200 \\cdot 2\\,000 = 4{,}00 \\cdot 10^5\\text{ A/m}$."
        },
        {
          "id": "ch7_p1_1_q3",
          "num": 3,
          "source": "Công thức #3 – Quan hệ B, H, M",
          "level": "M1",
          "passageId": null,
          "question": "Trong môi trường vật liệu từ đồng chất, đẳng hướng, tuyến tính có độ cảm từ $\\chi_m$ và độ từ thẩm $\\mu$, hệ thức nào sau đây **đúng**?",
          "figure": null,
          "options": [
            "$\\vec{B} = \\mu_0\\vec{H} + \\vec{M}$ và $\\mu = 1 + \\chi_m$.",
            "$\\vec{B} = \\mu_0(\\vec{H} - \\vec{M})$ và $\\mu = 1 - \\chi_m$.",
            "$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu\\mu_0\\vec{H}$ và $\\mu = 1 + \\chi_m$.",
            "$\\vec{H} = \\mu_0(\\vec{B} + \\vec{M})$ và $\\chi_m = \\mu + 1$."
          ],
          "answer": 2,
          "explanation": "Quan hệ chuẩn trong hệ SI là $\\vec{B} = \\mu_0(\\vec{H} + \\vec{M})$. Với vật liệu đẳng hướng tuyến tính, $\\vec{M} = \\chi_m\\vec{H}$, suy ra $\\vec{B} = \\mu_0(1 + \\chi_m)\\vec{H} = \\mu\\mu_0\\vec{H}$ với $\\mu = 1 + \\chi_m$."
        },
        {
          "id": "ch7_p1_1_q4",
          "num": 4,
          "source": "Công thức #4 – Định lý Ampère cho H",
          "level": "M1",
          "passageId": null,
          "question": "Xét một vòng kín $(C)$ bất kỳ xuyên qua một khối vật liệu từ bị từ hóa mạnh, bên trong diện tích giới hạn bởi $(C)$ có cả dòng điện dẫn tự do $I_{\\text{tự do}}$ và dòng điện từ hóa $I_m$. Lưu số của $\\vec{H}$ và lưu số của $\\vec{B}$ dọc theo $(C)$ lần lượt là",
          "figure": null,
          "options": [
            "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$ và $\\displaystyle\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0\\left(\\sum I_{\\text{tự do}} + \\sum I_m\\right)$.",
            "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}} + \\sum I_m$ và $\\displaystyle\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0\\sum I_{\\text{tự do}}$.",
            "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu\\sum I_{\\text{tự do}}$ và $\\displaystyle\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu\\mu_0\\sum I_m$.",
            "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_m$ và $\\displaystyle\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0\\sum I_{\\text{tự do}}$."
          ],
          "answer": 0,
          "explanation": "Cảm ứng từ tổng hợp $\\vec{B}$ sinh ra bởi toàn bộ dòng điện (cả tự do lẫn từ hóa): $\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0(\\sum I_{\\text{tự do}} + \\sum I_m)$. Khi đưa vào vectơ $\\vec{H} = \\vec{B}/\\mu_0 - \\vec{M}$, dòng từ hóa $I_m = \\oint_{(C)} \\vec{M}\\cdot\\mathrm{d}\\vec{\\ell}$ bị khử hoàn toàn, nên $\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$."
        },
        {
          "id": "ch7_p1_1_q5",
          "num": 5,
          "source": "Công thức #5 – Định luật Curie & Curie–Weiss",
          "level": "M2",
          "passageId": null,
          "question": "Một mẫu sắt nguyên chất có nhiệt độ Curie $T_C = 1\\,043\\text{ K}$. Khi nung nóng mẫu lên nhiệt độ $T = 1\\,143\\text{ K}$ ($T > T_C$), mẫu chuyển sang trạng thái thuận từ tuân theo định luật Curie–Weiss $\\chi_m = \\dfrac{C}{T - T_C}$ với hằng số $C = 0{,}20\\text{ K}$. Độ cảm từ $\\chi_m$ của mẫu ở $1\\,143\\text{ K}$ bằng",
          "figure": null,
          "options": [
            "$1{,}75 \\cdot 10^{-4}$.",
            "$1{,}92 \\cdot 10^{-4}$.",
            "$2{,}00 \\cdot 10^{-3}$.",
            "$2{,}00 \\cdot 10^{-2}$."
          ],
          "answer": 2,
          "explanation": "Vì $T = 1\\,143\\text{ K} > T_C = 1\\,043\\text{ K}$, ta áp dụng định luật Curie–Weiss:\n$$\\chi_m = \\frac{C}{T - T_C} = \\frac{0{,}20}{1\\,143 - 1\\,043} = \\frac{0{,}20}{100} = 2{,}00 \\cdot 10^{-3}.$$"
        },
        {
          "id": "ch7_p1_1_q6",
          "num": 6,
          "source": "Công thức #6 – Mạch từ xẻ khe hở không khí",
          "level": "M2",
          "passageId": null,
          "question": "Một mạch từ hình xuyến có chiều dài đường trung bình phần lõi sắt từ $\\ell_s = 50{,}0\\text{ cm}$, độ từ thẩm $\\mu = 500$, được xẻ một khe hở không khí hẹp bề rộng $\\ell_0 = 1{,}00\\text{ mm}$. Cuộn dây quấn trên lõi gồm $N = 500$ vòng mang dòng điện $I = 2{,}00\\text{ A}$. Bỏ qua sự phình đường sức tại khe hở, cảm ứng từ $B$ trong khe hở bằng",
          "figure": null,
          "options": [
            "$1{,}256\\text{ T}$.",
            "$0{,}628\\text{ T}$.",
            "$0{,}314\\text{ T}$.",
            "$2{,}512\\text{ T}$."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức mạch từ có khe hở không khí:\n$$B = \\frac{\\mu_0 N I}{\\ell_0 + \\ell_s/\\mu} = \\frac{4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 500 \\cdot 2{,}00}{1{,}00 \\cdot 10^{-3} + 0{,}50 / 500} = \\frac{1{,}256 \\cdot 10^{-3}}{2{,}00 \\cdot 10^{-3}} = 0{,}628\\text{ T}.$$"
        },
        {
          "id": "ch7_p1_1_q7",
          "num": 7,
          "source": "Công thức #7 – Năng lượng & Tự cảm mạch từ",
          "level": "M2",
          "passageId": null,
          "question": "Trong mạch từ hình xuyến tiết diện đều $S$, chiều dài phần lõi thép $\\ell_s$ (độ từ thẩm $\\mu \\gg 1$) có khe hở không khí hẹp bề rộng $\\ell_0$, phát biểu nào sau đây **đúng** về mật độ năng lượng từ trường và độ tự cảm $L$?",
          "figure": null,
          "options": [
            "$\\dfrac{w_{m0}}{w_{ms}} = \\dfrac{1}{\\mu}$ và $L = \\dfrac{\\mu\\mu_0 N^2 S}{\\ell_s + \\ell_0}$.",
            "$\\dfrac{w_{m0}}{w_{ms}} = 1$ và $L = \\dfrac{\\mu_0 N^2 S}{\\ell_0 + \\ell_s}$.",
            "$\\dfrac{w_{m0}}{w_{ms}} = \\mu^2$ và $L = \\dfrac{\\mu_0 N^2 S}{\\ell_0 + \\mu\\ell_s}$.",
            "$\\dfrac{w_{m0}}{w_{ms}} = \\mu$ và $L = \\dfrac{\\mu_0 N^2 S}{\\ell_0 + \\ell_s/\\mu}$."
          ],
          "answer": 3,
          "explanation": "Do $B_0 = B_s = B$, ta có $w_{m0} = \\dfrac{B^2}{2\\mu_0}$ và $w_{ms} = \\dfrac{B^2}{2\\mu\\mu_0}$, suy ra $\\dfrac{w_{m0}}{w_{ms}} = \\mu$.\nĐộ tự cảm của cuộn dây: $L = \\dfrac{N\\Phi_B}{I} = \\dfrac{N B S}{I} = \\dfrac{\\mu_0 N^2 S}{\\ell_0 + \\ell_s/\\mu}$."
        },
        {
          "id": "ch7_p1_1_q8",
          "num": 8,
          "source": "Công thức #8 – Tổn hao từ trễ",
          "level": "M2",
          "passageId": null,
          "question": "Một lõi máy biến áp bằng thép kỹ thuật điện có thể tích $V = 2{,}00 \\cdot 10^{-3}\\text{ m}^3$ làm việc ở lưới điện tần số $f = 50{,}0\\text{ Hz}$. Diện tích chu trình từ trễ trên đồ thị $B$–$H$ tương ứng với mật độ năng lượng tổn hao $w_{\\text{trễ}} = \\oint H\\,\\mathrm{d}B = 150\\text{ J/m}^3$. Công suất tổn hao nhiệt do từ trễ trong lõi là",
          "figure": null,
          "options": [
            "$15{,}0\\text{ W}$.",
            "$0{,}30\\text{ W}$.",
            "$7{,}50\\text{ W}$.",
            "$30{,}0\\text{ W}$."
          ],
          "answer": 0,
          "explanation": "Công suất tổn hao từ trễ tính bằng tích của mật độ năng lượng mất mát mỗi chu kỳ, thể tích lõi và tần số:\n$$P_{\\text{trễ}} = w_{\\text{trễ}} V f = 150 \\cdot 2{,}00 \\cdot 10^{-3} \\cdot 50{,}0 = 15{,}0\\text{ W}.$$"
        },
        {
          "id": "ch7_p1_1_q9",
          "num": 9,
          "source": "Công thức #9 – Điều kiện biên B, H",
          "level": "M1",
          "passageId": null,
          "question": "Tại mặt phân cách phẳng ngăn cách hai môi trường vật liệu từ đồng chất có độ từ thẩm $\\mu_1 \\neq \\mu_2$ và **không có dòng điện dẫn tự do chạy trên mặt phân cách** ($i_{\\text{tự do}} = 0$), cặp đại lượng nào sau đây liên tục khi đi qua mặt phân cách?",
          "figure": null,
          "options": [
            "$B_{1t} = B_{2t}$ và $H_{1n} = H_{2n}$.",
            "$B_{1n} = B_{2n}$ và $H_{1n} = H_{2n}$.",
            "$B_{1n} = B_{2n}$ và $H_{1t} = H_{2t}$.",
            "$B_{1t} = B_{2t}$ và $H_{1t} = H_{2t}$."
          ],
          "answer": 2,
          "explanation": "Từ phương trình tính chất xoáy $\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ suy ra thành phần pháp tuyến của $\\vec{B}$ liên tục ($B_{1n} = B_{2n}$). Từ định lý Ampère $\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = 0$ (vì $i_{\\text{tự do}} = 0$) suy ra thành phần tiếp tuyến của $\\vec{H}$ liên tục ($H_{1t} = H_{2t}$)."
        },
        {
          "id": "ch7_p1_1_q10",
          "num": 10,
          "source": "Công thức #10 – Khúc xạ đường sức từ",
          "level": "M2",
          "passageId": null,
          "question": "Đường sức từ truyền từ môi trường (1) có $\\mu_1 = 1$ sang môi trường (2) có $\\mu_2 = \\sqrt{3}$ qua mặt phân cách phẳng không có dòng tự do. Nếu đường sức trong môi trường (1) hợp với **mặt phân cách** một góc $\\varphi_1 = 60^\\circ$ thì trong môi trường (2), đường sức hợp với mặt phân cách một góc $\\varphi_2$ bằng",
          "figure": null,
          "options": [
            "$30^\\circ$.",
            "$71{,}6^\\circ$.",
            "$60^\\circ$.",
            "$45^\\circ$."
          ],
          "answer": 3,
          "explanation": "Góc hợp với mặt phân cách là $\\varphi = 90^\\circ - \\theta$. Định luật khúc xạ viết theo góc $\\varphi$ là $\\mu_1\\tan\\varphi_1 = \\mu_2\\tan\\varphi_2$:\n$$\\tan\\varphi_2 = \\frac{\\mu_1}{\\mu_2}\\tan\\varphi_1 = \\frac{1}{\\sqrt{3}}\\tan 60^\\circ = \\frac{1}{\\sqrt{3}}\\cdot\\sqrt{3} = 1 \\implies \\varphi_2 = 45^\\circ.$$\n(Kiểm chứng theo góc pháp tuyến: $\\theta_1 = 90^\\circ - 60^\\circ = 30^\\circ \\Rightarrow \\tan\\theta_2 = \\sqrt{3}\\tan 30^\\circ = 1 \\Rightarrow \\theta_2 = 45^\\circ \\Rightarrow \\varphi_2 = 45^\\circ$.)"
        }
      ]
    },
    "sec1_2": {
      "id": "p1_2",
      "title": "1.2. Trọng tâm Lý thuyết Tự luận chuẩn Ngân hàng Câu hỏi PH1120 (ĐHBK Hà Nội)",
      "intro": "Trong đề thi Cuối kỳ PH1120, câu hỏi lý thuyết Chương 6 thường yêu cầu trình bày đầy đủ cơ sở vật lý của vectơ từ hóa $\\vec{M}$ – định lý Ampère cho $\\vec{H}$, giải thích cơ chế ba loại vật liệu từ (nghịch từ, thuận từ, sắt từ kèm chu trình từ trễ) hoặc phân tích mạch từ có khe hở không khí và khúc xạ đường sức từ.",
      "topics": [
        {
          "label": "Chủ điểm A",
          "title": "Vectơ từ hóa $\\vec{M}$, dòng từ hóa & Định lý Ampère cho $\\vec{H}$",
          "points": [
            {
              "heading": "1. Dòng điện phân tử & Vectơ từ hóa $\\vec{M}$",
              "content": "Theo giả thuyết Ampère, mỗi nguyên tử/phân tử tương đương một vòng dòng điện kín vi mô có mômen từ $\\vec{p}_m$. Để đặc trưng cho mức độ từ hóa vĩ mô của chất tại một điểm, ta định nghĩa **vectơ từ hóa $\\vec{M}$** bằng tổng mômen từ phân tử trong một đơn vị thể tích nguyên tố $\\Delta V$:\n$$\\vec{M} = \\frac{\\sum_{i \\in \\Delta V} \\vec{p}_{mi}}{\\Delta V} \\quad (\\text{đơn vị: A/m}).$$"
            },
            {
              "heading": "2. Dòng điện từ hóa ($i_m, \\vec{j}_m$) & Thiết lập Định lý Ampère cho $\\vec{H}$",
              "content": "Xét một lõi trụ tròn dài làm bằng vật liệu từ đặt dọc theo trục ống dây solenoid mang dòng tự do $I$ ($n$ vòng/m). Khi bị từ hóa đều dọc trục, các dòng điện phân tử bên trong lõi triệt tiêu từng cặp cạnh nhau; chỉ còn lại dòng điện không triệt tiêu chạy dọc mặt ngoài hình trụ tạo thành **dòng điện từ hóa mặt** với mật độ dòng mặt $i_m$. Chia lõi thành các đĩa mỏng bề dày $\\mathrm{d}\\ell$, tiết diện $S$: mômen từ của lát cắt là $\\mathrm{d}p_m = M(S\\,\\mathrm{d}\\ell) = (i_m\\,\\mathrm{d}\\ell)S \\implies i_m = M$.\nÁp dụng Định lý Ampère cho cảm ứng từ tổng hợp $\\vec{B}$ trên vòng kín chữ nhật $(C)$ (chiều dài $\\ell$ dọc trục, xuyên qua thành lõi và cuộn dây):\n$$\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0(I_{\\text{tự do}} + I_{\\text{từ hóa}}) = \\mu_0(nI\\ell + M\\ell) \\implies \\oint_{(C)} \\left(\\frac{\\vec{B}}{\\mu_0} - \\vec{M}\\right)\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}.$$\nĐặt **vectơ cường độ từ trường** $\\vec{H} = \\dfrac{\\vec{B}}{\\mu_0} - \\vec{M}$, ta thu được dạng tổng quát của Định lý Ampère cho $\\vec{H}$ và phương trình vật liệu:\n$$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}; \\qquad \\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_0(1 + \\chi_m)\\vec{H} = \\mu\\mu_0\\vec{H} \\quad (\\vec{M} = \\chi_m\\vec{H},\\; \\mu = 1 + \\chi_m).$$"
            }
          ],
          "figure": "assets/figs/ch7_p02_f01.png"
        },
        {
          "label": "Chủ điểm B",
          "title": "Phân loại vật liệu từ, Định luật Curie & Hiện tượng Từ trễ sắt từ",
          "points": [
            {
              "heading": "1. Phân loại ba nhóm vật liệu từ",
              "content": "Dựa vào giá trị độ cảm từ $\\chi_m$ và độ từ thẩm $\\mu = 1 + \\chi_m$, vật liệu từ được chia thành ba nhóm chính: **nghịch từ** ($\\chi_m < 0, \\mu < 1$, hầu như không phụ thuộc $T$), **thuận từ** ($\\chi_m > 0, \\mu > 1$, tuân theo định luật Curie $\\chi_m = C/T$), và **sắt từ** ($\\chi_m \\gg 1, \\mu \\sim 10^2\\text{–}10^5$ phụ thuộc $H$, có cấu trúc miền đômen, hiện tượng từ trễ và nhiệt độ Curie $T_C$ — xem chi tiết ở bảng tổng hợp bên dưới)."
            },
            {
              "heading": "2. Chu trình từ trễ $B$–$H$, sắt non và sắt cứng",
              "content": "Khi từ hóa mẫu sắt từ đến bão hòa ($B_s$) rồi giảm $H$ về $0$, cảm ứng từ không về $0$ mà còn lại **độ từ dư $B_r$**. Muốn khử hoàn toàn từ dư ($B = 0$) phải đặt từ trường ngược chiều có độ lớn bằng **lực khử từ $H_c$**. Diện tích chu trình từ trễ $w_{\\text{trễ}} = \\oint H\\,\\mathrm{d}B$ là mật độ năng lượng hao phí chuyển thành nhiệt trong mỗi chu kỳ. **Sắt non** có $H_c$ nhỏ, chu trình hẹp nên tổn hao nhỏ (dùng làm lõi máy biến áp, động cơ điện); **sắt cứng** có $B_r$ và $H_c$ đều lớn, chu trình rộng nên giữ từ tính bền vững (dùng chế tạo nam châm vĩnh cửu)."
            }
          ],
          "figure": "assets/figs/ch7_p03_f02.png"
        },
        {
          "label": "Chủ điểm C",
          "title": "Điều kiện biên $\\vec{B}, \\vec{H}$, Khúc xạ đường sức từ & Mạch từ có khe hở không khí",
          "points": [
            {
              "heading": "1. Điều kiện biên tại mặt phân cách ($\\mu_1, \\mu_2$, không có dòng tự do mặt)",
              "content": "• Áp dụng tính chất xoáy $\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ cho hộp trụ dẹt có hai đáy song song mặt phân cách $\\implies B_{1n} = B_{2n}$ (thành phần pháp tuyến của $\\vec{B}$ liên tục).\n• Áp dụng Định lý Ampère $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = 0$ cho vòng chữ nhật hẹp ôm sát mặt phân cách $\\implies H_{1t} = H_{2t}$ (thành phần tiếp tuyến của $\\vec{H}$ liên tục).\n• **Định luật khúc xạ đường sức từ**: Gọi $\\theta_1, \\theta_2$ là góc hợp bởi đường sức từ với pháp tuyến $\\vec{n}$:\n$$\\tan\\theta_1 = \\frac{B_{1t}}{B_{1n}} = \\frac{\\mu_1\\mu_0 H_{1t}}{B_{1n}}; \\quad \\tan\\theta_2 = \\frac{B_{2t}}{B_{2n}} = \\frac{\\mu_2\\mu_0 H_{2t}}{B_{2n}} \\implies \\frac{\\tan\\theta_1}{\\tan\\theta_2} = \\frac{\\mu_1}{\\mu_2} \\iff \\mu_1\\cot\\theta_1 = \\mu_2\\cot\\theta_2.$$\nKhi đường sức đi từ không khí ($\\mu_1 \\approx 1$) vào sắt từ ($\\mu_2 \\gg 1$), $\\theta_2 \\to 90^\\circ$: đường sức bị bẻ ép chạy gần như dọc theo bề mặt lõi sắt từ (cơ sở của hiện tượng **màn chắn từ**)."
            },
            {
              "heading": "2. Mạch từ toroid lõi sắt từ xẻ khe hở không khí $\\ell_0$",
              "content": "Do $B_{0n} = B_{sn}$ nên cảm ứng từ trong khe hở bằng cảm ứng từ trong lõi thép ($B_0 = B_s = B$). Tuy nhiên cường độ từ trường nhảy vọt trong khe: $H_0 = \\dfrac{B}{\\mu_0} = \\mu H_s \\gg H_s$. Định lý Ampère cho đường trục giữa toroid: $H_s\\ell_s + H_0\\ell_0 = NI \\implies H_s(\\ell_s + \\mu\\ell_0) = NI$. Tỉ số mật độ năng lượng: $\\dfrac{w_{m0}}{w_{ms}} = \\dfrac{B^2/(2\\mu_0)}{B^2/(2\\mu\\mu_0)} = \\mu \\gg 1$."
            }
          ],
          "figure": "assets/figs/ch7_p04_f03.png"
        }
      ],
      "summaryTable": {
        "caption": "Bảng phân loại 3 nhóm vật liệu từ chuẩn PH1120 (Chủ điểm B)",
        "headers": [
          "Loại vật liệu",
          "Thông số ($\\chi_m, \\mu$)",
          "Cơ chế vi mô",
          "Đặc tính nhiệt & Ví dụ"
        ],
        "rows": [
          [
            "**1. Nghịch từ**",
            "$\\chi_m < 0$ ($|\\chi_m| \\sim 10^{-5}$)\n$\\mu < 1$ ($\\mu \\approx 1$)",
            "Nguyên tử có mômen từ riêng bằng $0$; từ trường ngoài làm biến dạng chuyển động quỹ đạo electron sinh $\\Delta\\vec{p}_m$ ngược $\\vec{B}_0$.",
            "Hầu như không phụ thuộc nhiệt độ $T$.\nVí dụ: $\\text{Bi}, \\text{Cu}, \\text{Au}, \\text{H}_2\\text{O}$, khí trơ."
          ],
          [
            "**2. Thuận từ**",
            "$\\chi_m > 0$ ($\\sim 10^{-5}\\text{–}10^{-3}$)\n$\\mu > 1$ ($\\mu \\approx 1$)",
            "Nguyên tử có mômen từ vĩnh cửu $\\vec{p}_m \\neq \\vec{0}$ định hướng hỗn loạn; từ trường ngoài kéo $\\vec{p}_m$ xoay theo $\\vec{B}_0$ chống lại chuyển động nhiệt.",
            "Tuân theo định luật Curie: $\\chi_m = \\dfrac{C}{T}$.\nVí dụ: $\\text{Al}, \\text{Pt}, \\text{O}_2$, muối kim loại chuyển tiếp."
          ],
          [
            "**3. Sắt từ**",
            "$\\chi_m \\gg 1$, $\\mu \\sim 10^2\\text{–}10^5$\n($\\mu$ phụ thuộc $H$)",
            "Tương tác trao đổi lượng tử tạo các miền từ hóa tự phát (đômen); dưới tác dụng $\\vec{H}$ vách đômen dịch chuyển và xoay đồng loạt.",
            "Có từ trễ ($B_r, H_c$) và nhiệt độ Curie $T_C$: khi $T > T_C$ chuyển thành thuận từ ($\\chi_m = \\dfrac{C}{T - T_C}$).\nVí dụ: $\\text{Fe}, \\text{Co}, \\text{Ni}$, permalloy."
          ]
        ]
      },
      "questions": [
        {
          "id": "ch7_p1_2_q1",
          "num": 1,
          "source": "Chủ điểm A – Dòng điện từ hóa mặt",
          "level": "M1",
          "passageId": null,
          "question": "Khi một lõi trụ tròn dài làm bằng vật liệu từ đồng chất bị từ hóa đều dọc theo trục hình trụ với vectơ từ hóa $\\vec{M}$, vì sao chỉ xuất hiện dòng điện từ hóa chạy trên mặt trụ ngoài với mật độ $i_m = M$ mà không có dòng từ hóa khối bên trong lõi?",
          "figure": "assets/figs/ch7_p02_f01.png",
          "options": [
            "Vì các electron dẫn bị đẩy hoàn toàn ra bề mặt ngoài do hiệu ứng mặt ngoài.",
            "Vì các vòng dòng điện phân tử kề nhau bên trong lõi có chiều ngược nhau nên triệt tiêu từng cặp, chỉ còn lại phần dòng dọc mặt ngoài không bị triệt tiêu.",
            "Vì cảm ứng từ $\\vec{B}$ bên trong lõi vật liệu từ bằng không.",
            "Vì bên trong lõi không có các nguyên tử mang mômen từ."
          ],
          "answer": 1,
          "explanation": "Khi lõi trụ bị từ hóa đều dọc trục, các dòng điện phân tử vi mô bên trong lõi xếp đều đặn sát nhau nên dòng ở cạnh chung của hai vòng liền kề ngược chiều và triệt tiêu lẫn nhau ($\\vec{j}_m = \\nabla \\times \\vec{M} = \\vec{0}$). Chỉ còn phần dòng ở mặt trụ ngoài không bị triệt tiêu, hợp thành dòng từ hóa mặt có mật độ $i_m = M$."
        },
        {
          "id": "ch7_p1_2_q2",
          "num": 2,
          "source": "Chủ điểm B – Cơ chế nghịch từ",
          "level": "M1",
          "passageId": null,
          "question": "Cơ chế vi mô của hiện tượng **nghịch từ** (như ở $\\text{Bi}, \\text{Cu}, \\text{Au}, \\text{H}_2\\text{O}$) là",
          "figure": null,
          "options": [
            "các mômen từ nguyên tử vĩnh cửu xoay ngược chiều từ trường ngoài dưới tác dụng của nhiệt độ.",
            "tương tác trao đổi lượng tử sắp xếp các đômen ngược chiều nhau.",
            "từ trường ngoài làm biến dạng chuyển động quỹ đạo electron (tuế sai Larmor), sinh ra mômen từ cảm ứng $\\Delta\\vec{p}_m$ ngược chiều $\\vec{B}_0$.",
            "dòng điện Foucault chạy vĩnh viễn trong toàn khối vật liệu."
          ],
          "answer": 2,
          "explanation": "Trong chất nghịch từ, mômen từ riêng của nguyên tử khi không có từ trường bằng $0$. Khi đặt vào từ trường ngoài $\\vec{B}_0$, chuyển động quỹ đạo electron bị biến dạng theo quy tắc cảm ứng Lenz, sinh ra mômen từ cảm ứng $\\Delta\\vec{p}_m$ ngược chiều $\\vec{B}_0$, nên $\\chi_m < 0$, $\\mu < 1$ và hầu như không phụ thuộc nhiệt độ $T$."
        },
        {
          "id": "ch7_p1_2_q3",
          "num": 3,
          "source": "Chủ điểm B – Cơ chế thuận từ & Định luật Curie",
          "level": "M2",
          "passageId": null,
          "question": "Vì sao độ cảm từ $\\chi_m$ của chất **thuận từ** tỉ lệ nghịch với nhiệt độ tuyệt đối $T$ (định luật Curie $\\chi_m = C/T$)?",
          "figure": null,
          "options": [
            "Vì chuyển động nhiệt hỗn loạn cản trở sự định hướng của các mômen từ vĩnh cửu $\\vec{p}_m$ dọc theo từ trường ngoài $\\vec{B}_0$.",
            "Vì khi tăng nhiệt độ, mômen từ vĩnh cửu của từng nguyên tử bị giảm dần về $0$.",
            "Vì khi tăng nhiệt độ, các miền đômen mở rộng nhanh hơn làm tăng từ hóa.",
            "Vì nhiệt độ cao làm giảm độ từ thẩm chân không $\\mu_0$."
          ],
          "answer": 0,
          "explanation": "Nguyên tử chất thuận từ có mômen từ vĩnh cửu $\\vec{p}_m \\neq \\vec{0}$. Từ trường ngoài $\\vec{B}_0$ có xu hướng kéo $\\vec{p}_m$ song song với $\\vec{B}_0$, còn chuyển động nhiệt (đặc trưng bởi $k_B T$) làm hỗn loạn định hướng đó. Khi $T$ tăng, mức độ định hướng giảm theo tỉ lệ $1/T$, dẫn tới $\\chi_m = C/T$."
        },
        {
          "id": "ch7_p1_2_q4",
          "num": 4,
          "source": "Chủ điểm B – Vật liệu sắt từ & Miền đômen",
          "level": "M1",
          "passageId": null,
          "question": "Nguyên nhân vi mô trực tiếp tạo nên các miền từ hóa tự phát (**miền đômen**) với $\\mu \\sim 10^2\\text{–}10^5$ trong vật liệu sắt từ ($\\text{Fe}, \\text{Co}, \\text{Ni}$) là",
          "figure": null,
          "options": [
            "lực tương tác lưỡng cực từ cổ điển giữa các nguyên tử lân cận.",
            "tương tác trao đổi lượng tử giữa các spin electron khiến chúng sắp xếp song song tự phát trong từng miền đômen.",
            "lực đẩy tĩnh điện Coulomb giữa các hạt nhân nguyên tử.",
            "sự dẫn điện tự do cực mạnh của các kim loại chuyển tiếp."
          ],
          "answer": 1,
          "explanation": "Tương tác lưỡng cực từ cổ điển quá yếu để giữ các mômen từ song song ở nhiệt độ phòng. Chính **tương tác trao đổi lượng tử** mạnh giữa các spin electron tạo nên các miền từ hóa tự phát (miền đômen). Dưới tác dụng của $\\vec{H}$ ngoài, vách đômen dịch chuyển và mômen các đômen xoay đồng loạt theo $\\vec{H}$."
        },
        {
          "id": "ch7_p1_2_q5",
          "num": 5,
          "source": "Chủ điểm B – Chu trình từ trễ & Nhiệt độ Curie",
          "level": "M2",
          "passageId": null,
          "question": "Quan sát đồ thị chu trình từ trễ $B$–$H$ (Hình 1.3), ý nghĩa vật lý đúng của độ từ dư $B_r$, lực khử từ $H_c$ và nhiệt độ Curie $T_C$ là",
          "figure": "assets/figs/ch7_p03_f02.png",
          "options": [
            "$B_r$ là cảm ứng từ bão hòa cực đại; $H_c$ là cường độ từ trường đạt bão hòa; $T_C$ là nhiệt độ nóng chảy của sắt từ.",
            "$B_r$ là cảm ứng từ còn lại khi đã giảm $H$ về $0$; $H_c$ là cường độ từ trường ngược chiều cần đặt để khử $B$ về $0$; khi $T > T_C$ sắt từ mất tính từ hóa tự phát và trở thành thuận từ.",
            "$B_r$ là mật độ năng lượng tổn hao mỗi chu kỳ; $H_c$ là giới hạn tuyến tính; khi $T > T_C$ sắt từ trở thành nghịch từ.",
            "$B_r$ và $H_c$ chỉ xuất hiện ở vật liệu thuận từ ở nhiệt độ thấp dưới $T_C$."
          ],
          "answer": 1,
          "explanation": "Trên chu trình từ trễ $B$–$H$: $B_r$ là cảm ứng từ dư còn lại tại $H = 0$ sau khi ngắt từ trường ngoài; $H_c$ (lực khử từ) là độ lớn cường độ từ trường ngược chiều cần thiết để đưa $B$ về $0$; còn $T_C$ là nhiệt độ Curie mà vượt quá nó, năng lượng nhiệt phá vỡ trật tự đômen khiến vật liệu sắt từ trở thành chất thuận từ."
        },
        {
          "id": "ch7_p1_2_q6",
          "num": 6,
          "source": "Chủ điểm C – Cơ sở lập điều kiện biên B, H",
          "level": "M2",
          "passageId": null,
          "question": "Hai điều kiện biên $B_{1n} = B_{2n}$ và $H_{1t} = H_{2t}$ tại mặt phân cách phẳng không có dòng điện dẫn tự do được suy ra trực tiếp từ cặp định luật cơ bản nào của từ trường?",
          "figure": null,
          "options": [
            "$B_{1n} = B_{2n}$ từ định lý Ampère cho $\\vec{B}$; $H_{1t} = H_{2t}$ từ định luật Biot–Savart.",
            "$B_{1n} = B_{2n}$ từ định luật cảm ứng Faraday; $H_{1t} = H_{2t}$ từ định lý Gauss cho điện trường.",
            "$B_{1n} = B_{2n}$ từ tính chất xoáy $\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$; $H_{1t} = H_{2t}$ từ định lý Ampère $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = 0$.",
            "Cả hai điều kiện đều suy ra từ định luật bảo toàn năng lượng từ trường."
          ],
          "answer": 2,
          "explanation": "Áp dụng $\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ cho hộp trụ dẹt ôm sát mặt phân cách thu được $B_{1n} = B_{2n}$. Áp dụng định lý Ampère $\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}} = 0$ cho vòng chữ nhật hẹp vắt ngang mặt phân cách thu được $H_{1t} = H_{2t}$."
        },
        {
          "id": "ch7_p1_2_q7",
          "num": 7,
          "source": "Chủ điểm C – Khúc xạ đường sức từ & Màn chắn từ",
          "level": "M2",
          "passageId": null,
          "question": "Khi đường sức từ đi từ không khí ($\\mu_1 \\approx 1$) vào bề mặt một vỏ sắt từ có độ từ thẩm rất lớn ($\\mu_2 \\gg 1$) dưới góc tới $\\theta_1 \\neq 0$, đường sức từ bị khúc xạ như thế nào và điều đó dẫn đến ứng dụng gì?",
          "figure": "assets/figs/ch7_p04_f03.png",
          "options": [
            "$\\theta_2 \\to 0^\\circ$, đường sức bị bẻ gập vuông góc đi thẳng vào khoang rỗng bên trong.",
            "$\\theta_2 \\to 90^\\circ$, đường sức bị bẻ ép chạy gần như dọc theo bề mặt thành sắt từ — cơ sở của hiện tượng màn chắn từ.",
            "Đường sức bị phản xạ toàn phần trở lại không khí nên không đi vào sắt từ.",
            "$\\theta_2 = \\theta_1$, đường sức truyền thẳng không đổi phương."
          ],
          "answer": 1,
          "explanation": "Từ $\\tan\\theta_2 = \\dfrac{\\mu_2}{\\mu_1}\\tan\\theta_1$, với $\\mu_2 \\gg \\mu_1$ và $\\theta_1 \\neq 0$ ta có $\\tan\\theta_2 \\gg 1 \\implies \\theta_2 \\to 90^\\circ$. Đường sức bị bẻ ép chạy dọc bên trong thành vỏ sắt từ, tránh đi vào vùng khoang rỗng bên trong — đó là nguyên lý của **màn chắn từ**."
        },
        {
          "id": "ch7_p1_2_q8",
          "num": 8,
          "source": "Chủ điểm C – Mạch từ toroid xẻ khe không khí",
          "level": "M2",
          "passageId": null,
          "question": "Xét một mạch từ toroid bằng sắt từ ($\\mu \\gg 1$) tiết diện đều có xẻ một khe hở không khí hẹp bề rộng $\\ell_0$ vuông góc với trục lõi (bỏ qua hiệu ứng phình đường sức). So sánh các đại lượng giữa khe hở không khí (chỉ số $0$) và phần lõi thép (chỉ số $s$), kết luận nào sau đây **đúng**?",
          "figure": "assets/figs/ch7_p04_f03.png",
          "options": [
            "$B_0 = B_s$, $H_0 = \\mu H_s \\gg H_s$, $w_{m0} = \\mu w_{ms} \\gg w_{ms}$.",
            "$B_0 = B_s/\\mu$, $H_0 = H_s$, $w_{m0} = w_{ms}/\\mu$.",
            "$B_0 = \\mu B_s$, $H_0 = H_s$, $w_{m0} = \\mu w_{ms}$.",
            "$B_0 = B_s$, $H_0 = H_s/\\mu$, $w_{m0} = w_{ms}$."
          ],
          "answer": 0,
          "explanation": "Vì đường sức đi vuông góc qua mặt phân cách giữa lõi thép và khe hở nên $B_{0n} = B_{sn} \\implies B_0 = B_s = B$. Do đó $H_0 = B/\\mu_0$ còn $H_s = B/(\\mu\\mu_0) \\implies H_0 = \\mu H_s \\gg H_s$. Tỉ số mật độ năng lượng $\\dfrac{w_{m0}}{w_{ms}} = \\dfrac{B^2/(2\\mu_0)}{B^2/(2\\mu\\mu_0)} = \\mu \\gg 1$."
        }
      ]
    },
    "sec1_3": {
      "id": "p1_3",
      "title": "1.3. Cảnh báo 6 bẫy tư duy kinh điển từ đề thi & giáo trình quốc tế",
      "traps": [
        {
          "num": 1,
          "title": "Bẫy định lý Ampère cho $\\vec{H}$ và $\\vec{B}$",
          "source": "Halliday Ch. 32 & Griffiths Ch. 6",
          "detail": "Lưu số của $\\vec{H}$ ($\\oint \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$) **chỉ** phụ thuộc dòng điện dẫn tự do chạy trong cuộn dây; còn lưu số của $\\vec{B}$ ($\\oint \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0(\\sum I_{\\text{tự do}} + \\sum I_m)$) phải tính cả dòng điện từ hóa $I_m$. Tuyệt đối không viết $\\oint \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0 I_{\\text{tự do}}$ khi có lõi từ!"
        },
        {
          "num": 2,
          "title": "Bẫy dấu $\\chi_m$ và công thức $\\mu = 1 + \\chi_m$",
          "source": "Halliday Ch. 32 – §32-6",
          "detail": "Chất nghịch từ có $\\chi_m < 0$ (ví dụ $\\chi_m = -1{,}66 \\cdot 10^{-4}$), khi đó vectơ từ hóa $\\vec{M}$ ngược chiều với $\\vec{B}_0$ và $\\mu = 1 + \\chi_m = 0{,}999834 < 1$. Đừng bao giờ nhầm $\\mu$ thành số âm hoặc đánh đồng $\\mu$ với $\\chi_m$!"
        },
        {
          "num": 3,
          "title": "Bẫy khe hở không khí trong mạch từ",
          "source": "Irodov 3.282 & Feynman Vol. II – Ch. 36",
          "detail": "Khi xẻ một khe hở không khí hẹp $\\ell_0$ trên lõi sắt từ, nhiều sinh viên tưởng $H_0 = H_s$ hoặc $B_0 = B_s/\\mu$. Thực tế do điều kiện biên $B_{1n} = B_{2n}$ nên **cảm ứng từ không đổi** ($B_0 = B_s$), còn cường độ từ trường trong khe tăng gấp $\\mu$ lần ($H_0 = \\mu H_s$) và phần lớn năng lượng từ trường dồn vào khe hở ($w_{m0}/w_{ms} = \\mu$)."
        },
        {
          "num": 4,
          "title": "Bẫy góc tới/khúc xạ đường sức từ",
          "source": "Irodov 3.273 & Griffiths §6.3.2",
          "detail": "Trong công thức $\\dfrac{\\tan\\theta_1}{\\tan\\theta_2} = \\dfrac{\\mu_1}{\\mu_2}$, $\\theta_1$ và $\\theta_2$ là góc hợp với **pháp tuyến $\\vec{n}$** của mặt phân cách. Nếu đề bài cho góc $\\varphi_1$ hợp với mặt phân cách ($\\varphi = 90^\\circ - \\theta$), phải viết $\\mu_1\\tan\\varphi_1 = \\mu_2\\tan\\varphi_2$ (hay đổi về $\\theta = 90^\\circ - \\varphi$ trước khi tính!)."
        },
        {
          "num": 5,
          "title": "Bẫy tính phi tuyến của vật liệu sắt từ",
          "source": "Halliday Ch. 32 – §32-8 & Giancoli §20-12",
          "detail": "Với sắt từ, $\\mu(H)$ không phải hằng số mà tăng mạnh ở vùng từ trường yếu rồi giảm dần khi tiến tới bão hòa từ ($B \\to B_s$); mặt khác $B$ không xác định đơn trị theo $H$ mà phụ thuộc lịch sử từ hóa (hiện tượng từ trễ). Khi nung nóng vượt quá nhiệt độ Curie $T_C$, sắt từ mất tính từ hóa tự phát và trở thành chất thuận từ."
        },
        {
          "num": 6,
          "title": "Bẫy công thức diện tích chu trình từ trễ",
          "source": "Feynman Vol. II – Ch. 37 & Giancoli §20-12",
          "detail": "Năng lượng mất mát do từ trễ trong một chu kỳ trên **mỗi đơn vị thể tích** là $w_{\\text{trễ}} = \\oint H\\,\\mathrm{d}B$ ($\\text{J/m}^3$), không phải $4B_r H_c$ một cách máy móc. Muốn ra công suất tổn hao (đơn vị $\\text{W}$), phải nhân cả **thể tích lõi $V$** lẫn **tần số $f$**: $P_{\\text{trễ}} = w_{\\text{trễ}} V f$."
        }
      ],
      "questions": [
        {
          "id": "ch7_p1_3_q1",
          "num": 1,
          "source": "Phá Bẫy #1 – Định lý Ampère cho H và B",
          "level": "M2",
          "passageId": null,
          "question": "Một ống dây solenoid dài có mật độ vòng $n$, mang dòng điện dẫn không đổi $I$, bên trong lấp đầy lõi sắt từ đồng chất có độ từ thẩm $\\mu = 500$. Một sinh viên áp dụng định lý Ampère cho vòng kín hình chữ nhật $(C)$ xuyên dọc chiều dài $\\ell$ của lõi. Cách viết nào sau đây **đúng**?",
          "figure": null,
          "options": [
            "$\\displaystyle\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0 n I \\ell \\implies B = \\mu_0 n I$.",
            "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = n I \\ell + M\\ell \\implies H = \\mu n I$.",
            "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = n I \\ell \\implies H = nI$ và $\\displaystyle\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0(nI + i_m)\\ell \\implies B = \\mu\\mu_0 n I$.",
            "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0 n I \\ell \\implies H = \\mu_0 n I$."
          ],
          "answer": 2,
          "explanation": "**Phá Bẫy #1:** Khi có lõi từ, lưu số của $\\vec{H}$ chỉ chứa dòng dẫn tự do: $\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}} = nI\\ell \\implies H = nI$. Còn lưu số của $\\vec{B}$ phải tính cả dòng từ hóa mặt $I_m = i_m\\ell = M\\ell = (\\mu - 1)nI\\ell$, cho $B = \\mu_0(nI + M) = \\mu\\mu_0 n I$. Viết $\\oint \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0 I_{\\text{tự do}}$ là sai vì đã bỏ quên dòng từ hóa!"
        },
        {
          "id": "ch7_p1_3_q2",
          "num": 2,
          "source": "Phá Bẫy #2 – Dấu chi_m và mu = 1 + chi_m",
          "level": "M2",
          "passageId": null,
          "question": "Thanh bismuth ($\\text{Bi}$) là chất nghịch từ mạnh có độ cảm từ $\\chi_m = -1{,}66 \\cdot 10^{-4}$. Giá trị độ từ thẩm $\\mu$ của bismuth và chiều của vectơ từ hóa $\\vec{M}$ so với cảm ứng từ ngoài $\\vec{B}_0$ là",
          "figure": null,
          "options": [
            "$\\mu = 0{,}999834$ và $\\vec{M}$ ngược chiều $\\vec{B}_0$.",
            "$\\mu = -1{,}66 \\cdot 10^{-4}$ và $\\vec{M}$ ngược chiều $\\vec{B}_0$.",
            "$\\mu = 1{,}000166$ và $\\vec{M}$ cùng chiều $\\vec{B}_0$.",
            "$\\mu = -0{,}999834$ và $\\vec{M}$ vuông góc $\\vec{B}_0$."
          ],
          "answer": 0,
          "explanation": "**Phá Bẫy #2:** Độ từ thẩm liên hệ với độ cảm từ theo $\\mu = 1 + \\chi_m = 1 - 1{,}66 \\cdot 10^{-4} = 0{,}999834$. Với chất nghịch từ, $\\chi_m < 0$ nên $\\vec{M} = \\chi_m\\vec{H}$ ngược chiều với $\\vec{B}_0$, còn $\\mu$ luôn dương và nhỏ hơn $1$ một chút — không bao giờ âm hay bằng $\\chi_m$!"
        },
        {
          "id": "ch7_p1_3_q3",
          "num": 3,
          "source": "Phá Bẫy #3 – Khe hở không khí trong mạch từ",
          "level": "M2",
          "passageId": null,
          "question": "Trên một lõi thép hình xuyến kín (độ từ thẩm $\\mu = 800$) đang mang dòng điện cuộn dây không đổi, người ta xẻ một khe hở không khí rất hẹp $\\ell_0$ vuông góc với đường trục lõi. Nhận định nào sau đây **đúng** về trường trong khe hở (chỉ số $0$) so với trong lõi thép (chỉ số $s$) sau khi đã xẻ khe?",
          "figure": null,
          "options": [
            "$H_0 = H_s$ còn $B_0 = B_s / 800$.",
            "$B_0 = B_s$, còn $H_0 = 800 H_s$ và mật độ năng lượng $w_{m0} = 800 w_{ms}$.",
            "$B_0 = 800 B_s$, còn $H_0 = H_s$ và mật độ năng lượng $w_{m0} = w_{ms} / 800$.",
            "$B_0 = B_s$, $H_0 = H_s$ và $w_{m0} = w_{ms}$ vì từ thông bảo toàn."
          ],
          "answer": 1,
          "explanation": "**Phá Bẫy #3:** Nhiều sinh viên nhầm rằng $H_0 = H_s$ hoặc $B_0 = B_s/\\mu$. Thực chất do điều kiện biên $B_{1n} = B_{2n}$ (bỏ qua phình từ thông) nên cảm ứng từ liên tục: $B_0 = B_s = B$. Do đó $H_0 = B/\\mu_0 = \\mu(B/(\\mu\\mu_0)) = \\mu H_s = 800 H_s$, và $w_{m0}/w_{ms} = \\mu = 800$: mật độ năng lượng từ trường tập trung mạnh trong khe không khí!"
        },
        {
          "id": "ch7_p1_3_q4",
          "num": 4,
          "source": "Phá Bẫy #4 – Góc hợp với pháp tuyến vs mặt phân cách",
          "level": "M2",
          "passageId": null,
          "question": "Một đường sức từ đi từ không khí ($\\mu_1 = 1{,}00$) vào một khối vật liệu từ ($\\mu_2 = 3{,}00$) qua mặt phân cách phẳng không có dòng tự do. Trong không khí, đường sức hợp với **mặt phân cách** một góc $\\varphi_1 = 60{,}0^\\circ$. Góc $\\varphi_2$ hợp bởi đường sức trong môi trường (2) với **mặt phân cách** bằng",
          "figure": null,
          "options": [
            "$79{,}1^\\circ$.",
            "$60{,}0^\\circ$.",
            "$40{,}9^\\circ$.",
            "$30{,}0^\\circ$."
          ],
          "answer": 3,
          "explanation": "**Phá Bẫy #4:** Đề bài cho góc $\\varphi_1 = 60^\\circ$ hợp với **mặt phân cách**, không phải với pháp tuyến! Đổi sang góc hợp với pháp tuyến: $\\theta_1 = 90^\\circ - 60^\\circ = 30^\\circ$.\nÁp dụng định luật khúc xạ: $\\tan\\theta_2 = \\dfrac{\\mu_2}{\\mu_1}\\tan\\theta_1 = 3\\tan 30^\\circ = \\sqrt{3} \\implies \\theta_2 = 60^\\circ$.\nSuy ra góc hợp với mặt phân cách trong môi trường (2) là $\\varphi_2 = 90^\\circ - \\theta_2 = 30{,}0^\\circ$. (Nếu thay nhầm $60^\\circ$ thẳng vào $\\tan\\theta_2 = 3\\tan 60^\\circ$ sẽ ra sai $79{,}1^\\circ$!)"
        },
        {
          "id": "ch7_p1_3_q5",
          "num": 5,
          "source": "Phá Bẫy #5 – Tính phi tuyến & Nhiệt độ Curie của sắt từ",
          "level": "M2",
          "passageId": null,
          "question": "Phát biểu nào sau đây là **đúng** về vật liệu sắt từ?",
          "figure": null,
          "options": [
            "Độ từ thẩm $\\mu$ của vật liệu sắt từ là một hằng số dương lớn không phụ thuộc vào cường độ từ trường $H$ và lịch sử từ hóa.",
            "Khi tăng dần $H$ đến vùng bão hòa từ ($B \\to B_s$), độ từ thẩm hiệu dụng $\\mu(H) = B/(\\mu_0 H)$ giảm mạnh; và khi nung nóng vượt quá nhiệt độ Curie $T_C$, sắt từ chuyển thành chất thuận từ.",
            "Mọi trạng thái của sắt từ đều có hàm đơn trị $B = B(H)$ độc lập với chiều tăng hay giảm của $H$.",
            "Khi nung nóng vượt quá nhiệt độ Curie $T_C$, sắt từ chuyển thành chất nghịch từ có $\\chi_m < 0$."
          ],
          "answer": 1,
          "explanation": "**Phá Bẫy #5:** Sắt từ có tính phi tuyến và từ trễ: $B$ phụ thuộc lịch sử từ hóa, còn $\\mu(H) = B/(\\mu_0 H)$ tăng mạnh ở vùng $H$ yếu rồi giảm dần khi tiến vào bão hòa ($B \\to B_s$ trong khi $H$ tiếp tục tăng). Khi $T > T_C$, trật tự đômen bị phá vỡ, vật liệu trở thành **thuận từ** tuân theo định luật Curie–Weiss $\\chi_m = C/(T - T_C)$."
        },
        {
          "id": "ch7_p1_3_q6",
          "num": 6,
          "source": "Phá Bẫy #6 – Công thức công suất tổn hao từ trễ",
          "level": "M2",
          "passageId": null,
          "question": "Một lõi biến áp bằng thép silic có thể tích $V = 1\\,000\\text{ cm}^3$, hoạt động ở tần số $f = 50{,}0\\text{ Hz}$. Chu trình từ trễ có $B_r = 1{,}00\\text{ T}$, $H_c = 100\\text{ A/m}$ và diện tích thực tế đo được là $w_{\\text{trễ}} = \\oint H\\,\\mathrm{d}B = 200\\text{ J/m}^3$. Công suất tổn hao nhiệt do từ trễ trong lõi bằng",
          "figure": null,
          "options": [
            "$10{,}0\\text{ W}$.",
            "$20{,}0\\text{ W}$.",
            "$200\\text{ W}$.",
            "$10\\,000\\text{ W}$."
          ],
          "answer": 0,
          "explanation": "**Phá Bẫy #6:** Không được dùng máy móc $4B_r H_c = 400\\text{ J/m}^3$ (cho kết quả sai $20{,}0\\text{ W}$) và không quên đổi thể tích $V = 1\\,000\\text{ cm}^3 = 1{,}00 \\cdot 10^{-3}\\text{ m}^3$ (nếu quên đổi đơn vị sẽ ra sai $10\\,000\\text{ W}$).\nCông suất tổn hao thực tế là:\n$$P_{\\text{trễ}} = w_{\\text{trễ}} V f = 200 \\cdot (1{,}00 \\cdot 10^{-3}) \\cdot 50{,}0 = 10{,}0\\text{ W}.$$"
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
        "title": "Dạng 1: Vectơ cường độ từ trường $\\vec{H}$, vectơ từ hóa $\\vec{M}$ và mật độ dòng từ hóa ($i_m, \\vec{j}_m$)",
        "methods": [
          "**Bước 1 (Tìm $\\vec{H}$ từ dòng tự do):** Áp dụng Định lý Ampère $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$ trên vòng kín đối xứng (solenoid dài: $H = nI$; toroid bán kính $R$: $H = \\dfrac{NI}{2\\pi R}$; dây thẳng dài: $H = \\dfrac{I}{2\\pi r}$).",
          "**Bước 2 (Tìm $\\vec{M}$ và $\\vec{B}$):** Với môi trường đồng chất đẳng hướng độ cảm từ $\\chi_m$ ($\\mu = 1 + \\chi_m$): $\\vec{M} = \\chi_m\\vec{H} = (\\mu - 1)\\vec{H}$ và $\\vec{B} = \\mu\\mu_0\\vec{H} = \\mu_0(\\vec{H} + \\vec{M})$.",
          "**Bước 3 (Tính dòng từ hóa):** Mật độ dòng từ hóa khối $\\vec{j}_m = \\nabla \\times \\vec{M}$; mật độ dòng từ hóa mặt $\\vec{i}_m = \\vec{M} \\times \\vec{n}$ ($\\vec{n}$ là pháp tuyến hướng ra ngoài lõi). Trên mặt trụ của lõi solenoid/toroid từ hóa đều dọc trục, $i_m = M$."
        ],
        "questions": [
          {
            "id": "ch7_p2_d1_q1",
            "num": 1,
            "source": "Ví dụ 1 – Halliday Ch. 32 – §32-8 & Griffiths Ch. 6 – §6.3",
            "level": "M2",
            "passageId": null,
            "question": "Một ống dây trụ thẳng dài (solenoid) gồm $N = 1\\,000$ vòng dây quấn đều trên chiều dài $\\ell = 50{,}0\\text{ cm}$, mang dòng điện không đổi $I = 1{,}00\\text{ A}$. Bên trong ống dây lấp đầy một lõi trụ sắt từ bán kính $R = 2{,}00\\text{ cm}$ có độ từ thẩm $\\mu = 400$ tại trạng thái làm việc đang xét. Giá trị của cảm ứng từ $B$, từ thông $\\Phi_B$ gửi qua một tiết diện lõi và mật độ dòng từ hóa mặt $i_m$ chạy trên bề mặt trụ lõi lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch7_p05_f04.png",
            "options": [
              "$B \\approx 1{,}005\\text{ T}$; $\\Phi_B \\approx 1{,}26\\text{ mWb}$; $i_m = 7{,}98 \\cdot 10^5\\text{ A/m}$.",
              "$B \\approx 1{,}005\\text{ T}$; $\\Phi_B \\approx 1{,}26\\text{ mWb}$; $i_m = 8{,}00 \\cdot 10^5\\text{ A/m}$.",
              "$B \\approx 2{,}51\\text{ mT}$; $\\Phi_B \\approx 3{,}16\\,\\mu\\text{Wb}$; $i_m = 2{,}00 \\cdot 10^3\\text{ A/m}$.",
              "$B \\approx 0{,}502\\text{ T}$; $\\Phi_B \\approx 0{,}631\\text{ mWb}$; $i_m = 3{,}99 \\cdot 10^5\\text{ A/m}$."
            ],
            "answer": 0,
            "explanation": "**Lời giải chi tiết Ví dụ 1:**\n**a)** Mật độ vòng dây: $n = \\dfrac{N}{\\ell} = \\dfrac{1\\,000}{0{,}50} = 2\\,000\\text{ vòng/m}$.\n• Cường độ từ trường trong lõi: $H = nI = 2\\,000 \\cdot 1{,}00 = 2\\,000\\text{ A/m}$.\n• Độ cảm từ $\\chi_m = \\mu - 1 = 399$, nên độ lớn vectơ từ hóa:\n$$M = \\chi_m H = 399 \\cdot 2\\,000 = 7{,}98 \\cdot 10^5\\text{ A/m}.$$\n• Cảm ứng từ bên trong lõi:\n$$B = \\mu\\mu_0 H = 400 \\cdot (4 \\cdot 3{,}14 \\cdot 10^{-7}) \\cdot 2\\,000 = 1{,}0048\\text{ T} \\approx 1{,}005\\text{ T}.$$\n• Tiết diện lõi $S = \\pi R^2 = 3{,}14 \\cdot (0{,}02)^2 = 1{,}256 \\cdot 10^{-3}\\text{ m}^2$, suy ra từ thông qua một tiết diện:\n$$\\Phi_B = B S = 1{,}0048 \\cdot 1{,}256 \\cdot 10^{-3} \\approx 1{,}26 \\cdot 10^{-3}\\text{ Wb} = 1{,}26\\text{ mWb}.$$\n**b)** Lõi trụ từ hóa đều dọc trục nên mật độ dòng từ hóa mặt $i_m = M = 7{,}98 \\cdot 10^5\\text{ A/m}$.\nSo với mật độ dòng tự do mặt $i_{\\text{tự do}} = nI = 2\\,000\\text{ A/m}$, ta có tỉ số $\\dfrac{i_m}{nI} = \\chi_m = 399$ (dòng từ hóa mạnh gấp $399$ lần dòng tự do!)."
          },
          {
            "id": "ch7_p2_d1_q2",
            "num": 2,
            "source": "Ví dụ 2 – Griffiths Ch. 6 – Ex. 6.2 & P6.12 mở rộng",
            "level": "M3",
            "passageId": null,
            "question": "Một dây dẫn hình trụ thẳng rất dài bán kính $R = 4{,}00\\text{ cm}$ làm bằng vật liệu dẫn có độ từ thẩm không đổi $\\mu = 251$, mang dòng điện tự do phân bố đều trên toàn tiết diện với mật độ $j_0 = 5{,}00 \\cdot 10^4\\text{ A/m}^2$ hướng dọc chiều dương trục $Oz$. Giá trị cảm ứng từ $B(R)$ tại mặt biên $r = R$, mật độ dòng từ hóa khối $j_{mz}$ bên trong trụ và mật độ dòng từ hóa mặt $i_{mz}$ trên mặt ngoài $r = R$ lần lượt bằng",
            "figure": "assets/figs/ch7_p05_f05.png",
            "options": [
              "$B(R) \\approx 0{,}315\\text{ T}$; $j_{mz} = 0$; $i_{mz} = +2{,}50 \\cdot 10^5\\text{ A/m}$.",
              "$B(R) \\approx 0{,}315\\text{ T}$; $j_{mz} = +1{,}25 \\cdot 10^7\\text{ A/m}^2$; $i_{mz} = -2{,}50 \\cdot 10^5\\text{ A/m}$.",
              "$B(R) \\approx 0{,}631\\text{ T}$; $j_{mz} = +1{,}25 \\cdot 10^7\\text{ A/m}^2$; $i_{mz} = +2{,}50 \\cdot 10^5\\text{ A/m}$.",
              "$B(R) \\approx 0{,}158\\text{ T}$; $j_{mz} = -1{,}25 \\cdot 10^7\\text{ A/m}^2$; $i_{mz} = +2{,}50 \\cdot 10^5\\text{ A/m}$."
            ],
            "answer": 1,
            "explanation": "**Lời giải chi tiết Ví dụ 2:**\n**a)** Chọn vòng tròn đồng tâm bán kính $r \\le R$ vuông góc $Oz$. Định lý Ampère cho $\\vec{H}$:\n$$H(r)\\cdot 2\\pi r = j_0 \\pi r^2 \\implies H(r) = \\frac{j_0 r}{2} \\;(\\text{theo phương tiếp tuyến } \\vec{e}_\\varphi).$$\nVới $\\chi_m = \\mu - 1 = 250$: $M(r) = \\chi_m H(r) = \\dfrac{\\chi_m j_0 r}{2}$ và $B(r) = \\mu\\mu_0 H(r) = \\dfrac{\\mu\\mu_0 j_0 r}{2}$.\nTại biên $r = R = 0{,}04\\text{ m}$:\n• $H(R) = \\dfrac{5{,}00 \\cdot 10^4 \\cdot 0{,}04}{2} = 1\\,000\\text{ A/m}$.\n• $M(R) = 250 \\cdot 1\\,000 = 2{,}50 \\cdot 10^5\\text{ A/m}$.\n• $B(R) = 251 \\cdot (4 \\cdot 3{,}14 \\cdot 10^{-7}) \\cdot 1\\,000 = 0{,}31526\\text{ T} \\approx 0{,}315\\text{ T}$.\n**b)** Mật độ dòng từ hóa khối trong hệ tọa độ trụ ($\\vec{M} = M_\\varphi(r)\\vec{e}_\\varphi$):\n$$\\vec{j}_m = \\nabla \\times \\vec{M} = \\frac{1}{r}\\frac{\\mathrm{d}(r M_\\varphi)}{\\mathrm{d}r}\\vec{e}_z = \\frac{1}{r}\\frac{\\mathrm{d}}{\\mathrm{d}r}\\left(\\frac{\\chi_m j_0 r^2}{2}\\right)\\vec{e}_z = \\chi_m j_0\\vec{e}_z = +1{,}25 \\cdot 10^7\\,\\vec{e}_z\\text{ (A/m}^2\\text{)}.$$\nMật độ dòng từ hóa mặt tại $r = R$ (pháp tuyến ngoài $\\vec{n} = \\vec{e}_r$, chú ý $\\vec{e}_\\varphi \\times \\vec{e}_r = -\\vec{e}_z$):\n$$\\vec{i}_m = \\vec{M}(R) \\times \\vec{e}_r = -M(R)\\vec{e}_z = -2{,}50 \\cdot 10^5\\,\\vec{e}_z\\text{ (A/m)}.$$\n**Kiểm chứng tổng dòng từ hóa toàn phần:** $I_{m,\\text{khối}} + I_{m,\\text{mặt}} = j_{mz}(\\pi R^2) + i_{mz}(2\\pi R) = (\\chi_m j_0)\\pi R^2 - \\left(\\dfrac{\\chi_m j_0 R}{2}\\right)(2\\pi R) = 0$."
          },
          {
            "id": "ch7_p2_d1_q3",
            "num": 3,
            "source": "Luyện tập 1 – Halliday Ch. 32 – P53 & Giancoli Ch. 20 – §20-12",
            "level": "M2",
            "passageId": null,
            "question": "Một cuộn dây hình xuyến (toroid) tiết diện nhỏ có bán kính trung bình $R = 10{,}0\\text{ cm}$, gồm $N = 500$ vòng dây quấn đều trên lõi kín bằng vật liệu từ đồng chất, mang dòng điện không đổi $I = 1{,}50\\text{ A}$. Đo được cảm ứng từ bên trong lõi là $B = 0{,}750\\text{ T}$. Cường độ từ trường $H$, độ từ thẩm $\\mu$ và mật độ dòng từ hóa mặt $i_m$ trên thành lõi lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$H \\approx 1\\,194\\text{ A/m}$; $\\mu = 500$; $i_m \\approx 5{,}96 \\cdot 10^5\\text{ A/m}$.",
              "$H \\approx 1\\,194\\text{ A/m}$; $\\mu = 250$; $i_m \\approx 2{,}97 \\cdot 10^5\\text{ A/m}$.",
              "$H \\approx 2\\,389\\text{ A/m}$; $\\mu = 250$; $i_m \\approx 5{,}96 \\cdot 10^5\\text{ A/m}$.",
              "$H \\approx 1\\,194\\text{ A/m}$; $\\mu = 500$; $i_m \\approx 5{,}97 \\cdot 10^5\\text{ A/m}$."
            ],
            "answer": 0,
            "explanation": "**Lời giải chi tiết Luyện tập 1:**\n**a)** Cường độ từ trường trên trục giữa toroid:\n$$H = \\frac{N I}{2\\pi R} = \\frac{500 \\cdot 1{,}50}{2 \\cdot 3{,}14 \\cdot 0{,}10} \\approx 1\\,194{,}3\\text{ A/m} \\approx 1\\,194\\text{ A/m}.$$\nĐộ từ thẩm của lõi (chú ý $\\pi$ triệt tiêu chính xác trong $B = \\mu\\mu_0\\dfrac{NI}{2\\pi R} = \\mu \\cdot 2 \\cdot 10^{-7}\\dfrac{NI}{R}$):\n$$\\mu = \\frac{B}{\\mu_0 H} = \\frac{B R}{2 \\cdot 10^{-7} N I} = \\frac{0{,}750 \\cdot 0{,}10}{2 \\cdot 10^{-7} \\cdot 500 \\cdot 1{,}50} = 500.$$\nSuy ra độ cảm từ $\\chi_m = \\mu - 1 = 499$.\n**b)** Độ lớn vectơ từ hóa và mật độ dòng từ hóa mặt trên thành lõi:\n$$i_m = M = \\chi_m H = 499 \\cdot 1\\,194{,}3 \\approx 5{,}96 \\cdot 10^5\\text{ A/m}.$$\n(Lưu ý đáp án D là bẫy quên trừ $1$ khi tính $\\mu H = 5{,}97 \\cdot 10^5\\text{ A/m}$ thay vì $(\\mu - 1)H$!)"
          }
        ]
      },
      {
        "id": "p2_d2",
        "num": 2,
        "title": "Dạng 2: Mạch từ đồng nhất & Mạch từ có khe hở không khí",
        "methods": [
          "**Bước 1 (Thiết lập phương trình mạch từ):** Với mạch từ kín tiết diện đều $S$ gồm đoạn lõi sắt từ dài $\\ell_s$ (độ từ thẩm $\\mu$) và khe hở không khí hẹp dài $\\ell_0$, định lý Ampère cho $\\vec{H}$ dọc đường trục giữa cho: $H_s\\ell_s + H_0\\ell_0 = NI$.",
          "**Bước 2 (Điều kiện liên tục của từ thông):** Bỏ qua sự phình đường sức tại khe hở hẹp, $\\Phi_B = B_s S = B_0 S \\implies B_s = B_0 = B$. Từ đó $H_0 = \\dfrac{B}{\\mu_0} = \\mu H_s$, suy ra $H_s(\\ell_s + \\mu\\ell_0) = NI$ và $B = \\dfrac{\\mu_0 NI}{\\ell_0 + \\ell_s/\\mu}$.",
          "**Bước 3 (Năng lượng & Độ tự cảm):** Mật độ năng lượng trong khe hở $w_{m0} = \\dfrac{B^2}{2\\mu_0}$ và trong lõi thép $w_{ms} = \\dfrac{B^2}{2\\mu\\mu_0} \\implies \\dfrac{w_{m0}}{w_{ms}} = \\mu$. Tỉ lệ năng lượng trong khe hở trên tổng năng lượng mạch từ là $\\dfrac{W_{m0}}{W_m} = \\dfrac{\\mu\\ell_0}{\\ell_s + \\mu\\ell_0}$; độ tự cảm $L = \\dfrac{NBS}{I} = \\dfrac{\\mu_0 N^2 S}{\\ell_0 + \\ell_s/\\mu}$."
        ],
        "questions": [
          {
            "id": "ch7_p2_d2_q1",
            "num": 1,
            "source": "Ví dụ 3 – Irodov 3.282 & Feynman Lectures Vol. II – Ch. 36",
            "level": "M3",
            "passageId": null,
            "question": "Một lõi thép hình xuyến có bán kính trung bình $R = 15{,}0\\text{ cm}$, diện tích tiết diện ngang $S = 4{,}00\\text{ cm}^2$, được xẻ một khe hở không khí hẹp bề rộng $\\ell_0 = 2{,}00\\text{ mm}$ vuông góc với đường trục lõi (hình bên). Cuộn dây quấn đều trên lõi gồm $N = 800$ vòng mang dòng điện không đổi $I = 1{,}25\\text{ A}$. Biết ở trạng thái này lõi thép có độ từ thẩm $\\mu = 1\\,000$ và bỏ qua hiện tượng phình đường sức tại khe hở. Cảm ứng từ $B$ trong mạch từ và phần trăm năng lượng từ trường tập trung trong khe hở không khí lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch7_p05_f06.png",
            "options": [
              "$B \\approx 1{,}33\\text{ T}$ và $0{,}21\\%$.",
              "$B \\approx 0{,}427\\text{ T}$ và $68{,}0\\%$.",
              "$B \\approx 0{,}427\\text{ T}$ và $32{,}0\\%$.",
              "$B \\approx 0{,}628\\text{ T}$ và $50{,}0\\%$."
            ],
            "answer": 1,
            "explanation": "**Lời giải chi tiết Ví dụ 3:**\n**a)** Chiều dài phần lõi thép: $\\ell_s = 2\\pi R - \\ell_0 = 2 \\cdot 3{,}14 \\cdot 0{,}15 - 0{,}002 = 0{,}940\\text{ m}$ (nếu lấy xấp xỉ $\\ell_s \\approx 2\\pi R = 0{,}942\\text{ m}$ kết quả vẫn trùng đến $3$ chữ số có nghĩa).\nÁp dụng $H_s(\\ell_s + \\mu\\ell_0) = NI$:\n$$H_s = \\frac{NI}{\\ell_s + \\mu\\ell_0} = \\frac{800 \\cdot 1{,}25}{0{,}940 + 1\\,000 \\cdot 0{,}002} = \\frac{1\\,000}{2{,}940} \\approx 340{,}1\\text{ A/m}.$$\nCường độ từ trường trong khe hở không khí: $H_0 = \\mu H_s \\approx 3{,}40 \\cdot 10^5\\text{ A/m}$.\nCảm ứng từ trong toàn mạch từ:\n$$B = \\mu_0 H_0 = 4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 3{,}401 \\cdot 10^5 \\approx 0{,}427\\text{ T}.$$\n**b)** Tỉ số mật độ năng lượng: $\\dfrac{w_{m0}}{w_{ms}} = \\mu = 1\\,000$.\nPhần trăm năng lượng từ trường nằm trong khe hở không khí:\n$$\\frac{W_{m0}}{W_m} = \\frac{w_{m0} S \\ell_0}{w_{m0} S \\ell_0 + w_{ms} S \\ell_s} = \\frac{\\mu\\ell_0}{\\ell_s + \\mu\\ell_0} = \\frac{2{,}00}{0{,}940 + 2{,}00} \\approx 68{,}0\\%.$$"
          },
          {
            "id": "ch7_p2_d2_q2",
            "num": 2,
            "source": "Ví dụ 4 – Feynman Vol. II – Ch. 36 & Irodov 3.282 mở rộng",
            "level": "M3",
            "passageId": null,
            "question": "Một mạch từ hình khung chữ nhật tiết diện đều $S = 6{,}00\\text{ cm}^2$ làm bằng thép kỹ thuật điện có chiều dài đường trung bình phần lõi thép $\\ell_s = 40{,}0\\text{ cm}$ và độ từ thẩm $\\mu = 800$. Trên một cạnh của mạch từ xẻ một khe hở không khí hẹp bề rộng $\\ell_0 = 1{,}50\\text{ mm}$. Cuộn dây quấn trên nhánh trái gồm $N = 500$ vòng dây (bỏ qua sự phình từ thông ở khe hở). Để cảm ứng từ trong khe hở đạt $B_0 = 0{,}628\\text{ T}$ thì dòng điện $I$, độ tự cảm $L$ và tổng năng lượng từ trường $W_m$ tích trữ trong toàn mạch từ lần lượt bằng",
            "figure": "assets/figs/ch7_p06_f07.png",
            "options": [
              "$I = 1{,}50\\text{ A}$; $L = 125{,}6\\text{ mH}$; $W_m = 0{,}141\\text{ J}$.",
              "$I = 2{,}00\\text{ A}$; $L = 376{,}8\\text{ mH}$; $W_m = 0{,}754\\text{ J}$.",
              "$I = 2{,}00\\text{ A}$; $L = 94{,}2\\text{ mH}$; $W_m = 0{,}188\\text{ J}$.",
              "$I = 0{,}50\\text{ A}$; $L = 94{,}2\\text{ mH}$; $W_m = 0{,}0118\\text{ J}$."
            ],
            "answer": 2,
            "explanation": "**Lời giải chi tiết Ví dụ 4:**\n**a)** Chiều dài khe hở quy đổi hiệu dụng:\n$$\\ell_{\\text{td}} = \\ell_0 + \\frac{\\ell_s}{\\mu} = 1{,}50 \\cdot 10^{-3} + \\frac{0{,}40}{800} = 1{,}50 \\cdot 10^{-3} + 0{,}50 \\cdot 10^{-3} = 2{,}00 \\cdot 10^{-3}\\text{ m}.$$\nTừ $B_0 = \\dfrac{\\mu_0 N I}{\\ell_0 + \\ell_s/\\mu}$, suy ra dòng điện cần cấp:\n$$I = \\frac{B_0(\\ell_0 + \\ell_s/\\mu)}{\\mu_0 N} = \\frac{0{,}628 \\cdot 2{,}00 \\cdot 10^{-3}}{4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 500} = \\frac{1{,}256 \\cdot 10^{-3}}{6{,}28 \\cdot 10^{-4}} = 2{,}00\\text{ A}.$$\n**b)** Độ tự cảm của cuộn dây:\n$$L = \\frac{\\mu_0 N^2 S}{\\ell_0 + \\ell_s/\\mu} = \\frac{1{,}256 \\cdot 10^{-6} \\cdot 500^2 \\cdot 6{,}00 \\cdot 10^{-4}}{2{,}00 \\cdot 10^{-3}} = 0{,}0942\\text{ H} = 94{,}2\\text{ mH}.$$\nTổng năng lượng từ trường tích trữ trong toàn mạch từ:\n$$W_m = \\frac{1}{2} L I^2 = \\frac{1}{2} \\cdot 0{,}0942 \\cdot (2{,}00)^2 = 0{,}1884\\text{ J} \\approx 0{,}188\\text{ J}.$$"
          },
          {
            "id": "ch7_p2_d2_q3",
            "num": 3,
            "source": "Luyện tập 2 – Irodov 3.282 & Halliday Ch. 32 – P53 mở rộng",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một cuộn cảm hình xuyến lõi thép kín có bán kính trung bình $R = 10{,}0\\text{ cm}$, tiết diện ngang $S = 3{,}00\\text{ cm}^2$, độ từ thẩm $\\mu = 1\\,200$, quấn $N = 400$ vòng dây mang dòng điện không đổi $I = 1{,}00\\text{ A}$. Sau khi đo được cảm ứng từ $B_1$ trong lõi kín, người ta cắt bỏ một lát mỏng tạo khe hở không khí bề rộng $\\ell_0 = 1{,}00\\text{ mm}$ (giữ nguyên $I = 1{,}00\\text{ A}$ và $\\mu = 1\\,200$). Giá trị $B_1$, cảm ứng từ $B_2$ trong khe hở và tỉ lệ phần trăm suy giảm cảm ứng từ so với ban đầu lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$B_1 = 0{,}960\\text{ T}$; $B_2 \\approx 0{,}958\\text{ T}$; giảm $0{,}16\\%$.",
              "$B_1 = 0{,}960\\text{ T}$; $B_2 \\approx 0{,}330\\text{ T}$; giảm $65{,}6\\%$.",
              "$B_1 = 0{,}480\\text{ T}$; $B_2 \\approx 0{,}165\\text{ T}$; giảm $65{,}6\\%$.",
              "$B_1 = 0{,}960\\text{ T}$; $B_2 \\approx 0{,}630\\text{ T}$; giảm $34{,}4\\%$."
            ],
            "answer": 1,
            "explanation": "**Lời giải chi tiết Luyện tập 2:**\n**a)** Khi mạch từ còn kín hoàn toàn ($\\ell = 2\\pi R = 2 \\cdot 3{,}14 \\cdot 0{,}10 = 0{,}628\\text{ m}$):\n$$B_1 = \\frac{\\mu\\mu_0 N I}{2\\pi R} = \\frac{1\\,200 \\cdot 4\\pi \\cdot 10^{-7} \\cdot 400 \\cdot 1{,}00}{2\\pi \\cdot 0{,}10} = 0{,}960\\text{ T}.$$\n**b)** Khi cắt khe hở $\\ell_0 = 1{,}00\\text{ mm}$, chiều dài phần lõi thép là $\\ell_s = 2\\pi R - \\ell_0 = 0{,}627\\text{ m}$:\n$$B_2 = \\frac{\\mu_0 N I}{\\ell_0 + \\ell_s/\\mu} = \\frac{1{,}256 \\cdot 10^{-6} \\cdot 400 \\cdot 1{,}00}{1{,}00 \\cdot 10^{-3} + 0{,}627 / 1\\,200} = \\frac{5{,}024 \\cdot 10^{-4}}{1{,}5225 \\cdot 10^{-3}} \\approx 0{,}330\\text{ T}.$$\nTỉ lệ phần trăm suy giảm cảm ứng từ:\n$$\\frac{B_1 - B_2}{B_1} \\cdot 100\\% = \\frac{0{,}960 - 0{,}330}{0{,}960} \\cdot 100\\% \\approx 65{,}6\\%.$$\nChỉ một khe không khí dày $1\\text{ mm}$ ($0{,}16\\%$ chu vi) đã làm giảm tới $65{,}6\\%$ cảm ứng từ!"
          }
        ]
      },
      {
        "id": "p2_d3",
        "num": 3,
        "title": "Dạng 3: Nghịch từ, Thuận từ & Định luật Curie",
        "methods": [
          "**Chất thuận từ:** $\\chi_m > 0$ tỉ lệ nghịch nhiệt độ tuyệt đối $T$ (Định luật Curie: $\\chi_m = \\dfrac{C}{T}$, với $T$ tính bằng Kelvin $\\text{K}$). Vectơ từ hóa $\\vec{M} = \\chi_m\\vec{H} = \\dfrac{C\\vec{H}}{T}$ cùng chiều với từ trường ngoài $\\vec{B}_0 = \\mu_0\\vec{H}$.",
          "**Chất nghịch từ:** $\\chi_m < 0$, $|\\chi_m| \\ll 1$, hầu như không phụ thuộc $T$. Vectơ từ hóa $\\vec{M} = \\chi_m\\vec{H}$ ngược chiều với $\\vec{B}_0$ nên làm giảm nhẹ cảm ứng từ tổng hợp: $\\Delta B = B - B_0 = \\mu_0 M = \\chi_m B_0 < 0$.",
          "**Liên hệ vi mô:** Nếu mật độ phân tử là $n\\;(\\text{m}^{-3})$ thì mômen từ trung bình mỗi phân tử hướng theo từ trường là $\\langle p_m \\rangle = \\dfrac{M}{n}$."
        ],
        "questions": [
          {
            "id": "ch7_p2_d3_q1",
            "num": 1,
            "source": "Ví dụ 5 – Halliday Ch. 32 – §32-7, SP 32.03 & P39–P40",
            "level": "M2",
            "passageId": null,
            "question": "Một mẫu muối thuận từ có mật độ phân tử $n = 2{,}00 \\cdot 10^{28}\\text{ m}^{-3}$, ở nhiệt độ $T_1 = 300\\text{ K}$ có độ cảm từ $\\chi_{m1} = 1{,}80 \\cdot 10^{-4}$. Đặt mẫu vào vùng từ trường đều có cường độ $H = 4{,}00 \\cdot 10^5\\text{ A/m}$ (nằm trong vùng tuyến tính $\\mu_0 p_m H \\ll k_B T$). Khi làm lạnh mẫu xuống $T_2 = 75{,}0\\text{ K}$, độ lớn vectơ từ hóa $M_2$, phần cảm ứng từ tăng thêm $\\Delta B = B_2 - B_0$ và mômen từ trung bình $\\langle p_m \\rangle$ của mỗi phân tử lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$M_2 = 288\\text{ A/m}$; $\\Delta B \\approx 362\\,\\mu\\text{T}$; $\\langle p_m \\rangle = 1{,}44 \\cdot 10^{-26}\\text{ A}\\cdot\\text{m}^2$.",
              "$M_2 = 72{,}0\\text{ A/m}$; $\\Delta B \\approx 90{,}4\\,\\mu\\text{T}$; $\\langle p_m \\rangle = 3{,}60 \\cdot 10^{-27}\\text{ A}\\cdot\\text{m}^2$.",
              "$M_2 = 18{,}0\\text{ A/m}$; $\\Delta B \\approx 22{,}6\\,\\mu\\text{T}$; $\\langle p_m \\rangle = 9{,}00 \\cdot 10^{-28}\\text{ A}\\cdot\\text{m}^2$.",
              "$M_2 = 288\\text{ A/m}$; $\\Delta B \\approx 0{,}502\\text{ T}$; $\\langle p_m \\rangle = 1{,}44 \\cdot 10^{-26}\\text{ A}\\cdot\\text{m}^2$."
            ],
            "answer": 0,
            "explanation": "**Lời giải chi tiết Ví dụ 5:**\n**a)** Hằng số Curie của mẫu muối:\n$$C = \\chi_{m1} T_1 = 1{,}80 \\cdot 10^{-4} \\cdot 300 = 0{,}054\\text{ K}.$$\nĐộ cảm từ khi làm lạnh xuống $T_2 = 75{,}0\\text{ K}$:\n$$\\chi_{m2} = \\frac{C}{T_2} = \\frac{0{,}054}{75{,}0} = 7{,}20 \\cdot 10^{-4} \\quad (= 4\\chi_{m1}).$$\n**b)** Ở $T_2 = 75{,}0\\text{ K}$:\n• Độ lớn vectơ từ hóa: $M_2 = \\chi_{m2} H = 7{,}20 \\cdot 10^{-4} \\cdot 4{,}00 \\cdot 10^5 = 288\\text{ A/m}$.\n• Phần cảm ứng từ tăng thêm do vật liệu đóng góp:\n$$\\Delta B = B_2 - B_0 = \\mu_0 M_2 = (4 \\cdot 3{,}14 \\cdot 10^{-7}) \\cdot 288 = 3{,}617 \\cdot 10^{-4}\\text{ T} \\approx 362\\,\\mu\\text{T}.$$\n• Mômen từ trung bình mỗi phân tử:\n$$\\langle p_m \\rangle = \\frac{M_2}{n} = \\frac{288}{2{,}00 \\cdot 10^{28}} = 1{,}44 \\cdot 10^{-26}\\text{ A}\\cdot\\text{m}^2.$$"
          },
          {
            "id": "ch7_p2_d3_q2",
            "num": 2,
            "source": "Luyện tập 3 – Halliday Ch. 32 – §32-6–§32-7",
            "level": "M2",
            "passageId": null,
            "question": "Một bình chứa khí oxi lỏng (chất thuận từ ở $T_1 = 90{,}0\\text{ K}$ có độ cảm từ $\\chi_{m1} = 3{,}50 \\cdot 10^{-3}$) được đặt hoàn toàn trong lòng một ống dây dài tạo cường độ từ trường $H = 2{,}00 \\cdot 10^5\\text{ A/m}$. Sau đó thay oxi lỏng bằng thanh bismuth nghịch từ có độ cảm từ $\\chi_m = -1{,}66 \\cdot 10^{-4}$ tại cùng cường độ $H$. Độ lớn vectơ từ hóa $M_1$ trong oxi lỏng, cảm ứng từ $B_1$ trong oxi lỏng và độ biến thiên cảm ứng từ $\\Delta B = B - B_0$ trong bismuth lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$M_1 = 700\\text{ A/m}$; $B_1 \\approx 0{,}2521\\text{ T}$; $\\Delta B \\approx +41{,}7\\,\\mu\\text{T}$.",
              "$M_1 = 700\\text{ A/m}$; $B_1 \\approx 0{,}2521\\text{ T}$; $\\Delta B \\approx -41{,}7\\,\\mu\\text{T}$.",
              "$M_1 = 350\\text{ A/m}$; $B_1 \\approx 0{,}2512\\text{ T}$; $\\Delta B \\approx -41{,}7\\,\\mu\\text{T}$.",
              "$M_1 = 700\\text{ A/m}$; $B_1 \\approx 0{,}879\\text{ mT}$; $\\Delta B \\approx -33{,}2\\,\\mu\\text{T}$."
            ],
            "answer": 1,
            "explanation": "**Lời giải chi tiết Luyện tập 3:**\n**a)** Trong oxi lỏng ở $90{,}0\\text{ K}$:\n• $M_1 = \\chi_{m1} H = 3{,}50 \\cdot 10^{-3} \\cdot 2{,}00 \\cdot 10^5 = 700\\text{ A/m}$.\n• $\\mu_1 = 1 + \\chi_{m1} = 1{,}0035$.\n• $B_0 = \\mu_0 H = 1{,}256 \\cdot 10^{-6} \\cdot 2{,}00 \\cdot 10^5 = 0{,}2512\\text{ T}$.\n• $B_1 = \\mu_1 B_0 = 1{,}0035 \\cdot 0{,}2512 = 0{,}25208\\text{ T} \\approx 0{,}2521\\text{ T}$.\n**b)** Trong thanh bismuth nghịch từ ($\\chi_m = -1{,}66 \\cdot 10^{-4}$):\n$$\\Delta B = B - B_0 = \\chi_m B_0 = (-1{,}66 \\cdot 10^{-4}) \\cdot 0{,}2512 \\approx -4{,}17 \\cdot 10^{-5}\\text{ T} = -41{,}7\\,\\mu\\text{T}.$$\nDấu âm chứng tỏ vectơ từ hóa $\\vec{M}$ ngược chiều với $\\vec{B}_0$, làm giảm nhẹ cảm ứng từ tổng hợp bên trong thanh bismuth."
          }
        ]
      },
      {
        "id": "p2_d4",
        "num": 4,
        "title": "Dạng 4: Vật liệu sắt từ, đường cong từ hóa $B(H)$ & tổn hao chu trình từ trễ",
        "methods": [
          "**Đọc đồ thị đường cong từ hóa ban đầu $B(H)$:** Tại mỗi điểm làm việc $(H_i, B_i)$, tính độ từ thẩm hiệu dụng $\\mu(H_i) = \\dfrac{B_i}{\\mu_0 H_i}$, độ cảm từ $\\chi_m = \\mu - 1$ và vectơ từ hóa $M_i = \\dfrac{B_i}{\\mu_0} - H_i = \\chi_m H_i$. Khi $H$ tăng tiến vào vùng bão hòa, $B$ tiến tới $B_s$ nên $\\mu(H)$ giảm mạnh.",
          "**Chu trình từ trễ & Tổn hao từ trễ:** Diện tích khép kín của chu trình trên hệ trục $(H, B)$ bằng mật độ năng lượng chuyển hóa thành nhiệt trong mỗi chu kỳ từ hóa: $w_{\\text{trễ}} = \\displaystyle\\oint H\\,\\mathrm{d}B\\;(\\text{J/m}^3)$. Với lõi thể tích $V$ hoạt động ở tần số $f$, công suất tổn hao từ trễ là $P_{\\text{trễ}} = w_{\\text{trễ}} V f$ và nhiệt lượng tỏa ra trong thời gian $t$ là $Q = P_{\\text{trễ}} t$."
        ],
        "questions": [
          {
            "id": "ch7_p2_d4_q1",
            "num": 1,
            "source": "Ví dụ 6 – Feynman Vol. II – Ch. 36–37 & Giancoli §20-12",
            "level": "M2",
            "passageId": null,
            "question": "Một lõi máy biến áp bằng thép silic có thể tích $V = 800\\text{ cm}^3$, hoạt động trong lưới điện xoay chiều tần số $f = 50{,}0\\text{ Hz}$. Chu trình từ trễ của thép trong chế độ làm việc định mức có độ từ dư $B_r = 1{,}10\\text{ T}$, lực khử từ $H_c = 80{,}0\\text{ A/m}$, biên độ cảm ứng từ cực đại $B_m = 1{,}25\\text{ T}$ và diện tích tương đương mật độ năng lượng tổn hao mỗi chu kỳ là $w_{\\text{trễ}} = \\oint H\\,\\mathrm{d}B = 250\\text{ J/m}^3$ (hình bên). Công suất tổn hao từ trễ $P_{\\text{trễ}}$, nhiệt lượng $Q$ tỏa ra trong $1{,}00\\text{ giờ}$ và tỉ số hình dạng $\\eta = \\dfrac{w_{\\text{trễ}}}{4 B_m H_c}$ lần lượt bằng",
            "figure": "assets/figs/ch7_p07_f08.png",
            "options": [
              "$P_{\\text{trễ}} = 10{,}0\\text{ W}$; $Q = 36{,}0\\text{ kJ}$; $\\eta = 0{,}625$.",
              "$P_{\\text{trễ}} = 16{,}0\\text{ W}$; $Q = 57{,}6\\text{ kJ}$; $\\eta = 1{,}00$.",
              "$P_{\\text{trễ}} = 10{,}0\\text{ W}$; $Q = 600\\text{ J}$; $\\eta = 0{,}710$.",
              "$P_{\\text{trễ}} = 100\\text{ W}$; $Q = 360\\text{ kJ}$; $\\eta = 0{,}625$."
            ],
            "answer": 0,
            "explanation": "**Lời giải chi tiết Ví dụ 6:**\n**a)** Đổi thể tích lõi $V = 800\\text{ cm}^3 = 8{,}00 \\cdot 10^{-4}\\text{ m}^3$.\n• Công suất tổn hao từ trễ:\n$$P_{\\text{trễ}} = w_{\\text{trễ}} V f = 250 \\cdot (8{,}00 \\cdot 10^{-4}) \\cdot 50{,}0 = 10{,}0\\text{ W}.$$\n• Nhiệt lượng tỏa ra trong $t = 1{,}00\\text{ giờ} = 3\\,600\\text{ s}$:\n$$Q = P_{\\text{trễ}} t = 10{,}0 \\cdot 3\\,600 = 36\\,000\\text{ J} = 36{,}0\\text{ kJ}.$$\n**b)** Tỉ số diện tích chu trình so với hình chữ nhật ngoại tiếp $4 B_m H_c$:\n$$\\eta = \\frac{w_{\\text{trễ}}}{4 B_m H_c} = \\frac{250}{4 \\cdot 1{,}25 \\cdot 80{,}0} = \\frac{250}{400} = 0{,}625.$$\nLõi máy biến áp phải dùng **sắt non** ($H_c$ nhỏ, chu trình từ trễ hẹp) để giảm tối đa $w_{\\text{trễ}}$ và công suất hao phí nhiệt $P_{\\text{trễ}}$ khi từ hóa đảo chiều liên tục $50$ lần mỗi giây."
          },
          {
            "id": "ch7_p2_d4_q2",
            "num": 2,
            "source": "Luyện tập 4 – Halliday Ch. 32 – §32-8 & Giancoli §20-12",
            "level": "M2",
            "passageId": null,
            "question": "Đường cong từ hóa ban đầu $B(H)$ của một mẫu hợp kim sắt từ được ghi nhận như đồ thị bên, đi qua hai điểm đặc trưng: tại $H_1 = 200\\text{ A/m}$ có $B_1 = 0{,}50\\text{ T}$ và tại $H_3 = 4\\,000\\text{ A/m}$ có $B_3 = 1{,}60\\text{ T}$ (tiệm cận bão hòa). Độ từ thẩm hiệu dụng $\\mu_1, \\mu_3$ và độ lớn vectơ từ hóa $M_1, M_3$ tại hai trạng thái đó lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch7_p07_f09.png",
            "options": [
              "$\\mu_1 \\approx 318$, $\\mu_3 \\approx 1\\,990$; $M_1 \\approx 1{,}27 \\cdot 10^6\\text{ A/m}$, $M_3 \\approx 3{,}98 \\cdot 10^5\\text{ A/m}$.",
              "$\\mu_1 \\approx 1\\,990$, $\\mu_3 \\approx 318$; $M_1 \\approx 3{,}98 \\cdot 10^5\\text{ A/m}$, $M_3 \\approx 1{,}27 \\cdot 10^6\\text{ A/m}$.",
              "$\\mu_1 \\approx 1\\,990$, $\\mu_3 \\approx 637$; $M_1 \\approx 3{,}98 \\cdot 10^5\\text{ A/m}$, $M_3 \\approx 2{,}54 \\cdot 10^6\\text{ A/m}$.",
              "$\\mu_1 \\approx 2\\,500$, $\\mu_3 \\approx 400$; $M_1 \\approx 5{,}00 \\cdot 10^5\\text{ A/m}$, $M_3 \\approx 1{,}60 \\cdot 10^6\\text{ A/m}$."
            ],
            "answer": 1,
            "explanation": "**Lời giải chi tiết Luyện tập 4:**\n**a)** Với $\\mu_0 = 4 \\cdot 3{,}14 \\cdot 10^{-7} = 1{,}256 \\cdot 10^{-6}\\text{ H/m}$:\n• Tại $H_1 = 200\\text{ A/m}$, $B_1 = 0{,}50\\text{ T}$:\n$$\\mu_1 = \\frac{B_1}{\\mu_0 H_1} = \\frac{0{,}50}{1{,}256 \\cdot 10^{-6} \\cdot 200} \\approx 1\\,990; \\quad \\chi_{m1} = \\mu_1 - 1 \\approx 1\\,989; \\quad M_1 = \\chi_{m1} H_1 \\approx 3{,}98 \\cdot 10^5\\text{ A/m}.$$\n• Tại $H_3 = 4\\,000\\text{ A/m}$, $B_3 = 1{,}60\\text{ T}$:\n$$\\mu_3 = \\frac{B_3}{\\mu_0 H_3} = \\frac{1{,}60}{1{,}256 \\cdot 10^{-6} \\cdot 4\\,000} \\approx 318; \\quad \\chi_{m3} = \\mu_3 - 1 \\approx 317; \\quad M_3 = \\chi_{m3} H_3 \\approx 1{,}27 \\cdot 10^6\\text{ A/m}.$$\n**b)** **Giải thích theo miền đômen:** Ở vùng $H$ ban đầu đến trung bình, vách đômen dịch chuyển mạnh và các đômen thuận chiều mở rộng nhanh nên $B$ tăng dốc và $\\mu(H)$ lớn. Khi $H$ tiếp tục tăng lên vùng bão hòa, hầu hết các mômen từ đômen đã xoay song song với $\\vec{H}$ nên $M \\to M_s$ và $B$ tăng rất chậm (tiệm cận $B_s$), làm cho tỉ số $\\mu(H) = B/(\\mu_0 H)$ giảm mạnh."
          }
        ]
      },
      {
        "id": "p2_d5",
        "num": 5,
        "title": "Dạng 5: Điều kiện biên $\\vec{B}, \\vec{H}$ & Khúc xạ đường sức từ qua mặt phân cách",
        "methods": [
          "**Điều kiện biên (không có dòng tự do trên mặt phân cách):** $B_{2n} = B_{1n}$ (pháp tuyến $\\vec{B}$ liên tục); $H_{2t} = H_{1t}$ (tiếp tuyến $\\vec{H}$ liên tục).",
          "**Định luật khúc xạ đường sức từ:** Gọi $\\theta_1, \\theta_2$ là góc hợp bởi đường sức từ với pháp tuyến $\\vec{n}$ của mặt phân cách: $\\dfrac{\\tan\\theta_1}{\\tan\\theta_2} = \\dfrac{\\mu_1}{\\mu_2} \\implies \\tan\\theta_2 = \\dfrac{\\mu_2}{\\mu_1}\\tan\\theta_1$; và $B_2 = \\sqrt{B_{2n}^2 + B_{2t}^2} = B_1\\sqrt{\\cos^2\\theta_1 + \\left(\\dfrac{\\mu_2}{\\mu_1}\\right)^2\\sin^2\\theta_1}$.",
          "**Dòng từ hóa mặt hiệu dụng tại biên:** Thành phần tiếp tuyến của $\\vec{M}$ bị gián đoạn tạo nên dòng từ hóa mặt hiệu dụng tại biên phân cách $i_m = |M_{2t} - M_{1t}| = |\\chi_{m2} - \\chi_{m1}|H_{1t}$."
        ],
        "questions": [
          {
            "id": "ch7_p2_d5_q1",
            "num": 1,
            "source": "Ví dụ 7 – Irodov 3.273, 3.277–3.278 & Griffiths §6.3.2",
            "level": "M2–M3",
            "passageId": null,
            "question": "Đường sức từ đi từ môi trường (1) là không khí ($\\mu_1 = 1{,}00$) sang môi trường (2) là chất từ tính có độ từ thẩm $\\mu_2 = 3{,}00$ qua một mặt phân cách phẳng không mang dòng tự do. Trong môi trường (1), cảm ứng từ $\\vec{B}_1$ có độ lớn $B_1 = 4{,}00\\text{ mT}$ và hợp với pháp tuyến $\\vec{n}$ một góc $\\theta_1 = 30^\\circ$ (hình bên). Góc khúc xạ $\\theta_2$, độ lớn cảm ứng từ $B_2$ trong môi trường (2) và mật độ dòng từ hóa mặt hiệu dụng $i_m$ trên mặt phân cách lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch7_p07_f10.png",
            "options": [
              "$\\theta_2 = 10{,}9^\\circ$; $B_2 \\approx 3{,}53\\text{ mT}$; $i_m \\approx 1\\,592\\text{ A/m}$.",
              "$\\theta_2 = 60{,}0^\\circ$; $B_2 = 12{,}0\\text{ mT}$; $i_m \\approx 6\\,369\\text{ A/m}$.",
              "$\\theta_2 = 60{,}0^\\circ$; $B_2 \\approx 6{,}93\\text{ mT}$; $i_m \\approx 3\\,185\\text{ A/m}$.",
              "$\\theta_2 = 60{,}0^\\circ$; $B_2 \\approx 6{,}93\\text{ mT}$; $i_m \\approx 3\\,677\\text{ A/m}$."
            ],
            "answer": 2,
            "explanation": "**Lời giải chi tiết Ví dụ 7:**\n**a)** Định luật khúc xạ đường sức từ:\n$$\\tan\\theta_2 = \\frac{\\mu_2}{\\mu_1}\\tan\\theta_1 = 3\\tan 30^\\circ = \\sqrt{3} \\implies \\theta_2 = 60{,}0^\\circ.$$\nCác thành phần của $\\vec{B}_2$: $B_{2n} = B_{1n} = B_1\\cos 30^\\circ = 2\\sqrt{3}\\text{ mT}$; $B_{2t} = \\dfrac{\\mu_2}{\\mu_1}B_{1t} = 3 B_1\\sin 30^\\circ = 6{,}00\\text{ mT}$.\nSuy ra độ lớn cảm ứng từ trong môi trường (2):\n$$B_2 = \\sqrt{B_{2n}^2 + B_{2t}^2} = \\sqrt{12 + 36} = 4\\sqrt{3}\\text{ mT} \\approx 6{,}93\\text{ mT}.$$\n**b)** Trong môi trường (2):\n• $H_2 = \\dfrac{B_2}{\\mu_2\\mu_0} = \\dfrac{6{,}928 \\cdot 10^{-3}}{3 \\cdot 1{,}256 \\cdot 10^{-6}} \\approx 1\\,839\\text{ A/m}$.\n• $M_2 = (\\mu_2 - 1)H_2 = 2 \\cdot 1\\,839 \\approx 3\\,677\\text{ A/m}$.\n• Mật độ dòng từ hóa mặt hiệu dụng tại mặt phân cách (lưu ý chỉ lấy thành phần **tiếp tuyến** $H_{1t} = \\dfrac{B_1\\sin 30^\\circ}{\\mu_1\\mu_0} = \\dfrac{2{,}00 \\cdot 10^{-3}}{1{,}256 \\cdot 10^{-6}} \\approx 1\\,592{,}4\\text{ A/m}$):\n$$i_m = |\\chi_{m2} - \\chi_{m1}|H_{1t} = |2 - 0| \\cdot 1\\,592{,}4 \\approx 3\\,185\\text{ A/m}.$$"
          },
          {
            "id": "ch7_p2_d5_q2",
            "num": 2,
            "source": "Luyện tập 5 – Irodov 3.273 & Griffiths Ch. 6 – §6.3.2",
            "level": "M3",
            "passageId": null,
            "question": "Một đường sức từ đi từ bên trong một khối sắt từ ($\\mu_1 = 100$) ra ngoài không khí ($\\mu_2 = 1{,}00$). Sát mặt phân cách bên phía khối sắt từ, đường sức chạy gần như song song với bề mặt, chỉ hợp với mặt phân cách một góc rất nhỏ $\\varphi_1 = 1{,}50^\\circ$ (tức hợp với pháp tuyến góc $\\theta_1 = 88{,}5^\\circ$), và có cảm ứng từ $B_1 = 0{,}800\\text{ T}$. Góc $\\theta_2$ hợp với pháp tuyến và độ lớn cảm ứng từ $B_2$ ngay bên ngoài mặt phân cách trong không khí lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$\\theta_2 \\approx 20{,}9^\\circ$; $B_2 \\approx 22{,}4\\text{ mT}$.",
              "$\\theta_2 \\approx 69{,}1^\\circ$; $B_2 \\approx 22{,}4\\text{ mT}$.",
              "$\\theta_2 \\approx 20{,}9^\\circ$; $B_2 \\approx 8{,}00\\text{ mT}$.",
              "$\\theta_2 \\approx 89{,}9^\\circ$; $B_2 \\approx 0{,}800\\text{ T}$."
            ],
            "answer": 0,
            "explanation": "**Lời giải chi tiết Luyện tập 5:**\n**a)** Áp dụng định luật khúc xạ đường sức từ với $\\theta_1 = 88{,}5^\\circ$, $\\mu_1 = 100$, $\\mu_2 = 1{,}00$:\n$$\\tan\\theta_2 = \\frac{\\mu_2}{\\mu_1}\\tan\\theta_1 = \\frac{1{,}00}{100}\\tan 88{,}5^\\circ \\approx 0{,}01 \\cdot 38{,}188 = 0{,}3819 \\implies \\theta_2 \\approx 20{,}9^\\circ.$$\n**Nhận xét:** Dù bên trong khối sắt từ đường sức gần như nằm sát song song bề mặt ($\\theta_1 = 88{,}5^\\circ$), khi thoát ra không khí đường sức bị bẻ gập mạnh hướng gần như vuông góc với mặt phân cách ($\\theta_2 \\approx 20{,}9^\\circ$).\n**b)** Các thành phần của $\\vec{B}_2$ ngay ngoài mặt phân cách trong không khí:\n• $B_{2n} = B_{1n} = B_1\\cos 88{,}5^\\circ = 0{,}800 \\cdot 0{,}02618 \\approx 20{,}94\\text{ mT}$.\n• $B_{2t} = \\dfrac{\\mu_2}{\\mu_1}B_1\\sin 88{,}5^\\circ = 0{,}01 \\cdot 0{,}800 \\cdot 0{,}9997 \\approx 8{,}00\\text{ mT}$.\nSuy ra cảm ứng từ tổng hợp trong không khí:\n$$B_2 = \\sqrt{B_{2n}^2 + B_{2t}^2} = \\sqrt{20{,}94^2 + 8{,}00^2} \\approx 22{,}4\\text{ mT}.$$"
          }
        ]
      },
      {
        "id": "p2_d6",
        "num": 6,
        "title": "Dạng 6: Từ trường trong hệ lõi ghép nhiều lớp, dây dẫn bọc vỏ từ & năng lượng từ",
        "methods": [
          "**Solenoid lõi đồng trục hai lớp ($\\mu_1$ từ $0 \\to R_1$, $\\mu_2$ từ $R_1 \\to R_2$):** Vì $\\vec{H}$ song song với mặt trụ phân cách $r = R_1$ nên $H_{1t} = H_{2t} \\implies H_1 = H_2 = nI$ đều trên toàn tiết diện. Cảm ứng từ phân bậc $B_1 = \\mu_1\\mu_0 nI$ và $B_2 = \\mu_2\\mu_0 nI$; từ thông tổng $\\Phi_B = B_1\\pi R_1^2 + B_2\\pi(R_2^2 - R_1^2)$.",
          "**Vỏ trụ từ đồng trục quanh dây thẳng mang dòng $I$:** Với $R_1 < r < R_2$, đường sức $\\vec{H}$ là các đường tròn đồng tâm với $H(r) = \\dfrac{I}{2\\pi r}$ (không phụ thuộc $\\mu$), còn $B(r) = \\dfrac{\\mu\\mu_0 I}{2\\pi r}$. Năng lượng từ trường trong đoạn vỏ trụ dài $\\ell$:\n$$W_m = \\int_{R_1}^{R_2} \\frac{B^2(r)}{2\\mu\\mu_0}(2\\pi r\\ell\\,\\mathrm{d}r) = \\frac{\\mu\\mu_0 I^2 \\ell}{4\\pi}\\ln\\frac{R_2}{R_1}.$$"
        ],
        "questions": [
          {
            "id": "ch7_p2_d6_q1",
            "num": 1,
            "source": "Ví dụ 8 – Griffiths Ch. 6 – §6.3 & Irodov Ch. 3.5",
            "level": "M3",
            "passageId": null,
            "question": "Một ống dây trụ thẳng dài (solenoid) bán kính trong $R_2 = 4{,}00\\text{ cm}$, quấn $n = 2\\,500\\text{ vòng/m}$ mang dòng điện không đổi $I = 2{,}00\\text{ A}$. Bên trong lòng ống dây chứa hai lớp vật liệu từ đồng trục tiếp xúc khít nhau: lõi trụ đặc ở giữa ($0 \\le r < R_1$, với $R_1 = 2{,}00\\text{ cm}$) có độ từ thẩm $\\mu_1 = 200$; lớp vỏ trụ bao quanh ($R_1 \\le r \\le R_2$) có độ từ thẩm $\\mu_2 = 100$ (mặt cắt như hình bên). Tổng từ thông $\\Phi_B$ gửi qua một tiết diện ngang, độ tự cảm trên mỗi mét chiều dài $L/\\ell$ và năng lượng từ trường trên mỗi mét chiều dài $W_m/\\ell$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch7_p08_f11.png",
            "options": [
              "$\\Phi_B \\approx 3{,}94\\text{ mWb}$; $L/\\ell \\approx 4{,}93\\text{ H/m}$; $W_m/\\ell \\approx 9{,}86\\text{ J/m}$.",
              "$\\Phi_B \\approx 4{,}73\\text{ mWb}$; $L/\\ell \\approx 5{,}92\\text{ H/m}$; $W_m/\\ell \\approx 11{,}8\\text{ J/m}$.",
              "$\\Phi_B \\approx 3{,}15\\text{ mWb}$; $L/\\ell \\approx 3{,}94\\text{ H/m}$; $W_m/\\ell \\approx 7{,}89\\text{ J/m}$.",
              "$\\Phi_B \\approx 3{,}94\\text{ mWb}$; $L/\\ell \\approx 1{,}97\\text{ H/m}$; $W_m/\\ell \\approx 3{,}94\\text{ J/m}$."
            ],
            "answer": 0,
            "explanation": "**Lời giải chi tiết Ví dụ 8:**\n**a)** Vì $\\vec{H}$ song song mặt trụ phân cách $r = R_1$ nên $H_1 = H_2 = H = nI = 2\\,500 \\cdot 2{,}00 = 5\\,000\\text{ A/m}$ đều trên toàn tiết diện.\n• Cảm ứng từ trong hai vùng:\n$$B_1 = \\mu_1\\mu_0 H = 200 \\cdot 1{,}256 \\cdot 10^{-6} \\cdot 5\\,000 = 1{,}256\\text{ T}; \\quad B_2 = \\mu_2\\mu_0 H = 0{,}628\\text{ T}.$$\n• Diện tích các miền: $S_1 = \\pi R_1^2 = 3{,}14 \\cdot (0{,}02)^2 = 1{,}256 \\cdot 10^{-3}\\text{ m}^2$; $S_2 = \\pi(R_2^2 - R_1^2) = 3{,}14 \\cdot (0{,}04^2 - 0{,}02^2) = 3{,}768 \\cdot 10^{-3}\\text{ m}^2$.\n• Tổng từ thông qua một tiết diện ngang:\n$$\\Phi_B = B_1 S_1 + B_2 S_2 = 1{,}256 \\cdot 1{,}256 \\cdot 10^{-3} + 0{,}628 \\cdot 3{,}768 \\cdot 10^{-3} \\approx 3{,}944 \\cdot 10^{-3}\\text{ Wb} \\approx 3{,}94\\text{ mWb}.$$\n**b)** Độ tự cảm trên mỗi mét chiều dài:\n$$\\frac{L}{\\ell} = \\frac{n\\Phi_B}{I} = \\frac{2\\,500 \\cdot 3{,}944 \\cdot 10^{-3}}{2{,}00} \\approx 4{,}93\\text{ H/m}.$$\nNăng lượng từ trường trên mỗi mét chiều dài:\n$$\\frac{W_m}{\\ell} = \\frac{1}{2}\\left(\\frac{L}{\\ell}\\right)I^2 = \\frac{1}{2} \\cdot 4{,}93 \\cdot (2{,}00)^2 \\approx 9{,}86\\text{ J/m}.$$"
          },
          {
            "id": "ch7_p2_d6_q2",
            "num": 2,
            "source": "Luyện tập 6 – Griffiths Ch. 6 – §6.3 & Ex. 6.2 mở rộng",
            "level": "M3",
            "passageId": null,
            "question": "Một dây dẫn thẳng rất dài bán kính nhỏ đặt dọc trục $Oz$ mang dòng điện không đổi $I = 10{,}0\\text{ A}$, được bọc đồng trục bởi một ống trụ rỗng làm bằng vật liệu từ đồng chất có bán kính trong $R_1 = 1{,}00\\text{ cm}$, bán kính ngoài $R_2 = 3{,}00\\text{ cm}$ và độ từ thẩm $\\mu = 400$ (vùng còn lại là không khí). Tại điểm $P$ trong thành ống cách trục $r = 2{,}00\\text{ cm}$, cảm ứng từ $B(P)$ và năng lượng từ trường $W_m$ tích trữ trong đoạn ống trụ từ chiều dài $\\ell = 1{,}00\\text{ m}$ lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$B(P) = 0{,}100\\text{ mT}$; $W_m \\approx 11{,}0\\,\\mu\\text{J}$.",
              "$B(P) = 40{,}0\\text{ mT}$; $W_m \\approx 8{,}79\\text{ mJ}$.",
              "$B(P) = 20{,}0\\text{ mT}$; $W_m \\approx 2{,}20\\text{ mJ}$.",
              "$B(P) = 40{,}0\\text{ mT}$; $W_m \\approx 4{,}39\\text{ mJ}$."
            ],
            "answer": 3,
            "explanation": "**Lời giải chi tiết Luyện tập 6:**\n**a)** Tại điểm $P$ cách trục $r = 2{,}00\\text{ cm} = 0{,}02\\text{ m}$:\n• $H(P) = \\dfrac{I}{2\\pi r} = \\dfrac{10{,}0}{2 \\cdot 3{,}14 \\cdot 0{,}02} \\approx 79{,}6\\text{ A/m}$.\n• $B(P) = \\mu\\mu_0 H(P) = \\dfrac{\\mu\\mu_0 I}{2\\pi r} = \\dfrac{400 \\cdot 2 \\cdot 10^{-7} \\cdot 10{,}0}{0{,}02} = 0{,}0400\\text{ T} = 40{,}0\\text{ mT}$.\n• $M(P) = (\\mu - 1)H(P) = 399 \\cdot 79{,}62 \\approx 3{,}18 \\cdot 10^4\\text{ A/m}$.\n**b)** Mật độ dòng từ hóa mặt chạy dọc theo chiều trục $Oz$ trên hai mặt trụ:\n• Mặt trong ($r = R_1$, pháp tuyến ngoài hướng vào tâm $-\\vec{e}_r$, dòng từ hóa cùng chiều $+\\vec{e}_z$): $i_{m1} = (\\mu - 1)\\dfrac{I}{2\\pi R_1} \\approx 6{,}35 \\cdot 10^4\\text{ A/m}$.\n• Mặt ngoài ($r = R_2$, pháp tuyến ngoài $+\\vec{e}_r$, dòng từ hóa ngược chiều $-\\vec{e}_z$): $i_{m2} = (\\mu - 1)\\dfrac{I}{2\\pi R_2} \\approx 2{,}12 \\cdot 10^4\\text{ A/m}$.\n• Năng lượng từ trường trong đoạn vỏ trụ dài $\\ell = 1{,}00\\text{ m}$:\n$$W_m = \\frac{\\mu\\mu_0 I^2 \\ell}{4\\pi}\\ln\\frac{R_2}{R_1} = 400 \\cdot 10^{-7} \\cdot 10{,}0^2 \\cdot 1{,}00 \\cdot \\ln 3 = 4{,}00 \\cdot 10^{-3} \\cdot 1{,}0986 \\approx 4{,}39\\text{ mJ}.$$"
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
        "id": "g1",
        "title": "Dữ kiện dùng chung cho Câu 13 và Câu 14 (Mạch từ hình xuyến có khe hở không khí)",
        "text": "Một cuộn dây hình xuyến gồm $N = 1\\,000$ vòng quấn đều trên lõi thép kỹ thuật điện có bán kính trung bình $R = 20{,}0\\text{ cm}$, diện tích tiết diện ngang $S = 5{,}00\\text{ cm}^2$ và độ từ thẩm $\\mu = 500$. Lõi thép được xẻ một khe hở không khí rất hẹp bề rộng $\\ell_0 = 2{,}50\\text{ mm}$ vuông góc với trục lõi (như hình bên). Cuộn dây mang dòng điện không đổi $I = 2{,}50\\text{ A}$; bỏ qua sự phình đường sức tại khe hở.",
        "figure": "assets/figs/ch7_p10_f14.png"
      },
      "g2": {
        "id": "g2",
        "title": "Dữ kiện dùng chung cho Câu 15 và Câu 16 (Điều kiện biên & Khúc xạ đường sức từ)",
        "text": "Mặt phân cách phẳng (không mang dòng tự do) ngăn cách môi trường (1) là không khí ($\\mu_1 = 1{,}00$) và môi trường (2) là chất từ tính đồng chất có độ từ thẩm $\\mu_2 = 4{,}00$. Trong không khí, vectơ cảm ứng từ $\\vec{B}_1$ có độ lớn $B_1 = 2{,}50\\text{ mT}$ và hợp với pháp tuyến $\\vec{n}$ một góc $\\theta_1$ thỏa mãn $\\cos\\theta_1 = 0{,}80$ và $\\sin\\theta_1 = 0{,}60$ (như hình vẽ).",
        "figure": "assets/figs/ch7_p10_f15.png"
      }
    },
    "questions": [
      {
        "id": "ch7_p3_q1",
        "num": 1,
        "source": "Lý thuyết chuẩn PH1120",
        "level": "M1",
        "passageId": null,
        "question": "Vectơ từ hóa $\\vec{M}$ tại một điểm trong vật liệu từ được định nghĩa là tổng mômen từ phân tử trong một đơn vị thể tích nguyên tố $\\Delta V$. Trong hệ đơn vị SI, đơn vị đo của $M$ và mối liên hệ giữa $\\vec{M}$ với cường độ từ trường $\\vec{H}$ trong vật liệu đẳng hướng tuyến tính là",
        "figure": null,
        "options": [
          "$\\text{T}$; $\\vec{M} = \\mu\\vec{H}$.",
          "$\\text{A/m}$; $\\vec{M} = \\chi_m\\vec{H}$.",
          "$\\text{Wb/m}^2$; $\\vec{M} = \\mu_0\\chi_m\\vec{H}$.",
          "$\\text{A}\\cdot\\text{m}^2$; $\\vec{M} = (\\mu + 1)\\vec{H}$."
        ],
        "answer": 1,
        "explanation": "Từ $\\vec{M} = \\dfrac{\\sum \\vec{p}_{mi}}{\\Delta V}$, đơn vị của $M$ là $\\dfrac{\\text{A}\\cdot\\text{m}^2}{\\text{m}^3} = \\text{A/m}$. Trong môi trường vật liệu từ đẳng hướng tuyến tính, vectơ từ hóa tỉ lệ thuận với cường độ từ trường: $\\vec{M} = \\chi_m\\vec{H}$ (với $\\chi_m = \\mu - 1$ là độ cảm từ không thứ nguyên)."
      },
      {
        "id": "ch7_p3_q2",
        "num": 2,
        "source": "Lý thuyết chuẩn PH1120",
        "level": "M1",
        "passageId": null,
        "question": "Khi áp dụng Định lý Ampère cho vectơ cường độ từ trường $\\vec{H}$ dọc theo một đường cong kín $(C)$ tùy ý nằm trong một môi trường vật liệu từ có dòng điện dẫn chạy qua, phát biểu nào sau đây đúng?",
        "figure": null,
        "options": [
          "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}} + \\sum I_{\\text{từ hóa}}$.",
          "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu\\sum I_{\\text{tự do}}$.",
          "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\dfrac{1}{\\mu_0}\\sum I_{\\text{từ hóa}}$.",
          "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$."
        ],
        "answer": 3,
        "explanation": "Định lý Ampère cho vectơ cường độ từ trường $\\vec{H}$ phát biểu rằng lưu số của $\\vec{H}$ dọc theo một đường cong kín $(C)$ bất kỳ chỉ bằng tổng đại số các dòng điện dẫn **tự do** xuyên qua diện tích giới hạn bởi $(C)$: $\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$ (không chứa dòng từ hóa $I_{\\text{từ hóa}}$)."
      },
      {
        "id": "ch7_p3_q3",
        "num": 3,
        "source": "Trắc nghiệm CK – Solenoid lõi từ",
        "level": "M2",
        "passageId": null,
        "question": "Một ống dây trụ thẳng dài có mật độ vòng $n = 1\\,600\\text{ vòng/m}$, mang dòng điện không đổi $I = 2{,}50\\text{ A}$. Bên trong lòng ống dây là lõi vật liệu từ đồng chất có độ từ thẩm $\\mu = 300$. Cường độ từ trường $H$, độ lớn vectơ từ hóa $M$ và cảm ứng từ $B$ trong lõi lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$H = 4\\,000\\text{ A/m}$; $M \\approx 1{,}20 \\cdot 10^6\\text{ A/m}$; $B \\approx 1{,}51\\text{ T}$.",
          "$H = 4\\,000\\text{ A/m}$; $M \\approx 1{,}20 \\cdot 10^6\\text{ A/m}$; $B \\approx 5{,}02\\text{ mT}$.",
          "$H = 1{,}20 \\cdot 10^6\\text{ A/m}$; $M = 4\\,000\\text{ A/m}$; $B \\approx 1{,}51\\text{ T}$.",
          "$H = 2\\,500\\text{ A/m}$; $M \\approx 7{,}50 \\cdot 10^5\\text{ A/m}$; $B \\approx 0{,}94\\text{ T}$."
        ],
        "answer": 0,
        "explanation": "Áp dụng công thức cho ống dây solenoid dài có lõi đồng chất:\n• $H = nI = 1\\,600 \\cdot 2{,}50 = 4\\,000\\text{ A/m}$.\n• $M = (\\mu - 1)H = 299 \\cdot 4\\,000 = 1{,}196 \\cdot 10^6\\text{ A/m} \\approx 1{,}20 \\cdot 10^6\\text{ A/m}$.\n• $B = \\mu\\mu_0 H = 300 \\cdot (4 \\cdot 3{,}14 \\cdot 10^{-7}) \\cdot 4\\,000 = 1{,}5072\\text{ T} \\approx 1{,}51\\text{ T}$."
      },
      {
        "id": "ch7_p3_q4",
        "num": 4,
        "source": "Halliday Ch. 32 – §32-6..§32-8",
        "level": "M1",
        "passageId": null,
        "question": "Khi đặt ba thanh hình trụ có kích thước giống nhau làm bằng đồng (nghịch từ), nhôm (thuận từ) và thép non (sắt từ) vào trong một từ trường ngoài $\\vec{B}_0$ đủ mạnh tại nhiệt độ phòng, nhận định nào sau đây **đúng**?",
        "figure": null,
        "options": [
          "Cả ba thanh đều có vectơ từ hóa $\\vec{M}$ cùng chiều với $\\vec{B}_0$.",
          "Độ cảm từ của thanh đồng và thanh nhôm đều tỉ lệ nghịch với nhiệt độ tuyệt đối $T$.",
          "Thanh đồng có $\\chi_m < 0$ và $\\vec{M}$ ngược chiều $\\vec{B}_0$; thanh nhôm và thép non có $\\vec{M}$ cùng chiều $\\vec{B}_0$.",
          "Thanh thép non vẫn giữ nguyên tính sắt từ khi nung nóng lên bất kỳ nhiệt độ cao nào."
        ],
        "answer": 2,
        "explanation": "• Đồng là chất nghịch từ nên $\\chi_m < 0$, $\\vec{M} = \\chi_m\\vec{H}$ ngược chiều $\\vec{B}_0$ (và hầu như không phụ thuộc $T$, loại A và B).\n• Nhôm (thuận từ, $\\chi_m > 0$) và thép non (sắt từ, $\\chi_m \\gg 1$) đều có $\\vec{M}$ cùng chiều $\\vec{B}_0$.\n• Thép non mất tính sắt từ khi $T > T_C$ (loại D). Vậy C đúng."
      },
      {
        "id": "ch7_p3_q5",
        "num": 5,
        "source": "Halliday Ch. 32 – §32-7 & P39",
        "level": "M2",
        "passageId": null,
        "question": "Một mẫu chất thuận từ tuân theo định luật Curie ở nhiệt độ $T_1 = 300\\text{ K}$ có độ cảm từ $\\chi_{m1} = 2{,}40 \\cdot 10^{-4}$. Nếu hạ nhiệt độ của mẫu xuống $T_2 = 100\\text{ K}$ và đặt mẫu vào từ trường ngoài có cường độ $H_2 = 2{,}50 \\cdot 10^5\\text{ A/m}$ (trong giới hạn tuyến tính), độ lớn vectơ từ hóa $M_2$ của mẫu bằng",
        "figure": null,
        "options": [
          "$180\\text{ A/m}$.",
          "$60{,}0\\text{ A/m}$.",
          "$20{,}0\\text{ A/m}$.",
          "$540\\text{ A/m}$."
        ],
        "answer": 0,
        "explanation": "Theo định luật Curie $\\chi_m = C/T$:\n$$\\chi_{m2} = \\chi_{m1}\\frac{T_1}{T_2} = 2{,}40 \\cdot 10^{-4} \\cdot \\frac{300}{100} = 7{,}20 \\cdot 10^{-4}.$$\nĐộ lớn vectơ từ hóa ở $T_2 = 100\\text{ K}$:\n$$M_2 = \\chi_{m2} H_2 = 7{,}20 \\cdot 10^{-4} \\cdot 2{,}50 \\cdot 10^5 = 180\\text{ A/m}.$$"
      },
      {
        "id": "ch7_p3_q6",
        "num": 6,
        "source": "Trắc nghiệm CK – Dòng từ hóa mặt",
        "level": "M2",
        "passageId": null,
        "question": "Một ống dây trụ thẳng dài có mật độ vòng $n = 1\\,250\\text{ vòng/m}$ mang dòng điện $I = 1{,}60\\text{ A}$. Khi lấp đầy lòng ống dây bằng một lõi vật liệu từ đồng chất thì đo được cảm ứng từ bên trong lõi là $B = 0{,}5024\\text{ T}$. Mật độ dòng điện từ hóa mặt $i_m$ chạy trên bề mặt trụ của lõi từ bằng",
        "figure": null,
        "options": [
          "$4{,}00 \\cdot 10^5\\text{ A/m}$.",
          "$2{,}00 \\cdot 10^5\\text{ A/m}$.",
          "$1{,}99 \\cdot 10^5\\text{ A/m}$.",
          "$3{,}98 \\cdot 10^5\\text{ A/m}$."
        ],
        "answer": 3,
        "explanation": "Cường độ từ trường do dòng tự do tạo ra trong ống dây:\n$$H = nI = 1\\,250 \\cdot 1{,}60 = 2\\,000\\text{ A/m}.$$\nTừ $B = \\mu_0(H + M)$, ta suy ra mật độ dòng từ hóa mặt $i_m = M$:\n$$i_m = M = \\frac{B}{\\mu_0} - H = \\frac{0{,}5024}{4 \\cdot 3{,}14 \\cdot 10^{-7}} - 2\\,000 = 4{,}00 \\cdot 10^5 - 2{,}00 \\cdot 10^3 = 3{,}98 \\cdot 10^5\\text{ A/m}.$$\n(Chú ý tránh bẫy quên trừ $H$, dẫn tới đáp án nhiễu A là $4{,}00 \\cdot 10^5\\text{ A/m}$!)"
      },
      {
        "id": "ch7_p3_q7",
        "num": 7,
        "source": "Giancoli Ch. 20 – §20-12 & Halliday Ch. 32 – §32-8",
        "level": "M1–M2",
        "passageId": null,
        "question": "Khi thiết kế lõi máy biến áp hoạt động ở tần số $50\\text{ Hz}$ và chế tạo nam châm vĩnh cửu mạnh, cặp yêu cầu đúng nhất về đặc điểm chu trình từ trễ của vật liệu tương ứng là",
        "figure": null,
        "options": [
          "lõi biến áp dùng sắt cứng ($H_c$ lớn); nam châm vĩnh cửu dùng sắt non ($H_c$ nhỏ).",
          "cả hai đều cần diện tích chu trình từ trễ càng lớn càng tốt để tích trữ năng lượng.",
          "lõi biến áp dùng sắt non ($H_c$ nhỏ, chu trình hẹp); nam châm vĩnh cửu dùng sắt cứng ($B_r, H_c$ đều lớn).",
          "lõi biến áp dùng vật liệu có $B_r$ cực lớn; nam châm vĩnh cửu dùng vật liệu có $B_r = 0$."
        ],
        "answer": 2,
        "explanation": "• Lõi máy biến áp chịu từ hóa đảo chiều liên tục ($50\\text{ Hz}$) nên phải dùng **sắt non** ($H_c$ nhỏ, chu trình từ trễ hẹp) để diện tích $w_{\\text{trễ}} = \\oint H\\,\\mathrm{d}B$ nhỏ, giảm tối đa hao phí nhiệt.\n• Nam châm vĩnh cửu cần giữ từ tính mạnh và khó bị khử từ nên phải dùng **sắt cứng** (có cả độ từ dư $B_r$ và lực khử từ $H_c$ đều lớn)."
      },
      {
        "id": "ch7_p3_q8",
        "num": 8,
        "source": "Trắc nghiệm CK – Công suất tổn hao từ trễ",
        "level": "M2",
        "passageId": null,
        "question": "Một lõi sắt từ có thể tích $V = 1{,}20 \\cdot 10^{-3}\\text{ m}^3$ đặt trong từ trường xoay chiều tần số $f = 50{,}0\\text{ Hz}$. Biết diện tích chu trình từ trễ trên đồ thị $B$–$H$ tương ứng với mật độ năng lượng tổn hao mỗi chu kỳ là $w_{\\text{trễ}} = 180\\text{ J/m}^3$. Công suất tổn hao nhiệt do hiện tượng từ trễ trong lõi bằng",
        "figure": null,
        "options": [
          "$21{,}6\\text{ W}$.",
          "$10{,}8\\text{ W}$.",
          "$0{,}216\\text{ W}$.",
          "$5{,}40\\text{ W}$."
        ],
        "answer": 1,
        "explanation": "Áp dụng công thức công suất tổn hao từ trễ:\n$$P_{\\text{trễ}} = w_{\\text{trễ}} V f = 180 \\cdot (1{,}20 \\cdot 10^{-3}) \\cdot 50{,}0 = 10{,}8\\text{ W}.$$"
      },
      {
        "id": "ch7_p3_q9",
        "num": 9,
        "source": "Trắc nghiệm CK – Khúc xạ đường sức từ",
        "level": "M2–M3",
        "passageId": null,
        "question": "Một đường sức từ đi từ môi trường (1) có độ từ thẩm $\\mu_1 = 2{,}0$ sang môi trường (2) có độ từ thẩm $\\mu_2 = 6{,}0$ qua mặt phân cách phẳng không có dòng tự do (như hình bên). Biết đường sức trong môi trường (1) hợp với pháp tuyến $\\vec{n}$ một góc $\\theta_1 = 30^\\circ$. Góc $\\theta_2$ hợp bởi đường sức trong môi trường (2) với pháp tuyến $\\vec{n}$ bằng",
        "figure": "assets/figs/ch7_custom_01.png",
        "options": [
          "$10{,}9^\\circ$.",
          "$19{,}5^\\circ$.",
          "$45{,}0^\\circ$.",
          "$60{,}0^\\circ$."
        ],
        "answer": 3,
        "explanation": "Áp dụng định luật khúc xạ đường sức từ tại mặt phân cách không có dòng tự do:\n$$\\frac{\\tan\\theta_1}{\\tan\\theta_2} = \\frac{\\mu_1}{\\mu_2} \\implies \\tan\\theta_2 = \\frac{\\mu_2}{\\mu_1}\\tan\\theta_1 = \\frac{6{,}0}{2{,}0}\\tan 30^\\circ = 3 \\cdot \\frac{1}{\\sqrt{3}} = \\sqrt{3} \\implies \\theta_2 = 60{,}0^\\circ.$$"
      },
      {
        "id": "ch7_p3_q10",
        "num": 10,
        "source": "Trắc nghiệm CK – Đường cong từ hóa B(H)",
        "level": "M2–M3",
        "passageId": null,
        "question": "Đồ thị bên biểu diễn đường cong từ hóa ban đầu $B(H)$ của một mẫu vật liệu sắt từ. Dựa vào các giá trị tại hai điểm đánh dấu ($H_1 = 500\\text{ A/m}$, $B_1 = 0{,}628\\text{ T}$) và ($H_2 = 2\\,500\\text{ A/m}$, $B_2 = 1{,}57\\text{ T}$), độ từ thẩm hiệu dụng $\\mu_1$ và $\\mu_2$ tại hai trạng thái đó lần lượt bằng",
        "figure": "assets/figs/ch7_custom_02.png",
        "options": [
          "$\\mu_1 = 1\\,000$ và $\\mu_2 = 500$.",
          "$\\mu_1 = 500$ và $\\mu_2 = 1\\,000$.",
          "$\\mu_1 = 2\\,000$ và $\\mu_2 = 1\\,000$.",
          "$\\mu_1 = 1\\,256$ và $\\mu_2 = 628$."
        ],
        "answer": 0,
        "explanation": "Với $\\mu_0 = 4 \\cdot 3{,}14 \\cdot 10^{-7} = 1{,}256 \\cdot 10^{-6}\\text{ H/m}$, ta tính độ từ thẩm hiệu dụng $\\mu = \\dfrac{B}{\\mu_0 H}$ tại hai điểm:\n• $\\mu_1 = \\dfrac{0{,}628}{1{,}256 \\cdot 10^{-6} \\cdot 500} = \\dfrac{0{,}628}{6{,}28 \\cdot 10^{-4}} = 1\\,000$.\n• $\\mu_2 = \\dfrac{1{,}57}{1{,}256 \\cdot 10^{-6} \\cdot 2\\,500} = \\dfrac{1{,}57}{3{,}14 \\cdot 10^{-3}} = 500$."
      },
      {
        "id": "ch7_p3_q11",
        "num": 11,
        "source": "Trắc nghiệm CK – Năng lượng từ trường khi đưa lõi từ",
        "level": "M3",
        "passageId": null,
        "question": "Một ống dây solenoid lõi không khí có độ tự cảm $L_0 = 2{,}00\\text{ mH}$ đang mang dòng điện không đổi $I = 3{,}00\\text{ A}$ (được giữ không đổi nhờ nguồn dòng). Khi đưa đầy vào lòng ống dây một lõi vật liệu từ đồng chất có độ từ thẩm $\\mu = 400$, độ tăng năng lượng từ trường $\\Delta W_m = W_m - W_{m0}$ bên trong ống dây xấp xỉ bằng",
        "figure": null,
        "options": [
          "$3{,}60\\text{ J}$.",
          "$1{,}80\\text{ J}$.",
          "$3{,}59\\text{ J}$.",
          "$7{,}18\\text{ J}$."
        ],
        "answer": 2,
        "explanation": "Khi lấp đầy lõi đồng chất độ từ thẩm $\\mu$, độ tự cảm tăng lên $L = \\mu L_0$. Với dòng điện $I$ không đổi:\n• Năng lượng ban đầu: $W_{m0} = \\dfrac{1}{2}L_0 I^2 = \\dfrac{1}{2} \\cdot 2{,}00 \\cdot 10^{-3} \\cdot (3{,}00)^2 = 0{,}00900\\text{ J}$.\n• Năng lượng sau khi đưa lõi: $W_m = \\mu W_{m0} = 400 \\cdot 0{,}00900 = 3{,}600\\text{ J}$.\n• Độ tăng năng lượng từ trường:\n$$\\Delta W_m = W_m - W_{m0} = 3{,}600 - 0{,}009 = 3{,}591\\text{ J} \\approx 3{,}59\\text{ J}.$$\n(Chú ý phân biệt $W_m = 3{,}60\\text{ J}$ ở phương án A với độ tăng $\\Delta W_m = 3{,}59\\text{ J}$ ở phương án C!)"
      },
      {
        "id": "ch7_p3_q12",
        "num": 12,
        "source": "Trắc nghiệm CK – Dây dẫn bọc ống trụ từ",
        "level": "M2–M3",
        "passageId": null,
        "question": "Một dây dẫn thẳng rất dài mang dòng điện không đổi $I = 20{,}0\\text{ A}$ nằm dọc theo trục đối xứng của một ống trụ rỗng làm bằng vật liệu từ đồng chất có bán kính trong $R_1 = 2{,}0\\text{ cm}$, bán kính ngoài $R_2 = 6{,}0\\text{ cm}$ và độ từ thẩm $\\mu = 200$. Tại một điểm nằm bên trong thành ống từ cách trục dây dẫn khoảng $r = 4{,}0\\text{ cm}$, cường độ từ trường $H$ và cảm ứng từ $B$ lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$H \\approx 159\\text{ A/m}$; $B = 40{,}0\\text{ mT}$.",
          "$H \\approx 79{,}6\\text{ A/m}$; $B = 20{,}0\\text{ mT}$.",
          "$H \\approx 79{,}6\\text{ A/m}$; $B = 0{,}100\\text{ mT}$.",
          "$H \\approx 1{,}59 \\cdot 10^4\\text{ A/m}$; $B = 20{,}0\\text{ mT}$."
        ],
        "answer": 1,
        "explanation": "Do đối xứng trụ, áp dụng định lý Ampère cho $\\vec{H}$ trên đường tròn đồng tâm bán kính $r = 4{,}0\\text{ cm} = 0{,}04\\text{ m}$ ($R_1 < r < R_2$):\n• $H = \\dfrac{I}{2\\pi r} = \\dfrac{20{,}0}{2 \\cdot 3{,}14 \\cdot 0{,}04} \\approx 79{,}6\\text{ A/m}$.\n• $B = \\mu\\mu_0 H = \\dfrac{\\mu\\mu_0 I}{2\\pi r} = \\dfrac{200 \\cdot 2 \\cdot 10^{-7} \\cdot 20{,}0}{0{,}04} = 0{,}0200\\text{ T} = 20{,}0\\text{ mT}$."
      },
      {
        "id": "ch7_p3_q13",
        "num": 13,
        "source": "Chùm ngữ cảnh 1 – Mạch từ xẻ khe",
        "level": "M2",
        "passageId": "g1",
        "question": "Cường độ từ trường $H_0$ và độ lớn cảm ứng từ $B_0$ bên trong khe hở không khí lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$H_0 \\approx 4{,}99 \\cdot 10^5\\text{ A/m}$; $B_0 \\approx 0{,}627\\text{ T}$.",
          "$H_0 \\approx 1{,}99 \\cdot 10^3\\text{ A/m}$; $B_0 \\approx 1{,}25\\text{ T}$.",
          "$H_0 \\approx 9{,}99 \\cdot 10^2\\text{ A/m}$; $B_0 \\approx 0{,}627\\text{ T}$.",
          "$H_0 \\approx 4{,}99 \\cdot 10^5\\text{ A/m}$; $B_0 \\approx 1{,}25\\text{ T}$."
        ],
        "answer": 0,
        "explanation": "Chiều dài phần lõi thép: $\\ell_s = 2\\pi R - \\ell_0 = 2 \\cdot 3{,}14 \\cdot 0{,}20 - 0{,}0025 = 1{,}2535\\text{ m}$ (nếu lấy $\\ell_s \\approx 2\\pi R = 1{,}256\\text{ m}$ kết quả làm tròn 3 chữ số vẫn như nhau).\nTừ $H_s\\ell_s + H_0\\ell_0 = NI$ với $H_0 = \\mu H_s$:\n$$H_s = \\frac{NI}{\\ell_s + \\mu\\ell_0} = \\frac{1\\,000 \\cdot 2{,}50}{1{,}2535 + 500 \\cdot 0{,}0025} = \\frac{2\\,500}{2{,}5035} \\approx 998{,}6\\text{ A/m}.$$\nSuy ra cường độ từ trường và cảm ứng từ trong khe hở không khí:\n• $H_0 = \\mu H_s = 500 \\cdot 998{,}6 \\approx 4{,}99 \\cdot 10^5\\text{ A/m}$.\n• $B_0 = \\mu_0 H_0 = 1{,}256 \\cdot 10^{-6} \\cdot 4{,}993 \\cdot 10^5 \\approx 0{,}627\\text{ T}$."
      },
      {
        "id": "ch7_p3_q14",
        "num": 14,
        "source": "Chùm ngữ cảnh 1 – Mạch từ xẻ khe",
        "level": "M3",
        "passageId": "g1",
        "question": "Tỉ số mật độ năng lượng $\\dfrac{w_{m0}}{w_{ms}}$ và tỉ lệ phần trăm năng lượng từ trường nằm trong khe hở không khí so với toàn mạch từ lần lượt gần nhất với",
        "figure": null,
        "options": [
          "$500$ và $0{,}20\\%$.",
          "$1\\,000$ và $66{,}7\\%$.",
          "$500$ và $49{,}9\\%$.",
          "$1$ và $49{,}9\\%$."
        ],
        "answer": 2,
        "explanation": "Do $B_0 = B_s = B$, tỉ số mật độ năng lượng trong khe hở và trong lõi thép là:\n$$\\frac{w_{m0}}{w_{ms}} = \\frac{B^2/(2\\mu_0)}{B^2/(2\\mu\\mu_0)} = \\mu = 500.$$\nTỉ lệ phần trăm năng lượng từ trường nằm trong khe hở không khí:\n$$\\frac{W_{m0}}{W_m} = \\frac{\\mu\\ell_0}{\\ell_s + \\mu\\ell_0} = \\frac{500 \\cdot 0{,}0025}{1{,}2535 + 1{,}25} = \\frac{1{,}25}{2{,}5035} \\approx 49{,}9\\%.$$"
      },
      {
        "id": "ch7_p3_q15",
        "num": 15,
        "source": "Chùm ngữ cảnh 2 – Điều kiện biên & Khúc xạ",
        "level": "M2–M3",
        "passageId": "g2",
        "question": "Góc khúc xạ $\\theta_2$ (hợp với pháp tuyến) và độ lớn cảm ứng từ $B_2$ trong môi trường (2) lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$\\theta_2 \\approx 10{,}6^\\circ$; $B_2 \\approx 2{,}06\\text{ mT}$.",
          "$\\theta_2 \\approx 71{,}6^\\circ$; $B_2 \\approx 6{,}32\\text{ mT}$.",
          "$\\theta_2 \\approx 71{,}6^\\circ$; $B_2 = 10{,}0\\text{ mT}$.",
          "$\\theta_2 \\approx 18{,}4^\\circ$; $B_2 \\approx 6{,}32\\text{ mT}$."
        ],
        "answer": 1,
        "explanation": "Ta có $\\tan\\theta_1 = \\dfrac{\\sin\\theta_1}{\\cos\\theta_1} = \\dfrac{0{,}60}{0{,}80} = 0{,}75$.\n• Áp dụng định luật khúc xạ đường sức từ:\n$$\\tan\\theta_2 = \\frac{\\mu_2}{\\mu_1}\\tan\\theta_1 = 4{,}00 \\cdot 0{,}75 = 3{,}00 \\implies \\theta_2 = \\arctan(3) \\approx 71{,}6^\\circ.$$\n• Các thành phần của $\\vec{B}_2$: $B_{2n} = B_{1n} = B_1\\cos\\theta_1 = 2{,}50 \\cdot 0{,}80 = 2{,}00\\text{ mT}$ và $B_{2t} = \\dfrac{\\mu_2}{\\mu_1}B_{1t} = 4 \\cdot 2{,}50 \\cdot 0{,}60 = 6{,}00\\text{ mT}$.\n• Độ lớn cảm ứng từ trong môi trường (2):\n$$B_2 = \\sqrt{B_{2n}^2 + B_{2t}^2} = \\sqrt{2{,}00^2 + 6{,}00^2} = \\sqrt{40}\\text{ mT} \\approx 6{,}32\\text{ mT}.$$"
      },
      {
        "id": "ch7_p3_q16",
        "num": 16,
        "source": "Chùm ngữ cảnh 2 – Điều kiện biên & Khúc xạ",
        "level": "M3",
        "passageId": "g2",
        "question": "Độ lớn vectơ cường độ từ trường $H_2$, vectơ từ hóa $M_2$ và mật độ năng lượng từ trường $w_{m2}$ trong môi trường (2) ngay sát mặt phân cách lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$H_2 \\approx 5\\,036\\text{ A/m}$; $M_2 \\approx 1{,}51 \\cdot 10^4\\text{ A/m}$; $w_{m2} \\approx 15{,}9\\text{ J/m}^3$.",
          "$H_2 \\approx 1\\,259\\text{ A/m}$; $M_2 \\approx 5\\,036\\text{ A/m}$; $w_{m2} \\approx 3{,}98\\text{ J/m}^3$.",
          "$H_2 \\approx 1\\,259\\text{ A/m}$; $M_2 \\approx 3\\,777\\text{ A/m}$; $w_{m2} \\approx 15{,}9\\text{ J/m}^3$.",
          "$H_2 \\approx 1\\,259\\text{ A/m}$; $M_2 \\approx 3\\,777\\text{ A/m}$; $w_{m2} \\approx 3{,}98\\text{ J/m}^3$."
        ],
        "answer": 3,
        "explanation": "Với $B_2 = \\sqrt{40} \\cdot 10^{-3}\\text{ T} \\approx 6{,}3246 \\cdot 10^{-3}\\text{ T}$, $\\mu_2 = 4{,}00$ và $\\mu_0 = 4 \\cdot 3{,}14 \\cdot 10^{-7} = 1{,}256 \\cdot 10^{-6}\\text{ H/m}$:\n• Cường độ từ trường $H_2$:\n$$H_2 = \\frac{B_2}{\\mu_2\\mu_0} = \\frac{6{,}3246 \\cdot 10^{-3}}{4{,}00 \\cdot 1{,}256 \\cdot 10^{-6}} \\approx 1\\,259\\text{ A/m}.$$\n• Độ lớn vectơ từ hóa $M_2$:\n$$M_2 = (\\mu_2 - 1)H_2 = 3{,}00 \\cdot 1\\,258{,}9 \\approx 3\\,777\\text{ A/m}.$$\n• Mật độ năng lượng từ trường trong môi trường (2):\n$$w_{m2} = \\frac{B_2^2}{2\\mu_2\\mu_0} = \\frac{1}{2}B_2 H_2 = \\frac{1}{2} \\cdot (6{,}3246 \\cdot 10^{-3}) \\cdot 1\\,258{,}9 \\approx 3{,}98\\text{ J/m}^3.$$"
      }
    ]
  },
  "part4": {
    "id": "p4",
    "title": "PHẦN IV. BÀI TẬP TỰ LUẬN CHUẨN FORM THI CK PH1120 (04 BÀI) (Mỗi bài 2,0 điểm: a) Lý thuyết + b) Bài tập)",
    "essays": [
      {
        "num": 1,
        "title": "BÀI 1 (2,0 điểm – Từ hóa $\\vec{M}$ & Định lý Ampère cho $\\vec{H}$)",
        "partA_prompt": "Định nghĩa vectơ từ hóa $\\vec{M}$ và vectơ cường độ từ trường $\\vec{H}$. Xét một lõi trụ từ hóa đều đặt dọc trong lòng ống dây solenoid dài, hãy thiết lập Định lý Ampère cho vectơ $\\vec{H}$ và hệ thức $\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu\\mu_0\\vec{H}$.",
        "partA_solution": "**1. Định nghĩa (0,25 đ):**\n• **Vectơ từ hóa $\\vec{M}$:** Tổng mômen từ phân tử trong một đơn vị thể tích nguyên tố $\\Delta V$: $\\vec{M} = \\dfrac{\\sum_{i \\in \\Delta V} \\vec{p}_{mi}}{\\Delta V}$ (đơn vị $\\text{A/m}$).\n• **Vectơ cường độ từ trường $\\vec{H}$:** Được định nghĩa bởi $\\vec{H} = \\dfrac{\\vec{B}}{\\mu_0} - \\vec{M}$ (đơn vị $\\text{A/m}$).\n\n**2. Dòng từ hóa mặt trên lõi trụ solenoid (0,25 đ):**\nXét lõi trụ tròn dài từ hóa đều dọc trục bên trong solenoid mang dòng tự do $I$ ($n$ vòng/m). Các dòng phân tử bên trong triệt tiêu từng cặp cạnh nhau, chỉ còn dòng không triệt tiêu chạy trên mặt trụ ngoài với mật độ dòng mặt $i_m$. Xét lát cắt mỏng dày $\\mathrm{d}\\ell$, tiết diện $S$: mômen từ của lát cắt $\\mathrm{d}p_m = M(S\\,\\mathrm{d}\\ell) = (i_m\\,\\mathrm{d}\\ell)S \\implies i_m = M$.\n\n**3. Thiết lập Định lý Ampère cho $\\vec{H}$ & phương trình vật liệu (0,50 đ):**\nÁp dụng Định lý Ampère cho cảm ứng từ tổng hợp $\\vec{B}$ trên vòng kín chữ nhật $(C)$ chiều dài $\\ell$ dọc trục xuyên qua thành lõi và ống dây:\n$$\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0(I_{\\text{tự do}} + I_{\\text{từ hóa}}) = \\mu_0(nI\\ell + M\\ell) \\implies \\oint_{(C)} \\left(\\frac{\\vec{B}}{\\mu_0} - \\vec{M}\\right)\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}.$$\nThay $\\vec{H} = \\dfrac{\\vec{B}}{\\mu_0} - \\vec{M}$, ta thu được Định lý Ampère cho $\\vec{H}$:\n$$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}.$$\nVới môi trường đẳng hướng tuyến tính ($\\vec{M} = \\chi_m\\vec{H}$), suy ra:\n$$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_0(1 + \\chi_m)\\vec{H} = \\mu\\mu_0\\vec{H} \\quad (\\mu = 1 + \\chi_m).$$",
        "partB_prompt": "Một ống dây trụ thẳng dài gồm $N = 1\\,200$ vòng dây quấn đều trên chiều dài $\\ell = 60{,}0\\text{ cm}$, bán kính lõi $R = 2{,}50\\text{ cm}$, mang dòng điện không đổi $I = 1{,}00\\text{ A}$. Bên trong ống dây là lõi vật liệu từ đồng chất có độ từ thẩm $\\mu = 500$.\n(i) Tính cường độ từ trường $H$, độ lớn vectơ từ hóa $M$, cảm ứng từ $B$ trong lõi và từ thông $\\Phi_B$ gửi qua một tiết diện lõi.\n(ii) Tính mật độ dòng từ hóa mặt $i_m$ chạy trên bề mặt trụ lõi và tổng dòng điện từ hóa $I_m$ chạy trên toàn bộ mặt ngoài đoạn lõi dài $\\ell$; so sánh với tổng số ampe-vòng tự do $NI$.",
        "partB_figure": "assets/figs/ch7_p11_f16.png",
        "partB_solution": "**(i) Tính $H, M, B, \\Phi_B$ (0,60 đ):**\n• Mật độ vòng dây: $n = \\dfrac{N}{\\ell} = \\dfrac{1\\,200}{0{,}60} = 2\\,000\\text{ vòng/m}$.\n• Cường độ từ trường trong lõi: $H = nI = 2\\,000 \\cdot 1{,}00 = 2\\,000\\text{ A/m}$.\n• Độ cảm từ $\\chi_m = \\mu - 1 = 499$, nên độ lớn vectơ từ hóa:\n$$M = \\chi_m H = 499 \\cdot 2\\,000 = 9{,}98 \\cdot 10^5\\text{ A/m}.$$\n• Cảm ứng từ trong lõi:\n$$B = \\mu\\mu_0 H = 500 \\cdot (4 \\cdot 3{,}14 \\cdot 10^{-7}) \\cdot 2\\,000 = 1{,}256\\text{ T}.$$\n• Diện tích tiết diện lõi: $S = \\pi R^2 = 3{,}14 \\cdot (0{,}025)^2 = 1{,}9625 \\cdot 10^{-3}\\text{ m}^2$.\n• Từ thông gửi qua một tiết diện lõi:\n$$\\Phi_B = B S = 1{,}256 \\cdot 1{,}9625 \\cdot 10^{-3} \\approx 2{,}465 \\cdot 10^{-3}\\text{ Wb} \\approx 2{,}46\\text{ mWb}.$$\n\n**(ii) Dòng từ hóa mặt $i_m$, tổng dòng $I_m$ & so sánh với $NI$ (0,40 đ):**\n• Mật độ dòng từ hóa mặt trên bề mặt trụ lõi: $i_m = M = 9{,}98 \\cdot 10^5\\text{ A/m}$.\n• Tổng dòng từ hóa chạy trên toàn bộ mặt ngoài đoạn lõi dài $\\ell = 0{,}60\\text{ m}$:\n$$I_m = i_m \\ell = 9{,}98 \\cdot 10^5 \\cdot 0{,}60 = 5{,}988 \\cdot 10^5\\text{ A} = 598{,}8\\text{ kA}.$$\n• Tổng số ampe-vòng tự do: $NI = 1\\,200 \\cdot 1{,}00 = 1\\,200\\text{ A}$.\n• So sánh: $\\dfrac{I_m}{NI} = \\dfrac{598\\,800}{1\\,200} = 499 = \\chi_m$. Tổng dòng điện từ hóa lớn gấp $499$ lần dòng điện tự do, tạo ra phần đóng góp chủ yếu cho cảm ứng từ $B$."
      },
      {
        "num": 2,
        "title": "BÀI 2 (2,0 điểm – Phân loại vật liệu từ, Định luật Curie & Từ trễ sắt từ)",
        "partA_prompt": "Trình bày cơ chế vi mô và dấu của độ cảm từ $\\chi_m$ đối với ba nhóm vật liệu từ: nghịch từ, thuận từ và sắt từ. Viết định luật Curie cho chất thuận từ và giải thích ý nghĩa vật lý của độ từ dư $B_r$, lực khử từ $H_c$ và nhiệt độ Curie $T_C$.",
        "partA_solution": "**1. Cơ chế vi mô & dấu của $\\chi_m$ cho 3 nhóm vật liệu (0,50 đ):**\n• **Nghịch từ ($\\chi_m < 0, \\mu < 1$):** Nguyên tử có mômen từ riêng bằng $0$. Dưới tác dụng của từ trường ngoài $\\vec{B}_0$, chuyển động quỹ đạo electron bị biến dạng (tuế sai Larmor) sinh mômen từ cảm ứng $\\Delta\\vec{p}_m$ ngược chiều $\\vec{B}_0$. Hầu như không phụ thuộc nhiệt độ $T$ (VD: $\\text{Bi}, \\text{Cu}, \\text{Au}, \\text{H}_2\\text{O}$).\n• **Thuận từ ($\\chi_m > 0, \\mu > 1$):** Nguyên tử có mômen từ vĩnh cửu $\\vec{p}_m \\neq \\vec{0}$ định hướng hỗn loạn. Từ trường ngoài kéo $\\vec{p}_m$ xoay theo $\\vec{B}_0$ chống lại chuyển động nhiệt (VD: $\\text{Al}, \\text{Pt}, \\text{O}_2$).\n• **Sắt từ ($\\chi_m \\gg 1, \\mu \\sim 10^2\\text{–}10^5$ phụ thuộc $H$):** Tương tác trao đổi lượng tử mạnh giữa các spin tạo nên các miền từ hóa tự phát (**miền đômen**). Dưới tác dụng $\\vec{H}$ ngoài, vách đômen dịch chuyển và các đômen xoay đồng loạt theo $\\vec{H}$ (VD: $\\text{Fe}, \\text{Co}, \\text{Ni}$).\n\n**2. Định luật Curie & Ý nghĩa của $B_r, H_c, T_C$ (0,50 đ):**\n• **Định luật Curie (thuận từ):** $\\chi_m = \\dfrac{C}{T}$ ($T$ tính bằng Kelvin, $C$ là hằng số Curie).\n• **Độ từ dư $B_r$:** Cảm ứng từ còn lưu lại trong mẫu sắt từ khi đã đưa cường độ từ trường ngoài $H$ về $0$ (đặc trưng cho khả năng giữ từ tính).\n• **Lực khử từ $H_c$:** Độ lớn cường độ từ trường ngược chiều cần thiết để khử cảm ứng từ trong mẫu về $B = 0$ (đặc trưng cho độ bền chống khử từ; $H_c$ nhỏ là sắt non, $H_c$ lớn là sắt cứng).\n• **Nhiệt độ Curie $T_C$:** Nhiệt độ giới hạn mà khi $T > T_C$, chuyển động nhiệt phá vỡ trật tự miền đômen khiến vật liệu sắt từ mất tính từ hóa tự phát và chuyển sang chất thuận từ tuân theo $\\chi_m = \\dfrac{C}{T - T_C}$.",
        "partB_prompt": "(i) Một mẫu khí thuận từ ở nhiệt độ $T_1 = 300\\text{ K}$ có độ cảm từ $\\chi_{m1} = 1{,}20 \\cdot 10^{-4}$ khi đặt trong cường độ từ trường $H = 5{,}00 \\cdot 10^5\\text{ A/m}$. Tính hằng số Curie $C$, vectơ từ hóa $M_1$ ở $T_1$, và độ cảm từ $\\chi_{m2}$ khi làm lạnh đẳng áp về $T_2 = 120\\text{ K}$ (giả sử mật độ không đổi trong bình kín).\n(ii) Một lõi sắt từ hình xuyến thể tích $V = 500\\text{ cm}^3$ hoạt động trong mạch xoay chiều tần số $f = 50{,}0\\text{ Hz}$ có chu trình từ trễ trên đồ thị $B$–$H$ (hình bên) với mật độ năng lượng tổn hao mỗi chu kỳ $w_{\\text{trễ}} = \\oint H\\,\\mathrm{d}B = 320\\text{ J/m}^3$. Tính công suất tổn hao từ trễ và nhiệt lượng tỏa ra trong $30{,}0\\text{ phút}$.",
        "partB_figure": "assets/figs/ch7_p11_f17.png",
        "partB_solution": "**(i) Mẫu khí thuận từ (0,50 đ):**\n• Hằng số Curie:\n$$C = \\chi_{m1} T_1 = 1{,}20 \\cdot 10^{-4} \\cdot 300 = 0{,}0360\\text{ K}.$$\n• Độ lớn vectơ từ hóa ở $T_1 = 300\\text{ K}$:\n$$M_1 = \\chi_{m1} H = 1{,}20 \\cdot 10^{-4} \\cdot 5{,}00 \\cdot 10^5 = 60{,}0\\text{ A/m}.$$\n• Độ cảm từ ở $T_2 = 120\\text{ K}$ (mật độ không đổi nên hằng số $C$ không đổi):\n$$\\chi_{m2} = \\frac{C}{T_2} = \\frac{0{,}0360}{120} = 3{,}00 \\cdot 10^{-4}.$$\n\n**(ii) Tổn hao từ trễ trong lõi sắt từ (0,50 đ):**\n• Đổi thể tích: $V = 500\\text{ cm}^3 = 5{,}00 \\cdot 10^{-4}\\text{ m}^3$; thời gian $t = 30{,}0\\text{ phút} = 1\\,800\\text{ s}$.\n• Công suất tổn hao từ trễ:\n$$P_{\\text{trễ}} = w_{\\text{trễ}} V f = 320 \\cdot (5{,}00 \\cdot 10^{-4}) \\cdot 50{,}0 = 8{,}00\\text{ W}.$$\n• Nhiệt lượng tỏa ra trong $30{,}0\\text{ phút}$:\n$$Q = P_{\\text{trễ}} t = 8{,}00 \\cdot 1\\,800 = 14\\,400\\text{ J} = 14{,}4\\text{ kJ}.$$"
      },
      {
        "num": 3,
        "title": "BÀI 3 (2,0 điểm – Điều kiện biên $\\vec{B}, \\vec{H}$ & Khúc xạ đường sức từ)",
        "partA_prompt": "Thiết lập hai điều kiện biên cho vectơ $\\vec{B}$ và vectơ $\\vec{H}$ tại mặt phân cách giữa hai môi trường từ đồng chất đẳng hướng có độ từ thẩm $\\mu_1, \\mu_2$ (không có dòng tự do trên mặt phân cách). Từ đó chứng minh định luật khúc xạ đường sức từ $\\dfrac{\\tan\\theta_1}{\\tan\\theta_2} = \\dfrac{\\mu_1}{\\mu_2}$.",
        "partA_solution": "**1. Điều kiện biên cho thành phần pháp tuyến của $\\vec{B}$ (0,35 đ):**\nXét hộp trụ kín rất dẹt diện tích đáy $\\Delta S$, chiều cao $h \\to 0$, có hai đáy song song nằm sát hai bên mặt phân cách. Áp dụng tính chất xoáy của từ trường $\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ (từ thông qua mặt xung quanh tiến về $0$ khi $h \\to 0$):\n$$B_{2n}\\Delta S - B_{1n}\\Delta S = 0 \\implies B_{1n} = B_{2n}.$$\n\n**2. Điều kiện biên cho thành phần tiếp tuyến của $\\vec{H}$ (0,35 đ):**\nXét vòng kín chữ nhật rất hẹp chiều dài $\\Delta\\ell$ song song mặt phân cách, chiều rộng $h \\to 0$ vắt ngang mặt phân cách. Vì không có dòng điện dẫn tự do trên mặt phân cách ($i_{\\text{tự do}} = 0$), áp dụng Định lý Ampère cho $\\vec{H}$:\n$$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = 0 \\implies H_{1t}\\Delta\\ell - H_{2t}\\Delta\\ell = 0 \\implies H_{1t} = H_{2t}.$$\n\n**3. Chứng minh định luật khúc xạ đường sức từ (0,30 đ):**\nGọi $\\theta_1, \\theta_2$ là góc hợp bởi đường sức từ với pháp tuyến $\\vec{n}$ trong hai môi trường. Với $B_{1t} = \\mu_1\\mu_0 H_{1t}$ và $B_{2t} = \\mu_2\\mu_0 H_{2t}$, ta có:\n$$\\tan\\theta_1 = \\frac{B_{1t}}{B_{1n}} = \\frac{\\mu_1\\mu_0 H_{1t}}{B_{1n}}; \\qquad \\tan\\theta_2 = \\frac{B_{2t}}{B_{2n}} = \\frac{\\mu_2\\mu_0 H_{2t}}{B_{2n}}.$$\nChia hai vế và sử dụng $B_{1n} = B_{2n}$, $H_{1t} = H_{2t}$, ta được:\n$$\\frac{\\tan\\theta_1}{\\tan\\theta_2} = \\frac{\\mu_1}{\\mu_2} \\iff \\mu_1\\cot\\theta_1 = \\mu_2\\cot\\theta_2.$$",
        "partB_prompt": "Đường sức từ đi qua mặt phân cách phẳng (không mang dòng tự do) từ môi trường (1) là không khí ($\\mu_1 = 1{,}00$) sang môi trường (2) có độ từ thẩm $\\mu_2 = 3{,}00$. Trong môi trường (1), cảm ứng từ có độ lớn $B_1 = 6{,}00\\text{ mT}$ và hợp với pháp tuyến $\\vec{n}$ một góc $\\theta_1 = 30^\\circ$ (hình bên).\n(i) Tính góc khúc xạ $\\theta_2$, độ lớn cảm ứng từ $B_2$ và cường độ từ trường $H_2$ trong môi trường (2).\n(ii) Tính độ lớn vectơ từ hóa $M_1, M_2$ hai bên mặt phân cách và mật độ dòng từ hóa mặt hiệu dụng $i_m$ trên biên phân cách.",
        "partB_figure": "assets/figs/ch7_p11_f18.png",
        "partB_solution": "**(i) Tính $\\theta_2, B_2, H_2$ (0,60 đ):**\n• Góc khúc xạ $\\theta_2$:\n$$\\tan\\theta_2 = \\frac{\\mu_2}{\\mu_1}\\tan\\theta_1 = \\frac{3{,}00}{1{,}00}\\tan 30^\\circ = \\sqrt{3} \\implies \\theta_2 = 60{,}0^\\circ.$$\n• Các thành phần của $\\vec{B}_2$: $B_{2n} = B_{1n} = B_1\\cos 30^\\circ = 6{,}00 \\cdot \\dfrac{\\sqrt{3}}{2} = 3\\sqrt{3}\\text{ mT}$; $B_{2t} = \\dfrac{\\mu_2}{\\mu_1}B_{1t} = 3 \\cdot 6{,}00 \\cdot \\sin 30^\\circ = 9{,}00\\text{ mT}$.\n• Độ lớn cảm ứng từ trong môi trường (2):\n$$B_2 = \\sqrt{B_{2n}^2 + B_{2t}^2} = \\sqrt{27 + 81} = 6\\sqrt{3}\\text{ mT} \\approx 10{,}4\\text{ mT}.$$\n• Cường độ từ trường trong môi trường (2):\n$$H_2 = \\frac{B_2}{\\mu_2\\mu_0} = \\frac{10{,}392 \\cdot 10^{-3}}{3{,}00 \\cdot 1{,}256 \\cdot 10^{-6}} \\approx 2\\,758\\text{ A/m}.$$\n\n**(ii) Tính $M_1, M_2$ và dòng từ hóa mặt $i_m$ (0,40 đ):**\n• Trong không khí ($\\mu_1 = 1{,}00 \\implies \\chi_{m1} = 0$): $M_1 = 0$.\n• Trong môi trường (2) ($\\chi_{m2} = \\mu_2 - 1 = 2{,}00$): $M_2 = \\chi_{m2} H_2 = 2{,}00 \\cdot 2\\,758 \\approx 5\\,516\\text{ A/m}$.\n• Thành phần tiếp tuyến của $\\vec{H}$ tại biên: $H_{1t} = \\dfrac{B_1\\sin 30^\\circ}{\\mu_1\\mu_0} = \\dfrac{3{,}00 \\cdot 10^{-3}}{1{,}256 \\cdot 10^{-6}} \\approx 2\\,388{,}5\\text{ A/m}$.\n• Mật độ dòng từ hóa mặt hiệu dụng trên mặt phân cách:\n$$i_m = |M_{2t} - M_{1t}| = |\\chi_{m2} - \\chi_{m1}|H_{1t} = 2{,}00 \\cdot 2\\,388{,}5 \\approx 4\\,777\\text{ A/m}.$$"
      },
      {
        "num": 4,
        "title": "BÀI 4 (2,0 điểm – Mạch từ hình xuyến có khe hở không khí)",
        "partA_prompt": "Xét một mạch từ hình xuyến tiết diện đều $S$, làm bằng vật liệu sắt từ có độ từ thẩm $\\mu$ và chiều dài phần lõi thép $\\ell_s$, được xẻ một khe hở không khí hẹp bề rộng $\\ell_0 \\ll \\ell_s$, quấn $N$ vòng dây mang dòng $I$. Bỏ qua sự phình đường sức tại khe hở, hãy thiết lập công thức tính $H_s, H_0, B$ và chứng minh tỉ số mật độ năng lượng từ trường $\\dfrac{w_{m0}}{w_{ms}} = \\mu$.",
        "partA_solution": "**1. Áp dụng Định lý Ampère cho $\\vec{H}$ dọc đường trục giữa mạch từ (0,30 đ):**\nDo đường sức $\\vec{H}$ khép kín dọc theo đường trục giữa gồm đoạn dài $\\ell_s$ trong lõi thép và đoạn dài $\\ell_0$ trong khe hở không khí, bao quanh tổng dòng tự do $NI$:\n$$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = H_s\\ell_s + H_0\\ell_0 = NI.$$\n\n**2. Điều kiện liên tục của từ thông & tính $H_s, H_0, B$ (0,40 đ):**\nBỏ qua hiện tượng phình đường sức tại khe hở hẹp, mặt phân cách vuông góc với đường sức nên từ điều kiện biên $B_{1n} = B_{2n}$ (hay bảo toàn từ thông $\\Phi_B = B_s S = B_0 S$), ta có:\n$$B_s = B_0 = B \\implies \\mu\\mu_0 H_s = \\mu_0 H_0 \\implies H_0 = \\mu H_s.$$\nThay $H_0 = \\mu H_s$ vào phương trình Ampère:\n$$H_s(\\ell_s + \\mu\\ell_0) = NI \\implies H_s = \\frac{NI}{\\ell_s + \\mu\\ell_0}; \\qquad H_0 = \\frac{\\mu NI}{\\ell_s + \\mu\\ell_0} = \\frac{NI}{\\ell_0 + \\ell_s/\\mu}; \\qquad B = \\mu_0 H_0 = \\frac{\\mu_0 NI}{\\ell_0 + \\ell_s/\\mu}.$$\n\n**3. Chứng minh tỉ số mật độ năng lượng từ trường (0,30 đ):**\nMật độ năng lượng từ trường trong khe hở không khí và trong lõi thép lần lượt là:\n$$w_{m0} = \\frac{1}{2}B_0 H_0 = \\frac{B^2}{2\\mu_0}; \\qquad w_{ms} = \\frac{1}{2}B_s H_s = \\frac{B^2}{2\\mu\\mu_0}.$$\nLập tỉ số:\n$$\\frac{w_{m0}}{w_{ms}} = \\frac{B^2/(2\\mu_0)}{B^2/(2\\mu\\mu_0)} = \\mu.$$",
        "partB_prompt": "Một mạch từ hình xuyến có chiều dài đường trung bình phần lõi thép $\\ell_s = 50{,}0\\text{ cm}$, diện tích tiết diện ngang $S = 5{,}00\\text{ cm}^2$, độ từ thẩm $\\mu = 1\\,000$, được xẻ một khe hở không khí hẹp bề rộng $\\ell_0 = 1{,}50\\text{ mm}$. Cuộn dây quấn đều trên lõi gồm $N = 1\\,000$ vòng (như hình bên).\n(i) Tính cường độ dòng điện $I$ cần cấp để tạo ra cảm ứng từ $B = 0{,}628\\text{ T}$ trong khe hở không khí; tính $H_0$ và $H_s$.\n(ii) Tính độ tự cảm $L$ của cuộn dây, tổng năng lượng từ trường $W_m$ và phần trăm năng lượng từ trường tập trung trong khe hở không khí.",
        "partB_figure": "assets/figs/ch7_p11_f19.png",
        "partB_solution": "**(i) Tính $H_0, H_s$ và cường độ dòng điện $I$ (0,50 đ):**\n• Cường độ từ trường trong khe hở không khí:\n$$H_0 = \\frac{B}{\\mu_0} = \\frac{0{,}628}{4 \\cdot 3{,}14 \\cdot 10^{-7}} = 5{,}00 \\cdot 10^5\\text{ A/m}.$$\n• Cường độ từ trường trong lõi thép:\n$$H_s = \\frac{H_0}{\\mu} = \\frac{5{,}00 \\cdot 10^5}{1\\,000} = 500\\text{ A/m}.$$\n• Từ $H_s\\ell_s + H_0\\ell_0 = NI$, cường độ dòng điện cần cấp:\n$$I = \\frac{H_s\\ell_s + H_0\\ell_0}{N} = \\frac{500 \\cdot 0{,}50 + 5{,}00 \\cdot 10^5 \\cdot 1{,}50 \\cdot 10^{-3}}{1\\,000} = \\frac{250 + 750}{1\\,000} = 1{,}00\\text{ A}.$$\n\n**(ii) Tính $L, W_m$ và phần trăm năng lượng trong khe hở (0,50 đ):**\n• Chiều dài hiệu dụng: $\\ell_0 + \\dfrac{\\ell_s}{\\mu} = 1{,}50 \\cdot 10^{-3} + \\dfrac{0{,}50}{1\\,000} = 2{,}00 \\cdot 10^{-3}\\text{ m}$.\n• Độ tự cảm của cuộn dây:\n$$L = \\frac{\\mu_0 N^2 S}{\\ell_0 + \\ell_s/\\mu} = \\frac{1{,}256 \\cdot 10^{-6} \\cdot 1\\,000^2 \\cdot 5{,}00 \\cdot 10^{-4}}{2{,}00 \\cdot 10^{-3}} = 0{,}314\\text{ H} = 314\\text{ mH}.$$\n• Tổng năng lượng từ trường tích trữ trong toàn mạch từ:\n$$W_m = \\frac{1}{2} L I^2 = \\frac{1}{2} \\cdot 0{,}314 \\cdot (1{,}00)^2 = 0{,}157\\text{ J}.$$\n• Phần trăm năng lượng từ trường tập trung trong khe hở không khí:\n$$\\frac{W_{m0}}{W_m} = \\frac{\\mu\\ell_0}{\\ell_s + \\mu\\ell_0} = \\frac{1\\,000 \\cdot 1{,}50 \\cdot 10^{-3}}{0{,}50 + 1{,}50} = \\frac{1{,}50}{2{,}00} = 75{,}0\\%.$$"
      }
    ],
    "questions": [
      {
        "id": "ch7_p4_q1",
        "num": 1,
        "source": "Tự luận Bài 1a – Lý thuyết",
        "level": "M1–M2",
        "passageId": null,
        "question": "Trong phép chứng minh Định lý Ampère cho $\\vec{H}$ với lõi trụ từ hóa đều đặt trong solenoid dài (Bài 1a), bằng cách xét lát cắt mỏng bề dày $\\mathrm{d}\\ell$ và tiết diện $S$ của lõi, hệ thức liên hệ giữa mật độ dòng từ hóa mặt $i_m$ và độ lớn vectơ từ hóa $M$ được rút ra là",
        "figure": null,
        "options": [
          "$i_m = \\mu_0 M$.",
          "$i_m = M$.",
          "$i_m = M / \\mu$.",
          "$i_m = \\chi_m M$."
        ],
        "answer": 1,
        "explanation": "Mômen từ của lát cắt mỏng bề dày $\\mathrm{d}\\ell$, tiết diện $S$ tính theo vectơ từ hóa là $\\mathrm{d}p_m = M(S\\,\\mathrm{d}\\ell)$, còn tính theo vòng dòng điện mặt $i_m\\,\\mathrm{d}\\ell$ bao quanh tiết diện $S$ là $\\mathrm{d}p_m = (i_m\\,\\mathrm{d}\\ell)S$. Đồng nhất hai biểu thức ta thu được $i_m = M$."
      },
      {
        "id": "ch7_p4_q2",
        "num": 2,
        "source": "Tự luận Bài 1b – Bài tập",
        "level": "M2",
        "passageId": null,
        "question": "Một ống dây trụ thẳng dài gồm $N = 1\\,200$ vòng dây quấn đều trên chiều dài $\\ell = 60{,}0\\text{ cm}$, bán kính lõi $R = 2{,}50\\text{ cm}$, mang dòng điện không đổi $I = 1{,}00\\text{ A}$, lõi đồng chất có $\\mu = 500$ (Bài 1b). Cảm ứng từ $B$, từ thông $\\Phi_B$ qua một tiết diện lõi và tổng dòng điện từ hóa $I_m$ trên đoạn lõi dài $\\ell$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch7_p11_f16.png",
        "options": [
          "$B = 1{,}256\\text{ T}$; $\\Phi_B \\approx 2{,}46\\text{ mWb}$; $I_m = 598{,}8\\text{ kA}$.",
          "$B = 1{,}256\\text{ T}$; $\\Phi_B \\approx 2{,}46\\text{ mWb}$; $I_m = 600\\text{ kA}$.",
          "$B = 0{,}628\\text{ T}$; $\\Phi_B \\approx 1{,}23\\text{ mWb}$; $I_m = 299{,}4\\text{ kA}$.",
          "$B = 1{,}256\\text{ T}$; $\\Phi_B \\approx 4{,}93\\text{ mWb}$; $I_m = 998\\text{ kA}$."
        ],
        "answer": 0,
        "explanation": "Ta có $n = N/\\ell = 2\\,000\\text{ vòng/m}$, $H = nI = 2\\,000\\text{ A/m}$.\n• $B = \\mu\\mu_0 H = 500 \\cdot 1{,}256 \\cdot 10^{-6} \\cdot 2\\,000 = 1{,}256\\text{ T}$.\n• $\\Phi_B = B\\pi R^2 = 1{,}256 \\cdot 3{,}14 \\cdot (0{,}025)^2 \\approx 2{,}465\\text{ mWb} \\approx 2{,}46\\text{ mWb}$.\n• $i_m = M = (\\mu - 1)H = 499 \\cdot 2\\,000 = 9{,}98 \\cdot 10^5\\text{ A/m} \\implies I_m = i_m\\ell = 9{,}98 \\cdot 10^5 \\cdot 0{,}60 = 598{,}8\\text{ kA}$ (gấp $499$ lần $NI = 1\\,200\\text{ A}$)."
      },
      {
        "id": "ch7_p4_q3",
        "num": 3,
        "source": "Tự luận Bài 2a – Lý thuyết",
        "level": "M1",
        "passageId": null,
        "question": "Theo nội dung lý thuyết Bài 2a, khi nung nóng một thanh sắt từ vượt quá nhiệt độ Curie $T_C$, điều gì xảy ra với cấu trúc vi mô và độ cảm từ $\\chi_m$ của thanh?",
        "figure": null,
        "options": [
          "Các miền đômen hợp nhất thành một đômen khổng lồ và $\\chi_m \\to \\infty$.",
          "Chuyển động nhiệt phá vỡ trật tự miền đômen, vật liệu mất tính từ hóa tự phát và trở thành chất thuận từ tuân theo $\\chi_m = \\dfrac{C}{T - T_C}$.",
          "Các mômen từ nguyên tử biến mất hoàn toàn, vật liệu trở thành chất nghịch từ có $\\chi_m < 0$.",
          "Độ từ dư $B_r$ và lực khử từ $H_c$ tăng tuyến tính theo nhiệt độ $T$."
        ],
        "answer": 1,
        "explanation": "Vượt quá nhiệt độ Curie $T_C$, năng lượng chuyển động nhiệt thắng tương tác trao đổi lượng tử làm tan rã trật tự miền đômen. Vật liệu sắt từ mất tính từ hóa tự phát (không còn từ trễ) và chuyển thành chất **thuận từ** tuân theo định luật Curie–Weiss $\\chi_m = \\dfrac{C}{T - T_C}$."
      },
      {
        "id": "ch7_p4_q4",
        "num": 4,
        "source": "Tự luận Bài 2b – Bài tập",
        "level": "M2",
        "passageId": null,
        "question": "Trong Bài 2b: (i) mẫu khí thuận từ ở $T_1 = 300\\text{ K}$ có $\\chi_{m1} = 1{,}20 \\cdot 10^{-4}$ được làm lạnh về $T_2 = 120\\text{ K}$ (mật độ không đổi); (ii) lõi sắt từ thể tích $V = 500\\text{ cm}^3$ làm việc ở $f = 50{,}0\\text{ Hz}$ có $w_{\\text{trễ}} = 320\\text{ J/m}^3$. Độ cảm từ $\\chi_{m2}$ ở $120\\text{ K}$, công suất tổn hao $P_{\\text{trễ}}$ và nhiệt lượng $Q$ tỏa ra trong $30{,}0\\text{ phút}$ lần lượt bằng",
        "figure": "assets/figs/ch7_p11_f17.png",
        "options": [
          "$\\chi_{m2} = 4{,}80 \\cdot 10^{-5}$; $P_{\\text{trễ}} = 8{,}00\\text{ W}$; $Q = 14{,}4\\text{ kJ}$.",
          "$\\chi_{m2} = 3{,}00 \\cdot 10^{-4}$; $P_{\\text{trễ}} = 16{,}0\\text{ W}$; $Q = 28{,}8\\text{ kJ}$.",
          "$\\chi_{m2} = 3{,}00 \\cdot 10^{-4}$; $P_{\\text{trễ}} = 8{,}00\\text{ W}$; $Q = 14{,}4\\text{ kJ}$.",
          "$\\chi_{m2} = 3{,}00 \\cdot 10^{-4}$; $P_{\\text{trễ}} = 8{,}00\\text{ W}$; $Q = 240\\text{ J}$."
        ],
        "answer": 2,
        "explanation": "• Ý (i): $C = \\chi_{m1} T_1 = 1{,}20 \\cdot 10^{-4} \\cdot 300 = 0{,}0360\\text{ K} \\implies \\chi_{m2} = \\dfrac{C}{T_2} = \\dfrac{0{,}0360}{120} = 3{,}00 \\cdot 10^{-4}$.\n• Ý (ii): $V = 500\\text{ cm}^3 = 5{,}00 \\cdot 10^{-4}\\text{ m}^3 \\implies P_{\\text{trễ}} = w_{\\text{trễ}} V f = 320 \\cdot 5{,}00 \\cdot 10^{-4} \\cdot 50{,}0 = 8{,}00\\text{ W}$.\nNhiệt lượng trong $t = 30{,}0\\text{ phút} = 1\\,800\\text{ s}$: $Q = P_{\\text{trễ}} t = 8{,}00 \\cdot 1\\,800 = 14\\,400\\text{ J} = 14{,}4\\text{ kJ}$."
      },
      {
        "id": "ch7_p4_q5",
        "num": 5,
        "source": "Tự luận Bài 3a – Lý thuyết",
        "level": "M2",
        "passageId": null,
        "question": "Trong phép chứng minh điều kiện biên (Bài 3a) cho hai môi trường từ có độ từ thẩm $\\mu_1 \\neq \\mu_2$ (không có dòng tự do trên mặt phân cách), kết luận nào sau đây về sự **gián đoạn** tại mặt phân cách là **đúng**?",
        "figure": null,
        "options": [
          "$B_{2t} = \\dfrac{\\mu_2}{\\mu_1} B_{1t}$ và $H_{2n} = \\dfrac{\\mu_1}{\\mu_2} H_{1n}$.",
          "$B_{2n} = \\dfrac{\\mu_2}{\\mu_1} B_{1n}$ và $H_{2t} = \\dfrac{\\mu_1}{\\mu_2} H_{1t}$.",
          "$B_{2t} = \\dfrac{\\mu_1}{\\mu_2} B_{1t}$ và $H_{2n} = \\dfrac{\\mu_2}{\\mu_1} H_{1n}$.",
          "Cả $\\vec{B}$ và $\\vec{H}$ đều hoàn toàn liên tục qua mặt phân cách."
        ],
        "answer": 0,
        "explanation": "Từ $H_{2t} = H_{1t} \\implies \\dfrac{B_{2t}}{\\mu_2\\mu_0} = \\dfrac{B_{1t}}{\\mu_1\\mu_0} \\implies B_{2t} = \\dfrac{\\mu_2}{\\mu_1}B_{1t}$.\nTừ $B_{2n} = B_{1n} \\implies \\mu_2\\mu_0 H_{2n} = \\mu_1\\mu_0 H_{1n} \\implies H_{2n} = \\dfrac{\\mu_1}{\\mu_2}H_{1n}$."
      },
      {
        "id": "ch7_p4_q6",
        "num": 6,
        "source": "Tự luận Bài 3b – Bài tập",
        "level": "M3",
        "passageId": null,
        "question": "Đường sức từ đi qua mặt phân cách phẳng (không mang dòng tự do) từ không khí ($\\mu_1 = 1{,}00$) sang môi trường (2) có $\\mu_2 = 3{,}00$ với $B_1 = 6{,}00\\text{ mT}$ và góc tới $\\theta_1 = 30^\\circ$ (Bài 3b). Độ lớn cảm ứng từ $B_2$, độ lớn vectơ từ hóa $M_2$ trong môi trường (2) và mật độ dòng từ hóa mặt hiệu dụng $i_m$ trên biên phân cách lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch7_p11_f18.png",
        "options": [
          "$B_2 \\approx 10{,}4\\text{ mT}$; $M_2 \\approx 5\\,516\\text{ A/m}$; $i_m \\approx 5\\,516\\text{ A/m}$.",
          "$B_2 \\approx 18{,}0\\text{ mT}$; $M_2 \\approx 9\\,554\\text{ A/m}$; $i_m \\approx 4\\,777\\text{ A/m}$.",
          "$B_2 \\approx 10{,}4\\text{ mT}$; $M_2 \\approx 2\\,758\\text{ A/m}$; $i_m \\approx 2\\,389\\text{ A/m}$.",
          "$B_2 \\approx 10{,}4\\text{ mT}$; $M_2 \\approx 5\\,516\\text{ A/m}$; $i_m \\approx 4\\,777\\text{ A/m}$."
        ],
        "answer": 3,
        "explanation": "Ta có $\\tan\\theta_2 = 3\\tan 30^\\circ = \\sqrt{3} \\implies \\theta_2 = 60{,}0^\\circ$.\n• $B_{2n} = 6{,}00\\cos 30^\\circ = 3\\sqrt{3}\\text{ mT}$, $B_{2t} = 3 \\cdot 6{,}00\\sin 30^\\circ = 9{,}00\\text{ mT} \\implies B_2 = \\sqrt{27 + 81} = 6\\sqrt{3}\\text{ mT} \\approx 10{,}4\\text{ mT}$.\n• $H_2 = \\dfrac{B_2}{\\mu_2\\mu_0} \\approx 2\\,758\\text{ A/m} \\implies M_2 = (\\mu_2 - 1)H_2 \\approx 5\\,516\\text{ A/m}$.\n• Dòng từ hóa mặt chỉ phụ thuộc thành phần tiếp tuyến $M_{2t} = M_2\\sin 60^\\circ = (\\mu_2 - 1)H_{1t} = 2 \\cdot \\dfrac{3{,}00 \\cdot 10^{-3}}{1{,}256 \\cdot 10^{-6}} \\approx 4\\,777\\text{ A/m}$."
      },
      {
        "id": "ch7_p4_q7",
        "num": 7,
        "source": "Tự luận Bài 4a – Lý thuyết",
        "level": "M2",
        "passageId": null,
        "question": "Trong mạch từ hình xuyến lõi sắt từ (độ từ thẩm $\\mu$, chiều dài phần lõi thép $\\ell_s$) có xẻ khe hở không khí hẹp bề rộng $\\ell_0 \\ll \\ell_s$ (Bài 4a), để **năng lượng từ trường tập trung trong khe hở bằng đúng $50\\%$ tổng năng lượng toàn mạch từ**, bề rộng khe hở $\\ell_0$ phải thỏa mãn điều kiện nào?",
        "figure": null,
        "options": [
          "$\\ell_0 = \\ell_s$.",
          "$\\ell_0 = \\dfrac{\\ell_s}{\\mu}$.",
          "$\\ell_0 = \\dfrac{\\ell_s}{2\\mu}$.",
          "$\\ell_0 = \\mu\\ell_s$."
        ],
        "answer": 1,
        "explanation": "Tỉ lệ năng lượng từ trường trong khe hở là $\\dfrac{W_{m0}}{W_m} = \\dfrac{\\mu\\ell_0}{\\ell_s + \\mu\\ell_0}$. Để tỉ lệ này bằng $50\\% = \\dfrac{1}{2}$, ta cần $\\mu\\ell_0 = \\ell_s \\implies \\ell_0 = \\dfrac{\\ell_s}{\\mu}$."
      },
      {
        "id": "ch7_p4_q8",
        "num": 8,
        "source": "Tự luận Bài 4b – Bài tập",
        "level": "M3",
        "passageId": null,
        "question": "Một mạch từ hình xuyến có $\\ell_s = 50{,}0\\text{ cm}$, $S = 5{,}00\\text{ cm}^2$, $\\mu = 1\\,000$, xẻ khe hở $\\ell_0 = 1{,}50\\text{ mm}$, quấn $N = 1\\,000$ vòng (Bài 4b). Để tạo ra cảm ứng từ $B = 0{,}628\\text{ T}$ trong khe hở thì cường độ dòng điện $I$, độ tự cảm $L$, tổng năng lượng $W_m$ và phần trăm năng lượng trong khe hở lần lượt bằng",
        "figure": "assets/figs/ch7_p11_f19.png",
        "options": [
          "$I = 1{,}00\\text{ A}$; $L = 314\\text{ mH}$; $W_m = 0{,}157\\text{ J}$; $75{,}0\\%$.",
          "$I = 0{,}25\\text{ A}$; $L = 1{,}256\\text{ H}$; $W_m = 0{,}039\\text{ J}$; $25{,}0\\%$.",
          "$I = 1{,}00\\text{ A}$; $L = 419\\text{ mH}$; $W_m = 0{,}209\\text{ J}$; $75{,}0\\%$.",
          "$I = 0{,}75\\text{ A}$; $L = 314\\text{ mH}$; $W_m = 0{,}088\\text{ J}$; $75{,}0\\%$."
        ],
        "answer": 0,
        "explanation": "• $H_0 = \\dfrac{B}{\\mu_0} = \\dfrac{0{,}628}{1{,}256 \\cdot 10^{-6}} = 5{,}00 \\cdot 10^5\\text{ A/m}$, $H_s = \\dfrac{H_0}{\\mu} = 500\\text{ A/m}$.\n• $I = \\dfrac{H_s\\ell_s + H_0\\ell_0}{N} = \\dfrac{500 \\cdot 0{,}50 + 5{,}00 \\cdot 10^5 \\cdot 1{,}50 \\cdot 10^{-3}}{1\\,000} = \\dfrac{250 + 750}{1\\,000} = 1{,}00\\text{ A}$.\n• $L = \\dfrac{\\mu_0 N^2 S}{\\ell_0 + \\ell_s/\\mu} = \\dfrac{1{,}256 \\cdot 10^{-6} \\cdot 10^6 \\cdot 5{,}00 \\cdot 10^{-4}}{2{,}00 \\cdot 10^{-3}} = 0{,}314\\text{ H} = 314\\text{ mH}$.\n• $W_m = \\dfrac{1}{2}LI^2 = 0{,}157\\text{ J}$, và $\\dfrac{W_{m0}}{W_m} = \\dfrac{\\mu\\ell_0}{\\ell_s + \\mu\\ell_0} = \\dfrac{1{,}50}{0{,}50 + 1{,}50} = 75{,}0\\%$."
      }
    ]
  }
});
