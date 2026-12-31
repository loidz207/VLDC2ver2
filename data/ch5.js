// Auto-generated & Physics-verified data for PH1120 Chapter 5 (Chuyên đề 5: Lực từ & Lực Lorentz)
window.VLDC2_CHAPTERS = window.VLDC2_CHAPTERS || [];
window.VLDC2_CHAPTERS.push({
  "id": "ch5",
  "order": 5,
  "chapterLabel": "Chương 4 (4.6–4.8)",
  "title": "Lực từ & Lực Lorentz",
  "subtitle": "Chương 4 (Mục 4.6–4.8) Đề cương PH1120 | Halliday Ch. 28–29 & Giancoli Ch. 20",
  "sourceFile": "PH1120_CK_CD_LucTu_Lorentz_HS.pdf",
  "constants": "Cho biết: $\\pi = 3,14$; $g = 9,81\\text{ m/s}^2$; $\\varepsilon_0 = 8,86 \\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$; $\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ H/m}$; $e = 1,60 \\cdot 10^{-19}\\text{ C}$; $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9 \\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$; $m_e = 9,10 \\cdot 10^{-31}\\text{ kg}$; $m_p = 1,67 \\cdot 10^{-27}\\text{ kg}$.",
  "overview": "Chuyên đề Lực từ & Lực Lorentz (Mục 4.6–4.8, Chương 4 học phần PH1120) là cầu nối trọng tâm giữa lý thuyết trường từ tĩnh và các ứng dụng điện–cơ–điện tử hạt nhân. Nội dung thi Cuối kỳ tập trung vào tác dụng lực Ampère lên dây dẫn bất kỳ, tương tác giữa hai dòng song song (định nghĩa đơn vị Ampe), mômen ngẫu lực từ, công của lực từ $A = I\\Delta\\Phi_B$, động lực học hạt mang điện theo lực Lorentz cùng các thiết bị chọn vận tốc Wien, khối phổ kế, cyclotron và hiệu ứng Hall.",
  "part1": {
    "title": "PHẦN I. HỆ THỐNG KIẾN THỨC TRỌNG TÂM & LÝ THUYẾT CHUẨN THI CK (Chương 4 – Mục 4.6 đến 4.8)",
    "sec1_1": {
      "id": "p1_1",
      "title": "1.1. Sơ đồ hệ thống kiến thức & Bảng công thức cốt lõi",
      "mindmap": {
        "rootTitle": "LỰC TỪ, CÔNG LỰC TỪ & LỰC LORENTZ (CHƯƠNG 4 – MỤC 4.6–4.8 PH1120)",
        "rootSub": "Từ tác dụng vĩ mô lên dòng điện $\\mathrm{d}\\vec{F} = I\\,\\mathrm{d}\\vec{\\ell} \\times \\vec{B}$ tới tác dụng vi mô lên hạt mang điện $\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$",
        "branches": [
          {
            "title": "1. Lực Ampère & Công lực từ",
            "bullets": [
              "$\\mathrm{d}\\vec{F} = I\\,\\mathrm{d}\\vec{\\ell} \\times \\vec{B}$; $\\vec{F}_{\\text{cong}} = I\\,\\vec{\\ell}_{AB} \\times \\vec{B}$",
              "$\\dfrac{F}{\\ell} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$ (định nghĩa Ampe)",
              "$\\vec{M} = \\vec{p}_m \\times \\vec{B}$; $A = I(\\Phi_2 - \\Phi_1)$"
            ]
          },
          {
            "title": "2. Lực Lorentz & Quỹ đạo hạt",
            "bullets": [
              "$\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$; $A_{F_L} \\equiv 0$",
              "Quỹ đạo tròn: $R = \\dfrac{m v_{\\perp}}{|q|B}$; $T = \\dfrac{2\\pi m}{|q|B}$",
              "Xoắn ốc: bước xoắn $h = v_{\\parallel} T$"
            ]
          },
          {
            "title": "3. Trường kết hợp $\\vec{E} + \\vec{B}$",
            "bullets": [
              "Bộ lọc Wien: $v_0 = E/B$",
              "Cyclotron: $K_{\\max} = \\dfrac{q^2 B^2 R_{\\max}^2}{2m}$",
              "Hiệu ứng Hall: $U_H = \\dfrac{IB}{n|q|d}$"
            ]
          }
        ]
      },
      "formulaGroups": [
        {
          "groupTitle": "Bảng công thức nhóm A: Lực Ampère, Mômen từ & Công của lực từ (1–5)",
          "rows": [
            {
              "num": 1,
              "name": "Định luật Ampère",
              "formula": "$\\mathrm{d}\\vec{F} = I\\,\\mathrm{d}\\vec{\\ell} \\times \\vec{B}$; $\\mathrm{d}F = I\\,\\mathrm{d}\\ell\\, B\\sin\\theta$",
              "note": "$\\theta = (\\mathrm{d}\\vec{\\ell}, \\vec{B})$; chiều xác định bằng quy tắc bàn tay trái hoặc tích có hướng."
            },
            {
              "num": 2,
              "name": "Dây dẫn bất kỳ trong $\\vec{B}$ đều",
              "formula": "$\\vec{F} = I \\left(\\displaystyle\\int_A^B \\mathrm{d}\\vec{\\ell}\\right) \\times \\vec{B} = I\\,\\vec{\\ell}_{AB} \\times \\vec{B}$",
              "note": "Chỉ đúng khi $\\vec{B}$ đều; mọi vòng dây kín trong $\\vec{B}$ đều chịu tổng lực $\\vec{F} = \\vec{0}$."
            },
            {
              "num": 3,
              "name": "Hai dòng thẳng dài song song",
              "formula": "$\\dfrac{F}{\\ell} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$",
              "note": "Cùng chiều hút nhau, ngược chiều đẩy nhau; dùng định nghĩa đơn vị Ampe."
            },
            {
              "num": 4,
              "name": "Mômen từ & Ngẫu lực từ",
              "formula": "$\\vec{p}_m = NIS\\,\\vec{n}$; $\\vec{M} = \\vec{p}_m \\times \\vec{B}$; $M = NIBS\\sin\\theta$; $U_m = -\\vec{p}_m \\cdot \\vec{B}$",
              "note": "$\\theta = (\\vec{p}_m, \\vec{B})$; cân bằng bền khi $\\theta = 0$ ($U_{m,\\min} = -p_m B$), không bền khi $\\theta = \\pi$."
            },
            {
              "num": 5,
              "name": "Công của lực từ",
              "formula": "$A_t = I(\\Phi_{B2} - \\Phi_{B1}) = I\\Delta\\Phi_B$",
              "note": "Áp dụng khi $I = \\text{const}$; $\\Phi_B$ lấy dấu theo pháp tuyến $\\vec{n}$ thuận với chiều $I$."
            }
          ]
        },
        {
          "groupTitle": "Bảng công thức nhóm B: Lực Lorentz, Chuyển động hạt & Ứng dụng $\\vec{E} + \\vec{B}$ (6–10)",
          "rows": [
            {
              "num": 6,
              "name": "Lực Lorentz (tổng quát)",
              "formula": "$\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$; $\\vec{F}_{\\text{tổng}} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$",
              "note": "$\\vec{F}_L \\perp \\vec{v}$ nên $A_{F_L} = 0$, tốc độ $v$ và động năng $K$ bảo toàn trong $\\vec{B}$ thuần túy."
            },
            {
              "num": 7,
              "name": "Chuyển động tròn đều ($\\vec{v} \\perp \\vec{B}$)",
              "formula": "$R = \\dfrac{mv}{|q|B}$; $T = \\dfrac{2\\pi m}{|q|B}$; $\\omega_c = \\dfrac{|q|B}{m}$",
              "note": "Chu kỳ $T$ và tần số $f_c = \\dfrac{|q|B}{2\\pi m}$ không phụ thuộc vào $v$ và $R$ (phi tương đối tính)."
            },
            {
              "num": 8,
              "name": "Quỹ đạo xoắn ốc ($\\alpha = (\\vec{v}, \\vec{B})$)",
              "formula": "$R = \\dfrac{mv\\sin\\alpha}{|q|B}$; $h = v\\cos\\alpha \\cdot T = \\dfrac{2\\pi m v\\cos\\alpha}{|q|B}$",
              "note": "$v_{\\parallel} = v\\cos\\alpha$ không đổi; hình chiếu lên mặt $\\perp \\vec{B}$ là đường tròn bán kính $R$."
            },
            {
              "num": 9,
              "name": "Bộ lọc Wien & Cyclotron",
              "formula": "$v_0 = \\dfrac{E}{B}$; $f_{\\text{AC}} = f_c$; $K_{\\max} = \\dfrac{q^2 B^2 R_{\\max}^2}{2m}$",
              "note": "Khối phổ kế: $m = \\dfrac{|q|B_2 R}{v_0} = \\dfrac{|q|B_1 B_2 D}{2E}$ ($D = 2R$ là đường kính bán nguyệt)."
            },
            {
              "num": 10,
              "name": "Hiệu ứng Hall ($I, \\vec{B}, w, d$)",
              "formula": "$E_H = v_d B = \\dfrac{U_H}{w}$; $U_H = \\dfrac{IB}{n|q|d}$",
              "note": "$d$ là bề dày dọc theo $\\vec{B}$; $w$ là bề rộng đo $U_H$; dấu cực $U_H$ xác định dấu hạt tải."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "ch5_p1_1_q1",
          "num": 1,
          "source": "Bảng công thức 1.1 – Công thức 1",
          "level": "M1",
          "passageId": null,
          "question": "Một đoạn dây dẫn thẳng dài $\\ell = 40,0\\text{ cm}$ mang dòng điện $I = 5,0\\text{ A}$ đặt trong từ trường đều $B = 0,25\\text{ T}$ sao cho vectơ $\\vec{\\ell}$ hợp với $\\vec{B}$ góc $\\theta = 30^\\circ$. Độ lớn lực Ampère tác dụng lên đoạn dây bằng bao nhiêu?",
          "figure": null,
          "options": [
            "$0,50\\text{ N}$.",
            "$0,433\\text{ N}$.",
            "$0,25\\text{ N}$.",
            "$0,125\\text{ N}$."
          ],
          "answer": 2,
          "explanation": "Áp dụng định luật Ampère cho dây thẳng trong từ trường đều: $F = I\\ell B\\sin\\theta = 5,0 \\cdot 0,40 \\cdot 0,25 \\cdot \\sin 30^\\circ = 0,50 \\cdot 0,5 = 0,25\\text{ N}$. Chọn C."
        },
        {
          "id": "ch5_p1_1_q2",
          "num": 2,
          "source": "Bảng công thức 1.1 – Công thức 2",
          "level": "M1",
          "passageId": null,
          "question": "Một vòng dây dẫn kín hình dạng bất kỳ mang dòng điện không đổi $I$ đặt hoàn toàn trong một từ trường đều $\\vec{B}$. Nhận định nào sau đây là đúng về tổng lực từ $\\vec{F}$ tác dụng lên vòng dây?",
          "figure": null,
          "options": [
            "$\\vec{F} = \\vec{0}$ bất kể hình dạng và hướng đặt của vòng dây trong từ trường đều.",
            "$\\vec{F} \\neq \\vec{0}$ nếu mặt phẳng vòng dây không vuông góc với $\\vec{B}$.",
            "Độ lớn $F = I B L$ với $L$ là chu vi của vòng dây.",
            "$\\vec{F} = \\vec{0}$ chỉ khi vòng dây là hình tròn hoặc hình chữ nhật."
          ],
          "answer": 0,
          "explanation": "Trong từ trường đều $\\vec{B}$, lực tổng hợp lên mạch kín là $\\vec{F} = I \\left(\\oint \\mathrm{d}\\vec{\\ell}\\right) \\times \\vec{B} = I\\,\\vec{0} \\times \\vec{B} = \\vec{0}$ vì điểm đầu trùng điểm cuối. (Tuy nhiên vòng dây vẫn có thể chịu mômen ngẫu lực từ $\\vec{M} = \\vec{p}_m \\times \\vec{B} \\neq \\vec{0}$.) Chọn A."
        },
        {
          "id": "ch5_p1_1_q3",
          "num": 3,
          "source": "Bảng công thức 1.1 – Công thức 3",
          "level": "M1",
          "passageId": null,
          "question": "Hai dây dẫn thẳng rất dài đặt song song nhau trong chân không cách nhau $d = 5,0\\text{ cm}$, mang hai dòng điện không đổi ngược chiều $I_1 = 10,0\\text{ A}$ và $I_2 = 15,0\\text{ A}$. Lực tương tác trên mỗi mét chiều dài giữa hai dây là",
          "figure": null,
          "options": [
            "lực hút, có độ lớn $6,0 \\cdot 10^{-4}\\text{ N/m}$.",
            "lực đẩy, có độ lớn $6,0 \\cdot 10^{-4}\\text{ N/m}$.",
            "lực đẩy, có độ lớn $3,0 \\cdot 10^{-4}\\text{ N/m}$.",
            "lực hút, có độ lớn $1,2 \\cdot 10^{-3}\\text{ N/m}$."
          ],
          "answer": 1,
          "explanation": "Hai dòng điện ngược chiều đẩy nhau. Lực trên mỗi mét chiều dài là: $\\dfrac{F}{\\ell} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d} = 2\\cdot 10^{-7}\\cdot \\dfrac{10,0 \\cdot 15,0}{0,050} = 6,0 \\cdot 10^{-4}\\text{ N/m}$. Chọn B."
        },
        {
          "id": "ch5_p1_1_q4",
          "num": 4,
          "source": "Bảng công thức 1.1 – Công thức 4",
          "level": "M1",
          "passageId": null,
          "question": "Một khung dây phẳng có vectơ mômen từ $\\vec{p}_m = NIS\\,\\vec{n}$ đặt trong từ trường đều $\\vec{B}$. Trạng thái cân bằng bền và cân bằng không bền của khung tương ứng với góc $\\theta = (\\vec{p}_m, \\vec{B})$ nào?",
          "figure": null,
          "options": [
            "Cân bằng bền tại $\\theta = \\pi/2$; cân bằng không bền tại $\\theta = 0$.",
            "Cân bằng bền tại $\\theta = \\pi$; cân bằng không bền tại $\\theta = 0$.",
            "Cân bằng bền tại $\\theta = 0$ ($U_{m,\\min} = -p_m B$); cân bằng không bền tại $\\theta = \\pi$ ($U_{m,\\max} = +p_m B$).",
            "Cả $\\theta = 0$ và $\\theta = \\pi$ đều là trạng thái cân bằng bền vì $M = 0$."
          ],
          "answer": 2,
          "explanation": "Thế năng từ của khung là $U_m = -\\vec{p}_m \\cdot \\vec{B} = -p_m B\\cos\\theta$. Tại $\\theta = 0$, thế năng đạt cực tiểu $U_{m,\\min} = -p_m B$ nên là cân bằng bền; tại $\\theta = \\pi$, thế năng đạt cực đại $U_{m,\\max} = +p_m B$ nên là cân bằng không bền. Chọn C."
        },
        {
          "id": "ch5_p1_1_q5",
          "num": 5,
          "source": "Bảng công thức 1.1 – Công thức 5",
          "level": "M1",
          "passageId": null,
          "question": "Điều kiện áp dụng công thức tính công của lực từ $A_t = I(\\Phi_{B2} - \\Phi_{B1}) = I\\Delta\\Phi_B$ đối với một mạch kín dịch chuyển hoặc biến dạng trong từ trường là gì?",
          "figure": null,
          "options": [
            "Từ trường $\\vec{B}$ phải là từ trường đều, còn cường độ dòng điện $I$ có thể thay đổi tùy ý.",
            "Cường độ dòng điện $I$ không đổi và dấu của $\\Phi_B$ tính theo pháp tuyến $\\vec{n}$ chọn theo quy tắc nắm tay phải thuận với chiều $I$.",
            "Mạch kín chỉ được dịch chuyển tịnh tiến, không được quay hay thay đổi diện tích.",
            "Pháp tuyến $\\vec{n}$ của khung luôn chọn cùng chiều với $\\vec{B}$ để $\\Phi_B \\ge 0$."
          ],
          "answer": 1,
          "explanation": "Công thức $A_t = I(\\Phi_{B2} - \\Phi_{B1})$ đúng cho từ trường bất kỳ (đều hoặc không đều) và mọi kiểu dịch chuyển/quay/biến dạng miễn là $I = \\text{const}$, đồng thời pháp tuyến dương $\\vec{n}$ bắt buộc phải thuận với chiều dòng điện $I$ theo quy tắc nắm tay phải. Chọn B."
        },
        {
          "id": "ch5_p1_1_q6",
          "num": 6,
          "source": "Bảng công thức 1.1 – Công thức 6",
          "level": "M1",
          "passageId": null,
          "question": "Biểu thức đầy đủ của lực Lorentz tổng hợp tác dụng lên hạt mang điện tích $q$ chuyển động với vận tốc $\\vec{v}$ trong vùng không gian có cả điện trường $\\vec{E}$ và từ trường $\\vec{B}$ là",
          "figure": null,
          "options": [
            "$\\vec{F}_{\\text{tổng}} = q\\vec{E} + q(\\vec{B} \\times \\vec{v})$.",
            "$\\vec{F}_{\\text{tổng}} = q(\\vec{E} + \\vec{v} \\cdot \\vec{B})$.",
            "$\\vec{F}_{\\text{tổng}} = q(\\vec{E} \\times \\vec{B}) + q\\vec{v}$.",
            "$\\vec{F}_{\\text{tổng}} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$."
          ],
          "answer": 3,
          "explanation": "Lực điện là $\\vec{F}_e = q\\vec{E}$ và lực từ Lorentz là $\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$ (chú ý thứ tự $\\vec{v} \\times \\vec{B}$, đảo thứ tự sẽ đổi dấu!). Do đó $\\vec{F}_{\\text{tổng}} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$. Chọn D."
        },
        {
          "id": "ch5_p1_1_q7",
          "num": 7,
          "source": "Bảng công thức 1.1 – Công thức 7",
          "level": "M2",
          "passageId": null,
          "question": "Một proton ($q = +1,60 \\cdot 10^{-19}\\text{ C}$, $m_p = 1,67 \\cdot 10^{-27}\\text{ kg}$) bay vuông góc vào từ trường đều $B = 0,50\\text{ T}$. Chu kỳ quay $T$ của proton trên quỹ đạo tròn xấp xỉ bằng bao nhiêu?",
          "figure": null,
          "options": [
            "$1,31 \\cdot 10^{-7}\\text{ s}$.",
            "$6,55 \\cdot 10^{-8}\\text{ s}$.",
            "$2,62 \\cdot 10^{-7}\\text{ s}$.",
            "Không xác định được vì chưa biết tốc độ $v$ của proton."
          ],
          "answer": 0,
          "explanation": "Chu kỳ quay cyclotron $T = \\dfrac{2\\pi m_p}{|q|B}$ không phụ thuộc vào vận tốc $v$. Thay số với $\\pi = 3,14$: $T = \\dfrac{2 \\cdot 3,14 \\cdot 1,67 \\cdot 10^{-27}}{1,60 \\cdot 10^{-19} \\cdot 0,50} \\approx 1,31 \\cdot 10^{-7}\\text{ s}$ ($131\\text{ ns}$). Chọn A."
        },
        {
          "id": "ch5_p1_1_q8",
          "num": 8,
          "source": "Bảng công thức 1.1 – Công thức 8",
          "level": "M2",
          "passageId": null,
          "question": "Một hạt điện tích $q$, khối lượng $m$ bay vào từ trường đều $\\vec{B}$ với vận tốc $\\vec{v}$ hợp với $\\vec{B}$ một góc $\\alpha$ ($0 < \\alpha < 90^\\circ$). Biểu thức đúng của bán kính $R$ và bước xoắn $h$ của quỹ đạo xoắn ốc là",
          "figure": null,
          "options": [
            "$R = \\dfrac{mv\\cos\\alpha}{|q|B}$ và $h = \\dfrac{2\\pi m v\\sin\\alpha}{|q|B}$.",
            "$R = \\dfrac{mv}{|q|B}$ và $h = \\dfrac{2\\pi m v\\cos\\alpha}{|q|B}$.",
            "$R = \\dfrac{mv\\sin\\alpha}{|q|B}$ và $h = \\dfrac{2\\pi m v\\cos\\alpha}{|q|B}$.",
            "$R = \\dfrac{mv\\sin\\alpha}{|q|B}$ và $h = \\dfrac{\\pi m v\\cos\\alpha}{|q|B}$."
          ],
          "answer": 2,
          "explanation": "Thành phần vuông góc $v_{\\perp} = v\\sin\\alpha$ gây chuyển động tròn đều bán kính $R = \\dfrac{mv_{\\perp}}{|q|B} = \\dfrac{mv\\sin\\alpha}{|q|B}$. Thành phần song song $v_{\\parallel} = v\\cos\\alpha$ tạo chuyển động thẳng đều dọc $\\vec{B}$, sau một chu kỳ $T = \\dfrac{2\\pi m}{|q|B}$ đi được bước xoắn $h = v_{\\parallel}T = \\dfrac{2\\pi m v\\cos\\alpha}{|q|B}$. Chọn C."
        },
        {
          "id": "ch5_p1_1_q9",
          "num": 9,
          "source": "Bảng công thức 1.1 – Công thức 9",
          "level": "M2",
          "passageId": null,
          "question": "Trong một bộ lọc vận tốc Wien có điện trường đều $E = 2,40 \\cdot 10^4\\text{ V/m}$ vuông góc với từ trường đều $B = 0,40\\text{ T}$, các hạt mang điện có thể truyền thẳng không bị lệch qua khe hẹp nếu có tốc độ $v_0$ bằng",
          "figure": null,
          "options": [
            "$9,60 \\cdot 10^3\\text{ m/s}$, chỉ áp dụng cho hạt điện tích dương.",
            "$6,00 \\cdot 10^4\\text{ m/s}$, nhưng phụ thuộc vào tỉ số $|q|/m$.",
            "$1,67 \\cdot 10^{-5}\\text{ m/s}$, độc lập với $q$ và $m$.",
            "$6,00 \\cdot 10^4\\text{ m/s}$, độc lập với điện tích $q$ và khối lượng $m$ của hạt."
          ],
          "answer": 3,
          "explanation": "Điều kiện cân bằng lực điện và lực từ: $|q|E = |q|v_0 B \\Rightarrow v_0 = \\dfrac{E}{B} = \\dfrac{2,40 \\cdot 10^4}{0,40} = 6,00 \\cdot 10^4\\text{ m/s}$. Vì $q$ triệt tiêu ở hai vế (kể cả dấu) và $m$ không xuất hiện nên $v_0$ độc lập với $q$ và $m$. Chọn D."
        },
        {
          "id": "ch5_p1_1_q10",
          "num": 10,
          "source": "Bảng công thức 1.1 – Công thức 10",
          "level": "M2",
          "passageId": null,
          "question": "Trong công thức hiệu ứng Hall $U_H = \\dfrac{IB}{n|q|d}$ đối với một bản dẫn hình hộp chữ nhật có bề dày $d$ (dọc theo phương $\\vec{B}$) và bề rộng $w$ (dọc theo phương đo $U_H$), nhận xét nào sau đây đúng?",
          "figure": null,
          "options": [
            "$U_H$ tỉ lệ thuận với bề rộng $w$ và độc lập với bề dày $d$.",
            "Để tăng độ nhạy (tăng $U_H$) của cảm biến Hall, người ta dùng bản càng mỏng ($d$ nhỏ) và vật liệu có mật độ hạt tải $n$ thấp (như bán dẫn).",
            "Cường độ điện trường Hall $E_H = U_H/d$ không phụ thuộc vào vận tốc trôi $v_d$.",
            "Khi giữ nguyên $I, B$ và tăng gấp đôi bề rộng $w$, hiệu điện thế Hall $U_H$ tăng gấp đôi."
          ],
          "answer": 1,
          "explanation": "Vì $U_H = E_H w = v_d B w = \\dfrac{I}{n|q|wd} B w = \\dfrac{IB}{n|q|d}$, đại lượng $w$ đã triệt tiêu! Do đó $U_H$ tỉ lệ nghịch với bề dày $d$ (dọc $\\vec{B}$) và mật độ hạt tải $n$. Để $U_H$ lớn dễ đo (tăng độ nhạy cảm biến Hall), phải chế tạo bản rất mỏng ($d$ nhỏ) bằng bán dẫn ($n$ nhỏ hơn kim loại nhiều bậc độ lớn). Chọn B."
        }
      ]
    },
    "sec1_2": {
      "id": "p1_2",
      "title": "1.2. Trọng tâm Lý thuyết Tự luận chuẩn Ngân hàng Câu hỏi PH1120 (ĐHBK Hà Nội)",
      "intro": "Trong cấu trúc đề thi Cuối kỳ PH1120, ý lý thuyết a) (1,0 điểm) phần Từ học thường kiểm tra trực tiếp định luật Ampère, tương tác hai dòng song song, thiết lập công thức công lực từ $A = I\\Delta\\Phi_B$, chuyển động hạt mang điện theo lực Lorentz hoặc bản chất hiệu ứng Hall. Sinh viên cần nắm chắc các phép chứng minh chuẩn mực dưới đây.",
      "topics": [
        {
          "label": "Chủ điểm A",
          "title": "Lực Ampère, tương tác hai dòng song song & Mômen ngẫu lực từ",
          "points": [
            {
              "heading": "1. Định luật Ampère",
              "content": "Một phần tử dòng điện $I\\,\\mathrm{d}\\vec{\\ell}$ đặt trong từ trường $\\vec{B}$ chịu tác dụng lực từ: $$\\mathrm{d}\\vec{F} = I\\,\\mathrm{d}\\vec{\\ell} \\times \\vec{B}, \\qquad \\mathrm{d}F = I\\,\\mathrm{d}\\ell\\,B\\sin(\\mathrm{d}\\vec{\\ell}, \\vec{B}).$$ Với đoạn dây cong $AB$ bất kỳ nằm trong từ trường đều $\\vec{B}$, lực từ tổng hợp bằng lực tác dụng lên đoạn dây thẳng nối hai đầu mút $A$ và $B$: $$\\vec{F}_{AB} = \\int_A^B I\\,\\mathrm{d}\\vec{\\ell} \\times \\vec{B} = I\\left(\\int_A^B \\mathrm{d}\\vec{\\ell}\\right) \\times \\vec{B} = I\\,\\vec{\\ell}_{AB} \\times \\vec{B}.$$"
            },
            {
              "heading": "2. Tương tác hai dòng điện thẳng dài song song",
              "content": "Hai dây thẳng dài đặt trong chân không cách nhau $d$, mang dòng $I_1, I_2$. Dòng $I_1$ tạo tại dây 2 cảm ứng từ $B_1 = \\dfrac{\\mu_0 I_1}{2\\pi d}$ vuông góc dây 2, nên lực từ tác dụng lên đoạn chiều dài $\\ell$ của dây 2 có độ lớn: $$F_{12} = I_2 \\ell B_1 = \\frac{\\mu_0 I_1 I_2}{2\\pi d}\\ell \\implies \\frac{F}{\\ell} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}.$$ Hai dòng cùng chiều hút nhau, ngược chiều đẩy nhau. Hệ quả: nếu $I_1 = I_2 = 1\\text{ A}$ và $d = 1\\text{ m}$ trong chân không thì $F/\\ell = 2 \\cdot 10^{-7}\\text{ N/m}$ (cơ sở định nghĩa cổ điển của đơn vị Ampe)."
            },
            {
              "heading": "3. Mômen ngẫu lực từ tác dụng lên khung dây",
              "content": "Xét khung dây chữ nhật cạnh $a, b$ mang dòng $I$, diện tích $S = ab$, đặt trong $\\vec{B}$ đều với pháp tuyến dương $\\vec{n}$ hợp với $\\vec{B}$ góc $\\theta$. Hai cạnh đối diện song song trục quay tạo ngẫu lực có cánh tay đòn $b\\sin\\theta$, gây ra mômen quay: $$M = (IaB)\\cdot(b\\sin\\theta) = ISB\\sin\\theta \\implies \\vec{M} = \\vec{p}_m \\times \\vec{B} \\quad (\\vec{p}_m = NIS\\,\\vec{n}).$$"
            }
          ],
          "figure": null
        },
        {
          "label": "Chủ điểm B",
          "title": "Thiết lập Công của lực từ ($A = I\\Delta\\Phi_B$) & Thế năng khung dây",
          "points": [
            {
              "heading": "1. Thiết lập biểu thức công lực từ",
              "content": "Xét đoạn dây thẳng $MN$ chiều dài $\\ell$ mang dòng không đổi $I$, chuyển động tịnh tiến một đoạn vi phân $\\mathrm{d}\\vec{r}$ trong từ trường $\\vec{B}$ bất kỳ. Công nguyên tố của lực từ $\\vec{F} = I\\,\\vec{\\ell} \\times \\vec{B}$ là: $$\\mathrm{d}A = \\vec{F} \\cdot \\mathrm{d}\\vec{r} = I(\\vec{\\ell} \\times \\vec{B}) \\cdot \\mathrm{d}\\vec{r} = I\\,\\vec{B} \\cdot (\\mathrm{d}\\vec{r} \\times \\vec{\\ell}).$$ Theo quy tắc vặn nút chai thuận với chiều dòng điện khép kín qua $MN$, vectơ diện tích quét $\\mathrm{d}\\vec{S} = \\mathrm{d}\\vec{r} \\times \\vec{\\ell}$ hướng theo pháp tuyến dương $\\vec{n}$, nên $\\vec{B} \\cdot (\\mathrm{d}\\vec{r} \\times \\vec{\\ell}) = \\vec{B} \\cdot \\mathrm{d}\\vec{S} = \\mathrm{d}\\Phi_B$ (độ tăng từ thông qua mạch). Chia nhỏ mạch kín bất kỳ thành các phần tử $\\mathrm{d}\\vec{\\ell}$ và lấy tích phân từ trạng thái (1) sang (2) khi $I = \\text{const}$: $$A_t = \\int_{(1)}^{(2)} I\\,\\mathrm{d}\\Phi_B = I(\\Phi_{B2} - \\Phi_{B1}) = I\\Delta\\Phi_B.$$"
            },
            {
              "heading": "2. Ý nghĩa dấu & Thế năng khung dây",
              "content": "Nếu lực từ tự làm mạch dịch chuyển/quay ($A_t > 0$) thì từ thông $\\Phi_B$ gửi qua mạch tăng lên ($\\Phi_{B2} > \\Phi_{B1}$). Với khung dây cứng diện tích $S$ trong từ trường đều $\\vec{B}$, từ $\\mathrm{d}A_t = -\\mathrm{d}U_m = -p_m B\\sin\\theta\\,\\mathrm{d}\\theta$, chọn mốc $U_m(\\pi/2) = 0$ thu được thế năng: $$U_m(\\theta) = -p_m B\\cos\\theta = -\\vec{p}_m \\cdot \\vec{B} = -I\\Phi_B.$$ Do đó $A_t = U_{m1} - U_{m2} = I(\\Phi_{B2} - \\Phi_{B1})$: khung có xu hướng quay về vị trí cân bằng bền $\\theta = 0$ ($\\vec{p}_m \\uparrow\\uparrow \\vec{B}$, $\\Phi_B$ cực đại dương)."
            }
          ],
          "figure": null
        },
        {
          "label": "Chủ điểm C",
          "title": "Lực Lorentz, chuyển động hạt trong $\\vec{E} + \\vec{B}$ & Hiệu ứng Hall",
          "points": [
            {
              "heading": "Chuyển động hạt mang điện trong từ trường đều & Hiệu ứng Hall (Hình 1.2)",
              "content": "Lực Lorentz tác dụng lên điện tích điểm $q$ chuyển động với vận tốc $\\vec{v}$ trong điện–từ trường kết hợp là $\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$. Khi chỉ có từ trường đều $\\vec{B}$: tách $\\vec{v} = \\vec{v}_{\\parallel} + \\vec{v}_{\\perp}$, thành phần $\\vec{v}_{\\parallel}$ không chịu lực từ nên chuyển động thẳng đều, còn $\\vec{v}_{\\perp}$ đóng vai trò chuyển động tròn đều dưới tác dụng lực hướng tâm $F_L = |q|v_{\\perp}B = \\dfrac{mv_{\\perp}^2}{R}$, tạo quỹ đạo xoắn ốc đều bán kính $R = \\dfrac{mv_{\\perp}}{|q|B}$, chu kỳ $T = \\dfrac{2\\pi m}{|q|B}$ và bước xoắn $h = v_{\\parallel}T$. Hình 1.2 minh họa (a) Quỹ đạo xoắn ốc trong $\\vec{B}$ đều và (b) Hiệu ứng Hall xác định dấu và mật độ hạt tải."
            }
          ],
          "figure": "assets/figs/ch5_p03_f01.png"
        }
      ],
      "summaryTable": {
        "caption": "Bảng tổng hợp 3 mô hình ứng dụng trường kết hợp $\\vec{E} + \\vec{B}$",
        "headers": [
          "Thiết bị / Hiện tượng",
          "Điều kiện $\\vec{E}, \\vec{B}$ & Cân bằng",
          "Công thức đặc trưng & Ý nghĩa thực nghiệm"
        ],
        "rows": [
          [
            "1. Bộ lọc vận tốc Wien",
            "$\\vec{E} \\perp \\vec{B} \\perp \\vec{v}$; $qE = qv_0 B$",
            "Lọc duy nhất các hạt có tốc độ $v_0 = \\dfrac{E}{B}$ (độc lập với $q, m$)."
          ],
          [
            "2. Máy gia tốc Cyclotron",
            "$\\vec{B} \\perp$ mặt hai hộp chữ D; $f_{\\text{AC}} = f_c$",
            "Cộng hưởng giúp hạt tăng năng lượng mỗi lần qua khe; $K_{\\max} = \\dfrac{q^2 B^2 R_{\\max}^2}{2m}$."
          ],
          [
            "3. Hiệu ứng Hall",
            "$\\vec{j} \\perp \\vec{B}$; $|q|E_H = |q|v_d B$",
            "Đo $U_H = \\dfrac{IB}{n|q|d}$ tìm mật độ hạt tải $n$, phân biệt bán dẫn loại p ($+e$) hay n ($-e$)."
          ]
        ]
      },
      "questions": [
        {
          "id": "ch5_p1_2_q1",
          "num": 1,
          "source": "Chủ điểm A – Định nghĩa đơn vị Ampe",
          "level": "M1",
          "passageId": null,
          "question": "Theo định nghĩa cổ điển của đơn vị cường độ dòng điện Ampe ($\\text{A}$) dựa trên lực tương tác giữa hai dòng điện thẳng dài song song đặt trong chân không cách nhau $1\\text{ m}$ mang cùng cường độ $I_1 = I_2 = 1\\text{ A}$, lực từ trên mỗi mét chiều dài giữa hai dây bằng bao nhiêu?",
          "figure": null,
          "options": [
            "$4\\pi \\cdot 10^{-7}\\text{ N/m}$.",
            "$2 \\cdot 10^{-7}\\text{ N/m}$.",
            "$10^{-7}\\text{ N/m}$.",
            "$2\\pi \\cdot 10^{-7}\\text{ N/m}$."
          ],
          "answer": 1,
          "explanation": "Thay $I_1 = I_2 = 1\\text{ A}$, $d = 1\\text{ m}$ và $\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ H/m}$ vào $\\dfrac{F}{\\ell} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$ thu được $\\dfrac{F}{\\ell} = \\dfrac{4\\pi \\cdot 10^{-7} \\cdot 1 \\cdot 1}{2\\pi \\cdot 1} = 2 \\cdot 10^{-7}\\text{ N/m}$. Chọn B."
        },
        {
          "id": "ch5_p1_2_q2",
          "num": 2,
          "source": "Chủ điểm B – Chứng minh công lực từ",
          "level": "M2",
          "passageId": null,
          "question": "Trong phép chứng minh công nguyên tố của lực từ tác dụng lên đoạn dây thẳng $MN$ mang dòng $I$ dịch chuyển đoạn $\\mathrm{d}\\vec{r}$ trong từ trường $\\vec{B}$, đẳng thức tích hỗn tạp nào sau đây dẫn trực tiếp tới $\\mathrm{d}A = I\\,\\mathrm{d}\\Phi_B$?",
          "figure": null,
          "options": [
            "$\\mathrm{d}A = I(\\vec{\\ell} \\times \\vec{B}) \\cdot \\mathrm{d}\\vec{r} = I\\,\\vec{B} \\cdot (\\mathrm{d}\\vec{r} \\times \\vec{\\ell}) = I\\,\\vec{B} \\cdot \\mathrm{d}\\vec{S} = I\\,\\mathrm{d}\\Phi_B$.",
            "$\\mathrm{d}A = I(\\vec{\\ell} \\cdot \\vec{B}) \\times \\mathrm{d}\\vec{r} = I\\,\\mathrm{d}\\Phi_B$.",
            "$\\mathrm{d}A = I(\\vec{B} \\times \\vec{\\ell}) \\cdot \\mathrm{d}\\vec{r} = I\\,\\vec{\\ell} \\cdot (\\vec{B} \\times \\mathrm{d}\\vec{r}) = I\\,\\mathrm{d}\\Phi_B$.",
            "$\\mathrm{d}A = I(\\mathrm{d}\\vec{r} \\cdot \\vec{\\ell}) B = I\\,\\mathrm{d}\\Phi_B$."
          ],
          "answer": 0,
          "explanation": "Sử dụng tính chất hoán vị vòng quanh của tích hỗn tạp: $(\\vec{\\ell} \\times \\vec{B})\\cdot \\mathrm{d}\\vec{r} = \\vec{B}\\cdot(\\mathrm{d}\\vec{r} \\times \\vec{\\ell})$. Với quy tắc vặn nút chai thuận chiều $I$, $\\mathrm{d}\\vec{S} = \\mathrm{d}\\vec{r} \\times \\vec{\\ell}$ hướng theo pháp tuyến dương $\\vec{n}$, suy ra $\\vec{B}\\cdot\\mathrm{d}\\vec{S} = \\mathrm{d}\\Phi_B \\Rightarrow \\mathrm{d}A = I\\,\\mathrm{d}\\Phi_B$. Chọn A."
        },
        {
          "id": "ch5_p1_2_q3",
          "num": 3,
          "source": "Chủ điểm B – Ý nghĩa dấu công lực từ & Thế năng",
          "level": "M2",
          "passageId": null,
          "question": "Một khung dây cứng có mômen từ $p_m = 0,50\\text{ A}\\cdot\\text{m}^2$ đặt trong từ trường đều $B = 0,40\\text{ T}$. Khi thả tự do từ vị trí $\\vec{p}_m \\perp \\vec{B}$ ($\\theta_1 = 90^\\circ$), khung tự quay về vị trí cân bằng bền ($\\theta_2 = 0^\\circ$). Trong quá trình này, từ thông $\\Phi_B$ gửi qua khung biến đổi thế nào và công lực từ $A_t$ bằng bao nhiêu?",
          "figure": null,
          "options": [
            "Từ thông $\\Phi_B$ giảm về $0$; $A_t = -0,20\\text{ J}$.",
            "Từ thông $\\Phi_B$ tăng lên cực đại dương; $A_t = +0,40\\text{ J}$.",
            "Từ thông $\\Phi_B$ tăng lên cực đại dương; $A_t = +0,20\\text{ J}$.",
            "Từ thông $\\Phi_B$ không đổi; $A_t = 0$."
          ],
          "answer": 2,
          "explanation": "Khi lực từ tự làm khung quay về vị trí cân bằng bền $\\theta_2 = 0^\\circ$ ($\\vec{p}_m \\uparrow\\uparrow \\vec{B}$), từ thông $\\Phi_B$ tăng từ $0$ lên cực đại dương. Công của lực từ: $A_t = U_{m1} - U_{m2} = (-p_m B\\cos 90^\\circ) - (-p_m B\\cos 0^\\circ) = +p_m B = 0,50 \\cdot 0,40 = +0,20\\text{ J}$. Chọn C."
        },
        {
          "id": "ch5_p1_2_q4",
          "num": 4,
          "source": "Chủ điểm C – Quỹ đạo xoắn ốc",
          "level": "M2",
          "passageId": null,
          "question": "Trong chuyển động xoắn ốc đều của một hạt mang điện trong từ trường đều $\\vec{B}$ (Hình 1.2a), phát biểu nào sau đây mô tả đúng hai chuyển động thành phần?",
          "figure": "assets/figs/ch5_p03_f01.png",
          "options": [
            "Thành phần dọc theo $\\vec{B}$ là chuyển động thẳng nhanh dần đều; thành phần vuông góc $\\vec{B}$ là chuyển động tròn đều.",
            "Cả hai thành phần đều chịu lực Lorentz nên tốc độ $v_{\\parallel}$ và $v_{\\perp}$ cùng biến thiên điều hòa.",
            "Bước xoắn $h$ giảm dần theo thời gian vì lực Lorentz cản trở chuyển động dọc $\\vec{B}$.",
            "Thành phần dọc theo $\\vec{B}$ là chuyển động thẳng đều với tốc độ $v_{\\parallel}$; thành phần trong mặt phẳng vuông góc $\\vec{B}$ là chuyển động tròn đều bán kính $R = \\dfrac{m v_{\\perp}}{|q|B}$."
          ],
          "answer": 3,
          "explanation": "Tách $\\vec{v} = \\vec{v}_{\\parallel} + \\vec{v}_{\\perp}$: vì $\\vec{v}_{\\parallel} \\times \\vec{B} = \\vec{0}$ nên thành phần dọc $\\vec{B}$ không chịu lực từ và chuyển động thẳng đều ($v_{\\parallel} = \\text{const}$); thành phần vuông góc chịu lực hướng tâm $F_L = |q|v_{\\perp}B = mv_{\\perp}^2/R$ tạo chuyển động tròn đều. Tổng hợp lại là đường xoắn ốc đều có bước $h = v_{\\parallel}T = \\text{const}$. Chọn D."
        },
        {
          "id": "ch5_p1_2_q5",
          "num": 5,
          "source": "Chủ điểm C – Hiệu ứng Hall (Hình 1.2b)",
          "level": "M2",
          "passageId": null,
          "question": "Quan sát Hình 1.2b minh họa hiệu ứng Hall trong bản kim loại có hạt tải là electron ($-e$), dòng điện $I$ chạy sang phải và từ trường $\\vec{B}$ hướng ra ngoài ($\\odot$). Ở trạng thái dừng, điện trường Hall $\\vec{E}_H$ và lực điện $\\vec{F}_e$ tác dụng lên electron có chiều như thế nào?",
          "figure": "assets/figs/ch5_p03_f01.png",
          "options": [
            "$\\vec{E}_H$ hướng xuống dưới (từ mép trên $+$ xuống mép dưới $-$), còn lực điện $\\vec{F}_e = (-e)\\vec{E}_H$ hướng lên trên cân bằng với $\\vec{F}_L$.",
            "$\\vec{E}_H$ hướng lên trên, $\\vec{F}_e$ hướng xuống dưới cùng chiều $\\vec{F}_L$.",
            "$\\vec{E}_H$ hướng dọc theo chiều dòng điện $I$, còn $\\vec{F}_e = \\vec{0}$.",
            "$\\vec{E}_H$ hướng xuống dưới và $\\vec{F}_e$ cũng hướng xuống dưới."
          ],
          "answer": 0,
          "explanation": "Electron trôi sang trái ($\\vec{v}_d$ ngược chiều $I$), gặp $\\vec{B}$ hướng ra ($\\odot$) nên $\\vec{F}_L = (-e)(\\vec{v}_d \\times \\vec{B})$ hướng xuống dưới, tích tụ electron ở mép dưới ($-$) và để lại mép trên ($+$). Điện trường Hall $\\vec{E}_H$ hướng từ bản dương xuống bản âm (xuống dưới), do đó lực điện lên electron $\\vec{F}_e = (-e)\\vec{E}_H$ hướng lên trên, cân bằng với $\\vec{F}_L$ ở trạng thái dừng. Chọn A."
        },
        {
          "id": "ch5_p1_2_q6",
          "num": 6,
          "source": "Bảng tổng hợp 1.2 – Máy gia tốc Cyclotron",
          "level": "M2",
          "passageId": null,
          "question": "Trong máy gia tốc Cyclotron hoạt động ở chế độ phi tương đối tính, điều kiện cộng hưởng giữa tần số nguồn xoay chiều $f_{\\text{AC}}$ và tần số cyclotron $f_c$ là gì, và năng lượng hạt tăng lên chủ yếu ở đâu?",
          "figure": null,
          "options": [
            "$f_{\\text{AC}} = 2f_c$; năng lượng hạt tăng đều nhờ lực từ bên trong hai hộp chữ D.",
            "$f_{\\text{AC}} = f_c = \\dfrac{|q|B}{2\\pi m}$; năng lượng hạt chỉ tăng nhờ điện trường mỗi khi đi qua khe hẹp giữa hai hộp chữ D.",
            "$f_{\\text{AC}}$ phải tăng dần theo bán kính $R$; năng lượng hạt tăng nhờ cả điện trường và từ trường.",
            "$f_{\\text{AC}} = \\dfrac{|q|B}{\\pi m}$; động năng cực đại $K_{\\max}$ tỉ lệ thuận với hiệu điện thế $U_0$."
          ],
          "answer": 1,
          "explanation": "Mỗi nửa vòng tròn bên trong hộp chữ D mất thời gian $T/2$ không đổi, nên nguồn xoay chiều phải đảo dấu đúng với tần số cộng hưởng $f_{\\text{AC}} = f_c = \\dfrac{|q|B}{2\\pi m}$. Bên trong hộp chữ D chỉ có từ trường thuần túy (chỉ uốn cong quỹ đạo, không sinh công); hạt chỉ được gia tốc tăng động năng nhờ điện trường ở khe giữa hai hộp chữ D! Động năng cực đại $K_{\\max} = \\dfrac{q^2 B^2 R_{\\max}^2}{2m}$ không phụ thuộc vào $U_0$. Chọn B."
        },
        {
          "id": "ch5_p1_2_q7",
          "num": 7,
          "source": "Chủ điểm A – Mômen ngẫu lực từ",
          "level": "M2",
          "passageId": null,
          "question": "Một khung dây dẫn hình chữ nhật cạnh $a, b$ gồm $N$ vòng mang dòng điện $I$, đặt trong từ trường đều $\\vec{B}$ sao cho pháp tuyến dương $\\vec{n}$ hợp với $\\vec{B}$ góc $\\theta$. Khi thiết lập công thức mômen ngẫu lực từ, cánh tay đòn của cặp lực tác dụng lên hai cạnh dài $a$ song song với trục quay bằng",
          "figure": null,
          "options": [
            "$b\\cos\\theta$.",
            "$a\\sin\\theta$.",
            "$b\\sin\\theta$, dẫn tới $M = N(IaB)(b\\sin\\theta) = NIBS\\sin\\theta$.",
            "$b$, không phụ thuộc vào góc $\\theta$."
          ],
          "answer": 2,
          "explanation": "Hai cạnh dài $a$ vuông góc với $\\vec{B}$ chịu cặp lực ngược chiều có độ lớn mỗi lực $F = NIaB$. Khoảng cách vuông góc giữa hai giá lực (cánh tay đòn ngẫu lực) là $d_{\\perp} = b\\sin\\theta$ với $\\theta = (\\vec{n}, \\vec{B})$. Do đó $M = F \\cdot b\\sin\\theta = NI(ab)B\\sin\\theta = NIBS\\sin\\theta$. Chọn C."
        }
      ]
    },
    "sec1_3": {
      "id": "p1_3",
      "title": "1.3. Cảnh báo 6 bẫy tư duy kinh điển từ đề thi & giáo trình quốc tế",
      "traps": [
        {
          "num": 1,
          "title": "Bẫy công của lực Lorentz",
          "source": "Halliday Ch. 28 §28-1 & Q1",
          "detail": "Lực từ $\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$ luôn vuông góc với vectơ dịch chuyển $\\mathrm{d}\\vec{r} = \\vec{v}\\,\\mathrm{d}t$, nên không bao giờ sinh công ($A_{F_L} = 0$). Nếu hạt tăng tốc độ khi đi qua vùng có cả điện trường và từ trường thì 100% sự biến thiên động năng $\\Delta K$ là do điện trường sinh công!"
        },
        {
          "num": 2,
          "title": "Bẫy chu kỳ Cyclotron & Vận tốc",
          "source": "Halliday Ch. 28 §28-5",
          "detail": "Ở chế độ phi tương đối tính, chu kỳ quay $T = \\dfrac{2\\pi m}{|q|B}$ hoàn toàn độc lập với tốc độ $v$ và bán kính $R$: hạt chạy nhanh hơn sẽ vạch vòng tròn lớn hơn đúng tỷ lệ thuận sao cho thời gian hoàn thành một vòng không đổi!"
        },
        {
          "num": 3,
          "title": "Bẫy dây cong trong từ trường đều",
          "source": "Halliday Ch. 28 §28-6 & P42",
          "detail": "Lực từ lên một đoạn dây cong nối $A$ và $B$ trong từ trường đều bằng $I\\,\\vec{\\ell}_{AB} \\times \\vec{B}$ (tính theo độ dời thẳng $\\ell_{AB}$, không tính theo độ dài cung dây!). Tuy nhiên nếu từ trường không đều (như cạnh dây thẳng dài) thì tuyệt đối không dùng được phép thay thế này!"
        },
        {
          "num": 4,
          "title": "Bẫy dấu hạt tải trong lực Lorentz & Hiệu ứng Hall",
          "source": "Halliday Ch. 28 §28-1 & §28-3",
          "detail": "Với hạt mang điện âm như electron ($q = -e < 0$), chiều $\\vec{F}_L$ ngược chiều với $(\\vec{v} \\times \\vec{B})$. Đặc biệt trong hiệu ứng Hall, với cùng chiều dòng điện $I$, các hạt tải dương và âm bị đẩy về cùng một mép bản, do đó hiệu điện thế $U_H$ giữa hai mép sẽ đảo dấu khi đổi từ hạt tải dương sang hạt tải âm!"
        },
        {
          "num": 5,
          "title": "Bẫy góc của mômen từ & cân bằng khung dây",
          "source": "Halliday §28-7–§28-8 & Giancoli §20-9",
          "detail": "Trong công thức $M = NIBS\\sin\\theta$ và $U_m = -NIBS\\cos\\theta$, góc $\\theta$ là góc giữa pháp tuyến $\\vec{n}$ ($\\vec{p}_m$) với $\\vec{B}$, không phải góc $\\beta$ giữa mặt phẳng khung với $\\vec{B}$ ($\\theta = 90^\\circ - \\beta$)! Ngoài ra, $\\theta = 180^\\circ$ có $M = 0$ nhưng là cân bằng không bền ($U_m$ cực đại)."
        },
        {
          "num": 6,
          "title": "Bẫy dấu công của lực từ $A_t = I\\Delta\\Phi_B$",
          "source": "Đề cương PH1120 & Irodov Ch. 3.5",
          "detail": "Pháp tuyến $\\vec{n}$ khi tính $\\Phi_B$ bắt buộc chọn theo quy tắc nắm tay phải thuận với chiều dòng điện $I$. Khi kéo khung dây mang dòng $I$ tách ra xa một dòng điện hút nó, từ thông dương $\\Phi_B$ giảm nên $A_{\\text{từ}} = I(\\Phi_2 - \\Phi_1) < 0$, còn công ngoại lực kéo ra có dấu ngược lại $A_{\\text{ngoại}} = -A_{\\text{từ}} > 0$."
        }
      ],
      "questions": [
        {
          "id": "ch5_p1_3_q1",
          "num": 1,
          "source": "Bẫy #1 – Halliday Ch. 28 §28-1 & Q1",
          "level": "M2",
          "passageId": null,
          "question": "Một proton chuyển động đi qua một vùng không gian chứa đồng thời điện trường tĩnh $\\vec{E}$ và từ trường tĩnh $\\vec{B}$. Khi ra khỏi vùng đó, động năng của proton tăng thêm $\\Delta K = 4,0\\text{ keV}$. Công do lực từ Lorentz thực hiện và công do lực điện thực hiện trong quá trình này lần lượt bằng",
          "figure": null,
          "options": [
            "$A_{\\text{từ}} = 2,0\\text{ keV}$ và $A_{\\text{điện}} = 2,0\\text{ keV}$.",
            "$A_{\\text{từ}} = 4,0\\text{ keV}$ và $A_{\\text{điện}} = 0$.",
            "$A_{\\text{từ}} = 0$ và $A_{\\text{điện}} = 4,0\\text{ keV}$.",
            "Không xác định được tỉ phần công nếu chưa biết góc giữa $\\vec{E}$ và $\\vec{B}$."
          ],
          "answer": 2,
          "explanation": "Tránh bẫy #1: Lực từ Lorentz $\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$ luôn vuông góc với $\\mathrm{d}\\vec{r} = \\vec{v}\\,\\mathrm{d}t$, do đó $A_{\\text{từ}} \\equiv 0$ trong mọi trường hợp. Toàn bộ 100% độ biến thiên động năng $\\Delta K = 4,0\\text{ keV}$ là do lực điện sinh công ($A_{\\text{điện}} = 4,0\\text{ keV}$). Chọn C."
        },
        {
          "id": "ch5_p1_3_q2",
          "num": 2,
          "source": "Bẫy #2 – Halliday Ch. 28 §28-5",
          "level": "M2",
          "passageId": null,
          "question": "Hai proton bay vuông góc vào cùng một từ trường đều $\\vec{B}$ (phi tương đối tính) với tốc độ $v_2 = 3v_1$. Tỉ số bán kính quỹ đạo $R_2/R_1$ và tỉ số chu kỳ quay $T_2/T_1$ lần lượt bằng",
          "figure": null,
          "options": [
            "$R_2/R_1 = 3$ và $T_2/T_1 = 1$.",
            "$R_2/R_1 = 3$ và $T_2/T_1 = 1/3$.",
            "$R_2/R_1 = 9$ và $T_2/T_1 = 3$.",
            "$R_2/R_1 = 3$ và $T_2/T_1 = 3$."
          ],
          "answer": 0,
          "explanation": "Tránh bẫy #2: Bán kính $R = \\dfrac{mv}{|q|B} \\propto v$ nên $R_2/R_1 = 3$. Tuy nhiên chu kỳ quay $T = \\dfrac{2\\pi m}{|q|B}$ hoàn toàn độc lập với $v$ và $R$ (vòng tròn lớn gấp 3 nhưng chạy nhanh gấp 3 nên thời gian đi hết một vòng không đổi), suy ra $T_2/T_1 = 1$. Chọn A."
        },
        {
          "id": "ch5_p1_3_q3",
          "num": 3,
          "source": "Bẫy #3 – Halliday Ch. 28 §28-6 & P42",
          "level": "M2",
          "passageId": null,
          "question": "Một sợi dây dẫn cứng uốn thành nửa đường tròn bán kính $R = 20,0\\text{ cm}$ mang dòng $I = 5,0\\text{ A}$, đặt trong mặt phẳng vuông góc với từ trường đều $B = 0,30\\text{ T}$. Một sinh viên tính lực từ theo độ dài cung $F = I(\\pi R)B \\approx 0,942\\text{ N}$. Kết quả đúng phải bằng bao nhiêu và vì sao?",
          "figure": null,
          "options": [
            "$0,942\\text{ N}$ là đúng vì mọi phần tử dòng trên cung đều vuông góc với $\\vec{B}$.",
            "$0,60\\text{ N}$, vì trong từ trường đều lực tổng hợp tính theo vectơ độ dời thẳng nối hai đầu mút $\\ell_{AB} = 2R = 0,40\\text{ m}$ ($F = I\\cdot 2R \\cdot B$).",
            "$0,30\\text{ N}$, vì chỉ tính theo bán kính $R = 0,20\\text{ m}$.",
            "$0\\text{ N}$, vì nửa đường tròn có tính đối xứng nên các lực triệt tiêu."
          ],
          "answer": 1,
          "explanation": "Tránh bẫy #3: Các lực nguyên tố $\\mathrm{d}\\vec{F}$ trên cung nửa đường tròn có phương hướng tâm khác nhau nên không được cộng đại số độ dài cung $\\pi R$! Trong từ trường đều, ta thay cung cong bằng vectơ dây thẳng $\\vec{\\ell}_{AB}$ dài $2R = 0,40\\text{ m}$: $F = I(2R)B = 5,0 \\cdot 0,40 \\cdot 0,30 = 0,60\\text{ N}$. (Chú ý: chỉ áp dụng phép thay thế này khi $\\vec{B}$ đều!) Chọn B."
        },
        {
          "id": "ch5_p1_3_q4",
          "num": 4,
          "source": "Bẫy #4 – Halliday Ch. 28 §28-1 & §28-3",
          "level": "M2",
          "passageId": null,
          "question": "Hai bản mỏng giống hệt nhau về kích thước — bản (1) bằng bán dẫn loại p (hạt tải $+e$) và bản (2) bằng bán dẫn loại n (hạt tải $-e$) — cùng mang dòng điện $I$ theo chiều $+Ox$ và cùng đặt trong từ trường đều $\\vec{B}$ theo chiều $+Oz$. Nhận định nào sau đây đúng về hướng dịch chuyển lệch của hạt tải và dấu hiệu điện thế Hall $V_{+y} - V_{-y}$?",
          "figure": null,
          "options": [
            "Hạt tải ở bản (1) bị đẩy về mép $-Oy$, còn hạt tải ở bản (2) bị đẩy về mép $+Oy$, nên hai bản có cùng dấu $V_{+y} - V_{-y}$.",
            "Hạt tải ở cả hai bản đều bị đẩy về mép $+Oy$, nên cả hai đều có $V_{+y} > V_{-y}$.",
            "Chỉ hạt tải dương mới chịu lực Lorentz, còn electron không tạo ra hiệu ứng Hall.",
            "Hạt tải ở cả hai bản đều bị đẩy về cùng một mép ($-Oy$), do đó $V_{+y} - V_{-y}$ ở bản (1) âm còn ở bản (2) dương (ngược dấu nhau)."
          ],
          "answer": 3,
          "explanation": "Tránh bẫy #4: Với bản (1) (lỗ trống $+e$): $\\vec{v}_d$ theo $+Ox \\Rightarrow \\vec{F}_L = (+e)(+v_d\\vec{i} \\times B\\vec{k}) = -ev_d B\\vec{j}$ (đẩy về mép $-Oy$, làm $V_{-y} > V_{+y}$ nên $V_{+y} - V_{-y} < 0$). Với bản (2) (electron $-e$): $\\vec{v}_d$ theo $-Ox \\Rightarrow \\vec{F}_L = (-e)(-v_d\\vec{i} \\times B\\vec{k}) = -ev_d B\\vec{j}$ (cũng đẩy về mép $-Oy$, nhưng vì mang điện âm nên làm $V_{-y} < V_{+y}$, suy ra $V_{+y} - V_{-y} > 0$). Nhờ sự đảo dấu này mà hiệu ứng Hall xác định được dấu hạt tải! Chọn D."
        },
        {
          "id": "ch5_p1_3_q5",
          "num": 5,
          "source": "Bẫy #5 – Halliday §28-7–§28-8 & Giancoli §20-9",
          "level": "M2",
          "passageId": null,
          "question": "Một khung dây gồm $N = 10$ vòng, diện tích $S = 0,05\\text{ m}^2$, mang dòng $I = 2,0\\text{ A}$ đặt trong từ trường đều $B = 0,40\\text{ T}$ sao cho mặt phẳng khung hợp với $\\vec{B}$ một góc $\\beta = 30^\\circ$. Độ lớn mômen ngẫu lực từ tác dụng lên khung bằng",
          "figure": null,
          "options": [
            "$0,346\\text{ N}\\cdot\\text{m}$ (tính theo $\\sin 60^\\circ = \\cos 30^\\circ$).",
            "$0,20\\text{ N}\\cdot\\text{m}$ (tính theo $\\sin 30^\\circ$).",
            "$0,40\\text{ N}\\cdot\\text{m}$.",
            "$0\\text{ N}\\cdot\\text{m}$."
          ],
          "answer": 0,
          "explanation": "Tránh bẫy #5: Góc $\\theta$ trong công thức $M = NIBS\\sin\\theta$ là góc giữa pháp tuyến $\\vec{n}$ (tức $\\vec{p}_m$) với $\\vec{B}$, không phải góc $\\beta$ của mặt phẳng khung! Ta có $\\theta = 90^\\circ - \\beta = 60^\\circ \\Rightarrow M = NIBS\\sin 60^\\circ = NIBS\\cos 30^\\circ = 10 \\cdot 2,0 \\cdot 0,40 \\cdot 0,05 \\cdot \\dfrac{\\sqrt{3}}{2} \\approx 0,346\\text{ N}\\cdot\\text{m}$. Chọn A."
        },
        {
          "id": "ch5_p1_3_q6",
          "num": 6,
          "source": "Bẫy #6 – Đề cương PH1120 & Irodov Ch. 3.5",
          "level": "M2",
          "passageId": null,
          "question": "Một khung dây kín mang dòng không đổi $I$ đang bị một dây dẫn thẳng dài mang dòng $I_1$ hút về phía nó (từ thông dương qua khung là $\\Phi_1 > 0$). Khi dùng ngoại lực kéo tịnh tiến chậm khung dây ra xa dây thẳng dài sao cho từ thông giảm còn $\\Phi_2$ ($0 < \\Phi_2 < \\Phi_1$), dấu của công lực từ $A_{\\text{từ}}$ và công ngoại lực $A_{\\text{ngoại}}$ lần lượt là",
          "figure": null,
          "options": [
            "$A_{\\text{từ}} > 0$ và $A_{\\text{ngoại}} > 0$.",
            "$A_{\\text{từ}} > 0$ và $A_{\\text{ngoại}} < 0$.",
            "$A_{\\text{từ}} < 0$ và $A_{\\text{ngoại}} = -A_{\\text{từ}} > 0$.",
            "$A_{\\text{từ}} < 0$ và $A_{\\text{ngoại}} < 0$."
          ],
          "answer": 2,
          "explanation": "Tránh bẫy #6: Chọn pháp tuyến $\\vec{n}$ thuận chiều $I$ thì từ thông ban đầu $\\Phi_1 > 0$. Khi kéo khung ra xa, $\\Phi_2 < \\Phi_1 \\Rightarrow A_{\\text{từ}} = I(\\Phi_2 - \\Phi_1) < 0$ (phù hợp với thực tế lực từ là lực hút cản trở dịch chuyển kéo ra xa). Để kéo chậm không đổi động năng, ngoại lực phải thực hiện công dương $A_{\\text{ngoại}} = -A_{\\text{từ}} = I(\\Phi_1 - \\Phi_2) > 0$. Chọn C."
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
        "title": "DẠNG 1: Lực Ampère tác dụng lên dây thẳng, dây cong & tương tác hai dòng song song",
        "methods": [
          "Dây dẫn thẳng trong $\\vec{B}$ đều: Lực từ $\\vec{F} = I\\,\\vec{\\ell} \\times \\vec{B}$ có độ lớn $F = BI\\ell\\sin\\theta$, điểm đặt tại trung điểm đoạn dây; phương vuông góc mặt phẳng $(\\vec{\\ell}, \\vec{B})$. Khi cân bằng cơ học trên dây treo hoặc mặt phẳng nghiêng, chiếu phương trình $\\vec{P} + \\vec{T} + \\vec{N} + \\vec{F}_{ms} + \\vec{F}_t = \\vec{0}$ lên hai trục vuông góc.",
          "Dây cong bất kỳ trong $\\vec{B}$ đều: Thay toàn bộ dây cong từ điểm đầu $A$ tới điểm cuối $B$ bằng vectơ độ dời thẳng $\\vec{\\ell}_{AB} = \\overrightarrow{AB}$: $\\vec{F}_{AB} = I\\,\\vec{\\ell}_{AB} \\times \\vec{B}$.",
          "Hệ nhiều dòng thẳng dài song song: Mỗi cặp dây $(i, j)$ cách nhau $d_{ij}$ tác dụng lên mỗi mét dài một lực $f_{ij} = \\dfrac{\\mu_0 I_i I_j}{2\\pi d_{ij}}$ (hút nếu cùng chiều, đẩy nếu ngược chiều), sau đó cộng vectơ $\\vec{f} = \\sum \\vec{f}_{ij}$."
        ],
        "questions": [
          {
            "id": "ch5_p2_d1_q1",
            "num": 1,
            "source": "Ví dụ 1 – Halliday Ch. 28 – P41 mở rộng",
            "level": "M2",
            "passageId": null,
            "question": "[Ví dụ 1] Một thanh dẫn thẳng đồng nhất $MN$ khối lượng $m = 40,0\\text{ g}$, chiều dài $L = 50,0\\text{ cm}$ được treo nằm ngang bởi hai dây mảnh nhẹ cách điện buộc ở hai đầu trong vùng từ trường đều $\\vec{B}$ hướng thẳng đứng lên trên, độ lớn $B = 0,20\\text{ T}$. Nhìn theo mặt cắt từ $N$ về $M$, dòng điện $I$ chạy vuông góc vào trong mặt phẳng trang giấy ($\\otimes$, như hình). Khi $I = 2,00\\text{ A}$, góc lệch $\\theta$ của các dây treo, tổng lực căng $T$ của hai dây treo và cường độ dòng $I'$ cần thiết để dây treo lệch góc $\\theta' = 45^\\circ$ lần lượt là",
            "figure": "assets/figs/ch5_p04_f02.png",
            "options": [
              "$\\theta \\approx 27,0^\\circ$; $T \\approx 0,440\\text{ N}$; $I' \\approx 3,92\\text{ A}$.",
              "$\\theta \\approx 63,0^\\circ$; $T \\approx 0,440\\text{ N}$; $I' \\approx 1,96\\text{ A}$.",
              "$\\theta \\approx 27,0^\\circ$; $T \\approx 0,220\\text{ N}$; $I' \\approx 3,92\\text{ A}$.",
              "$\\theta \\approx 30,0^\\circ$; $T \\approx 0,392\\text{ N}$; $I' \\approx 4,00\\text{ A}$."
            ],
            "answer": 0,
            "explanation": "a) Khi $I = 2,00\\text{ A}$:\n- Theo quy tắc bàn tay trái (hoặc $\\vec{F}_t = I\\,\\vec{L} \\times \\vec{B}$ với $\\vec{L}$ hướng vào $\\otimes$, $\\vec{B}$ hướng lên), lực từ $\\vec{F}_t$ nằm ngang hướng sang phải.\n- Độ lớn lực từ: $F_t = I L B = 2,00 \\cdot 0,50 \\cdot 0,20 = 0,200\\text{ N}$.\n- Trọng lượng thanh: $P = mg = 0,040 \\cdot 9,81 = 0,3924\\text{ N}$.\n- Điều kiện cân bằng $\\vec{P} + \\vec{F}_t + \\vec{T} = \\vec{0}$ chiếu lên phương ngang và thẳng đứng: $T\\sin\\theta = F_t$ và $T\\cos\\theta = P$.\n- Suy ra $\\tan\\theta = \\dfrac{F_t}{P} = \\dfrac{0,200}{0,3924} \\approx 0,5097 \\implies \\theta \\approx 27,0^\\circ$.\n- Tổng lực căng của hai dây treo: $T = \\sqrt{P^2 + F_t^2} = \\sqrt{0,3924^2 + 0,200^2} \\approx 0,440\\text{ N}$ (mỗi dây chịu $T/2 \\approx 0,220\\text{ N}$).\n\nb) Để dây treo lệch góc $\\theta' = 45^\\circ$:\n$$\\tan 45^\\circ = \\frac{I' L B}{mg} = 1 \\implies I' = \\frac{mg}{LB} = \\frac{0,3924}{0,50 \\cdot 0,20} = 3,924\\text{ A} \\approx 3,92\\text{ A}.$$\nChọn A."
          },
          {
            "id": "ch5_p2_d1_q2",
            "num": 2,
            "source": "Ví dụ 2a – Halliday Ch. 28 – §28-6 & P42 mở rộng",
            "level": "M2–M3",
            "passageId": null,
            "question": "[Ví dụ 2 – ý a] Trong mặt phẳng $Oxy$, một sợi dây dẫn cứng mang dòng điện không đổi $I = 4,00\\text{ A}$ gồm cung nửa đường tròn $AB$ bán kính $R = 12,0\\text{ cm}$ (từ $A(0; 0)$ qua đỉnh trên tới $B(24,0; 0)\\text{ cm}$) nối tiếp với đoạn thẳng $BC$ dài $L_2 = 18,0\\text{ cm}$ hướng dọc theo $+Oy$ tới $C(24,0; 18,0)\\text{ cm}$ (hình bên). Đặt hệ trong từ trường đều $B = 0,50\\text{ T}$ hướng dọc $+Oz$ (ra ngoài $\\odot$). Vectơ hợp lực từ $\\vec{F}$ và độ lớn $F$ tác dụng lên toàn dây $ABC$ là",
            "figure": "assets/figs/ch5_custom_01.png",
            "options": [
              "$\\vec{F} = (-0,36\\,\\vec{i} + 0,48\\,\\vec{j})\\text{ N}$; $F = 0,60\\text{ N}$.",
              "$\\vec{F} = (0,36\\,\\vec{i} - 0,48\\,\\vec{j})\\text{ N}$; $F = 0,60\\text{ N}$.",
              "$\\vec{F} = (0,36\\,\\vec{i} - 0,754\\,\\vec{j})\\text{ N}$; $F \\approx 0,836\\text{ N}$.",
              "$\\vec{F} = (0,48\\,\\vec{i} - 0,36\\,\\vec{j})\\text{ N}$; $F = 0,60\\text{ N}$."
            ],
            "answer": 1,
            "explanation": "Vì từ trường $\\vec{B}$ đều, ta thay toàn bộ dây dẫn $ABC$ bằng vectơ độ dời thẳng từ $A(0;0)$ tới $C(0,24; 0,18)\\text{ m}$:\n$$\\vec{\\ell}_{AC} = 0,24\\,\\vec{i} + 0,18\\,\\vec{j}\\text{ (m)}.$$\nVới $\\vec{B} = +0,50\\,\\vec{k}\\text{ (T)}$, lực từ tổng hợp lên toàn dây $ABC$ là:\n$$\\vec{F} = I\\,\\vec{\\ell}_{AC} \\times \\vec{B} = 4,00\\,(0,24\\,\\vec{i} + 0,18\\,\\vec{j}) \\times (0,50\\,\\vec{k}).$$\nSử dụng $\\vec{i} \\times \\vec{k} = -\\vec{j}$ và $\\vec{j} \\times \\vec{k} = +\\vec{i}$:\n$$\\vec{F} = 2,00\\,(0,18\\,\\vec{i} - 0,24\\,\\vec{j}) = (0,36\\,\\vec{i} - 0,48\\,\\vec{j})\\text{ N}.$$\nĐộ lớn: $F = \\sqrt{0,36^2 + (-0,48)^2} = 0,60\\text{ N}$ (cũng bằng $I\\ell_{AC}B = 4,00 \\cdot 0,30 \\cdot 0,50 = 0,60\\text{ N}$). Chọn B."
          },
          {
            "id": "ch5_p2_d1_q3",
            "num": 3,
            "source": "Ví dụ 2b – Halliday Ch. 28 – §28-6 & P42 mở rộng",
            "level": "M2–M3",
            "passageId": null,
            "question": "[Ví dụ 2 – ý b] Giữ nguyên sợi dây $ABC$ ở Ví dụ 2 ($I = 4,00\\text{ A}$, $R = 12,0\\text{ cm}$, $L_2 = 18,0\\text{ cm}$), nhưng đổi hướng từ trường đều $\\vec{B}$ ($B = 0,50\\text{ T}$) sang hướng dọc theo $+Oy$ ($\\vec{B} = 0,50\\,\\vec{j}\\text{ T}$). Lực từ tác dụng riêng lên cung $AB$, lên đoạn thẳng $BC$ và hợp lực lên toàn dây $ABC$ lần lượt bằng",
            "figure": "assets/figs/ch5_custom_01.png",
            "options": [
              "$\\vec{F}_{AB} = -0,48\\,\\vec{k}\\text{ N}$; $\\vec{F}_{BC} = +0,36\\,\\vec{k}\\text{ N}$; $\\vec{F}_{ABC} = -0,12\\,\\vec{k}\\text{ N}$.",
              "$\\vec{F}_{AB} = +0,754\\,\\vec{k}\\text{ N}$; $\\vec{F}_{BC} = \\vec{0}$; $\\vec{F}_{ABC} = +0,754\\,\\vec{k}\\text{ N}$.",
              "$\\vec{F}_{AB} = +0,48\\,\\vec{k}\\text{ N}$; $\\vec{F}_{BC} = \\vec{0}$; $\\vec{F}_{ABC} = +0,48\\,\\vec{k}\\text{ N}$.",
              "$\\vec{F}_{AB} = \\vec{0}$; $\\vec{F}_{BC} = +0,36\\,\\vec{k}\\text{ N}$; $\\vec{F}_{ABC} = +0,36\\,\\vec{k}\\text{ N}$."
            ],
            "answer": 2,
            "explanation": "Khi $\\vec{B} = 0,50\\,\\vec{j}\\text{ T}$:\n- Cung $AB$: thay bằng dây thẳng $\\vec{\\ell}_{AB} = 2R\\,\\vec{i} = 0,24\\,\\vec{i}\\text{ m}$:\n$$\\vec{F}_{AB} = I\\,\\vec{\\ell}_{AB} \\times \\vec{B} = 4,00\\,(0,24\\,\\vec{i}) \\times (0,50\\,\\vec{j}) = +0,48\\,\\vec{k}\\text{ N}\\text{ (hướng ra ngoài }+Oz\\text{)}.$$\n- Đoạn $BC$: $\\vec{\\ell}_{BC} = 0,18\\,\\vec{j}\\text{ m} \\parallel \\vec{B} \\implies \\vec{F}_{BC} = I\\,\\vec{\\ell}_{BC} \\times \\vec{B} = \\vec{0}$.\n- Kiểm chứng bằng dây thẳng tương đương $\\vec{\\ell}_{AC} = 0,24\\,\\vec{i} + 0,18\\,\\vec{j}$:\n$$\\vec{F}_{ABC} = 4,00\\,(0,24\\,\\vec{i} + 0,18\\,\\vec{j}) \\times (0,50\\,\\vec{j}) = +0,48\\,\\vec{k}\\text{ N} = \\vec{F}_{AB} + \\vec{F}_{BC}.$$\nChọn C."
          },
          {
            "id": "ch5_p2_d1_q4",
            "num": 4,
            "source": "Luyện tập 1 – Giancoli Ch. 20 – P89 & Halliday Ch. 29 – P69",
            "level": "M2–M3",
            "passageId": null,
            "question": "[Luyện tập 1] Ba dây dẫn thẳng rất dài đặt song song nhau trong không khí, cắt mặt phẳng hình vẽ tại ba đỉnh của tam giác đều cạnh $a = 10,0\\text{ cm}$ ($M$ ở đỉnh trên, $N$ ở trái đáy, $P$ ở phải đáy). Dòng điện qua các dây là $I_M = 10,0\\text{ A}$ ($\\odot$), $I_N = 15,0\\text{ A}$ ($\\otimes$) và $I_P = 15,0\\text{ A}$ ($\\otimes$). Độ lớn lực từ tổng hợp trên mỗi mét chiều dài tác dụng lên dây $M$ ($f_M$) và lên dây $N$ ($f_N$) lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch5_p04_f04.png",
            "options": [
              "$f_M \\approx 6,00 \\cdot 10^{-4}\\text{ N/m}$ (hướng thẳng đứng lên trên) và $f_N \\approx 7,50 \\cdot 10^{-4}\\text{ N/m}$.",
              "$f_M \\approx 5,20 \\cdot 10^{-4}\\text{ N/m}$ (hướng thẳng đứng xuống dưới) và $f_N \\approx 6,54 \\cdot 10^{-4}\\text{ N/m}$.",
              "$f_M \\approx 3,00 \\cdot 10^{-4}\\text{ N/m}$ (hướng thẳng đứng lên trên) và $f_N \\approx 3,97 \\cdot 10^{-4}\\text{ N/m}$.",
              "$f_M \\approx 5,20 \\cdot 10^{-4}\\text{ N/m}$ (hướng thẳng đứng lên trên) và $f_N \\approx 3,97 \\cdot 10^{-4}\\text{ N/m}$."
            ],
            "answer": 3,
            "explanation": "a) Lực trên mỗi mét dài dây $M$:\n- Vì $I_M$ ($\\odot$) ngược chiều với cả $I_N$ và $I_P$ ($\\otimes$), cả hai dây $N, P$ đều đẩy dây $M$ dọc theo các đường nối $NM$ và $PM$ với độ lớn bằng nhau:\n$$f_{NM} = f_{PM} = \\frac{\\mu_0 I_N I_M}{2\\pi a} = 2\\cdot 10^{-7}\\cdot \\frac{15,0 \\cdot 10,0}{0,100} = 3,00 \\cdot 10^{-4}\\text{ N/m}.$$\n- Góc giữa $\\vec{f}_{NM}$ và $\\vec{f}_{PM}$ bằng $60^\\circ$, đối xứng qua phương thẳng đứng nên hợp lực $\\vec{f}_M$ hướng thẳng đứng lên trên ($+Oy$) với độ lớn:\n$$f_M = 2 f_{NM}\\cos 30^\\circ = 3,00\\sqrt{3}\\cdot 10^{-4} \\approx 5,20 \\cdot 10^{-4}\\text{ N/m}.$$\n\nb) Lực trên mỗi mét dài dây $N$:\n- Dây $M$ đẩy dây $N$ dọc theo tia kéo dài $MN$ (xuống dưới–sang trái): $f_{MN} = 3,00 \\cdot 10^{-4}\\text{ N/m}$.\n- Dây $P$ (cùng chiều $\\otimes$ với $N$) hút dây $N$ dọc theo $NP$ sang phải:\n$$f_{PN} = \\frac{\\mu_0 I_P I_N}{2\\pi a} = 2\\cdot 10^{-7}\\cdot \\frac{15,0 \\cdot 15,0}{0,100} = 4,50 \\cdot 10^{-4}\\text{ N/m}.$$\n- Góc giữa $\\vec{f}_{MN}$ và $\\vec{f}_{PN}$ là $180^\\circ - 60^\\circ = 120^\\circ$, nên:\n$$f_N = \\sqrt{f_{MN}^2 + f_{PN}^2 + 2 f_{MN} f_{PN}\\cos 120^\\circ} = 10^{-4}\\sqrt{3^2 + 4,5^2 - 3\\cdot 4,5} = 10^{-4}\\sqrt{15,75} \\approx 3,97 \\cdot 10^{-4}\\text{ N/m}.$$\nChọn D."
          }
        ]
      },
      {
        "id": "p2_d2",
        "num": 2,
        "title": "DẠNG 2: Khung dây cạnh dây thẳng dài & Mômen ngẫu lực từ $\\vec{M} = \\vec{p}_m \\times \\vec{B}$",
        "methods": [
          "Khung dây chữ nhật đồng phẳng với dây thẳng dài $I_1$: Hai cạnh vuông góc với dây $I_1$ chịu các lực từ đối xứng nhau về độ lớn và ngược chiều nhau nên tổng lực trên cặp cạnh này bằng $\\vec{0}$. Hai cạnh song song cách dây lần lượt $d$ và $d + b$ chịu lực trong từ trường $B(r) = \\dfrac{\\mu_0 I_1}{2\\pi r}$ nên $\\vec{F}_{\\text{tổng}} = \\vec{F}_{\\text{gần}} + \\vec{F}_{\\text{xa}}$ (chiều lực tổng hợp luôn tuân theo cạnh gần hơn!).",
          "Mômen từ và ngẫu lực từ lên khung $N$ vòng: $\\vec{p}_m = NIS\\,\\vec{n}$ ($\\vec{n}$ xác định theo quy tắc nắm tay phải theo chiều $I$). Độ lớn mômen ngẫu lực từ $M = NIBS\\sin\\theta$, với $\\theta = (\\vec{p}_m, \\vec{B}) = 90^\\circ - \\beta$ ($\\beta$ là góc giữa mặt phẳng khung và $\\vec{B}$)."
        ],
        "questions": [
          {
            "id": "ch5_p2_d2_q1",
            "num": 1,
            "source": "Ví dụ 3 – Halliday Ch. 29 – P41 & Giancoli Ch. 20 – P31",
            "level": "M2–M3",
            "passageId": null,
            "question": "[Ví dụ 3] Một dây dẫn thẳng rất dài cố định mang dòng điện không đổi $I_1 = 30,0\\text{ A}$ hướng thẳng đứng lên trên. Đặt đồng phẳng bên phải dây thẳng một khung dây cứng hình chữ nhật $ABCD$ có kích thước $AB = CD = b = 15,0\\text{ cm}$ và $AD = BC = h = 25,0\\text{ cm}$, cạnh $AD$ song song và cách dây thẳng đoạn $d = 5,0\\text{ cm}$. Khung mang dòng $I_2 = 10,0\\text{ A}$ chạy theo chiều $A \\to B \\to C \\to D \\to A$ (trên $DA$ dòng chạy lên cùng chiều $I_1$). Hợp lực từ $\\vec{F}$ tác dụng lên khung $ABCD$ và sự thay đổi khi đảo chiều dòng $I_2$ là",
            "figure": "assets/figs/ch5_p05_f05.png",
            "options": [
              "$F = 375\\ \\mu\\text{N}$, hướng sang trái; khi đảo chiều $I_2$, lực giữ nguyên hướng và giảm còn $225\\ \\mu\\text{N}$.",
              "$F = 225\\ \\mu\\text{N}$, hướng sang trái (hút về phía dây $I_1$); khi đảo chiều $I_2$, độ lớn vẫn là $225\\ \\mu\\text{N}$ nhưng đổi hướng sang phải (đẩy ra xa dây $I_1$).",
              "$F = 225\\ \\mu\\text{N}$, hướng sang phải (đẩy ra xa dây $I_1$); khi đảo chiều $I_2$, hợp lực triệt tiêu bằng $0$.",
              "$F = 300\\ \\mu\\text{N}$, hướng sang trái; khi đảo chiều $I_2$, đổi hướng sang phải với độ lớn $300\\ \\mu\\text{N}$."
            ],
            "answer": 1,
            "explanation": "a) Lực trên từng cạnh và hợp lực lên khung $ABCD$:\n- Dây $I_1$ tạo từ trường hướng vào trong ($\\otimes$) ở bên phải với $B_1(r) = \\dfrac{\\mu_0 I_1}{2\\pi r}$.\n- Hai cạnh $AB$ và $CD$ vuông góc với dây $I_1$: chịu hai lực cùng độ lớn $F_{AB} = F_{CD} = \\int_d^{d+b} I_2 \\dfrac{\\mu_0 I_1}{2\\pi r}\\,\\mathrm{d}r = \\dfrac{\\mu_0 I_1 I_2}{2\\pi}\\ln\\dfrac{d+b}{d} \\approx 83,2\\ \\mu\\text{N}$, nhưng $\\vec{F}_{AB}$ hướng lên còn $\\vec{F}_{CD}$ hướng xuống nên $\\vec{F}_{AB} + \\vec{F}_{CD} = \\vec{0}$.\n- Cạnh gần $DA$ (cách $d = 0,05\\text{ m}$, dòng lên cùng chiều $I_1 \\Rightarrow$ bị hút sang trái):\n$$F_{DA} = \\frac{\\mu_0 I_1 I_2 h}{2\\pi d} = 2\\cdot 10^{-7}\\cdot \\frac{30,0 \\cdot 10,0 \\cdot 0,25}{0,05} = 3,00\\cdot 10^{-4}\\text{ N} = 300\\ \\mu\\text{N}.$$\n- Cạnh xa $BC$ (cách $d + b = 0,20\\text{ m}$, dòng xuống ngược chiều $I_1 \\Rightarrow$ bị đẩy sang phải):\n$$F_{BC} = \\frac{\\mu_0 I_1 I_2 h}{2\\pi(d+b)} = 2\\cdot 10^{-7}\\cdot \\frac{30,0 \\cdot 10,0 \\cdot 0,25}{0,20} = 0,75\\cdot 10^{-4}\\text{ N} = 75,0\\ \\mu\\text{N}.$$\n- Hợp lực từ: $F = F_{DA} - F_{BC} = 300 - 75,0 = 225\\ \\mu\\text{N} = 2,25 \\cdot 10^{-4}\\text{ N}$, hướng sang trái (hút về phía dây $I_1$).\n\nb) Khi đảo chiều dòng $I_2$: Mọi lực thành phần đều đảo ngược chiều nhưng giữ nguyên độ lớn, do đó hợp lực vẫn có độ lớn $225\\ \\mu\\text{N}$ nhưng đổi hướng sang phải (đẩy khung ra xa dây $I_1$). Chọn B."
          },
          {
            "id": "ch5_p2_d2_q2",
            "num": 2,
            "source": "Luyện tập 2 – Halliday Ch. 28 – P49 & Giancoli Ch. 20 – P51",
            "level": "M2",
            "passageId": null,
            "question": "[Luyện tập 2] Một cuộn dây hình chữ nhật gồm $N = 40$ vòng dây quấn sát nhau, kích thước $a = 12,0\\text{ cm}$ và $b = 10,0\\text{ cm}$, quay tự do quanh trục nằm ngang đi qua tâm song song với cạnh $a$. Cuộn dây mang dòng $I = 2,50\\text{ A}$ và đặt trong từ trường đều nằm ngang $B = 0,60\\text{ T}$ (vuông góc trục quay). Tại thời điểm mặt phẳng khung hợp với $\\vec{B}$ góc $\\beta = 30^\\circ$ (hình bên), độ lớn mômen từ $p_m$, mômen ngẫu lực từ $M$ và giá trị cực đại $M_{\\max}$ (cùng góc $\\beta$ tương ứng) lần lượt là",
            "figure": "assets/figs/ch5_p05_f06.png",
            "options": [
              "$p_m = 1,20\\text{ A}\\cdot\\text{m}^2$; $M = 0,360\\text{ N}\\cdot\\text{m}$; $M_{\\max} = 0,720\\text{ N}\\cdot\\text{m}$ tại $\\beta = 90^\\circ$.",
              "$p_m = 0,030\\text{ A}\\cdot\\text{m}^2$; $M \\approx 0,0156\\text{ N}\\cdot\\text{m}$; $M_{\\max} = 0,018\\text{ N}\\cdot\\text{m}$ tại $\\beta = 0^\\circ$.",
              "$p_m = 1,20\\text{ A}\\cdot\\text{m}^2$; $M \\approx 0,624\\text{ N}\\cdot\\text{m}$; $M_{\\max} = 0,720\\text{ N}\\cdot\\text{m}$ tại $\\beta = 0^\\circ$.",
              "$p_m = 1,20\\text{ A}\\cdot\\text{m}^2$; $M \\approx 0,624\\text{ N}\\cdot\\text{m}$; $M_{\\max} = 0,720\\text{ N}\\cdot\\text{m}$ tại $\\beta = 90^\\circ$."
            ],
            "answer": 2,
            "explanation": "a) Tính $p_m$ và $M$ tại $\\beta = 30^\\circ$:\n- Diện tích mỗi vòng: $S = ab = 0,12 \\cdot 0,10 = 0,012\\text{ m}^2$.\n- Mômen từ: $p_m = NIS = 40 \\cdot 2,50 \\cdot 0,012 = 1,20\\text{ A}\\cdot\\text{m}^2$.\n- Từ hình vẽ, mặt phẳng khung hợp với $\\vec{B}$ góc $\\beta = 30^\\circ$, nên góc $\\theta = (\\vec{p}_m, \\vec{B}) = 90^\\circ + \\beta = 120^\\circ$ (hoặc góc nhọn bù $60^\\circ$), đều thỏa $\\sin\\theta = \\cos\\beta = \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$.\n- Mômen ngẫu lực từ: $M = p_m B\\sin\\theta = p_m B\\cos\\beta = 1,20 \\cdot 0,60 \\cdot \\dfrac{\\sqrt{3}}{2} \\approx 0,624\\text{ N}\\cdot\\text{m}$.\n\nb) Mômen cực đại:\n$M_{\\max} = p_m B = 1,20 \\cdot 0,60 = 0,720\\text{ N}\\cdot\\text{m}$, đạt được khi $\\sin\\theta = 1 \\Leftrightarrow \\theta = 90^\\circ \\Leftrightarrow \\beta = 0^\\circ$ (mặt phẳng khung song song với $\\vec{B}$). Chọn C."
          }
        ]
      },
      {
        "id": "p2_d3",
        "num": 3,
        "title": "DẠNG 3: Công của lực từ $A_t = I\\Delta\\Phi_B$ & Thế năng từ của khung dây",
        "methods": [
          "Bước 1 (Xác định pháp tuyến dương $\\vec{n}$): Theo quy ước của công thức $A_t = I(\\Phi_{B2} - \\Phi_{B1})$, luôn chọn chiều pháp tuyến $\\vec{n}$ của khung tuân theo quy tắc nắm tay phải thuận với chiều dòng điện $I$.",
          "Bước 2 (Tính từ thông $\\Phi_1, \\Phi_2$ có xét dấu): Nếu $\\vec{n}$ hợp với $\\vec{B}$ góc $\\theta$ trong $\\vec{B}$ đều thì $\\Phi_B = NBS\\cos\\theta$ (lưu ý $\\Phi_B < 0$ khi $\\theta > 90^\\circ$). Nếu đặt khung cạnh dây thẳng dài thì $\\Phi_B = \\pm\\dfrac{\\mu_0 I_1 a}{2\\pi}\\ln\\left(\\dfrac{d + b}{d}\\right)$ (dấu $+$ hay $-$ tùy chiều dòng $I_2$ ở cạnh gần).",
          "Bước 3 (Công lực từ vs Công ngoại lực): $A_t = I(\\Phi_{B2} - \\Phi_{B1}) = U_{m1} - U_{m2}$. Khi dịch chuyển chậm để cân bằng thì công tối thiểu của ngoại lực là $A_{\\text{ngoại}} = -A_t$."
        ],
        "questions": [
          {
            "id": "ch5_p2_d3_q1",
            "num": 1,
            "source": "Ví dụ 4 – Halliday Ch. 28 – SP 28.07 & P54, P56",
            "level": "M2–M3",
            "passageId": null,
            "question": "[Ví dụ 4] Một cuộn dây tròn phẳng gồm $N = 20$ vòng dây bán kính $R = 10,0\\text{ cm}$ mang dòng điện không đổi $I = 4,00\\text{ A}$ đặt trong từ trường đều $B = 0,50\\text{ T}$. Ban đầu, vectơ mômen từ $\\vec{p}_m$ hợp với $\\vec{B}$ góc $\\theta_1 = 60^\\circ$ (hình bên). Thế năng từ ban đầu $U_{m1}$, công của lực từ $A_t$ khi khung tự quay về cân bằng bền ($\\theta_2 = 0^\\circ$) và công ngoại lực tối thiểu $A_{\\text{ngoại}}$ để quay khung từ $\\theta_2 = 0^\\circ$ sang $\\theta_3 = 180^\\circ$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch5_p05_f07.png",
            "options": [
              "$U_{m1} = -0,628\\text{ J}$; $A_t = +0,628\\text{ J}$; $A_{\\text{ngoại}} = 2,51\\text{ J}$.",
              "$U_{m1} = +0,628\\text{ J}$; $A_t = -0,628\\text{ J}$; $A_{\\text{ngoại}} = 1,26\\text{ J}$.",
              "$U_{m1} = -1,09\\text{ J}$; $A_t = +0,168\\text{ J}$; $A_{\\text{ngoại}} = 2,51\\text{ J}$.",
              "$U_{m1} = -0,628\\text{ J}$; $A_t = +0,628\\text{ J}$; $A_{\\text{ngoại}} = 1,26\\text{ J}$."
            ],
            "answer": 0,
            "explanation": "a) Tính $U_{m1}$ và $A_t$ ($\\theta_1 = 60^\\circ \\to \\theta_2 = 0^\\circ$):\n- Mômen từ (với $\\pi = 3,14$): $p_m = N I (\\pi R^2) = 20 \\cdot 4,00 \\cdot 3,14 \\cdot 0,10^2 = 2,512\\text{ A}\\cdot\\text{m}^2$.\n- Thế năng ban đầu: $U_{m1} = -p_m B\\cos 60^\\circ = -2,512 \\cdot 0,50 \\cdot 0,5 = -0,628\\text{ J}$.\n- Tại cân bằng bền ($\\theta_2 = 0^\\circ$): $U_{m2} = -p_m B\\cos 0^\\circ = -1,256\\text{ J}$.\n- Công của lực từ: $A_t = U_{m1} - U_{m2} = -0,628 - (-1,256) = +0,628\\text{ J}$ (cũng bằng $I(\\Phi_2 - \\Phi_1) = p_m B(\\cos 0^\\circ - \\cos 60^\\circ) = +0,628\\text{ J}$).\n\nb) Quay lật từ $\\theta_2 = 0^\\circ$ sang $\\theta_3 = 180^\\circ$:\n- Tại $\\theta_3 = 180^\\circ$: $U_{m3} = -p_m B\\cos 180^\\circ = +p_m B = +1,256\\text{ J}$.\n- Công ngoại lực tối thiểu: $A_{\\text{ngoại}} = U_{m3} - U_{m2} = 2 p_m B = 2 \\cdot 2,512 \\cdot 0,50 = 2,512\\text{ J} \\approx 2,51\\text{ J}$. Chọn A."
          },
          {
            "id": "ch5_p2_d3_q2",
            "num": 2,
            "source": "Luyện tập 3 – Irodov Ch. 3.5 & Halliday Ch. 29 – P41 mở rộng",
            "level": "M3",
            "passageId": null,
            "question": "[Luyện tập 3] Một dây dẫn thẳng rất dài cố định mang dòng $I_1 = 25,0\\text{ A}$ hướng thẳng đứng lên trên. Đồng phẳng bên phải có khung vuông cạnh $a = 10,0\\text{ cm}$ mang dòng $I_2 = 8,00\\text{ A}$ (ở cạnh gần, $I_2$ hướng lên cùng chiều $I_1$). Dịch chuyển tịnh tiến khung từ vị trí (1) có cạnh gần cách dây $d_1 = 5,0\\text{ cm}$ ra xa tới vị trí (2) có cạnh gần cách dây $d_2 = 20,0\\text{ cm}$ (hình bên). Công của lực từ $A_t$ và công tối thiểu của ngoại lực $A_{\\text{ngoại}}$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch5_p06_f08.png",
            "options": [
              "$A_t \\approx +2,77\\ \\mu\\text{J}$ và $A_{\\text{ngoại}} \\approx -2,77\\ \\mu\\text{J}$.",
              "$A_t \\approx -5,55\\ \\mu\\text{J}$ và $A_{\\text{ngoại}} \\approx +5,55\\ \\mu\\text{J}$.",
              "$A_t \\approx -1,62\\ \\mu\\text{J}$ và $A_{\\text{ngoại}} \\approx +1,62\\ \\mu\\text{J}$.",
              "$A_t \\approx -2,77\\ \\mu\\text{J}$ và $A_{\\text{ngoại}} \\approx +2,77\\ \\mu\\text{J}$."
            ],
            "answer": 3,
            "explanation": "a) Tính công của lực từ $A_t = I_2(\\Phi_2 - \\Phi_1)$:\n- Theo quy tắc nắm tay phải thuận chiều dòng $I_2$ (cùng chiều kim đồng hồ trên khung), pháp tuyến dương $\\vec{n}$ hướng vào trong ($\\otimes$), cùng chiều với $\\vec{B}_1$ do dây $I_1$ tạo ra ở bên phải dây $\\Rightarrow \\Phi_B > 0$.\n- Từ thông qua khung vuông ở khoảng cách $d$:\n$$\\Phi_B(d) = \\int_d^{d+a} \\frac{\\mu_0 I_1}{2\\pi r}\\,a\\,\\mathrm{d}r = \\frac{\\mu_0 I_1 a}{2\\pi}\\ln\\left(\\frac{d+a}{d}\\right) = 2\\cdot 10^{-7}\\cdot 25,0 \\cdot 0,10 \\ln\\left(\\frac{d+a}{d}\\right) = 5,00\\cdot 10^{-7}\\ln\\left(\\frac{d+a}{d}\\right)\\text{ (Wb)}.$$\n- Tại $d_1 = 5,0\\text{ cm}$: $\\Phi_1 = 5,00\\cdot 10^{-7}\\ln\\dfrac{15}{5} = 5,00\\cdot 10^{-7}\\ln 3 \\approx 5,493 \\cdot 10^{-7}\\text{ Wb}$.\n- Tại $d_2 = 20,0\\text{ cm}$: $\\Phi_2 = 5,00\\cdot 10^{-7}\\ln\\dfrac{30}{20} = 5,00\\cdot 10^{-7}\\ln(1,5) \\approx 2,027 \\cdot 10^{-7}\\text{ Wb}$.\n- Công lực từ: $A_t = I_2(\\Phi_2 - \\Phi_1) = 8,00 \\cdot 5,00\\cdot 10^{-7}\\ln\\dfrac{1,5}{3} = -4,00\\cdot 10^{-6}\\ln 2 \\approx -2,77\\ \\mu\\text{J}$.\n\nb) Ý nghĩa dấu & công ngoại lực: Vì cạnh gần cùng chiều $I_1$, dây thẳng hút khung dây về phía nó. Kéo khung ra xa ngược chiều lực hút nên lực từ sinh công âm ($A_t < 0$, từ thông dương giảm), còn công tối thiểu ngoại lực phải cung cấp là $A_{\\text{ngoại}} = -A_t \\approx +2,77\\ \\mu\\text{J}$. Chọn D."
          }
        ]
      },
      {
        "id": "p2_d4",
        "num": 4,
        "title": "DẠNG 4: Chuyển động hạt mang điện trong từ trường đều: Quỹ đạo tròn & Xoắn ốc",
        "methods": [
          "Gia tốc từ trạng thái nghỉ qua hiệu điện thế $U$: $|q|U = \\dfrac{1}{2}mv^2 \\implies v = \\sqrt{\\dfrac{2|q|U}{m}}$.",
          "Chuyển động trong $\\vec{B}$ đều: Tách $\\vec{v}$ thành hai thành phần: $v_{\\perp} = v\\sin\\alpha$ vuông góc $\\vec{B}$ gây chuyển động tròn đều bán kính $R = \\dfrac{mv\\sin\\alpha}{|q|B}$, chu kỳ $T = \\dfrac{2\\pi m}{|q|B}$; và $v_{\\parallel} = v\\cos\\alpha$ dọc theo $\\vec{B}$ giữ chuyển động thẳng đều tạo bước xoắn $h = v_{\\parallel}T = \\dfrac{2\\pi R}{\\tan\\alpha}$.",
          "Bài toán hạt bay vào vùng từ trường giới hạn bề rộng $d$: Nếu $d < R$ (khi $\\vec{v} \\perp \\vec{B}$), hạt thoát ra ở mặt sau với góc lệch $\\varphi$ thỏa $\\sin\\varphi = \\dfrac{d}{R}$ và thời gian bay trong miền từ trường $t = \\dfrac{\\varphi R}{v} = \\dfrac{\\varphi m}{|q|B}$. Nếu $d \\ge R$, hạt quay trọn nửa vòng tròn và bật ngược lại mặt trước sau thời gian $t = \\dfrac{T}{2}$."
        ],
        "questions": [
          {
            "id": "ch5_p2_d4_q1",
            "num": 1,
            "source": "Ví dụ 5 – Halliday Ch. 28 – SP 28.03 & P24, P29",
            "level": "M2–M3",
            "passageId": null,
            "question": "[Ví dụ 5] Một proton ($q = +e = 1,60 \\cdot 10^{-19}\\text{ C}$, $m_p = 1,67 \\cdot 10^{-27}\\text{ kg}$) được gia tốc từ trạng thái nghỉ qua hiệu điện thế $U = 2,00\\text{ kV}$, sau đó bay vào vùng từ trường đều $B = 0,25\\text{ T}$ sao cho $\\vec{v}$ hợp với $\\vec{B}$ góc $\\alpha = 60^\\circ$ (hình vẽ). Tốc độ $v$, bán kính xoắn ốc $R$, chu kỳ $T$ và bước xoắn $h$ của proton lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch5_p06_f09.png",
            "options": [
              "$v \\approx 6,19 \\cdot 10^5\\text{ m/s}$; $R \\approx 1,29\\text{ cm}$; $T \\approx 2,62 \\cdot 10^{-7}\\text{ s}$; $h \\approx 14,1\\text{ cm}$.",
              "$v \\approx 6,19 \\cdot 10^5\\text{ m/s}$; $R \\approx 2,24\\text{ cm}$; $T \\approx 2,62 \\cdot 10^{-7}\\text{ s}$; $h \\approx 8,12\\text{ cm}$.",
              "$v \\approx 4,38 \\cdot 10^5\\text{ m/s}$; $R \\approx 2,24\\text{ cm}$; $T \\approx 1,31 \\cdot 10^{-7}\\text{ s}$; $h \\approx 4,06\\text{ cm}$.",
              "$v \\approx 6,19 \\cdot 10^5\\text{ m/s}$; $R \\approx 2,58\\text{ cm}$; $T \\approx 2,62 \\cdot 10^{-7}\\text{ s}$; $h \\approx 16,2\\text{ cm}$."
            ],
            "answer": 1,
            "explanation": "a) Tốc độ proton sau khi gia tốc:\n$$v = \\sqrt{\\frac{2eU}{m_p}} = \\sqrt{\\frac{2 \\cdot 1,60\\cdot 10^{-19} \\cdot 2000}{1,67\\cdot 10^{-27}}} \\approx 6,19 \\cdot 10^5\\text{ m/s}.$$\nb) Các thông số quỹ đạo xoắn ốc:\n- Bán kính xoắn ốc:\n$$R = \\frac{m_p v\\sin 60^\\circ}{eB} = \\frac{1,67\\cdot 10^{-27} \\cdot 6,191\\cdot 10^5 \\cdot (\\sqrt{3}/2)}{1,60\\cdot 10^{-19} \\cdot 0,25} \\approx 2,24\\cdot 10^{-2}\\text{ m} = 2,24\\text{ cm}.$$\n- Chu kỳ quay (với $\\pi = 3,14$):\n$$T = \\frac{2\\pi m_p}{eB} = \\frac{2 \\cdot 3,14 \\cdot 1,67\\cdot 10^{-27}}{1,60\\cdot 10^{-19} \\cdot 0,25} \\approx 2,62 \\cdot 10^{-7}\\text{ s} = 262\\text{ ns}.$$\n- Bước xoắn:\n$$h = v\\cos 60^\\circ \\cdot T = 6,191\\cdot 10^5 \\cdot 0,5 \\cdot 2,622\\cdot 10^{-7} \\approx 8,12\\cdot 10^{-2}\\text{ m} = 8,12\\text{ cm}.$$\nChọn B."
          },
          {
            "id": "ch5_p2_d4_q2",
            "num": 2,
            "source": "Luyện tập 4 – Halliday Ch. 28 – P26 & P30 mở rộng",
            "level": "M3",
            "passageId": null,
            "question": "[Luyện tập 4] Một electron ($q = -e$, $m_e = 9,10 \\cdot 10^{-31}\\text{ kg}$) bay với tốc độ $v = 6,40 \\cdot 10^6\\text{ m/s}$ dọc theo $+Ox$ đi vuông góc vào vùng không gian bề rộng $d = 2,00\\text{ cm}$ ($0 \\le x \\le d$) chứa từ trường đều $B = 0,910\\text{ mT}$ hướng vào trong mặt phẳng $Oxy$ ($\\otimes$). Chiều lệch, bán kính $R$, góc lệch $\\varphi$ khi thoát ra và thời gian $t$ electron bay trong miền từ trường lần lượt là",
            "figure": "assets/figs/ch5_p06_f10.png",
            "options": [
              "Lệch lên trên ($+Oy$); $R = 4,00\\text{ cm}$; $\\varphi = 30^\\circ$; $t \\approx 3,27\\text{ ns}$.",
              "Lệch xuống dưới ($-Oy$); $R = 4,00\\text{ cm}$; $\\varphi = 60^\\circ$; $t \\approx 6,54\\text{ ns}$.",
              "Lệch xuống dưới ($-Oy$); $R = 2,00\\text{ cm}$; $\\varphi = 90^\\circ$; $t \\approx 4,91\\text{ ns}$.",
              "Lệch xuống dưới ($-Oy$); $R = 4,00\\text{ cm}$; $\\varphi = 30^\\circ$; $t \\approx 3,27\\text{ ns}$."
            ],
            "answer": 3,
            "explanation": "a) Chiều lệch & bán kính quỹ đạo:\n- Tại điểm vào, $\\vec{v} = v\\vec{i}$ và $\\vec{B} = -B\\vec{k} \\implies \\vec{v} \\times \\vec{B} = +vB\\vec{j}$ (hướng lên). Vì electron mang điện âm ($q = -e < 0$), lực Lorentz $\\vec{F}_L = (-e)(\\vec{v}\\times\\vec{B}) = -evB\\vec{j}$ hướng xuống dưới ($-Oy$).\n- Bán kính quỹ đạo tròn:\n$$R = \\frac{m_e v}{eB} = \\frac{9,10\\cdot 10^{-31} \\cdot 6,40\\cdot 10^6}{1,60\\cdot 10^{-19} \\cdot 0,910\\cdot 10^{-3}} = 0,0400\\text{ m} = 4,00\\text{ cm}.$$\n\nb) Góc lệch $\\varphi$ & thời gian chuyển động $t$:\n- Do $d = 2,00\\text{ cm} < R = 4,00\\text{ cm}$, electron thoát ra ở mặt sau với góc lệch thỏa:\n$$\\sin\\varphi = \\frac{d}{R} = \\frac{2,00}{4,00} = 0,50 \\implies \\varphi = 30^\\circ = \\frac{\\pi}{6}\\text{ rad}.$$\n- Thời gian electron lưu lại trong miền từ trường:\n$$t = \\frac{\\varphi R}{v} = \\frac{(\\pi/6)\\cdot 0,0400}{6,40\\cdot 10^6} \\approx 3,27 \\cdot 10^{-9}\\text{ s} = 3,27\\text{ ns}.$$\nChọn D."
          }
        ]
      },
      {
        "id": "p2_d5",
        "num": 5,
        "title": "DẠNG 5: Trường kết hợp $\\vec{E} + \\vec{B}$: Bộ lọc vận tốc Wien, Khối phổ kế & Máy gia tốc Cyclotron",
        "methods": [
          "Bộ lọc vận tốc Wien: Hai trường $\\vec{E}$ và $\\vec{B}_1$ vuông góc nhau và vuông góc $\\vec{v}$; chỉ hạt có tốc độ $v_0 = \\dfrac{E}{B_1}$ mới có $q\\vec{E} + q(\\vec{v}_0 \\times \\vec{B}_1) = \\vec{0}$ để đi thẳng qua khe hẹp. Nếu $v > v_0$ thì lực từ thắng lực điện; nếu $v < v_0$ thì lực điện thắng.",
          "Khối phổ kế: Hạt đi vào buồng phân tích có từ trường $\\vec{B}_2$, vạch nửa đường tròn đường kính $D = 2R = \\dfrac{2mv_0}{|q|B_2} \\implies m = \\dfrac{|q|B_1 B_2 D}{2E}$.",
          "Máy gia tốc Cyclotron: Điều kiện cộng hưởng $f_{\\text{AC}} = f_c = \\dfrac{|q|B}{2\\pi m}$. Vận tốc cực đại tại mép hộp $R_{\\max}$ là $v_{\\max} = \\dfrac{|q|BR_{\\max}}{m}$, suy ra động năng cực đại $K_{\\max} = \\dfrac{q^2 B^2 R_{\\max}^2}{2m}$."
        ],
        "questions": [
          {
            "id": "ch5_p2_d5_q1",
            "num": 1,
            "source": "Ví dụ 6 – Halliday Ch. 28 – P76, SP 28.04 & Giancoli §20-11",
            "level": "M2–M3",
            "passageId": null,
            "question": "[Ví dụ 6] Một khối phổ kế Bainbridge gồm bộ lọc vận tốc Wien ($E = 3,60 \\cdot 10^4\\text{ V/m}$, $B_1 = 0,30\\text{ T}$) ghép nối tiếp với buồng phân tích chứa từ trường đều $B_2 = 0,20\\text{ T}$ ($\\odot$, hình bên). Chùm ion dương điện tích $q = +e = 1,60 \\cdot 10^{-19}\\text{ C}$ bay qua khe lọc $S$ rồi vẽ nửa đường tròn đập lên kính ảnh cách $S$ một khoảng $D = 24,9\\text{ cm}$. Tốc độ $v_0$ lọt qua khe $S$ và khối lượng $m$ của ion đồng vị (lấy $1\\text{ u} = 1,66 \\cdot 10^{-27}\\text{ kg}$) lần lượt bằng",
            "figure": "assets/figs/ch5_custom_02.png",
            "options": [
              "$v_0 = 1,20 \\cdot 10^5\\text{ m/s}$; $m = 6,64 \\cdot 10^{-26}\\text{ kg} = 40,0\\text{ u}$.",
              "$v_0 = 1,80 \\cdot 10^5\\text{ m/s}$; $m = 3,32 \\cdot 10^{-26}\\text{ kg} = 20,0\\text{ u}$.",
              "$v_0 = 1,20 \\cdot 10^5\\text{ m/s}$; $m = 3,32 \\cdot 10^{-26}\\text{ kg} = 20,0\\text{ u}$.",
              "$v_0 = 1,08 \\cdot 10^4\\text{ m/s}$; $m = 1,66 \\cdot 10^{-26}\\text{ kg} = 10,0\\text{ u}$."
            ],
            "answer": 2,
            "explanation": "a) Tốc độ ion lọt qua khe lọc Wien:\n$$v_0 = \\frac{E}{B_1} = \\frac{3,60\\cdot 10^4}{0,30} = 1,20 \\cdot 10^5\\text{ m/s}.$$\nb) Khối lượng ion đồng vị:\n- Bán kính quỹ đạo bán nguyệt: $R = \\dfrac{D}{2} = \\dfrac{0,249}{2} = 0,1245\\text{ m}$.\n- Từ $R = \\dfrac{mv_0}{qB_2}$ suy ra:\n$$m = \\frac{qB_2 R}{v_0} = \\frac{1,60\\cdot 10^{-19} \\cdot 0,20 \\cdot 0,1245}{1,20\\cdot 10^5} = 3,32 \\cdot 10^{-26}\\text{ kg}.$$\n- Đổi sang đơn vị khối lượng nguyên tử $\\text{u}$:\n$$m = \\frac{3,32\\cdot 10^{-26}}{1,66\\cdot 10^{-27}} = 20,0\\text{ u}\\quad (\\text{đồng vị }{}^{20}\\text{Ne}^+).$$\nChọn C."
          },
          {
            "id": "ch5_p2_d5_q2",
            "num": 2,
            "source": "Luyện tập 5 – Halliday Ch. 28 – SP 28.05 & P36, P38",
            "level": "M2–M3",
            "passageId": null,
            "question": "[Luyện tập 5] Một máy gia tốc cyclotron gia tốc các hạt proton ($q = +e$, $m_p = 1,67 \\cdot 10^{-27}\\text{ kg}$) có bán kính cực đại của hai hộp chữ D là $R_{\\max} = 50,0\\text{ cm}$, cảm ứng từ đều $B = 1,20\\text{ T}$, hiệu điện thế xoay chiều giữa hai hộp có biên độ $U_0 = 25,0\\text{ kV}$. Tần số cộng hưởng $f$, động năng cực đại $K_{\\max}$ và ước lượng số vòng quay $N_{\\text{vòng}}$ của proton cho tới khi thoát ra ngoài (giả sử mỗi lần qua khe proton nhận năng lượng cực đại $eU_0$) lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$f \\approx 18,3\\text{ MHz}$; $K_{\\max} \\approx 2,76 \\cdot 10^{-12}\\text{ J} \\approx 17,2\\text{ MeV}$; $N_{\\text{vòng}} \\approx 690\\text{ vòng}$.",
              "$f \\approx 18,3\\text{ MHz}$; $K_{\\max} \\approx 2,76 \\cdot 10^{-12}\\text{ J} \\approx 17,2\\text{ MeV}$; $N_{\\text{vòng}} \\approx 345\\text{ vòng}$.",
              "$f \\approx 9,15\\text{ MHz}$; $K_{\\max} \\approx 1,38 \\cdot 10^{-12}\\text{ J} \\approx 8,62\\text{ MeV}$; $N_{\\text{vòng}} \\approx 172\\text{ vòng}$.",
              "$f \\approx 36,6\\text{ MHz}$; $K_{\\max} \\approx 5,52 \\cdot 10^{-12}\\text{ J} \\approx 34,5\\text{ MeV}$; $N_{\\text{vòng}} \\approx 690\\text{ vòng}$."
            ],
            "answer": 1,
            "explanation": "a) Tần số cộng hưởng xoay chiều:\n$$f = f_c = \\frac{eB}{2\\pi m_p} = \\frac{1,60\\cdot 10^{-19} \\cdot 1,20}{2 \\cdot 3,14 \\cdot 1,67\\cdot 10^{-27}} \\approx 1,83 \\cdot 10^7\\text{ Hz} = 18,3\\text{ MHz}.$$\nb) Động năng cực đại & số vòng quay:\n- Động năng cực đại:\n$$K_{\\max} = \\frac{e^2 B^2 R_{\\max}^2}{2m_p} = \\frac{(1,60\\cdot 10^{-19})^2 \\cdot 1,20^2 \\cdot 0,50^2}{2 \\cdot 1,67\\cdot 10^{-27}} \\approx 2,76 \\cdot 10^{-12}\\text{ J}.$$\n- Đổi ra $\\text{MeV}$ ($1\\text{ MeV} = 1,60\\cdot 10^{-13}\\text{ J}$):\n$$K_{\\max} = \\frac{2,759\\cdot 10^{-12}}{1,60\\cdot 10^{-13}} \\approx 17,25\\text{ MeV} \\approx 17,2\\text{ MeV}.$$\n- Chú ý: Mỗi vòng quay proton đi qua khe giữa hai hộp chữ D 2 lần, nhận tổng năng lượng $\\Delta K_{1\\text{ vòng}} = 2 e U_0 = 50,0\\text{ keV} = 0,050\\text{ MeV}$. Do đó số vòng quay là:\n$$N_{\\text{vòng}} = \\frac{K_{\\max}}{2eU_0} = \\frac{17,25}{0,050} \\approx 345\\text{ vòng}\\quad (\\text{tương ứng }\\approx 690\\text{ lần qua khe}).$$\nChọn B."
          }
        ]
      },
      {
        "id": "p2_d6",
        "num": 6,
        "title": "DẠNG 6: Hiệu ứng Hall trong bản kim loại và bán dẫn",
        "methods": [
          "Thiết lập công thức Hall: Xét bản mỏng bề rộng $w$ (phương đo $U_H$), bề dày $d$ (phương song song $\\vec{B}$), mang dòng $I = n|q|v_d(wd)$. Khi đạt trạng thái dừng, lực điện trường Hall cân bằng lực Lorentz: $|q|E_H = |q|v_d B \\implies \\dfrac{U_H}{w} = v_d B \\implies U_H = \\dfrac{IB}{n|q|d}$.",
          "Xác định dấu hạt tải: Xác định riêng lực Lorentz $\\vec{F}_L = q(\\vec{v}_d \\times \\vec{B})$ cho hai giả thiết: (i) hạt tải dương ($q > 0$, $\\vec{v}_d \\uparrow\\uparrow \\vec{j}$) và (ii) hạt tải âm ($q < 0$, $\\vec{v}_d \\uparrow\\downarrow \\vec{j}$). Với cùng chiều dòng $I$, cả hai đều bị đẩy về cùng một mép bản, do đó cực tính $U_H$ sẽ trái dấu nhau!"
        ],
        "questions": [
          {
            "id": "ch5_p2_d6_q1",
            "num": 1,
            "source": "Ví dụ 7 – Halliday Ch. 28 – §28-3 & P13, P82",
            "level": "M2–M3",
            "passageId": null,
            "question": "[Ví dụ 7] Một bản đồng mỏng bề dày $d = 0,20\\text{ mm}$, bề rộng $w = 1,50\\text{ cm}$ đặt trong mặt phẳng $Oxy$, mang dòng $I = 17,0\\text{ A}$ theo $+Ox$, đặt trong từ trường đều $B = 0,80\\text{ T}$ theo $+Oz$ ($\\odot$, hình bên). Đo được hiệu điện thế Hall $U_H = 5,00\\ \\mu\\text{V}$ với mép $+Oy$ có điện thế cao hơn mép $-Oy$ ($V_{+y} > V_{-y}$). Mật độ electron dẫn $n$, cường độ điện trường Hall $E_H$ và tốc độ trôi $v_d$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch5_p07_f12.png",
            "options": [
              "$n = 8,50 \\cdot 10^{28}\\text{ m}^{-3}$; $E_H \\approx 3,33 \\cdot 10^{-4}\\text{ V/m}$; $v_d \\approx 0,417\\text{ mm/s}$.",
              "$n = 8,50 \\cdot 10^{27}\\text{ m}^{-3}$; $E_H \\approx 3,33 \\cdot 10^{-4}\\text{ V/m}$; $v_d \\approx 4,17\\text{ mm/s}$.",
              "$n = 8,50 \\cdot 10^{28}\\text{ m}^{-3}$; $E_H \\approx 2,50 \\cdot 10^{-2}\\text{ V/m}$; $v_d \\approx 31,3\\text{ mm/s}$.",
              "$n = 1,13 \\cdot 10^{27}\\text{ m}^{-3}$; $E_H \\approx 3,33 \\cdot 10^{-4}\\text{ V/m}$; $v_d \\approx 0,417\\text{ mm/s}$."
            ],
            "answer": 0,
            "explanation": "a) Chứng minh dấu hạt tải là electron ($q = -e$):\n- Electron tự do trôi ngược chiều dòng điện $I$, tức $\\vec{v}_d = -v_d\\vec{i}$ (theo $-Ox$). Với $\\vec{B} = +B\\vec{k}$, lực Lorentz là $\\vec{F}_L = (-e)(-v_d\\vec{i} \\times B\\vec{k}) = -ev_d B\\vec{j}$ (hướng $-Oy$). Do đó electron bị đẩy tích tụ ở mép dưới ($-Oy$) làm mép dưới mang điện âm, còn mép trên ($+Oy$) mang điện dương $\\implies V_{+y} > V_{-y}$, hoàn toàn khớp kết quả đo! (Nếu là hạt tải dương $+e$, chúng cũng bị đẩy về mép $-Oy$ làm $V_{-y} > V_{+y}$, mâu thuẫn thí nghiệm.)\n\nb) Tính $n$, $E_H$ và $v_d$:\n- Mật độ electron dẫn:\n$$n = \\frac{IB}{e d U_H} = \\frac{17,0 \\cdot 0,80}{1,60\\cdot 10^{-19} \\cdot 0,20\\cdot 10^{-3} \\cdot 5,00\\cdot 10^{-6}} = 8,50 \\cdot 10^{28}\\text{ m}^{-3}.$$\n- Điện trường Hall:\n$$E_H = \\frac{U_H}{w} = \\frac{5,00\\cdot 10^{-6}}{1,50\\cdot 10^{-2}} \\approx 3,33 \\cdot 10^{-4}\\text{ V/m}.$$\n- Tốc độ trôi trung bình:\n$$v_d = \\frac{E_H}{B} = \\frac{3,333\\cdot 10^{-4}}{0,80} \\approx 4,17 \\cdot 10^{-4}\\text{ m/s} = 0,417\\text{ mm/s}.$$\nChọn A."
          },
          {
            "id": "ch5_p2_d6_q2",
            "num": 2,
            "source": "Luyện tập 6 – Giancoli Ch. 20 – P22 & Halliday Ch. 28 – §28-3",
            "level": "M2",
            "passageId": null,
            "question": "[Luyện tập 6] Một đầu dò từ trường Hall làm từ thanh bán dẫn loại p (hạt tải lỗ trống $+e$) có bề dày $d = 0,50\\text{ mm}$, bề rộng $w = 4,0\\text{ mm}$ và mật độ hạt tải $n = 2,50 \\cdot 10^{21}\\text{ m}^{-3}$. Khi cho dòng điện không đổi $I = 20,0\\text{ mA}$ chạy dọc đầu dò và đặt bản vuông góc với từ trường đều $\\vec{B}$, đo được hiệu điện thế Hall $U_H = 6,00\\text{ mV}$. Cảm ứng từ $B$, điện trường Hall $E_H$ và vận tốc trôi $v_d$ của lỗ trống lần lượt bằng",
            "figure": null,
            "options": [
              "$B = 0,480\\text{ T}$; $E_H = 1,50\\text{ V/m}$; $v_d = 3,13\\text{ m/s}$.",
              "$B = 0,060\\text{ T}$; $E_H = 12,0\\text{ V/m}$; $v_d = 200\\text{ m/s}$.",
              "$B = 0,030\\text{ T}$; $E_H = 1,50\\text{ V/m}$; $v_d = 50,0\\text{ m/s}$.",
              "$B = 0,060\\text{ T}$; $E_H = 1,50\\text{ V/m}$; $v_d = 25,0\\text{ m/s}$."
            ],
            "answer": 3,
            "explanation": "a) Tính cảm ứng từ $B$:\nTừ $U_H = \\dfrac{IB}{ned}$ suy ra:\n$$B = \\frac{U_H n e d}{I} = \\frac{6,00\\cdot 10^{-3} \\cdot 2,50\\cdot 10^{21} \\cdot 1,60\\cdot 10^{-19} \\cdot 0,50\\cdot 10^{-3}}{20,0\\cdot 10^{-3}} = 0,0600\\text{ T} = 60,0\\text{ mT}.$$\nb) Tính điện trường Hall $E_H$ và vận tốc trôi $v_d$:\n- Điện trường Hall:\n$$E_H = \\frac{U_H}{w} = \\frac{6,00\\cdot 10^{-3}}{4,0\\cdot 10^{-3}} = 1,50\\text{ V/m}.$$\n- Vận tốc trôi trung bình của lỗ trống:\n$$v_d = \\frac{E_H}{B} = \\frac{1,50}{0,0600} = 25,0\\text{ m/s}.$$\nChọn D."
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
        "title": "Dữ kiện dùng chung cho Câu 13 và Câu 14 (Khung dây vuông mang dòng điện cạnh dây dẫn thẳng dài)",
        "text": "Một dây dẫn thẳng rất dài cố định mang dòng điện không đổi $I_1 = 20,0\\text{ A}$ hướng thẳng đứng lên trên. Một khung dây dẫn cứng hình vuông $ABCD$ cạnh $a = 10,0\\text{ cm}$ đặt đồng phẳng bên phải dây thẳng, cạnh gần $DA$ song song và cách dây một đoạn $d = 5,0\\text{ cm}$ (như hình bên). Khung mang dòng điện không đổi $I_2 = 10,0\\text{ A}$ chạy theo chiều $A \\to B \\to C \\to D \\to A$ (trên $DA$ dòng chạy hướng lên trên cùng chiều $I_1$).",
        "figure": "assets/figs/ch5_p09_f13.png"
      },
      "g2": {
        "title": "Dữ kiện dùng chung cho Câu 15 và Câu 16 (Hiệu ứng Hall trong bản dẫn kim loại mỏng)",
        "text": "Một bản dẫn kim loại mỏng hình chữ nhật đặt trong mặt phẳng $Oxy$ (hệ trục $Oxyz$ thuận tay phải), có chiều dày $d = 0,40\\text{ mm}$ (theo $Oz$), chiều rộng $w = 1,00\\text{ cm}$ (theo $Oy$), mật độ electron dẫn $n = 8,00 \\cdot 10^{28}\\text{ m}^{-3}$, mang dòng điện không đổi $I = 16,0\\text{ A}$ dọc theo $+Ox$. Đặt bản trong từ trường đều $B = 1,25\\text{ T}$ hướng dọc theo $+Oz$ ($\\odot$) như hình bên.",
        "figure": "assets/figs/ch5_p10_f14.png"
      }
    },
    "questions": [
      {
        "id": "ch5_p3_q1",
        "num": 1,
        "source": "Halliday Ch. 28 – Q1",
        "level": "M1",
        "passageId": null,
        "question": "Một hạt mang điện tích $q > 0$ chuyển động vào một vùng không gian chỉ có từ trường đều $\\vec{B}$ (không có điện trường hay ngoại lực khác). Phát biểu nào sau đây là đúng?",
        "figure": null,
        "options": [
          "Lực Lorentz luôn sinh công dương làm tăng tốc độ chuyển động của hạt.",
          "Lực Lorentz luôn vuông góc với vận tốc nên không sinh công, tốc độ của hạt không đổi.",
          "Hạt luôn chuyển động theo quỹ đạo thẳng biến đổi đều dọc theo đường sức từ.",
          "Động năng của hạt tỉ lệ thuận với bình phương độ lớn cảm ứng từ $B$."
        ],
        "answer": 1,
        "explanation": "Lực từ Lorentz $\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$ luôn vuông góc với vectơ vận tốc $\\vec{v}$ nên công suất tức thời $P = \\vec{F}_L \\cdot \\vec{v} \\equiv 0$. Do đó lực Lorentz không sinh công ($A_{F_L} = 0$), động năng $K$ và tốc độ $v$ của hạt được bảo toàn. Chọn B."
      },
      {
        "id": "ch5_p3_q2",
        "num": 2,
        "source": "Đề cương PH1120 Mục 4.6",
        "level": "M1",
        "passageId": null,
        "question": "Hai dây dẫn thẳng rất dài đặt song song nhau trong chân không cách nhau một khoảng $d$, mang hai dòng điện không đổi $I_1$ và $I_2$. Nhận định nào sau đây đúng?",
        "figure": null,
        "options": [
          "Hai dòng điện cùng chiều đẩy nhau với lực trên mỗi mét dài tỉ lệ nghịch với $d^2$.",
          "Hai dòng điện ngược chiều hút nhau với lực trên mỗi mét dài tỉ lệ thuận với $I_1 + I_2$.",
          "Khi tăng đồng thời cả $I_1$ và $I_2$ lên gấp đôi và giữ nguyên $d$, lực tương tác tăng gấp đôi.",
          "Hai dòng điện cùng chiều hút nhau, ngược chiều đẩy nhau với lực trên mỗi mét dài $\\dfrac{F}{\\ell} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$."
        ],
        "answer": 3,
        "explanation": "Theo định luật Ampère và Biot–Savart, hai dòng thẳng dài song song cùng chiều hút nhau, ngược chiều đẩy nhau với lực trên mỗi đơn vị chiều dài $\\dfrac{F}{\\ell} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$ (tỉ lệ thuận với tích $I_1 I_2$ và tỉ lệ nghịch với $d$; tăng gấp đôi cả $I_1$ và $I_2$ thì lực tăng gấp 4). Chọn D."
      },
      {
        "id": "ch5_p3_q3",
        "num": 3,
        "source": "Halliday Ch. 28 – §28-3",
        "level": "M2",
        "passageId": null,
        "question": "Trong thí nghiệm hiệu ứng Hall trên một bản vật dẫn mỏng đặt trong từ trường đều $\\vec{B}$ vuông góc bề mặt bản, hiệu điện thế Hall $U_H$ giữa hai mép đối diện của bản dẫn sẽ",
        "figure": null,
        "options": [
          "cho phép xác định đồng thời dấu của hạt tải điện và mật độ hạt tải $n$ trong bản.",
          "tỉ lệ thuận với bề dày $d$ của bản và tỉ lệ nghịch với cường độ dòng điện $I$.",
          "luôn bằng $0$ vì bên trong vật dẫn ở trạng thái dừng không tồn tại điện trường ngang.",
          "chỉ phụ thuộc độ lớn cảm ứng từ $B$ mà không phụ thuộc bản chất vật liệu làm bản."
        ],
        "answer": 0,
        "explanation": "Hiệu điện thế Hall $U_H = \\dfrac{IB}{n|q|d}$ tỉ lệ thuận với $I, B$ và tỉ lệ nghịch với $n, d$. Dấu của hiệu điện thế giữa hai mép cho biết dấu của hạt tải điện (dương hay âm), còn độ lớn $U_H$ cho phép tính mật độ hạt tải $n = \\dfrac{IB}{|q|d U_H}$. Chọn A."
      },
      {
        "id": "ch5_p3_q4",
        "num": 4,
        "source": "Halliday Ch. 28 – §28-5",
        "level": "M2",
        "passageId": null,
        "question": "Trong máy gia tốc cyclotron gia tốc các hạt ion không tương đối tính có điện tích $q$ và khối lượng $m$ trong từ trường đều $B$, chu kỳ chuyển động tròn của hạt bên trong hai hộp chữ D",
        "figure": null,
        "options": [
          "tăng tuyến tính theo bán kính quỹ đạo $R$ sau mỗi lần đi qua khe gia tốc.",
          "giảm tỉ lệ nghịch với động năng $K$ của hạt khi hạt tiến ra mép hộp chữ D.",
          "không đổi và bằng $T = \\dfrac{2\\pi m}{|q|B}$, độc lập với tốc độ và bán kính quỹ đạo của hạt.",
          "phụ thuộc vào biên độ hiệu điện thế xoay chiều $U_0$ đặt giữa hai hộp chữ D."
        ],
        "answer": 2,
        "explanation": "Ở chế độ phi tương đối tính, $R = \\dfrac{mv}{|q|B} \\implies T = \\dfrac{2\\pi R}{v} = \\dfrac{2\\pi m}{|q|B}$, hoàn toàn không phụ thuộc vào vận tốc $v$, bán kính $R$, động năng $K$ hay biên độ điện áp $U_0$. Chính nhờ tính chất này mà cyclotron hoạt động cộng hưởng ở một tần số xoay chiều không đổi $f_{\\text{AC}} = f_c$. Chọn C."
      },
      {
        "id": "ch5_p3_q5",
        "num": 5,
        "source": "Halliday Ch. 28 – §28-6 & P42",
        "level": "M2",
        "passageId": null,
        "question": "Một dây dẫn cứng uốn thành nửa đường tròn bán kính $R = 25,0\\text{ cm}$ đặt trong mặt phẳng $Oxy$, mang dòng điện $I = 6,00\\text{ A}$ đi từ $A$ sang $B$ (như hình bên). Hệ đặt trong từ trường đều $B = 0,40\\text{ T}$ hướng vuông góc vào trong mặt phẳng $Oxy$ ($\\otimes$). Độ lớn và chiều của hợp lực từ tác dụng lên dây dẫn nửa đường tròn $AB$ là",
        "figure": "assets/figs/ch5_custom_03.png",
        "options": [
          "$1,88\\text{ N}$, hướng lên trên ($+Oy$).",
          "$1,20\\text{ N}$, hướng lên trên ($+Oy$).",
          "$1,20\\text{ N}$, hướng xuống dưới ($-Oy$).",
          "$0,60\\text{ N}$, hướng sang phải ($+Ox$)."
        ],
        "answer": 1,
        "explanation": "Vì từ trường $\\vec{B}$ đều, thay dây nửa đường tròn $AB$ bằng dây dẫn thẳng nối $A$ tới $B$: $\\vec{\\ell}_{AB} = 2R\\,\\vec{i} = 0,50\\,\\vec{i}\\text{ m}$.\nVới $\\vec{B} = -0,40\\,\\vec{k}\\text{ T}$ ($\\otimes$):\n$$\\vec{F} = I\\,\\vec{\\ell}_{AB} \\times \\vec{B} = 6,00\\,(0,50\\,\\vec{i}) \\times (-0,40\\,\\vec{k}) = +1,20\\,\\vec{j}\\text{ N}.$$\nVậy hợp lực có độ lớn $1,20\\text{ N}$ và hướng lên trên ($+Oy$). (Phương án A là bẫy dùng nhầm độ dài cung $\\pi R$.) Chọn B."
      },
      {
        "id": "ch5_p3_q6",
        "num": 6,
        "source": "Giancoli Ch. 20 – P27 & Halliday Ch. 29 – §29-2",
        "level": "M2",
        "passageId": null,
        "question": "Hai dây dẫn thẳng rất dài đặt song song nhau trong không khí cách nhau $d = 12,0\\text{ cm}$, mang hai dòng điện không đổi cùng chiều $I_1 = 4,00\\text{ A}$ và $I_2 = 12,0\\text{ A}$. Phải đặt dây dẫn thẳng thứ ba mang dòng điện $I_3$ song song trong mặt phẳng chứa hai dây trên tại vị trí nào để lực từ tổng hợp tác dụng lên dây thứ ba triệt tiêu?",
        "figure": null,
        "options": [
          "Nằm giữa hai dây, cách dây $I_1$ đoạn $3,0\\text{ cm}$ và cách dây $I_2$ đoạn $9,0\\text{ cm}$.",
          "Nằm giữa hai dây, cách dây $I_1$ đoạn $9,0\\text{ cm}$ và cách dây $I_2$ đoạn $3,0\\text{ cm}$.",
          "Nằm ngoài khoảng hai dây, cách dây $I_1$ đoạn $6,0\\text{ cm}$ về phía đối diện $I_2$.",
          "Nằm ngoài khoảng hai dây, cách dây $I_2$ đoạn $6,0\\text{ cm}$ về phía đối diện $I_1$."
        ],
        "answer": 0,
        "explanation": "Để lực tổng hợp lên dây $I_3$ triệt tiêu thì cảm ứng từ tổng hợp tại vị trí đặt dây $I_3$ phải bằng $\\vec{0}$ (hoặc $\\vec{F}_{13} + \\vec{F}_{23} = \\vec{0}$). Vì $I_1$ và $I_2$ cùng chiều, vị trí cân bằng phải nằm giữa hai dây (cách $I_1$ đoạn $x$, cách $I_2$ đoạn $d - x$):\n$$\\frac{\\mu_0 I_1}{2\\pi x} = \\frac{\\mu_0 I_2}{2\\pi (d - x)} \\implies \\frac{4,00}{x} = \\frac{12,0}{12,0 - x} \\implies 3x = 12,0 - x \\implies x = 3,0\\text{ cm}.$$\nDo đó dây $I_3$ nằm giữa hai dây, cách $I_1$ đoạn $3,0\\text{ cm}$ và cách $I_2$ đoạn $9,0\\text{ cm}$. Chọn A."
      },
      {
        "id": "ch5_p3_q7",
        "num": 7,
        "source": "Halliday Ch. 28 – P57 & P64",
        "level": "M2",
        "passageId": null,
        "question": "Một khung dây phẳng gồm $N = 50$ vòng dây, diện tích mỗi vòng $S = 20,0\\text{ cm}^2$, mang dòng điện $I = 2,00\\text{ A}$, đặt trong từ trường đều $B = 0,40\\text{ T}$ sao cho vectơ pháp tuyến dương (cùng hướng mômen từ $\\vec{p}_m$) hợp với $\\vec{B}$ một góc $\\theta = 30^\\circ$. Độ lớn mômen ngẫu lực từ $M$ và thế năng từ $U_m$ của khung dây lần lượt là",
        "figure": null,
        "options": [
          "$M \\approx 69,3\\text{ mN}\\cdot\\text{m}$ và $U_m = -40,0\\text{ mJ}$.",
          "$M = 40,0\\text{ mN}\\cdot\\text{m}$ và $U_m \\approx +69,3\\text{ mJ}$.",
          "$M \\approx 69,3\\text{ mN}\\cdot\\text{m}$ và $U_m = +40,0\\text{ mJ}$.",
          "$M = 40,0\\text{ mN}\\cdot\\text{m}$ và $U_m \\approx -69,3\\text{ mJ}$."
        ],
        "answer": 3,
        "explanation": "Đổi $S = 20,0\\text{ cm}^2 = 20,0 \\cdot 10^{-4}\\text{ m}^2$.\n- Mômen từ của khung: $p_m = NIS = 50 \\cdot 2,00 \\cdot 20,0 \\cdot 10^{-4} = 0,200\\text{ A}\\cdot\\text{m}^2$.\n- Độ lớn mômen ngẫu lực từ (với $\\theta = (\\vec{p}_m, \\vec{B}) = 30^\\circ$):\n$$M = p_m B\\sin 30^\\circ = 0,200 \\cdot 0,40 \\cdot 0,5 = 0,040\\text{ N}\\cdot\\text{m} = 40,0\\text{ mN}\\cdot\\text{m}.$$\n- Thế năng từ:\n$$U_m = -p_m B\\cos 30^\\circ = -0,200 \\cdot 0,40 \\cdot \\frac{\\sqrt{3}}{2} \\approx -0,0693\\text{ J} = -69,3\\text{ mJ}.$$\nChọn D."
      },
      {
        "id": "ch5_p3_q8",
        "num": 8,
        "source": "Đề cương PH1120 Mục 4.8",
        "level": "M2",
        "passageId": null,
        "question": "Một đoạn dây dẫn thẳng dài $\\ell = 25,0\\text{ cm}$ mang dòng điện không đổi $I = 8,00\\text{ A}$ nằm tựa vuông góc trên hai thanh ray song song trong từ trường đều $B = 0,60\\text{ T}$ hướng vuông góc mặt phẳng hai ray. Khi lực từ đẩy đoạn dây trượt đều một quãng đường $s = 40,0\\text{ cm}$ dọc theo hai ray, công do lực từ thực hiện bằng",
        "figure": null,
        "options": [
          "$0,120\\text{ J}$.",
          "$0,240\\text{ J}$.",
          "$0,480\\text{ J}$.",
          "$0,960\\text{ J}$."
        ],
        "answer": 2,
        "explanation": "Áp dụng công thức công của lực từ $A_t = I\\Delta\\Phi_B = I(B\\ell s)$ (cũng bằng $F_t \\cdot s = (I\\ell B)s$):\n$$A_t = 8,00 \\cdot 0,60 \\cdot 0,250 \\cdot 0,400 = 0,480\\text{ J}.$$\nChọn C."
      },
      {
        "id": "ch5_p3_q9",
        "num": 9,
        "source": "Halliday Ch. 28 – P24 & SP 28.04",
        "level": "M2",
        "passageId": null,
        "question": "Một proton ($m_p$, điện tích $+e$) và một hạt $\\alpha$ ($m_\\alpha \\approx 4m_p$, điện tích $+2e$) được gia tốc từ trạng thái nghỉ qua cùng một hiệu điện thế $U$, rồi cùng bay vuông góc vào một từ trường đều $\\vec{B}$. Tỉ số bán kính quỹ đạo tròn $R_\\alpha / R_p$ bằng",
        "figure": null,
        "options": [
          "$\\sqrt{2}$.",
          "$2$.",
          "$2\\sqrt{2}$.",
          "$1$."
        ],
        "answer": 0,
        "explanation": "Sau khi gia tốc từ trạng thái nghỉ qua hiệu điện thế $U$: $\\dfrac{1}{2}mv^2 = |q|U \\implies v = \\sqrt{\\dfrac{2|q|U}{m}}$.\nBán kính quỹ đạo tròn trong $\\vec{B}$ đều:\n$$R = \\frac{mv}{|q|B} = \\frac{1}{B}\\sqrt{\\frac{2mU}{|q|}} \\propto \\sqrt{\\frac{m}{|q|}}.$$\nDo đó:\n$$\\frac{R_\\alpha}{R_p} = \\sqrt{\\frac{m_\\alpha}{m_p}\\cdot\\frac{q_p}{q_\\alpha}} = \\sqrt{4 \\cdot \\frac{1}{2}} = \\sqrt{2}.$$\nChọn A."
      },
      {
        "id": "ch5_p3_q10",
        "num": 10,
        "source": "Halliday Ch. 28 – P29 & P33",
        "level": "M3",
        "passageId": null,
        "question": "Một electron bay vào vùng từ trường đều $B = 2,00\\text{ mT}$ với tốc độ $v = 8,00 \\cdot 10^6\\text{ m/s}$, sao cho vectơ vận tốc $\\vec{v}$ hợp với $\\vec{B}$ góc $\\alpha = 30^\\circ$. Bước xoắn $h$ của quỹ đạo xoắn ốc mà electron vạch ra xấp xỉ bằng",
        "figure": null,
        "options": [
          "$7,14\\text{ cm}$.",
          "$14,3\\text{ cm}$.",
          "$1,14\\text{ cm}$.",
          "$12,4\\text{ cm}$."
        ],
        "answer": 3,
        "explanation": "Bước xoắn của quỹ đạo xoắn ốc:\n$$h = v_{\\parallel} T = (v\\cos\\alpha)\\cdot\\frac{2\\pi m_e}{eB}.$$\nThay số với $m_e = 9,10 \\cdot 10^{-31}\\text{ kg}$, $e = 1,60 \\cdot 10^{-19}\\text{ C}$, $B = 2,00\\cdot 10^{-3}\\text{ T}$, $\\alpha = 30^\\circ$ và $\\pi = 3,14$:\n$$h = \\frac{2 \\cdot 3,14 \\cdot 9,10\\cdot 10^{-31} \\cdot 8,00\\cdot 10^6 \\cdot \\cos 30^\\circ}{1,60\\cdot 10^{-19} \\cdot 2,00\\cdot 10^{-3}} \\approx 0,1237\\text{ m} \\approx 12,4\\text{ cm}.$$\n(Lưu ý bẫy: $7,14\\text{ cm}$ là thay nhầm $\\sin 30^\\circ$; $14,3\\text{ cm}$ là quên $\\cos 30^\\circ$; $1,14\\text{ cm}$ là bán kính $R$.) Chọn D."
      },
      {
        "id": "ch5_p3_q11",
        "num": 11,
        "source": "Halliday Ch. 28 – §28-2 & P76",
        "level": "M3",
        "passageId": null,
        "question": "Trong một bộ lọc vận tốc Wien (hình bên), hai bản tụ phẳng song song tạo điện trường đều $E = 1,50 \\cdot 10^4\\text{ V/m}$ hướng thẳng đứng xuống dưới ($-Oy$), đặt trong từ trường đều $B = 0,25\\text{ T}$ hướng vuông góc vào mặt phẳng trang giấy ($\\otimes$). Nếu giữ nguyên $E, B$ và phóng một hạt mang điện dương bay vào dọc theo $+Ox$ với tốc độ $v' = 8,00 \\cdot 10^4\\text{ m/s}$ thì ngay khi vào bộ lọc, hạt sẽ",
        "figure": "assets/figs/ch5_custom_04.png",
        "options": [
          "truyền thẳng không bị lệch vì lực điện luôn cân bằng lực từ với mọi tốc độ.",
          "bị lệch lên trên (về phía $+Oy$) vì lực từ thắng lực điện ($v' > v_0 = 6,00 \\cdot 10^4\\text{ m/s}$).",
          "bị lệch xuống dưới (về phía $-Oy$) vì lực điện thắng lực từ ($v' > v_0 = 6,00 \\cdot 10^4\\text{ m/s}$).",
          "bị lệch lên trên vì tốc độ lọc cân bằng là $v_0 = 3,75 \\cdot 10^3\\text{ m/s}$."
        ],
        "answer": 1,
        "explanation": "Xét hạt mang điện tích $q > 0$ bay vào dọc theo $+Ox$:\n- Lực điện $\\vec{F}_E = q\\vec{E}$ hướng thẳng đứng xuống dưới ($-Oy$).\n- Lực từ $\\vec{F}_B = q(\\vec{v}' \\times \\vec{B})$: vì $\\vec{v}'$ hướng $+Ox$ và $\\vec{B}$ hướng vào trong ($-Oz$), tích có hướng $\\vec{i} \\times (-\\vec{k}) = +\\vec{j}$, nên $\\vec{F}_B$ hướng lên trên ($+Oy$).\n- Tốc độ lọc cân bằng: $v_0 = \\dfrac{E}{B} = \\dfrac{1,50\\cdot 10^4}{0,25} = 6,00 \\cdot 10^4\\text{ m/s}$.\n- Vì $v' = 8,00 \\cdot 10^4\\text{ m/s} > v_0$, ta có $F_B = qv'B > qv_0 B = qE = F_E$: lực từ thắng lực điện nên hạt bị lệch lên trên ($+Oy$). Chọn B."
      },
      {
        "id": "ch5_p3_q12",
        "num": 12,
        "source": "Halliday Ch. 28 – P37 & P38",
        "level": "M3",
        "passageId": null,
        "question": "Một máy gia tốc cyclotron dùng để gia tốc hạt đơteri ($m_d \\approx 2m_p = 3,34 \\cdot 10^{-27}\\text{ kg}$, điện tích $q = +e$) trong từ trường đều $B = 1,50\\text{ T}$, bán kính vùng từ trường cực đại của hai hộp chữ D là $R_{\\max} = 40,0\\text{ cm}$. Động năng cực đại của chùm hạt đơteri thu được xấp xỉ bằng",
        "figure": null,
        "options": [
          "$4,31\\text{ MeV}$.",
          "$17,2\\text{ MeV}$.",
          "$8,62\\text{ MeV}$.",
          "$2,16\\text{ MeV}$."
        ],
        "answer": 2,
        "explanation": "Động năng cực đại của hạt trong máy gia tốc cyclotron:\n$$K_{\\max} = \\frac{q^2 B^2 R_{\\max}^2}{2m_d} = \\frac{(1,60\\cdot 10^{-19})^2 \\cdot 1,50^2 \\cdot 0,400^2}{2 \\cdot 3,34\\cdot 10^{-27}} \\approx 1,380 \\cdot 10^{-12}\\text{ J}.$$\nĐổi sang $\\text{MeV}$ (chia cho $1,60\\cdot 10^{-13}\\text{ J/MeV}$):\n$$K_{\\max} = \\frac{1,380 \\cdot 10^{-12}}{1,60\\cdot 10^{-13}} \\approx 8,62\\text{ MeV}.$$\nChọn C."
      },
      {
        "id": "ch5_p3_q13",
        "num": 13,
        "source": "Chùm ngữ cảnh 1 – PH1120",
        "level": "M2",
        "passageId": "g1",
        "question": "Độ lớn và hướng của hợp lực từ $\\vec{F}$ do dây $I_1$ tác dụng lên khung vuông $ABCD$ bằng",
        "figure": null,
        "options": [
          "$106,7\\ \\mu\\text{N}$, hướng sang trái (hút về phía dây thẳng).",
          "$53,3\\ \\mu\\text{N}$, hướng sang phải (đẩy ra xa dây thẳng).",
          "$80,0\\ \\mu\\text{N}$, hướng sang trái (hút về phía dây thẳng).",
          "$53,3\\ \\mu\\text{N}$, hướng sang trái (hút về phía dây thẳng)."
        ],
        "answer": 3,
        "explanation": "Hai cạnh ngang $AB$ và $CD$ chịu hai lực ngược chiều, cùng độ lớn nên triệt tiêu nhau ($\\vec{F}_{AB} + \\vec{F}_{CD} = \\vec{0}$).\n- Cạnh gần $DA$ ($r = d = 0,05\\text{ m}$, cùng chiều $I_1 \\Rightarrow$ hút sang trái):\n$$F_{DA} = \\frac{\\mu_0 I_1 I_2 a}{2\\pi d} = 2\\cdot 10^{-7}\\cdot \\frac{20,0 \\cdot 10,0 \\cdot 0,10}{0,05} = 80,0\\ \\mu\\text{N}.$$\n- Cạnh xa $BC$ ($r = d + a = 0,15\\text{ m}$, ngược chiều $I_1 \\Rightarrow$ đẩy sang phải):\n$$F_{BC} = \\frac{\\mu_0 I_1 I_2 a}{2\\pi (d + a)} = 2\\cdot 10^{-7}\\cdot \\frac{20,0 \\cdot 10,0 \\cdot 0,10}{0,15} = 26,67\\ \\mu\\text{N}.$$\n- Hợp lực từ tác dụng lên khung: $F = F_{DA} - F_{BC} = 80,0 - 26,67 = 53,3\\ \\mu\\text{N}$, hướng sang trái (hút về phía dây thẳng). Chọn D."
      },
      {
        "id": "ch5_p3_q14",
        "num": 14,
        "source": "Chùm ngữ cảnh 1 – PH1120",
        "level": "M3",
        "passageId": "g1",
        "question": "Giữ nguyên các dòng điện $I_1, I_2$, người ta kéo tịnh tiến khung dây ra xa dây thẳng tới vị trí mới có cạnh gần $DA$ cách dây đoạn $d' = 15,0\\text{ cm}$. Công của lực từ thực hiện trong quá trình dịch chuyển này xấp xỉ bằng",
        "figure": null,
        "options": [
          "$-2,35\\ \\mu\\text{J}$.",
          "$+2,35\\ \\mu\\text{J}$.",
          "$-4,39\\ \\mu\\text{J}$.",
          "$-1,62\\ \\mu\\text{J}$."
        ],
        "answer": 0,
        "explanation": "Chọn pháp tuyến dương $\\vec{n}$ của khung thuận với chiều dòng $I_2$ (chiều kim đồng hồ) thì $\\vec{n}$ hướng vào trong ($\\otimes$), cùng chiều với $\\vec{B}_1 \\implies \\Phi_B > 0$:\n$$\\Phi_B(r_0) = \\frac{\\mu_0 I_1 a}{2\\pi}\\ln\\left(\\frac{r_0 + a}{r_0}\\right) = 2\\cdot 10^{-7}\\cdot 20,0 \\cdot 0,10\\ln\\left(\\frac{r_0 + a}{r_0}\\right) = 4,00\\cdot 10^{-7}\\ln\\left(\\frac{r_0 + a}{r_0}\\right)\\text{ (Wb)}.$$\n- Ban đầu ($d = 5,0\\text{ cm}$): $\\Phi_1 = 4,00\\cdot 10^{-7}\\ln\\dfrac{15}{5} = 4,00\\cdot 10^{-7}\\ln 3 \\approx 4,394\\cdot 10^{-7}\\text{ Wb}$.\n- Lúc sau ($d' = 15,0\\text{ cm}$): $\\Phi_2 = 4,00\\cdot 10^{-7}\\ln\\dfrac{25}{15} = 4,00\\cdot 10^{-7}\\ln\\dfrac{5}{3} \\approx 2,043\\cdot 10^{-7}\\text{ Wb}$.\n- Công của lực từ:\n$$A_t = I_2(\\Phi_2 - \\Phi_1) = 10,0 \\cdot (2,043 - 4,394)\\cdot 10^{-7} \\approx -2,35 \\cdot 10^{-6}\\text{ J} = -2,35\\ \\mu\\text{J}.$$\nChọn A."
      },
      {
        "id": "ch5_p3_q15",
        "num": 15,
        "source": "Chùm ngữ cảnh 2 – PH1120",
        "level": "M2",
        "passageId": "g2",
        "question": "Độ lớn hiệu điện thế Hall $U_H$ xuất hiện giữa hai mép bên ($+Oy$ và $-Oy$) của bản kim loại xấp xỉ bằng",
        "figure": null,
        "options": [
          "$7,81\\ \\mu\\text{V}$.",
          "$0,156\\ \\mu\\text{V}$.",
          "$3,91\\ \\mu\\text{V}$.",
          "$1,95\\ \\mu\\text{V}$."
        ],
        "answer": 2,
        "explanation": "Áp dụng công thức hiệu ứng Hall (với bề dày dọc $\\vec{B}$ là $d = 0,40\\text{ mm} = 0,40 \\cdot 10^{-3}\\text{ m}$):\n$$U_H = \\frac{IB}{ned} = \\frac{16,0 \\cdot 1,25}{8,00\\cdot 10^{28} \\cdot 1,60\\cdot 10^{-19} \\cdot 0,40\\cdot 10^{-3}} = \\frac{20,0}{5,12\\cdot 10^6} \\approx 3,91 \\cdot 10^{-6}\\text{ V} = 3,91\\ \\mu\\text{V}.$$\nChọn C."
      },
      {
        "id": "ch5_p3_q16",
        "num": 16,
        "source": "Chùm ngữ cảnh 2 – PH1120",
        "level": "M3",
        "passageId": "g2",
        "question": "Cường độ điện trường Hall $E_H$ bên trong bản kim loại và tốc độ trôi trung bình $v_d$ của các electron tự do lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$E_H \\approx 9,77 \\cdot 10^{-3}\\text{ V/m}$ và $v_d \\approx 7,81\\text{ mm/s}$.",
          "$E_H \\approx 3,91 \\cdot 10^{-4}\\text{ V/m}$ và $v_d \\approx 0,313\\text{ mm/s}$.",
          "$E_H \\approx 3,91 \\cdot 10^{-4}\\text{ V/m}$ và $v_d \\approx 0,488\\text{ mm/s}$.",
          "$E_H \\approx 1,95 \\cdot 10^{-4}\\text{ V/m}$ và $v_d \\approx 0,156\\text{ mm/s}$."
        ],
        "answer": 1,
        "explanation": "- Cường độ điện trường Hall (chia cho bề rộng $w = 1,00\\text{ cm} = 0,010\\text{ m}$ dọc phương đo $U_H$, không chia cho bề dày $d$!):\n$$E_H = \\frac{U_H}{w} = \\frac{3,906\\cdot 10^{-6}}{0,010} \\approx 3,91 \\cdot 10^{-4}\\text{ V/m}.$$\n- Từ điều kiện cân bằng lực ở trạng thái dừng $eE_H = ev_d B$, suy ra tốc độ trôi trung bình:\n$$v_d = \\frac{E_H}{B} = \\frac{3,906\\cdot 10^{-4}}{1,25} \\approx 3,125 \\cdot 10^{-4}\\text{ m/s} \\approx 0,313\\text{ mm/s}.$$\nChọn B."
      }
    ]
  },
  "part4": {
    "id": "p4",
    "title": "PHẦN IV. BÀI TẬP TỰ LUẬN CHUẨN FORM THI CK PH1120 (04 BÀI) (Mỗi bài 2,0 điểm: a) Lý thuyết + b) Bài tập)",
    "essays": [
      {
        "num": 1,
        "title": "BÀI 1 (2,0 điểm – Đề cương PH1120 Mục 4.6 & Halliday Ch. 28)",
        "partA_prompt": "a) (1,0 điểm – Lý thuyết) Phát biểu và viết biểu thức định luật Ampère về lực từ tác dụng lên phần tử dòng điện. Thiết lập biểu thức lực tương tác trên một đơn vị chiều dài giữa hai dây dẫn thẳng rất dài song song đặt trong chân không mang dòng điện $I_1, I_2$ cách nhau đoạn $d$, từ đó nêu định nghĩa đơn vị Ampe ($\\text{A}$).",
        "partA_solution": "1. Định luật Ampère:\nLực từ $\\mathrm{d}\\vec{F}$ tác dụng lên một phần tử dòng điện $I\\,\\mathrm{d}\\vec{\\ell}$ đặt trong từ trường có cảm ứng từ $\\vec{B}$ được xác định bởi:\n$$\\mathrm{d}\\vec{F} = I\\,\\mathrm{d}\\vec{\\ell} \\times \\vec{B}, \\qquad \\mathrm{d}F = I\\,\\mathrm{d}\\ell\\,B\\sin\\theta,$$\nvới $\\theta = (\\mathrm{d}\\vec{\\ell}, \\vec{B})$.\n- Điểm đặt: tại phần tử dòng điện.\n- Phương: vuông góc với mặt phẳng chứa $\\mathrm{d}\\vec{\\ell}$ và $\\vec{B}$.\n- Chiều: xác định theo quy tắc bàn tay trái hoặc quy tắc tích có hướng (tam diện thuận $\\mathrm{d}\\vec{\\ell}, \\vec{B}, \\mathrm{d}\\vec{F}$).\n\n2. Thiết lập lực tương tác giữa hai dòng thẳng dài song song:\nXét hai dây dẫn thẳng rất dài song song đặt trong chân không cách nhau $d$, mang các dòng điện không đổi $I_1, I_2$.\n- Theo định luật Biot–Savart (hoặc Ampère), dòng $I_1$ gây ra tại mọi điểm trên dây 2 cảm ứng từ $\\vec{B}_1$ vuông góc với mặt phẳng chứa hai dây, độ lớn:\n$$B_1 = \\frac{\\mu_0 I_1}{2\\pi d}.$$\n- Vì dây 2 vuông góc với $\\vec{B}_1$ ($\\theta = 90^\\circ$), lực từ tác dụng lên đoạn chiều dài $\\ell$ của dây 2 là:\n$$F_{12} = I_2 \\ell B_1 = \\frac{\\mu_0 I_1 I_2}{2\\pi d}\\ell \\implies \\frac{F}{\\ell} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}.$$\n- Theo quy tắc bàn tay trái: hai dòng cùng chiều hút nhau, ngược chiều đẩy nhau (tương tự $\\vec{F}_{21} = -\\vec{F}_{12}$).\n\n3. Định nghĩa cổ điển đơn vị Ampe (A):\nCho $I_1 = I_2 = 1\\text{ A}$, $d = 1\\text{ m}$ trong chân không $\\Rightarrow \\dfrac{F}{\\ell} = \\dfrac{4\\pi \\cdot 10^{-7}}{2\\pi \\cdot 1} = 2 \\cdot 10^{-7}\\text{ N/m}$. Vậy 1 Ampe là cường độ của một dòng điện không đổi chạy trong hai dây dẫn thẳng song song, dài vô hạn, tiết diện tròn không đáng kể, đặt cách nhau $1\\text{ m}$ trong chân không, tạo ra giữa hai dây một lực tương tác bằng $2 \\cdot 10^{-7}\\text{ N}$ trên mỗi mét chiều dài.",
        "partB_prompt": "b) (1,0 điểm – Bài tập) Hai thanh ray dẫn điện nằm ngang song song đặt cách nhau $\\ell = 30,0\\text{ cm}$, nối với nguồn không đổi tạo dòng điện ổn định $I = 5,00\\text{ A}$ chạy qua một thanh đồng khối lượng $m = 50,0\\text{ g}$ đặt vuông góc trên hai ray (nhìn mặt cắt dọc thanh, dòng điện hướng vào trong mặt phẳng hình vẽ $\\otimes$). Hệ đặt trong từ trường đều $B = 0,40\\text{ T}$ hướng hợp với phương thẳng đứng hướng lên ($+Oy$) một góc $\\theta = 30^\\circ$ nghiêng về phía $-Ox$ như hình vẽ. Biết hệ số ma sát trượt giữa thanh và ray là $\\mu = 0,20$.\n(i) Xác định phương, chiều, độ lớn lực từ $\\vec{F}_t$ tác dụng lên thanh và phản lực pháp tuyến $N$ của hai ray.\n(ii) Tính gia tốc $a$ của thanh đồng và công của lực từ thực hiện khi thanh trượt được quãng đường $s = 1,20\\text{ m}$.",
        "partB_figure": "assets/figs/ch5_custom_05.png",
        "partB_solution": "(i) Xác định lực từ $\\vec{F}_t$ và phản lực pháp tuyến $N$:\n- Thanh đồng đặt vuông góc với mặt phẳng cắt chứa $\\vec{B}$, nên $\\vec{\\ell} \\perp \\vec{B}$ ($\\sin 90^\\circ = 1$). Độ lớn lực từ:\n$$F_t = I\\ell B = 5,00 \\cdot 0,300 \\cdot 0,40 = 0,600\\text{ N}.$$\n- Phương, chiều: theo quy tắc bàn tay trái (hoặc tích có hướng với $\\vec{\\ell}$ dọc $-Oz$ và $\\vec{B}$ nghiêng $\\theta = 30^\\circ$ từ $+Oy$ sang $-Ox$), $\\vec{F}_t \\perp \\vec{B}$ nằm trong mặt phẳng cắt, hướng xiên lên trên về phía $+Ox$, hợp với phương ngang $+Ox$ một góc $\\theta = 30^\\circ$ (như hình vẽ).\n- Chiếu phương trình động lực học lên phương thẳng đứng $+Oy$ (thanh không rời ray, $a_y = 0$):\n$$N + F_t\\sin\\theta - P = 0 \\implies N = mg - F_t\\sin 30^\\circ = 0,050 \\cdot 9,81 - 0,600 \\cdot 0,5 = 0,4905 - 0,300 = 0,1905\\text{ N} \\approx 0,191\\text{ N}.$$\n\n(ii) Tính gia tốc $a$ và công của lực từ $A_t$:\n- Lực ma sát trượt ngược chiều chuyển động ($-Ox$):\n$$F_{ms} = \\mu N = 0,20 \\cdot 0,1905 = 0,0381\\text{ N}.$$\n- Thành phần ngang của lực từ: $F_{tx} = F_t\\cos 30^\\circ = 0,600 \\cdot \\dfrac{\\sqrt{3}}{2} \\approx 0,5196\\text{ N} > F_{ms}$ nên thanh trượt nhanh dần đều theo $+Ox$ với gia tốc:\n$$a = \\frac{F_t\\cos\\theta - F_{ms}}{m} = \\frac{0,5196 - 0,0381}{0,050} = \\frac{0,4815}{0,050} \\approx 9,63\\text{ m/s}^2.$$\n- Công của lực từ khi thanh trượt quãng đường $s = 1,20\\text{ m}$:\n$$A_t = (F_t\\cos\\theta)\\,s = 0,5196 \\cdot 1,20 \\approx 0,624\\text{ J}.$$\n(Kiểm chứng theo $A_t = I\\Delta\\Phi_B = I(B\\cos 30^\\circ)\\ell s = 5,00 \\cdot 0,40\\cos 30^\\circ \\cdot 0,300 \\cdot 1,20 \\approx 0,624\\text{ J}$ — hoàn toàn khớp!)"
      },
      {
        "num": 2,
        "title": "BÀI 2 (2,0 điểm – Đề cương PH1120 Mục 4.6 & 4.8)",
        "partA_prompt": "a) (1,0 điểm – Lý thuyết) Định nghĩa vectơ mômen từ $\\vec{p}_m$ của khung dây mang dòng điện $I$ và viết biểu thức mômen ngẫu lực từ $\\vec{M}$ tác dụng lên khung trong từ trường đều $\\vec{B}$. Thiết lập biểu thức công của lực từ $A_t = I(\\Phi_{B2} - \\Phi_{B1})$ khi dịch chuyển một đoạn dây dẫn mang dòng không đổi $I$ trong từ trường bất kỳ.",
        "partA_solution": "1. Vectơ mômen từ & Mômen ngẫu lực từ:\n- Vectơ mômen từ của một khung dây phẳng diện tích $S$ gồm $N$ vòng mang dòng điện $I$ được định nghĩa là:\n$$\\vec{p}_m = NIS\\,\\vec{n},$$\ntrong đó $\\vec{n}$ là vectơ đơn vị pháp tuyến dương của mặt phẳng khung xác định theo quy tắc nắm tay phải (hay quy tắc vặn nút chai) thuận với chiều dòng điện $I$. Đơn vị của $p_m$ là $\\text{A}\\cdot\\text{m}^2$ (hoặc $\\text{J/T}$).\n- Khi đặt khung trong từ trường đều $\\vec{B}$, khung chịu mômen ngẫu lực từ:\n$$\\vec{M} = \\vec{p}_m \\times \\vec{B}, \\qquad M = NIBS\\sin\\theta \\quad (\\theta = (\\vec{p}_m, \\vec{B})).$$\n\n2. Thiết lập công của lực từ $A_t = I(\\Phi_{B2} - \\Phi_{B1})$:\n- Xét đoạn dây thẳng $MN$ có vectơ chiều dài $\\vec{\\ell}$ mang dòng điện không đổi $I$, dịch chuyển tịnh tiến một đoạn vô cùng bé $\\mathrm{d}\\vec{r}$ trong từ trường bất kỳ $\\vec{B}$.\n- Lực từ tác dụng lên đoạn dây là $\\vec{F} = I\\,\\vec{\\ell} \\times \\vec{B}$. Công nguyên tố của lực từ:\n$$\\mathrm{d}A = \\vec{F} \\cdot \\mathrm{d}\\vec{r} = I(\\vec{\\ell} \\times \\vec{B}) \\cdot \\mathrm{d}\\vec{r}.$$\n- Áp dụng tính chất hoán vị vòng quanh của tích hỗn tạp:\n$$\\mathrm{d}A = I\\,\\vec{B} \\cdot (\\mathrm{d}\\vec{r} \\times \\vec{\\ell}).$$\n- Đại lượng $\\mathrm{d}\\vec{S} = \\mathrm{d}\\vec{r} \\times \\vec{\\ell}$ có độ lớn bằng diện tích hình bình hành mà đoạn dây quét được và hướng theo pháp tuyến dương $\\vec{n}$ thuận với chiều dòng điện khép kín qua $MN$. Do đó $\\vec{B} \\cdot \\mathrm{d}\\vec{S} = \\mathrm{d}\\Phi_B$ là từ thông gửi qua diện tích quét (chính là độ biến thiên từ thông qua mạch).\n- Lấy tích phân dọc theo quá trình dịch chuyển từ trạng thái (1) sang trạng thái (2) với $I = \\text{const}$:\n$$A_t = \\int_{(1)}^{(2)} I\\,\\mathrm{d}\\Phi_B = I(\\Phi_{B2} - \\Phi_{B1}) = I\\Delta\\Phi_B.$$",
        "partB_prompt": "b) (1,0 điểm – Bài tập) Một khung dây dẫn cứng hình chữ nhật $MNPQ$ gồm $N = 10$ vòng dây, kích thước $MN = a = 20,0\\text{ cm}$, $NP = b = 10,0\\text{ cm}$, khối lượng $m = 100\\text{ g}$, mang dòng điện không đổi $I = 1,00\\text{ A}$. Khung được treo quanh trục nằm ngang cố định đi qua cạnh trên $MN$ và đặt trong từ trường đều $B = 0,25\\text{ T}$ hướng thẳng đứng lên trên (mặt cắt nhìn dọc cạnh $MN$ như hình bên).\n(i) Xác định góc lệch cân bằng bền $\\varphi_0$ của mặt phẳng khung dây so với phương thẳng đứng hướng xuống.\n(ii) Tính công của lực từ thực hiện khi khung quay từ vị trí thẳng đứng ($\\varphi = 0^\\circ$) tới vị trí nằm ngang ($\\varphi = 90^\\circ$, $\\vec{p}_m \\uparrow\\uparrow \\vec{B}$).",
        "partB_figure": "assets/figs/ch5_p10_f16.png",
        "partB_solution": "(i) Xác định góc lệch cân bằng bền $\\varphi_0$:\n- Diện tích mỗi vòng: $S = ab = 0,20 \\cdot 0,10 = 0,020\\text{ m}^2$.\n- Độ lớn mômen từ của khung: $p_m = NIS = 10 \\cdot 1,00 \\cdot 0,020 = 0,200\\text{ A}\\cdot\\text{m}^2$.\n- Khi mặt phẳng khung hợp với phương thẳng đứng hướng xuống góc $\\varphi_0$, vectơ $\\vec{p}_m$ (vuông góc mặt phẳng khung) hợp với $\\vec{B}$ (thẳng đứng lên trên) góc $\\theta = 90^\\circ - \\varphi_0$.\n- Xét mômen các lực đối với trục quay cố định $MN$:\n  + Mômen ngẫu lực từ (làm khung quay ngược chiều kim đồng hồ nâng lên): $M_t = p_m B\\sin(90^\\circ - \\varphi_0) = NIabB\\cos\\varphi_0$ (kiểm chứng: lực từ lên cạnh dưới $PQ$ là $F_{PQ} = NIaB$ hướng ngang sang phải, cánh tay đòn đối với $MN$ là $b\\cos\\varphi_0 \\Rightarrow M_t = NIabB\\cos\\varphi_0$).\n  + Mômen trọng lực $\\vec{P}$ đặt tại tâm khung (cách trục $MN$ đoạn $b/2$, kéo khung quay thuận chiều kim đồng hồ xuống): $M_P = mg\\dfrac{b}{2}\\sin\\varphi_0$.\n- Điều kiện cân bằng quay ($M_P = M_t$):\n$$mg\\frac{b}{2}\\sin\\varphi_0 = NIabB\\cos\\varphi_0 \\implies \\tan\\varphi_0 = \\frac{2NIaB}{mg} = \\frac{2 \\cdot 10 \\cdot 1,00 \\cdot 0,20 \\cdot 0,25}{0,100 \\cdot 9,81} = \\frac{1,00}{0,981} \\approx 1,0194.$$\n$$\\implies \\varphi_0 \\approx 45,55^\\circ \\approx 45,6^\\circ.$$\n(Vị trí này bền vì nếu tăng $\\varphi > \\varphi_0$ thì $M_P > M_t$ kéo khung về lại $\\varphi_0$, và ngược lại.)\n\n(ii) Công của lực từ khi khung quay từ $\\varphi = 0^\\circ$ đến $\\varphi = 90^\\circ$:\n- Tại $\\varphi_1 = 0^\\circ$ (thẳng đứng): $\\vec{p}_m \\perp \\vec{B} \\implies \\Phi_{B1} = 0$.\n- Tại $\\varphi_2 = 90^\\circ$ (nằm ngang, $\\vec{p}_m \\uparrow\\uparrow \\vec{B}$): tổng từ thông gửi qua $N$ vòng là $\\Phi_{B2} = NBS = 10 \\cdot 0,25 \\cdot 0,020 = 0,050\\text{ Wb}$.\n- Công của lực từ:\n$$A_t = I(\\Phi_{B2} - \\Phi_{B1}) = p_m B(\\cos 0^\\circ - \\cos 90^\\circ) = 0,200 \\cdot 0,25 = 0,050\\text{ J} = 50,0\\text{ mJ}.$$"
      },
      {
        "num": 3,
        "title": "BÀI 3 (2,0 điểm – Đề cương PH1120 Mục 4.7 & Halliday Ch. 28)",
        "partA_prompt": "a) (1,0 điểm – Lý thuyết) Viết biểu thức vectơ lực Lorentz tác dụng lên hạt điện tích $q$ chuyển động với vận tốc $\\vec{v}$ trong từ trường $\\vec{B}$. Thiết lập biểu thức bán kính quỹ đạo tròn $R$, chu kỳ quay $T$ của hạt khi $\\vec{v} \\perp \\vec{B}$ đều, và giải thích vì sao từ trường thuần túy không làm thay đổi động năng của hạt.",
        "partA_solution": "1. Biểu thức vectơ lực Lorentz:\nHạt mang điện tích $q$ chuyển động với vận tốc $\\vec{v}$ trong từ trường $\\vec{B}$ chịu lực từ Lorentz:\n$$\\vec{F}_L = q(\\vec{v} \\times \\vec{B}), \\qquad F_L = |q|vB\\sin(\\vec{v}, \\vec{B}).$$\n\n2. Thiết lập bán kính $R$ và chu kỳ $T$ khi $\\vec{v} \\perp \\vec{B}$ đều:\n- Vì $\\vec{v} \\perp \\vec{B}$ nên $F_L = |q|vB$ không đổi về độ lớn và luôn vuông góc với $\\vec{v}$ trong mặt phẳng vuông góc $\\vec{B}$, đóng vai trò lực hướng tâm giữ hạt chuyển động tròn đều:\n$$F_L = ma_{ht} \\iff |q|vB = \\frac{mv^2}{R} \\implies R = \\frac{mv}{|q|B}.$$\n- Chu kỳ chuyển động tròn đều (thời gian đi hết một vòng $2\\pi R$):\n$$T = \\frac{2\\pi R}{v} = \\frac{2\\pi m}{|q|B}.$$\n(Chu kỳ $T$ hoàn toàn độc lập với tốc độ $v$ và bán kính $R$ ở chế độ phi tương đối tính.)\n\n3. Giải thích vì sao từ trường thuần túy bảo toàn động năng:\n- Công nguyên tố do lực Lorentz thực hiện trong thời gian $\\mathrm{d}t$ (ứng với độ dời $\\mathrm{d}\\vec{r} = \\vec{v}\\,\\mathrm{d}t$) là:\n$$\\mathrm{d}A = \\vec{F}_L \\cdot \\mathrm{d}\\vec{r} = q(\\vec{v} \\times \\vec{B}) \\cdot \\vec{v}\\,\\mathrm{d}t \\equiv 0$$\nvì vectơ $\\vec{v} \\times \\vec{B}$ luôn vuông góc với $\\vec{v}$.\n- Theo định lý động năng: $\\mathrm{d}K = \\mathrm{d}A = 0 \\implies K = \\dfrac{1}{2}mv^2 = \\text{const}$. Từ trường tĩnh thuần túy chỉ làm đổi hướng vectơ vận tốc chứ không làm thay đổi độ lớn tốc độ và động năng của hạt.",
        "partB_prompt": "b) (1,0 điểm – Bài tập) Một hạt nhân ${}^4\\text{He}^{2+}$ (hạt $\\alpha$: $q = +2e = 3,20 \\cdot 10^{-19}\\text{ C}$, $m_\\alpha = 6,68 \\cdot 10^{-27}\\text{ kg}$) được gia tốc từ trạng thái nghỉ qua hiệu điện thế $U = 4,00\\text{ kV}$, rồi bay dọc trục $+Ox$ qua gốc $O(0; 0)$ đi vuông góc vào nửa không gian $x \\ge 0$ có từ trường đều $B = 0,20\\text{ T}$ hướng vuông góc vào trong mặt phẳng $Oxy$ ($\\otimes$, hình vẽ).\n(i) Tính tốc độ $v$ của hạt $\\alpha$ khi đi vào miền từ trường và bán kính quỹ đạo $R$.\n(ii) Xác định tọa độ điểm hạt $\\alpha$ thoát ra khỏi miền từ trường (cắt biên $x = 0$) và thời gian hạt lưu lại trong miền từ trường.",
        "partB_figure": "assets/figs/ch5_p11_f17.png",
        "partB_solution": "(i) Tính tốc độ $v$ và bán kính quỹ đạo $R$:\n- Định lý động năng trong giai đoạn gia tốc từ trạng thái nghỉ qua hiệu điện thế $U = 4,00\\text{ kV} = 4000\\text{ V}$:\n$$\\frac{1}{2}m_\\alpha v^2 = qU \\implies v = \\sqrt{\\frac{2qU}{m_\\alpha}} = \\sqrt{\\frac{2 \\cdot 3,20\\cdot 10^{-19} \\cdot 4000}{6,68\\cdot 10^{-27}}} \\approx 6,19 \\cdot 10^5\\text{ m/s}.$$\n- Bán kính quỹ đạo tròn trong miền từ trường đều $B = 0,20\\text{ T}$ ($\\vec{v} \\perp \\vec{B}$):\n$$R = \\frac{m_\\alpha v}{qB} = \\frac{6,68\\cdot 10^{-27} \\cdot 6,191\\cdot 10^5}{3,20\\cdot 10^{-19} \\cdot 0,20} \\approx 6,46 \\cdot 10^{-2}\\text{ m} = 6,46\\text{ cm}.$$\n\n(ii) Tọa độ điểm thoát và thời gian lưu lại:\n- Tại gốc $O(0;0)$: $\\vec{v}$ dọc $+Ox$ ($\\vec{i}$), $\\vec{B}$ hướng vào trong ($-\\vec{k}$), $q > 0 \\implies \\vec{F}_L = q(\\vec{v} \\times \\vec{B}) \\propto \\vec{i} \\times (-\\vec{k}) = +\\vec{j}$ (hướng dọc $+Oy$).\n- Do đó hạt $\\alpha$ vạch đúng nửa đường tròn tâm $C(0; R)$ nằm trong miền $x \\ge 0$ và cắt lại biên $x = 0$ (bay ngược ra theo $-Ox$) tại điểm có tọa độ:\n$$x = 0, \\qquad y = 2R \\approx 12,9\\text{ cm} \\quad (\\text{chính xác } 12,92\\text{ cm}) \\implies M(0;\\, 12,9\\text{ cm}).$$\n- Thời gian hạt lưu lại trong miền từ trường bằng đúng nửa chu kỳ quay:\n$$t = \\frac{T}{2} = \\frac{\\pi m_\\alpha}{qB} = \\frac{3,14 \\cdot 6,68\\cdot 10^{-27}}{3,20\\cdot 10^{-19} \\cdot 0,20} \\approx 3,28 \\cdot 10^{-7}\\text{ s} = 328\\text{ ns}.$$"
      },
      {
        "num": 4,
        "title": "BÀI 4 (2,0 điểm – Đề cương PH1120 Mục 4.7 & Giancoli Ch. 20)",
        "partA_prompt": "a) (1,0 điểm – Lý thuyết) Trình bày bản chất vật lý của hiệu ứng Hall khi đặt một bản dẫn mỏng mang dòng điện trong từ trường vuông góc và thiết lập biểu thức hiệu điện thế Hall $U_H = \\dfrac{IB}{n|q|d}$. Giải thích cách xác định dấu của hạt tải điện nhờ hiệu ứng này.",
        "partA_solution": "1. Bản chất vật lý của hiệu ứng Hall:\n- Khi cho dòng điện không đổi $I$ chạy dọc theo một bản dẫn mỏng (bề rộng $w$, bề dày $d$) đặt vuông góc với từ trường đều $\\vec{B}$ (dọc theo chiều dày $d$), các hạt tải điện chuyển động có hướng với vận tốc trôi $\\vec{v}_d$ sẽ chịu tác dụng của lực từ Lorentz $\\vec{F}_L = q(\\vec{v}_d \\times \\vec{B})$ vuông góc với cả $\\vec{v}_d$ và $\\vec{B}$.\n- Lực Lorentz đẩy các hạt tải lệch về một mép bên của bản, làm tích tụ điện tích trái dấu ở hai mép đối diện (cách nhau khoảng $w$), từ đó sinh ra điện trường ngang Hall $\\vec{E}_H$ và hiệu điện thế Hall $U_H = E_H w$.\n- Quá trình tích tụ dừng lại khi lực điện trường Hall cân bằng đúng với lực từ Lorentz (trạng thái dừng).\n\n2. Thiết lập biểu thức $U_H = \\dfrac{IB}{n|q|d}$:\n- Ở trạng thái dừng:\n$$|q|E_H = |q|v_d B \\implies E_H = v_d B \\implies U_H = E_H w = v_d B w.$$\n- Mặt khác, cường độ dòng điện qua tiết diện ngang $S = wd$ liên hệ với mật độ hạt tải $n$ và tốc độ trôi $v_d$ bởi:\n$$I = n|q|v_d(wd) \\implies v_d = \\frac{I}{n|q|wd}.$$\n- Thay $v_d$ vào biểu thức $U_H$:\n$$U_H = \\frac{I}{n|q|wd}\\cdot Bw = \\frac{IB}{n|q|d}.$$\n\n3. Cách xác định dấu của hạt tải điện:\n- Xét cùng một chiều dòng điện $I$ và cùng chiều từ trường $\\vec{B}$:\n  + Nếu hạt tải dương ($q > 0$), $\\vec{v}_d \\uparrow\\uparrow \\vec{I}$ nên $\\vec{F}_L = q(\\vec{v}_d \\times \\vec{B})$ đẩy điện tích dương về một mép xác định (ví dụ mép $A$), làm $V_A > V_B$.\n  + Nếu hạt tải âm ($q < 0$), $\\vec{v}_d \\uparrow\\downarrow \\vec{I}$ (đảo chiều $\\vec{v}_d$) đồng thời $q$ đổi dấu, nên tích $q(\\vec{v}_d \\times \\vec{B})$ không đổi chiều, vẫn đẩy điện tích âm về chính mép $A$ đó, làm $V_A < V_B$.\n- Vậy chỉ cần đo cực tính (dấu) của hiệu điện thế Hall $V_A - V_B$ giữa hai mép đối diện là xác định ngay được dấu của hạt tải điện chủ yếu (kim loại/bán dẫn loại n hay bán dẫn loại p).",
        "partB_prompt": "b) (1,0 điểm – Bài tập) Một bản bán dẫn silic pha tạp hình chữ nhật đặt trong mặt phẳng $Oxy$ (hệ trục $Oxyz$ thuận tay phải), bề rộng $w = 5,0\\text{ mm}$ (theo $Oy$), bề dày $d = 0,25\\text{ mm}$ (theo $Oz$), mang dòng điện không đổi $I = 4,00\\text{ mA}$ chạy dọc theo $+Ox$. Đặt bản trong từ trường đều $B = 0,50\\text{ T}$ hướng theo $+Oz$ ($\\odot$). Đo được hiệu điện thế giữa mép trên ($+Oy$) và mép dưới ($-Oy$) là $V_{+y} - V_{-y} = -12,5\\text{ mV}$.\n(i) Xác định loại hạt tải chủ yếu trong mẫu bán dẫn (lỗ trống $+e$ hay electron $-e$) và giải thích theo lực Lorentz.\n(ii) Tính mật độ hạt tải $n$, cường độ điện trường Hall $E_H$ và tốc độ trôi trung bình $v_d$ của hạt tải.",
        "partB_figure": "assets/figs/ch5_p11_f18.png",
        "partB_solution": "(i) Xác định loại hạt tải chủ yếu:\n- Theo dữ kiện đo: $V_{+y} - V_{-y} = -12,5\\text{ mV} < 0 \\implies V_{-y} > V_{+y}$, nghĩa là mép dưới ($-Oy$) tích điện dương, còn mép trên ($+Oy$) tích điện âm.\n- Xét lực Lorentz lên hạt tải với $I$ dọc $+Ox$ ($\\vec{i}$) và $\\vec{B}$ dọc $+Oz$ ($\\vec{k}$):\n  + Giả sử hạt tải là lỗ trống ($q = +e$) $\\Rightarrow \\vec{v}_d = +v_d\\vec{i}$: lực Lorentz $\\vec{F}_L = (+e)(+v_d\\vec{i} \\times B\\vec{k}) = -ev_d B\\vec{j}$ hướng về mép dưới ($-Oy$), đẩy lỗ trống dương xuống mép $-Oy \\implies V_{-y} > V_{+y}$ (khớp thực nghiệm!).\n  + Ngược lại, nếu là electron ($q = -e$), $\\vec{v}_d = -v_d\\vec{i}$ cũng cho $\\vec{F}_L = -ev_d B\\vec{j}$ đẩy electron âm về mép $-Oy \\implies V_{-y} < V_{+y}$ (trái thực nghiệm).\n- Kết luận: Hạt tải chủ yếu là lỗ trống ($+e$) (mẫu là bán dẫn loại p).\n\n(ii) Tính $n$, $E_H$ và $v_d$:\n- Độ lớn hiệu điện thế Hall: $|U_H| = 12,5\\text{ mV} = 12,5 \\cdot 10^{-3}\\text{ V}$.\n- Mật độ hạt tải:\n$$n = \\frac{IB}{e d |U_H|} = \\frac{4,00\\cdot 10^{-3} \\cdot 0,50}{1,60\\cdot 10^{-19} \\cdot 0,25\\cdot 10^{-3} \\cdot 12,5\\cdot 10^{-3}} = \\frac{2,00\\cdot 10^{-3}}{5,00\\cdot 10^{-25}} = 4,00 \\cdot 10^{21}\\text{ m}^{-3}.$$\n- Cường độ điện trường Hall:\n$$E_H = \\frac{|U_H|}{w} = \\frac{12,5\\cdot 10^{-3}}{5,0\\cdot 10^{-3}} = 2,50\\text{ V/m}.$$\n- Tốc độ trôi trung bình của lỗ trống:\n$$v_d = \\frac{E_H}{B} = \\frac{2,50}{0,50} = 5,00\\text{ m/s}.$$"
      }
    ],
    "questions": [
      {
        "id": "ch5_p4_q1",
        "num": 1,
        "source": "Tự luận Bài 1a – Lý thuyết",
        "level": "M1",
        "passageId": null,
        "question": "[Kiểm tra Bài 1a – Lý thuyết] Khi thiết lập lực tương tác giữa hai dòng điện thẳng dài song song $I_1, I_2$ cách nhau $d$ trong chân không, bước trung gian nào sau đây là đúng?",
        "figure": null,
        "options": [
          "Dòng $I_1$ tạo tại dây 2 từ trường $B_1 = \\dfrac{\\mu_0 I_1}{2d}$ song song với dây 2.",
          "Dòng $I_1$ tạo tại dây 2 từ trường $B_1 = \\dfrac{\\mu_0 I_1}{2\\pi d}$ vuông góc dây 2, từ đó $F_{12} = I_2 \\ell B_1 = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}\\ell$.",
          "Dòng $I_1$ tạo từ trường $B_1 = \\dfrac{\\mu_0 I_1}{4\\pi d^2}$ nên lực trên mỗi mét dài tỉ lệ nghịch với $d^2$.",
          "Hai dòng điện có cường độ $1\\text{ A}$ cách nhau $1\\text{ m}$ trong chân không tác dụng lực $4\\pi \\cdot 10^{-7}\\text{ N/m}$."
        ],
        "answer": 1,
        "explanation": "Dòng thẳng dài $I_1$ gây tại vị trí dây 2 cảm ứng từ $B_1 = \\dfrac{\\mu_0 I_1}{2\\pi d}$ có phương vuông góc với mặt phẳng chứa hai dây (nên vuông góc với dây 2). Áp dụng định luật Ampère lên đoạn $\\ell$ của dây 2 thu được $F_{12} = I_2 \\ell B_1 = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}\\ell$ (với $I_1=I_2=1\\text{ A}, d=1\\text{ m}$ thì $F/\\ell = 2\\cdot 10^{-7}\\text{ N/m}$). Chọn B."
      },
      {
        "id": "ch5_p4_q2",
        "num": 2,
        "source": "Tự luận Bài 1b – Bài tập",
        "level": "M3",
        "passageId": null,
        "question": "[Kiểm tra Bài 1b – Bài tập] Thanh đồng khối lượng $m = 50,0\\text{ g}$, dài $\\ell = 30,0\\text{ cm}$ mang dòng $I = 5,00\\text{ A}$ ($\\otimes$) trượt trên hai ray ngang có hệ số ma sát $\\mu = 0,20$ trong từ trường đều $B = 0,40\\text{ T}$ nghiêng góc $\\theta = 30^\\circ$ so với $+Oy$ về phía $-Ox$ (hình vẽ). Phản lực $N$ của hai ray, gia tốc $a$ của thanh và công lực từ $A_t$ trên quãng đường $s = 1,20\\text{ m}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch5_custom_05.png",
        "options": [
          "$N \\approx 0,191\\text{ N}$; $a \\approx 9,63\\text{ m/s}^2$; $A_t \\approx 0,624\\text{ J}$.",
          "$N \\approx 0,791\\text{ N}$; $a \\approx 7,23\\text{ m/s}^2$; $A_t \\approx 0,624\\text{ J}$.",
          "$N \\approx 0,191\\text{ N}$; $a \\approx 9,63\\text{ m/s}^2$; $A_t \\approx 0,720\\text{ J}$.",
          "$N \\approx 0,491\\text{ N}$; $a \\approx 8,43\\text{ m/s}^2$; $A_t \\approx 0,360\\text{ J}$."
        ],
        "answer": 0,
        "explanation": "- $F_t = I\\ell B = 5,00 \\cdot 0,30 \\cdot 0,40 = 0,600\\text{ N}$, hướng xiên lên hợp với $+Ox$ góc $\\theta = 30^\\circ$.\n- Phản lực ray: $N = mg - F_t\\sin 30^\\circ = 0,4905 - 0,300 = 0,1905\\text{ N} \\approx 0,191\\text{ N}$.\n- Ma sát trượt: $F_{ms} = \\mu N = 0,20 \\cdot 0,1905 = 0,0381\\text{ N}$.\n- Gia tốc: $a = \\dfrac{F_t\\cos 30^\\circ - F_{ms}}{m} = \\dfrac{0,5196 - 0,0381}{0,050} \\approx 9,63\\text{ m/s}^2$.\n- Công lực từ: $A_t = (F_t\\cos 30^\\circ)s = 0,5196 \\cdot 1,20 \\approx 0,624\\text{ J}$. Chọn A."
      },
      {
        "id": "ch5_p4_q3",
        "num": 3,
        "source": "Tự luận Bài 2a – Lý thuyết",
        "level": "M2",
        "passageId": null,
        "question": "[Kiểm tra Bài 2a – Lý thuyết] Trong định nghĩa vectơ mômen từ $\\vec{p}_m = NIS\\,\\vec{n}$ và biểu thức mômen ngẫu lực từ $\\vec{M} = \\vec{p}_m \\times \\vec{B}$, nhận định nào sau đây là đúng?",
        "figure": null,
        "options": [
          "$\\vec{p}_m$ có đơn vị là $\\text{T}\\cdot\\text{m}^2$ và $\\vec{M}$ có phương song song với $\\vec{B}$.",
          "$\\vec{M} = \\vec{B} \\times \\vec{p}_m$ và mômen ngẫu lực đạt cực đại khi $\\vec{p}_m \\uparrow\\uparrow \\vec{B}$.",
          "Công thức $A_t = I(\\Phi_{B2} - \\Phi_{B1})$ chỉ đúng khi $\\vec{B}$ đều.",
          "$\\vec{n}$ chọn theo quy tắc nắm tay phải thuận chiều dòng $I$, đơn vị $p_m$ là $\\text{A}\\cdot\\text{m}^2$, và $\\vec{M}$ có tác dụng quay khung sao cho $\\vec{p}_m$ tiến về cùng hướng với $\\vec{B}$."
        ],
        "answer": 3,
        "explanation": "Vectơ mômen từ $\\vec{p}_m = NIS\\,\\vec{n}$ có đơn vị $\\text{A}\\cdot\\text{m}^2$ (hay $\\text{J/T}$), với $\\vec{n}$ xác định theo quy tắc nắm tay phải thuận chiều $I$. Mômen ngẫu lực từ $\\vec{M} = \\vec{p}_m \\times \\vec{B}$ luôn kéo khung quay về vị trí cân bằng bền $\\vec{p}_m \\uparrow\\uparrow \\vec{B}$ (nơi thế năng cực tiểu và từ thông dương cực đại). Chọn D."
      },
      {
        "id": "ch5_p4_q4",
        "num": 4,
        "source": "Tự luận Bài 2b – Bài tập",
        "level": "M3",
        "passageId": null,
        "question": "[Kiểm tra Bài 2b – Bài tập] Khung chữ nhật $MNPQ$ ($N = 10$ vòng, $a = 20,0\\text{ cm}$, $b = 10,0\\text{ cm}$, $m = 100\\text{ g}$, $I = 1,00\\text{ A}$) treo quanh trục nằm ngang $MN$ trong từ trường đều $B = 0,25\\text{ T}$ thẳng đứng hướng lên (hình bên). Góc lệch cân bằng bền $\\varphi_0$ so với phương thẳng đứng hướng xuống và công lực từ $A_t$ khi khung quay từ $\\varphi = 0^\\circ$ tới $\\varphi = 90^\\circ$ ($\\vec{p}_m \\uparrow\\uparrow \\vec{B}$) lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch5_p10_f16.png",
        "options": [
          "$\\varphi_0 \\approx 27,0^\\circ$ và $A_t = 50,0\\text{ mJ}$.",
          "$\\varphi_0 \\approx 45,6^\\circ$ và $A_t = 25,0\\text{ mJ}$.",
          "$\\varphi_0 \\approx 45,6^\\circ$ và $A_t = 50,0\\text{ mJ}$.",
          "$\\varphi_0 \\approx 63,4^\\circ$ và $A_t = 50,0\\text{ mJ}$."
        ],
        "answer": 2,
        "explanation": "- Cân bằng mômen quanh trục $MN$: $mg\\dfrac{b}{2}\\sin\\varphi_0 = NIabB\\cos\\varphi_0 \\implies \\tan\\varphi_0 = \\dfrac{2NIaB}{mg} = \\dfrac{2\\cdot 10\\cdot 1,00\\cdot 0,20\\cdot 0,25}{0,100\\cdot 9,81} \\approx 1,0194 \\implies \\varphi_0 \\approx 45,55^\\circ \\approx 45,6^\\circ$.\n- Công của lực từ quay từ $\\varphi = 0^\\circ$ ($\\Phi_1 = 0$) đến $\\varphi = 90^\\circ$ ($\\vec{p}_m \\uparrow\\uparrow \\vec{B}$): $A_t = p_m B = NIabB = 10\\cdot 1,00\\cdot 0,20\\cdot 0,10\\cdot 0,25 = 0,050\\text{ J} = 50,0\\text{ mJ}$. Chọn C."
      },
      {
        "id": "ch5_p4_q5",
        "num": 5,
        "source": "Tự luận Bài 3a – Lý thuyết",
        "level": "M1",
        "passageId": null,
        "question": "[Kiểm tra Bài 3a – Lý thuyết] Khi một hạt mang điện $q$ chuyển động với $\\vec{v} \\perp \\vec{B}$ đều, nhận định nào sau đây giải thích đúng bản chất động lực học của chuyển động tròn đều và sự bảo toàn động năng?",
        "figure": null,
        "options": [
          "Lực Lorentz làm tăng vận tốc góc $\\omega$ nên hạt chuyển động tròn nhanh dần đều.",
          "Vì $\\vec{F}_L = q(\\vec{v} \\times \\vec{B}) \\perp \\vec{v}$ nên công suất $\\vec{F}_L \\cdot \\vec{v} \\equiv 0$, động năng không đổi; lực từ đóng vai trò lực hướng tâm $F_L = mv^2/R$ giữ bán kính $R = \\dfrac{mv}{|q|B}$ không đổi.",
          "Chu kỳ quay $T = \\dfrac{2\\pi m}{|q|B}$ tỉ lệ thuận với bán kính quỹ đạo $R$.",
          "Từ trường tĩnh làm thay đổi cả độ lớn lẫn phương của vận tốc nhưng bảo toàn xung lượng."
        ],
        "answer": 1,
        "explanation": "Do $\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$ luôn vuông góc với $\\vec{v}$ nên công nguyên tố $\\mathrm{d}A = \\vec{F}_L \\cdot \\vec{v}\\,\\mathrm{d}t \\equiv 0 \\Rightarrow$ động năng $K$ và tốc độ $v$ bảo toàn. Lực từ không đổi độ lớn và luôn hướng vào tâm quỹ đạo đóng vai trò lực hướng tâm $|q|vB = mv^2/R \\Rightarrow R = mv/(|q|B)$ và $T = 2\\pi m/(|q|B)$. Chọn B."
      },
      {
        "id": "ch5_p4_q6",
        "num": 6,
        "source": "Tự luận Bài 3b – Bài tập",
        "level": "M3",
        "passageId": null,
        "question": "[Kiểm tra Bài 3b – Bài tập] Hạt $\\alpha$ ($q = +2e = 3,20 \\cdot 10^{-19}\\text{ C}$, $m_\\alpha = 6,68 \\cdot 10^{-27}\\text{ kg}$) được gia tốc từ nghỉ qua $U = 4,00\\text{ kV}$, bay dọc $+Ox$ qua $O(0;0)$ vào nửa không gian $x \\ge 0$ có từ trường đều $B = 0,20\\text{ T}$ ($\\otimes$, hình vẽ). Tọa độ điểm hạt thoát ra tại biên $x = 0$ và thời gian lưu lại trong miền từ trường lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch5_p11_f17.png",
        "options": [
          "$(0;\\, -12,9\\text{ cm})$ và $t \\approx 3,28 \\cdot 10^{-7}\\text{ s}$.",
          "$(0;\\, +6,46\\text{ cm})$ và $t \\approx 1,64 \\cdot 10^{-7}\\text{ s}$.",
          "$(0;\\, +12,9\\text{ cm})$ và $t \\approx 6,55 \\cdot 10^{-7}\\text{ s}$.",
          "$(0;\\, +12,9\\text{ cm})$ và $t \\approx 3,28 \\cdot 10^{-7}\\text{ s}$."
        ],
        "answer": 3,
        "explanation": "- Tốc độ: $v = \\sqrt{\\dfrac{2qU}{m_\\alpha}} \\approx 6,19 \\cdot 10^5\\text{ m/s}$.\n- Bán kính: $R = \\dfrac{m_\\alpha v}{qB} \\approx 6,46\\text{ cm}$.\n- Vì $q > 0$, $\\vec{v}$ theo $+Ox$, $\\vec{B}$ vào trong ($-Oz$) nên $\\vec{F}_L$ hướng lên ($+Oy$); hạt đi nửa đường tròn và thoát tại $(0;\\, +2R) = (0;\\, +12,9\\text{ cm})$.\n- Thời gian lưu lại: $t = \\dfrac{T}{2} = \\dfrac{\\pi m_\\alpha}{qB} \\approx 3,28 \\cdot 10^{-7}\\text{ s}$. Chọn D."
      },
      {
        "id": "ch5_p4_q7",
        "num": 7,
        "source": "Tự luận Bài 4a – Lý thuyết",
        "level": "M2",
        "passageId": null,
        "question": "[Kiểm tra Bài 4a – Lý thuyết] Trong phép thiết lập công thức hiệu ứng Hall $U_H = \\dfrac{IB}{n|q|d}$, hai phương trình cơ bản nào được kết hợp với nhau ở trạng thái dừng?",
        "figure": null,
        "options": [
          "Cân bằng lực $|q|E_H = |q|v_d B$ (với $E_H = U_H/w$) và hệ thức dòng điện $I = n|q|v_d(wd)$.",
          "Định luật Ohm $U_H = IR$ và định luật Ampère $F = IBw$.",
          "Cân bằng lực $|q|E_H = |q|v_d B$ (với $E_H = U_H/d$) và hệ thức $I = n|q|v_d w^2$.",
          "Định luật Faraday $\\mathcal{E} = -\\mathrm{d}\\Phi_B/\\mathrm{d}t$ và hệ thức $I = n|q|v_d S$."
        ],
        "answer": 0,
        "explanation": "Ở trạng thái dừng: (1) lực điện trường Hall cân bằng lực từ Lorentz $|q|\\dfrac{U_H}{w} = |q|v_d B \\Rightarrow U_H = v_d B w$; (2) dòng điện qua tiết diện ngang $wd$ là $I = n|q|v_d(wd) \\Rightarrow v_d = \\dfrac{I}{n|q|wd}$. Khử $v_d$ (và $w$ tự triệt tiêu) thu được $U_H = \\dfrac{IB}{n|q|d}$. Chọn A."
      },
      {
        "id": "ch5_p4_q8",
        "num": 8,
        "source": "Tự luận Bài 4b – Bài tập",
        "level": "M3",
        "passageId": null,
        "question": "[Kiểm tra Bài 4b – Bài tập] Bản bán dẫn silic ($w = 5,0\\text{ mm}$, $d = 0,25\\text{ mm}$) mang dòng $I = 4,00\\text{ mA}$ dọc $+Ox$ trong từ trường $B = 0,50\\text{ T}$ dọc $+Oz$ ($\\odot$, hình vẽ), đo được $V_{+y} - V_{-y} = -12,5\\text{ mV}$. Loại hạt tải chủ yếu, mật độ hạt tải $n$, điện trường Hall $E_H$ và tốc độ trôi $v_d$ lần lượt là",
        "figure": "assets/figs/ch5_p11_f18.png",
        "options": [
          "Electron ($-e$); $n = 4,00 \\cdot 10^{21}\\text{ m}^{-3}$; $E_H = 2,50\\text{ V/m}$; $v_d = 5,00\\text{ m/s}$.",
          "Lỗ trống ($+e$); $n = 2,00 \\cdot 10^{20}\\text{ m}^{-3}$; $E_H = 50,0\\text{ V/m}$; $v_d = 100\\text{ m/s}$.",
          "Lỗ trống ($+e$); $n = 4,00 \\cdot 10^{21}\\text{ m}^{-3}$; $E_H = 2,50\\text{ V/m}$; $v_d = 5,00\\text{ m/s}$.",
          "Electron ($-e$); $n = 4,00 \\cdot 10^{21}\\text{ m}^{-3}$; $E_H = 50,0\\text{ V/m}$; $v_d = 5,00\\text{ m/s}$."
        ],
        "answer": 2,
        "explanation": "- Vì $V_{+y} - V_{-y} = -12,5\\text{ mV} < 0 \\implies V_{-y} > V_{+y}$ (mép dưới $-Oy$ tích điện dương). Với $I$ theo $+Ox$ và $\\vec{B}$ theo $+Oz$, lực Lorentz đẩy hạt tải về mép $-Oy$. Do đó hạt tải phải mang điện dương $\\implies$ lỗ trống ($+e$) (bán dẫn loại p).\n- $n = \\dfrac{IB}{ed|U_H|} = \\dfrac{4,00\\cdot 10^{-3}\\cdot 0,50}{1,60\\cdot 10^{-19}\\cdot 0,25\\cdot 10^{-3}\\cdot 12,5\\cdot 10^{-3}} = 4,00 \\cdot 10^{21}\\text{ m}^{-3}$.\n- $E_H = \\dfrac{|U_H|}{w} = \\dfrac{12,5\\cdot 10^{-3}}{5,0\\cdot 10^{-3}} = 2,50\\text{ V/m}$.\n- $v_d = \\dfrac{E_H}{B} = \\dfrac{2,50}{0,50} = 5,00\\text{ m/s}$. Chọn C."
      }
    ]
  }
});
