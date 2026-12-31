window.VLDC2_CHAPTERS = window.VLDC2_CHAPTERS || [];
window.VLDC2_CHAPTERS.push({
  "id": "ch4",
  "order": 4,
  "chapterLabel": "Chương 4 (4.1–4.5)",
  "title": "Dòng điện không đổi & Từ trường",
  "subtitle": "Chương 4 (Mục 4.1–4.5) Đề cương PH1120 | Tham khảo: Halliday (11th Ed., Ch. 26–29), Giancoli (Ch. 18–20), Griffiths (Ch. 5) & Irodov",
  "sourceFile": "PH1120_CK_CD_DongDien_TuTruong_HS.pdf",
  "constants": "**Cho biết:** $\\pi = 3{,}14$; $g = 9{,}81\\text{ m/s}^2$; $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$; $\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ H/m}$; $e = 1{,}60 \\cdot 10^{-19}\\text{ C}$; $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9 \\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$.",
  "overview": "Chương 4 (Mục 4.1–4.5) là bản lề chuyển tiếp từ Điện học sang Từ học trong học phần PH1120, thiết lập các định luật vi phân của dòng điện không đổi, quá trình quá độ trong mạch $RC$, đồng thời xây dựng phương pháp tính cảm ứng từ $\\vec{B}$ từ hai trụ cột: phép tích phân phần tử dòng **Biot–Savart–Laplace** và **Định lý Ampère** về lưu số vectơ cường độ từ trường $\\vec{H}$.",
  "part1": {
    "title": "PHẦN I. HỆ THỐNG KIẾN THỨC TRỌNG TÂM & LÝ THUYẾT CHUẨN THI CK (Chương 4 – Mục 4.1 đến 4.5)",
    "sec1_1": {
      "id": "p1_1",
      "title": "1.1. Sơ đồ hệ thống kiến thức & Bảng công thức cốt lõi",
      "mindmap": {
        "rootTitle": "DÒNG ĐIỆN KHÔNG ĐỔI & TỪ TRƯỜNG (CHƯƠNG 4: 4.1–4.5 PH1120)",
        "rootSub": "Dòng điện dừng $\\vec{j} = \\sigma\\vec{E} \\longrightarrow$ Nguồn sinh từ trường tĩnh $\\vec{B} = \\mu_0\\vec{H}$ ($\\nabla\\cdot\\vec{B} = 0$)",
        "branches": [
          {
            "title": "1. Dòng không đổi & Mạch $RC$",
            "bullets": [
              "$I = \\iint \\vec{j}\\cdot\\mathrm{d}\\vec{S}$; $\\vec{j} = \\sigma\\vec{E}$",
              "$p_V = \\vec{j}\\cdot\\vec{E}$; $R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma}$",
              "Mạch $RC$ quá độ ($\\tau = RC$)"
            ]
          },
          {
            "title": "2. Định luật Biot–Savart–Laplace",
            "bullets": [
              "$\\mathrm{d}\\vec{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{\\mathrm{d}\\vec{\\ell}\\times\\vec{r}}{r^3}$",
              "Dây thẳng, cung/vòng tròn, kẹp tóc",
              "Đa giác đều & đĩa tích điện quay"
            ]
          },
          {
            "title": "3. Từ thông & Định lý Ampère",
            "bullets": [
              "$\\oint \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$; $\\oint \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I$",
              "Trụ đặc/rỗng, trụ khoét lỗ lệch tâm",
              "Cáp đồng trục, solenoid, toroid"
            ]
          }
        ]
      },
      "formulaGroups": [
        {
          "groupTitle": "Bảng công thức nhóm A: Dòng điện không đổi, Định luật vi phân & Mạch RC quá độ (1–5)",
          "rows": [
            {
              "num": "1",
              "name": "Dòng điện & Mật độ dòng",
              "formula": "$I = \\displaystyle\\iint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S}$; $\\vec{j} = \\rho_q\\vec{v}_d = nq\\vec{v}_d$",
              "note": "Đơn vị $j$ là $\\text{A/m}^2$; dòng không đổi: $\\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = 0$."
            },
            {
              "num": "2",
              "name": "Phương trình liên tục",
              "formula": "$\\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = -\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t}$",
              "note": "Thể hiện định luật bảo toàn điện tích; dạng vi phân $\\nabla\\cdot\\vec{j} = -\\dfrac{\\partial\\rho_q}{\\partial t}$."
            },
            {
              "num": "3",
              "name": "Ohm & Joule–Lenz vi phân",
              "formula": "$\\vec{j} = \\sigma\\vec{E} = \\dfrac{\\vec{E}}{\\rho}$; $p_V = \\vec{j}\\cdot\\vec{E} = \\sigma E^2 = \\rho j^2$",
              "note": "Độ dẫn $\\sigma = \\dfrac{1}{\\rho}$ ($\\text{S/m}$); $p_V$ là công suất tỏa nhiệt trên $1\\text{ m}^3$ ($\\text{W/m}^3$)."
            },
            {
              "num": "4",
              "name": "Điện trở khối dẫn & Dòng rò",
              "formula": "$R = \\displaystyle\\int \\dfrac{\\mathrm{d}\\ell}{\\sigma(\\ell)S(\\ell)}$; $R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma}$",
              "note": "Trụ: $R = \\dfrac{\\ln(R_2/R_1)}{2\\pi\\sigma L}$; cầu: $R = \\dfrac{1}{4\\pi\\sigma}\\left(\\dfrac{1}{R_1}-\\dfrac{1}{R_2}\\right)$."
            },
            {
              "num": "5",
              "name": "Mạch $RC$ quá độ ($\\tau = RC$)",
              "formula": "Nạp: $q = C\\mathcal{E}\\left(1 - e^{-t/\\tau}\\right)$\nXả: $q = Q_0 e^{-t/\\tau}$; $i(t) = I_0 e^{-t/\\tau}$",
              "note": "$u_C$ liên tục tại $t = 0^+$ (tụ chưa tích điện coi như nối tắt); ổn định coi tụ hở mạch."
            }
          ]
        },
        {
          "groupTitle": "Bảng công thức nhóm B: Biot–Savart–Laplace, Từ thông & Định lý Ampère (6–10)",
          "rows": [
            {
              "num": "6",
              "name": "Biot–Savart–Laplace",
              "formula": "$\\mathrm{d}\\vec{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{\\mathrm{d}\\vec{\\ell}\\times\\vec{r}}{r^3}$; $\\mathrm{d}B = \\dfrac{\\mu_0 I\\,\\mathrm{d}\\ell\\sin\\theta}{4\\pi r^2}$",
              "note": "Chân không/không khí ($\\mu \\approx 1$); điểm nằm trên đường kéo dài phần tử dây có $\\mathrm{d}\\vec{B} = \\vec{0}$."
            },
            {
              "num": "7",
              "name": "Dây dẫn thẳng mang dòng $I$",
              "formula": "Hữu hạn: $B = \\dfrac{\\mu_0 I}{4\\pi d}(\\cos\\theta_1 - \\cos\\theta_2)$\nVô hạn: $B = \\dfrac{\\mu_0 I}{2\\pi d}$",
              "note": "Nếu dùng góc nhọn $\\alpha$ từ đường vuông góc: $B = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin\\alpha_1 + \\sin\\alpha_2)$ (khác phía)."
            },
            {
              "num": "8",
              "name": "Cung tròn & Vòng tròn",
              "formula": "Tâm cung $\\alpha$: $B = \\dfrac{\\alpha}{2\\pi}\\dfrac{\\mu_0 I}{2R}$\nTrục vòng: $B_z = \\dfrac{\\mu_0 I R^2}{2(R^2 + z^2)^{3/2}}$",
              "note": "Vòng tròn tại tâm ($\\alpha = 2\\pi, z = 0$): $B_O = \\dfrac{\\mu_0 I}{2R}$; tâm đĩa quay đều $\\sigma, \\omega$: $B_O = \\dfrac{1}{2}\\mu_0\\sigma\\omega R$."
            },
            {
              "num": "9",
              "name": "Từ thông & Tính chất xoáy",
              "formula": "$\\Phi_B = \\displaystyle\\iint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S}$; $\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$",
              "note": "Đường sức từ luôn khép kín, không có “từ tích đơn cực”; đơn vị từ thông $\\text{Wb}$."
            },
            {
              "num": "10",
              "name": "Định lý Ampère (chân không)",
              "formula": "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{xuyên}}$; $\\vec{B} = \\mu_0\\vec{H}$",
              "note": "Solenoid dài: $B = \\mu_0 nI$; Toroid: $B(r) = \\dfrac{\\mu_0 NI}{2\\pi r}$; Trụ đặc đều ($r \\le R$): $B = \\dfrac{\\mu_0 j r}{2}$."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "ch4_p1_1_q1",
          "num": 1,
          "source": "Công thức TT 1 – Dòng điện & Vận tốc trôi",
          "level": "M1",
          "passageId": null,
          "question": "Một dây dẫn bằng đồng có tiết diện đều $S = 2{,}0\\text{ mm}^2$ mang dòng điện không đổi $I = 3{,}2\\text{ A}$. Biết mật độ electron tự do trong đồng là $n = 8{,}0 \\cdot 10^{28}\\text{ m}^{-3}$ và $e = 1{,}60 \\cdot 10^{-19}\\text{ C}$. Mật độ dòng điện $j$ và vận tốc trôi trung bình $v_d$ của electron tự do trong dây lần lượt bằng",
          "figure": null,
          "options": [
            "$j = 1{,}60 \\cdot 10^6\\text{ A/m}^2$ và $v_d = 1{,}25 \\cdot 10^{-4}\\text{ m/s}$.",
            "$j = 1{,}60 \\cdot 10^6\\text{ A/m}^2$ và $v_d = 2{,}50 \\cdot 10^{-4}\\text{ m/s}$.",
            "$j = 6{,}40 \\cdot 10^5\\text{ A/m}^2$ và $v_d = 5{,}00 \\cdot 10^{-5}\\text{ m/s}$.",
            "$j = 1{,}60 \\cdot 10^5\\text{ A/m}^2$ và $v_d = 1{,}25 \\cdot 10^{-5}\\text{ m/s}$."
          ],
          "answer": 0,
          "explanation": "Ta có $S = 2{,}0\\text{ mm}^2 = 2{,}0 \\cdot 10^{-6}\\text{ m}^2$.\n- Mật độ dòng điện: $j = \\dfrac{I}{S} = \\dfrac{3{,}2}{2{,}0 \\cdot 10^{-6}} = 1{,}60 \\cdot 10^6\\text{ A/m}^2$.\n- Từ hệ thức $j = n|q|v_d = nev_d$, suy ra vận tốc trôi:\n$$v_d = \\dfrac{j}{ne} = \\dfrac{1{,}60 \\cdot 10^6}{8{,}0 \\cdot 10^{28} \\cdot 1{,}60 \\cdot 10^{-19}} = 1{,}25 \\cdot 10^{-4}\\text{ m/s} = 0{,}125\\text{ mm/s}.$$"
        },
        {
          "id": "ch4_p1_1_q2",
          "num": 2,
          "source": "Công thức TT 2 – Phương trình liên tục",
          "level": "M1",
          "passageId": null,
          "question": "Phương trình liên tục dạng tích phân và dạng vi phân biểu thị định luật bảo toàn điện tích được viết đúng là",
          "figure": null,
          "options": [
            "$\\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = +\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t}$ và $\\nabla\\cdot\\vec{j} = +\\dfrac{\\partial\\rho_q}{\\partial t}$.",
            "$\\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = -\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t}$ và $\\nabla\\cdot\\vec{j} = -\\dfrac{\\partial\\rho_q}{\\partial t}$.",
            "$\\displaystyle\\oint_{(C)} \\vec{j}\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t}$ và $\\nabla\\times\\vec{j} = -\\dfrac{\\partial\\rho_q}{\\partial t}$.",
            "$\\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = 0$ luôn đúng cho mọi dòng điện biến thiên theo thời gian."
          ],
          "answer": 1,
          "explanation": "Thông lượng của vectơ mật độ dòng $\\vec{j}$ đi ra khỏi một mặt kín $(S)$ chính là cường độ dòng điện thoát ra khỏi thể tích $V$ mà $(S)$ bao quanh, nên phải bằng **tốc độ giảm** điện tích bên trong $V$:\n$$\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = -\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t} \\Longleftrightarrow \\nabla\\cdot\\vec{j} = -\\dfrac{\\partial\\rho_q}{\\partial t}.$$\nChỉ trong trường hợp dòng điện dừng (ổn định, $\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t} = 0$) thì mới có $\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = 0$."
        },
        {
          "id": "ch4_p1_1_q3",
          "num": 3,
          "source": "Công thức TT 3 – Định luật Ohm & Joule–Lenz vi phân",
          "level": "M2",
          "passageId": null,
          "question": "Tại một điểm bên trong khối kim loại đồng chất, đẳng hướng có độ dẫn điện $\\sigma = 2{,}0 \\cdot 10^7\\text{ S/m}$, cường độ điện trường có độ lớn $E = 0{,}050\\text{ V/m}$. Mật độ dòng điện $j$ và mật độ công suất tỏa nhiệt $p_V$ tại điểm đó bằng",
          "figure": null,
          "options": [
            "$j = 1{,}0 \\cdot 10^6\\text{ A/m}^2$ và $p_V = 2{,}5 \\cdot 10^4\\text{ W/m}^3$.",
            "$j = 4{,}0 \\cdot 10^8\\text{ A/m}^2$ và $p_V = 2{,}0 \\cdot 10^7\\text{ W/m}^3$.",
            "$j = 1{,}0 \\cdot 10^6\\text{ A/m}^2$ và $p_V = 5{,}0 \\cdot 10^4\\text{ W/m}^3$.",
            "$j = 5{,}0 \\cdot 10^5\\text{ A/m}^2$ và $p_V = 5{,}0 \\cdot 10^4\\text{ W/m}^3$."
          ],
          "answer": 2,
          "explanation": "Áp dụng định luật Ohm và Joule–Lenz dạng vi phân:\n- $j = \\sigma E = (2{,}0 \\cdot 10^7)(0{,}050) = 1{,}0 \\cdot 10^6\\text{ A/m}^2$.\n- $p_V = \\vec{j}\\cdot\\vec{E} = \\sigma E^2 = (1{,}0 \\cdot 10^6)(0{,}050) = 5{,}0 \\cdot 10^4\\text{ W/m}^3$."
        },
        {
          "id": "ch4_p1_1_q4",
          "num": 4,
          "source": "Công thức TT 4 – Điện trở khối dẫn & Dòng rò",
          "level": "M2",
          "passageId": null,
          "question": "Xét một tụ điện có hai bản kim loại hình dạng bất kỳ, khoảng không gian giữa hai bản được lấp đầy hoàn toàn bởi chất điện môi đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon$ và độ dẫn điện nhỏ $\\sigma$ (điện trở suất $\\rho = 1/\\sigma$). Tích giữa điện trở rò $R_{\\text{rò}}$ và điện dung $C$ của tụ thỏa mãn hệ thức nào sau đây?",
          "figure": null,
          "options": [
            "$R_{\\text{rò}}C = \\dfrac{\\sigma}{\\varepsilon\\varepsilon_0}$, không phụ thuộc vào hình dạng các bản tụ.",
            "$R_{\\text{rò}}C = \\dfrac{\\varepsilon_0}{\\varepsilon\\sigma}$, phụ thuộc vào khoảng cách giữa hai bản tụ.",
            "$R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\rho}$, không phụ thuộc vào kích thước hình học.",
            "$R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma} = \\varepsilon\\varepsilon_0\\rho$, bất biến theo hình học của tụ."
          ],
          "answer": 3,
          "explanation": "Xét mặt kín $(S)$ bao quanh bản tụ dương mang điện tích tự do $Q$. Theo định lý Gauss trong điện môi: $\\oint_{(S)} \\varepsilon\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = Q$, còn dòng điện rò là $I_{\\text{rò}} = \\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = \\sigma\\oint_{(S)} \\vec{E}\\cdot\\mathrm{d}\\vec{S}$.\nSuy ra $\\dfrac{Q}{I_{\\text{rò}}} = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma}$. Mặt khác $Q = CU$ và $I_{\\text{rò}} = \\dfrac{U}{R_{\\text{rò}}}$, nên:\n$$R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma} = \\varepsilon\\varepsilon_0\\rho.$$\nHệ thức này đúng cho **mọi hình dạng** tụ điện (phẳng, trụ, cầu, bất kỳ) miễn là điện môi đồng chất lấp đầy."
        },
        {
          "id": "ch4_p1_1_q5",
          "num": 5,
          "source": "Công thức TT 5 – Mạch RC quá độ",
          "level": "M1",
          "passageId": null,
          "question": "Đóng khóa $K$ ở thời điểm $t = 0$ để nạp một tụ điện $C$ (ban đầu chưa tích điện) từ nguồn một chiều lý tưởng $\\mathcal{E}$ qua điện trở $R$. Đúng sau khoảng thời gian bằng một hằng số thời gian $t = \\tau = RC$, điện tích $q(\\tau)$ trên tụ và cường độ dòng điện $i(\\tau)$ trong mạch lần lượt xấp xỉ bằng bao nhiêu phần trăm giá trị cực đại $Q_0 = C\\mathcal{E}$ và $I_0 = \\mathcal{E}/R$?",
          "figure": null,
          "options": [
            "$q(\\tau) \\approx 63{,}2\\%\\,Q_0$ và $i(\\tau) \\approx 36{,}8\\%\\,I_0$.",
            "$q(\\tau) \\approx 36{,}8\\%\\,Q_0$ và $i(\\tau) \\approx 63{,}2\\%\\,I_0$.",
            "$q(\\tau) \\approx 50{,}0\\%\\,Q_0$ và $i(\\tau) \\approx 50{,}0\\%\\,I_0$.",
            "$q(\\tau) \\approx 86{,}5\\%\\,Q_0$ và $i(\\tau) \\approx 13{,}5\\%\\,I_0$."
          ],
          "answer": 0,
          "explanation": "Trong quá trình nạp tụ: $q(t) = Q_0(1 - e^{-t/\\tau})$ và $i(t) = I_0 e^{-t/\\tau}$.\nThay $t = \\tau$ (biết $e^{-1} \\approx 0{,}368$):\n- $q(\\tau) = Q_0(1 - e^{-1}) \\approx 0{,}632\\,Q_0 = 63{,}2\\%\\,Q_0$.\n- $i(\\tau) = I_0 e^{-1} \\approx 0{,}368\\,I_0 = 36{,}8\\%\\,I_0$."
        },
        {
          "id": "ch4_p1_1_q6",
          "num": 6,
          "source": "Công thức TT 6 – Định luật Biot–Savart–Laplace",
          "level": "M1",
          "passageId": null,
          "question": "Trong chân không, biểu thức vectơ của định luật Biot–Savart–Laplace cho cảm ứng từ nguyên tố $\\mathrm{d}\\vec{B}$ do phần tử dòng điện $I\\,\\mathrm{d}\\vec{\\ell}$ gây ra tại điểm $M$ xác định bởi vectơ $\\vec{r}$ (hướng từ $\\mathrm{d}\\vec{\\ell}$ tới $M$) là",
          "figure": null,
          "options": [
            "$\\mathrm{d}\\vec{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{\\vec{r}\\times\\mathrm{d}\\vec{\\ell}}{r^3}$.",
            "$\\mathrm{d}\\vec{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{\\mathrm{d}\\vec{\\ell}\\times\\vec{r}}{r^2}$.",
            "$\\mathrm{d}\\vec{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{\\mathrm{d}\\vec{\\ell}\\times\\vec{r}}{r^3}$.",
            "$\\mathrm{d}\\vec{B} = \\dfrac{\\mu_0 I}{2\\pi}\\dfrac{\\mathrm{d}\\vec{\\ell}\\times\\vec{r}}{r^3}$."
          ],
          "answer": 2,
          "explanation": "Biểu thức vectơ chuẩn trong hệ SI là:\n$$\\mathrm{d}\\vec{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{\\mathrm{d}\\vec{\\ell}\\times\\vec{r}}{r^3} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{\\mathrm{d}\\vec{\\ell}\\times\\hat{r}}{r^2}.$$\nChú ý thứ tự tích có hướng phải là $\\mathrm{d}\\vec{\\ell}\\times\\vec{r}$ (nếu đảo thành $\\vec{r}\\times\\mathrm{d}\\vec{\\ell}$ sẽ ngược dấu) và mẫu số là $r^3$ khi tử số dùng $\\vec{r}$ (không phải vectơ đơn vị $\\hat{r}$)."
        },
        {
          "id": "ch4_p1_1_q7",
          "num": 7,
          "source": "Công thức TT 7 – Dây dẫn thẳng mang dòng I",
          "level": "M1",
          "passageId": null,
          "question": "Một dây dẫn thẳng dài vô hạn đặt trong không khí mang dòng điện không đổi $I = 10{,}0\\text{ A}$. Độ lớn cảm ứng từ tại điểm $M$ cách dây một khoảng $d = 4{,}0\\text{ cm}$ bằng bao nhiêu? Nếu cắt bỏ một nửa dây sao cho $M$ nằm trên đường vuông góc đi qua đúng đầu mút còn lại (dây bán vô hạn), độ lớn cảm ứng từ tại $M$ khi đó bằng bao nhiêu?",
          "figure": null,
          "options": [
            "$50{,}0\\ \\mu\\text{T}$ và $25{,}0\\ \\mu\\text{T}$.",
            "$100\\ \\mu\\text{T}$ và $50{,}0\\ \\mu\\text{T}$.",
            "$50{,}0\\ \\mu\\text{T}$ và $50{,}0\\ \\mu\\text{T}$.",
            "$25{,}0\\ \\mu\\text{T}$ và $12{,}5\\ \\mu\\text{T}$."
          ],
          "answer": 0,
          "explanation": "- Với dây thẳng dài vô hạn: $B_{\\text{vô hạn}} = \\dfrac{\\mu_0 I}{2\\pi d} = \\dfrac{2 \\cdot 10^{-7} \\cdot 10{,}0}{0{,}040} = 50{,}0 \\cdot 10^{-6}\\text{ T} = 50{,}0\\ \\mu\\text{T}$.\n- Với dây bán vô hạn ($\\theta_1 = \\pi/2, \\theta_2 = \\pi$): $B_{\\text{bán vô hạn}} = \\dfrac{\\mu_0 I}{4\\pi d} = \\dfrac{1}{2}B_{\\text{vô hạn}} = 25{,}0\\ \\mu\\text{T}$."
        },
        {
          "id": "ch4_p1_1_q8",
          "num": 8,
          "source": "Công thức TT 8 – Cung tròn, Vòng tròn & Đĩa quay",
          "level": "M2",
          "passageId": null,
          "question": "Phát biểu nào sau đây **SAI** khi nói về cảm ứng từ do các hệ đối xứng tròn đặt trong chân không gây ra?",
          "figure": null,
          "options": [
            "Tại tâm $O$ của cung tròn bán kính $R$, chắn góc ở tâm $\\alpha$ (rad) mang dòng $I$: $B_O = \\dfrac{\\mu_0 I\\alpha}{4\\pi R}$.",
            "Trên trục đối xứng của vòng dây tròn bán kính $R$ mang dòng $I$, tại khoảng cách $z$ từ tâm: $B_z = \\dfrac{\\mu_0 I R^2}{2(R^2 + z^2)^{3/2}}$.",
            "Tại tâm $O$ của đĩa tròn mỏng tích điện đều mật độ mặt $\\sigma$ bán kính $R$ quay đều với tốc độ góc $\\omega$: $B_O = \\dfrac{1}{2}\\mu_0\\sigma\\omega R$.",
            "Trên trục đối xứng của vòng dây tròn bán kính $R$, tại khoảng cách $z = R$ thì cảm ứng từ giảm đúng một nửa so với tại tâm $O$."
          ],
          "answer": 3,
          "explanation": "Kiểm tra tại $z = R$: $B_z(R) = \\dfrac{\\mu_0 I R^2}{2(R^2 + R^2)^{3/2}} = \\dfrac{\\mu_0 I}{2R} \\cdot \\dfrac{1}{2\\sqrt{2}} = \\dfrac{B_O}{2\\sqrt{2}} \\approx 0{,}354\\,B_O \\ne \\dfrac{B_O}{2}$.\nDo đó phát biểu D là **SAI**. Ba công thức ở A, B, C đều hoàn toàn chính xác theo bảng công thức nhóm B (mục TT 8)."
        },
        {
          "id": "ch4_p1_1_q9",
          "num": 9,
          "source": "Công thức TT 9 – Từ thông & Tính chất xoáy",
          "level": "M1",
          "passageId": null,
          "question": "Hệ thức $\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ (Định lý Ostrogradsky–Gauss đối với từ trường) phản ánh tính chất vật lý cốt lõi nào sau đây?",
          "figure": null,
          "options": [
            "Từ trường là một trường thế giống như điện trường tĩnh.",
            "Từ trường là trường xoáy: đường sức từ luôn là đường cong kín và trong tự nhiên không tồn tại từ tích đơn cực.",
            "Cảm ứng từ $\\vec{B}$ luôn bằng không tại mọi điểm trên mặt kín $(S)$.",
            "Từ thông gửi qua mọi mặt phẳng hở bất kỳ luôn bằng không."
          ],
          "answer": 1,
          "explanation": "Hệ thức $\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ (hay $\\nabla\\cdot\\vec{B} = 0$) khẳng định số đường sức từ đi vào mặt kín $(S)$ luôn bằng số đường sức từ đi ra khỏi mặt kín đó, tức đường sức từ **không có điểm đầu, không có điểm cuối** (luôn khép kín – trường xoáy) và **không tồn tại từ tích đơn cực**."
        },
        {
          "id": "ch4_p1_1_q10",
          "num": 10,
          "source": "Công thức TT 10 – Định lý Ampère & Solenoid",
          "level": "M2",
          "passageId": null,
          "question": "Một ống dây trụ thẳng rất dài (solenoid) lõi không khí có mật độ $n = 2\\,000\\text{ vòng/m}$, mang dòng điện không đổi cường độ $I = 2{,}50\\text{ A}$. Lấy $\\pi = 3{,}14$. Độ lớn cảm ứng từ $B$ và cường độ từ trường $H$ trong lòng ống dây lần lượt bằng",
          "figure": null,
          "options": [
            "$B = 3{,}14\\text{ mT}$ và $H = 2\\,500\\text{ A/m}$.",
            "$B = 6{,}28\\text{ mT}$ và $H = 5\\,000\\text{ A/m}$.",
            "$B = 6{,}28\\text{ mT}$ và $H = 2\\,500\\text{ A/m}$.",
            "$B = 12{,}6\\text{ mT}$ và $H = 10\\,000\\text{ A/m}$."
          ],
          "answer": 1,
          "explanation": "Áp dụng kết quả Định lý Ampère cho solenoid dài lõi không khí ($\\vec{B} = \\mu_0\\vec{H}$):\n- Cường độ từ trường: $H = nI = 2\\,000 \\cdot 2{,}50 = 5\\,000\\text{ A/m}$.\n- Cảm ứng từ: $B = \\mu_0 H = (4 \\cdot 3{,}14 \\cdot 10^{-7}) \\cdot 5\\,000 = 6{,}28 \\cdot 10^{-3}\\text{ T} = 6{,}28\\text{ mT}$."
        }
      ]
    },
    "sec1_2": {
      "id": "p1_2",
      "title": "1.2. Trọng tâm Lý thuyết Tự luận chuẩn Ngân hàng Câu hỏi PH1120 (ĐHBK Hà Nội)",
      "intro": "Trong đề thi Cuối kỳ PH1120, ý lý thuyết a) (1,0 điểm) phần Dòng điện không đổi & Từ trường thường yêu cầu chứng minh các định luật vi phân, thiết lập quá độ $RC$, chứng minh cảm ứng từ $\\vec{B}$ trên trục vòng tròn / dây thẳng bằng Biot–Savart–Laplace, hoặc phát biểu và vận dụng Định lý Ampère cho $\\vec{H}$.",
      "topics": [
        {
          "label": "Chủ điểm A",
          "title": "Phương trình liên tục, Định luật Ohm–Joule–Lenz vi phân & Mạch $RC$ quá độ",
          "points": [
            {
              "heading": "1. Phương trình liên tục & Bảo toàn điện tích",
              "content": "Lượng điện tích thoát ra qua mặt kín $(S)$ bao quanh thể tích $V$ trong mỗi giây bằng tốc độ giảm điện tích bên trong $V$: $\\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = -\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t}$. Với dòng điện dừng (ổn định), $\\dfrac{\\mathrm{d}q}{\\mathrm{d}t} = 0 \\Rightarrow \\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = 0$."
            },
            {
              "heading": "2. Thiết lập định luật Ohm & Joule–Lenz vi phân",
              "content": "Xét ống dòng hình trụ vô cùng nhỏ tiết diện $\\mathrm{d}S$, chiều dài $\\mathrm{d}\\ell$ dọc theo đường sức điện trường $\\vec{E}$. Từ dạng tích phân $I = \\dfrac{U}{R}$ với $\\mathrm{d}I = j\\,\\mathrm{d}S$, $U = E\\,\\mathrm{d}\\ell$, $R = \\rho\\dfrac{\\mathrm{d}\\ell}{\\mathrm{d}S}$: $$j\\,\\mathrm{d}S = \\dfrac{E\\,\\mathrm{d}\\ell}{\\rho\\,\\mathrm{d}\\ell/\\mathrm{d}S} \\Longrightarrow j = \\dfrac{E}{\\rho} = \\sigma E \\Longrightarrow \\vec{j} = \\sigma\\vec{E}\\quad (\\text{với môi trường đẳng hướng}).$$ Công suất tỏa nhiệt trong thể tích nguyên tố $\\mathrm{d}V = \\mathrm{d}S\\,\\mathrm{d}\\ell$: $\\mathrm{d}P = U\\,\\mathrm{d}I = (E\\,\\mathrm{d}\\ell)(j\\,\\mathrm{d}S) = jE\\,\\mathrm{d}V \\Longrightarrow p_V = \\dfrac{\\mathrm{d}P}{\\mathrm{d}V} = \\vec{j}\\cdot\\vec{E} = \\sigma E^2 = \\rho j^2$."
            },
            {
              "heading": "3. Mạch $RC$ quá độ (nạp/xả tụ điện) & Bảo toàn năng lượng",
              "content": "• **Nạp tụ từ nguồn $\\mathcal{E}$ qua $R$ ($q(0)=0$):** Phương trình Kirchhoff: $iR + \\dfrac{q}{C} = \\mathcal{E}$ với $i = \\dfrac{\\mathrm{d}q}{\\mathrm{d}t} \\Rightarrow \\dfrac{\\mathrm{d}q}{C\\mathcal{E} - q} = \\dfrac{\\mathrm{d}t}{RC}$. Tích phân với $\\tau = RC$, $Q_0 = C\\mathcal{E}$, $I_0 = \\dfrac{\\mathcal{E}}{R}$ cho: $q(t) = Q_0(1 - e^{-t/\\tau})$ và $i(t) = I_0 e^{-t/\\tau}$.\n• **Bảo toàn năng lượng khi nạp tụ:** Nguồn cấp công $W_{\\text{ng}} = \\int_0^{Q_0} \\mathcal{E}\\,\\mathrm{d}q = C\\mathcal{E}^2$, tụ tích lũy $W_C = \\dfrac{1}{2}C\\mathcal{E}^2$, còn lại đúng $50\\%$ tỏa nhiệt trên $R$: $Q_R = W_{\\text{ng}} - W_C = \\dfrac{1}{2}C\\mathcal{E}^2$ (không phụ thuộc $R$). Công suất nạp tức thời $P_C = u_C i = \\dfrac{u_C(\\mathcal{E} - u_C)}{R}$ đạt cực đại $P_{C,\\max} = \\dfrac{\\mathcal{E}^2}{4R}$ tại $u_C = \\dfrac{\\mathcal{E}}{2}$ ($t = \\tau\\ln 2$).\n• **Xả tụ qua $R$ ($q(0)=Q_0$):** $iR + \\dfrac{q}{C} = 0$ với $i = \\dfrac{\\mathrm{d}q}{\\mathrm{d}t} \\Rightarrow q(t) = Q_0 e^{-t/\\tau}$ và $|i(t)| = I_0 e^{-t/\\tau}$."
            }
          ],
          "figure": "assets/figs/ch4_p03_f01.png"
        },
        {
          "label": "Chủ điểm B",
          "title": "Định luật Biot–Savart–Laplace & Thiết lập từ trường dây thẳng, vòng tròn",
          "points": [
            {
              "heading": "1. Định luật Biot–Savart–Laplace",
              "content": "Phần tử dòng điện $I\\,\\mathrm{d}\\vec{\\ell}$ gây ra tại điểm $M$ xác định bởi vectơ vị trí $\\vec{r}$ (hướng từ $\\mathrm{d}\\vec{\\ell}$ đến $M$) một cảm ứng từ nguyên tố trong chân không: $$\\mathrm{d}\\vec{B} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,\\mathrm{d}\\vec{\\ell}\\times\\vec{r}}{r^3} \\Longrightarrow \\mathrm{d}B = \\dfrac{\\mu_0 I\\,\\mathrm{d}\\ell\\sin\\theta}{4\\pi r^2},$$ với $\\theta = (\\mathrm{d}\\vec{\\ell}, \\vec{r})$ và chiều $\\mathrm{d}\\vec{B}$ tuân theo quy tắc bàn tay phải (hoặc tích có hướng). Theo nguyên lý chồng chất: $\\vec{B} = \\int \\mathrm{d}\\vec{B}$."
            },
            {
              "heading": "2. Từ trường của đoạn dây thẳng hữu hạn",
              "content": "Điểm $M$ cách dây một khoảng vuông góc $d$. Tham số hóa theo góc $\\theta$ (hoặc góc nhọn $\\alpha$ so với đường vuông góc, $\\ell = d\\tan\\alpha$, $r = d/\\cos\\alpha$, $\\mathrm{d}\\ell = d\\,\\mathrm{d}\\alpha/\\cos^2\\alpha$, $\\sin\\theta = \\cos\\alpha$): $$B = \\int_{\\alpha_1}^{\\alpha_2} \\dfrac{\\mu_0 I}{4\\pi d}\\cos\\alpha\\,\\mathrm{d}\\alpha = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin\\alpha_2 - \\sin\\alpha_1) = \\dfrac{\\mu_0 I}{4\\pi d}(\\cos\\theta_1 - \\cos\\theta_2).$$ Với dây dài vô hạn ($\\theta_1 \\to 0, \\theta_2 \\to \\pi$): $B = \\dfrac{\\mu_0 I}{2\\pi d}$; với dây bán vô hạn tại đầu mút ($\\theta_1 = \\pi/2$): $B = \\dfrac{\\mu_0 I}{4\\pi d}$."
            },
            {
              "heading": "3. Từ trường trên trục của vòng dây tròn bán kính $R$",
              "content": "Chọn trục $Oz$ vuông góc mặt vòng dây. Do $\\mathrm{d}\\vec{\\ell} \\perp \\vec{r}$ ($\\theta = 90^\\circ$), $\\mathrm{d}B = \\dfrac{\\mu_0 I\\,\\mathrm{d}\\ell}{4\\pi(R^2 + z^2)}$. Tính đối xứng trục làm các thành phần vuông góc trục $Oz$ của từng cặp đối xứng triệt tiêu nhau ($\\sum \\mathrm{d}\\vec{B}_\\perp = \\vec{0}$), chỉ còn thành phần dọc trục $\\mathrm{d}B_z = \\mathrm{d}B\\sin\\varphi$ với $\\sin\\varphi = \\dfrac{R}{\\sqrt{R^2 + z^2}}$: $$B_z = \\oint \\dfrac{\\mu_0 I\\,\\mathrm{d}\\ell}{4\\pi(R^2 + z^2)}\\dfrac{R}{\\sqrt{R^2 + z^2}} = \\dfrac{\\mu_0 I R^2}{2(R^2 + z^2)^{3/2}} \\xrightarrow{z=0} B_O = \\dfrac{\\mu_0 I}{2R}.$$"
            }
          ],
          "figure": "assets/figs/ch4_p03_f02.png"
        },
        {
          "label": "Chủ điểm C",
          "title": "Tính chất xoáy, Định lý Ampère cho $\\vec{H}$ & So sánh Trường tĩnh điện – Từ trường",
          "points": [
            {
              "heading": "1. Tính chất xoáy của từ trường",
              "content": "Đường sức từ luôn là đường cong kín (không có nguồn từ tích đơn cực). Do đó từ thông qua mọi mặt kín $(S)$ bất kỳ luôn bằng không: $$\\Phi_B = \\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0 \\quad (\\text{Định lý Ostrogradsky–Gauss cho từ trường}).$$"
            },
            {
              "heading": "2. Định lý Ampère về lưu số $\\vec{H}$",
              "content": "Trong chân không ($\\vec{B} = \\mu_0\\vec{H}$), lưu số của vectơ cường độ từ trường $\\vec{H}$ dọc theo một đường cong kín $(C)$ bất kỳ bằng tổng đại số các dòng điện xuyên qua diện tích giới hạn bởi $(C)$: $$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_k \\Longleftrightarrow \\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0\\sum I_k.$$ Dấu của $I_k$ xác định theo **quy tắc vặn nút chai thuận**: hướng theo chiều $\\mathrm{d}\\vec{\\ell}$ của $(C)$ thì dòng $I_k > 0$, ngược lại $I_k < 0$. Áp dụng định lý Ampère cho phép giải nhanh $\\vec{B}(r)$ ở các hệ có đối xứng cao (dây trụ thẳng dài, solenoid dài, toroid, tấm dòng phẳng vô hạn)."
            }
          ],
          "figure": null
        }
      ],
      "summaryTable": {
        "caption": "Bảng so sánh Trường tĩnh điện và Từ trường dừng (Chủ điểm C)",
        "headers": [
          "Tiêu chí so sánh",
          "Điện trường tĩnh ($\\vec{E}, \\vec{D}$)",
          "Từ trường dừng ($\\vec{B}, \\vec{H}$)"
        ],
        "rows": [
          [
            "1. Đường sức",
            "Đường cong hở, xuất phát ở $+q$, kết thúc ở $-q$.",
            "Đường cong **kín** (trường xoáy), bao quanh dòng điện."
          ],
          [
            "2. Thông lượng qua mặt kín",
            "$\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$ (có điện tích).",
            "$\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ (không có từ tích đơn cực)."
          ],
          [
            "3. Lưu số dọc vòng kín",
            "$\\displaystyle\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$ (trường thế).",
            "$\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$ (trường không thế)."
          ]
        ]
      },
      "questions": [
        {
          "id": "ch4_p1_2_q1",
          "num": 1,
          "source": "Chủ điểm A – Ohm & Joule–Lenz vi phân",
          "level": "M1",
          "passageId": null,
          "question": "Khi thiết lập định luật Ohm dạng vi phân $\\vec{j} = \\sigma\\vec{E}$ từ dạng tích phân $I = U/R$ bằng cách xét một ống dòng hình trụ nguyên tố tiết diện $\\mathrm{d}S$, chiều dài $\\mathrm{d}\\ell$ dọc theo đường sức $\\vec{E}$, ta thay các đại lượng nào sau đây?",
          "figure": null,
          "options": [
            "$\\mathrm{d}I = j\\,\\mathrm{d}\\ell$, $U = E\\,\\mathrm{d}S$, $R = \\rho\\,\\mathrm{d}S/\\mathrm{d}\\ell$.",
            "$\\mathrm{d}I = j\\,\\mathrm{d}S$, $U = E\\,\\mathrm{d}\\ell$, $R = \\rho\\,\\mathrm{d}\\ell/\\mathrm{d}S$.",
            "$\\mathrm{d}I = j/\\mathrm{d}S$, $U = E/\\mathrm{d}\\ell$, $R = \\sigma\\,\\mathrm{d}\\ell/\\mathrm{d}S$.",
            "$\\mathrm{d}I = j\\,\\mathrm{d}S$, $U = E\\,\\mathrm{d}\\ell$, $R = \\sigma\\,\\mathrm{d}\\ell/\\mathrm{d}S$."
          ],
          "answer": 1,
          "explanation": "Với ống dòng nguyên tố tiết diện $\\mathrm{d}S$ (vuông góc $\\vec{j}$) và chiều dài $\\mathrm{d}\\ell$ dọc đường sức $\\vec{E}$:\n- Cường độ dòng: $\\mathrm{d}I = j\\,\\mathrm{d}S$.\n- Hiệu điện thế hai đầu ống: $U = E\\,\\mathrm{d}\\ell$.\n- Điện trở ống: $R = \\rho\\dfrac{\\mathrm{d}\\ell}{\\mathrm{d}S}$.\nThay vào $\\mathrm{d}I = \\dfrac{U}{R} \\Rightarrow j\\,\\mathrm{d}S = \\dfrac{E\\,\\mathrm{d}\\ell}{\\rho\\,\\mathrm{d}\\ell/\\mathrm{d}S} \\Rightarrow j = \\dfrac{E}{\\rho} = \\sigma E$."
        },
        {
          "id": "ch4_p1_2_q2",
          "num": 2,
          "source": "Chủ điểm A – Mạch RC & Hình 1.2",
          "level": "M2",
          "passageId": null,
          "question": "Quan sát đồ thị chuẩn hóa quá trình nạp tụ mạch $RC$ đơn từ nguồn lý tưởng $\\mathcal{E}$ qua điện trở $R$ (tụ ban đầu chưa tích điện, $\\tau = RC$). Công suất tức thời nạp năng lượng vào tụ điện $P_C(t) = u_C(t)\\,i(t)$ đạt giá trị cực đại $P_{C,\\max}$ tại thời điểm và điện áp tụ nào sau đây?",
          "figure": "assets/figs/ch4_p03_f01.png",
          "options": [
            "$t = 0$, $u_C = 0$, với $P_{C,\\max} = \\dfrac{\\mathcal{E}^2}{R}$.",
            "$t = \\tau$, $u_C = 0{,}632\\,\\mathcal{E}$, với $P_{C,\\max} = \\dfrac{\\mathcal{E}^2}{2R}$.",
            "$t = \\tau\\ln 2$, $u_C = \\dfrac{\\mathcal{E}}{2}$, với $P_{C,\\max} = \\dfrac{\\mathcal{E}^2}{4R}$.",
            "$t \\to \\infty$, $u_C = \\mathcal{E}$, với $P_{C,\\max} = \\dfrac{\\mathcal{E}^2}{4R}$."
          ],
          "answer": 2,
          "explanation": "Ta có $P_C = u_C i = u_C\\dfrac{\\mathcal{E} - u_C}{R}$. Theo bất đẳng thức Cauchy (hoặc lấy đạo hàm $\\dfrac{\\mathrm{d}P_C}{\\mathrm{d}u_C} = 0$), $P_C$ đạt cực đại khi:\n$$u_C = \\mathcal{E} - u_C \\Longleftrightarrow u_C = \\dfrac{\\mathcal{E}}{2} \\Longrightarrow P_{C,\\max} = \\dfrac{\\mathcal{E}^2}{4R}.$$\nTừ $u_C(t) = \\mathcal{E}(1 - e^{-t/\\tau}) = \\dfrac{\\mathcal{E}}{2} \\Rightarrow e^{-t/\\tau} = \\dfrac{1}{2} \\Rightarrow t = \\tau\\ln 2 \\approx 0{,}693\\,\\tau$."
        },
        {
          "id": "ch4_p1_2_q3",
          "num": 3,
          "source": "Chủ điểm B – Thiết lập từ trường dây thẳng",
          "level": "M2",
          "passageId": null,
          "question": "Khi thiết lập công thức cảm ứng từ của đoạn dây dẫn thẳng hữu hạn mang dòng $I$ tại điểm $M$ cách dây một khoảng vuông góc $d$, nếu tham số hóa theo góc nhọn $\\alpha$ tạo bởi vectơ vị trí $\\vec{r}$ và đường vuông góc hạ từ $M$ ($\\ell = d\\tan\\alpha$, $r = d/\\cos\\alpha$), biểu thức cảm ứng từ nguyên tố $\\mathrm{d}B$ thu gọn thành",
          "figure": null,
          "options": [
            "$\\mathrm{d}B = \\dfrac{\\mu_0 I}{4\\pi d}\\cos\\alpha\\,\\mathrm{d}\\alpha$.",
            "$\\mathrm{d}B = \\dfrac{\\mu_0 I}{4\\pi d}\\sin\\alpha\\,\\mathrm{d}\\alpha$.",
            "$\\mathrm{d}B = \\dfrac{\\mu_0 I}{4\\pi d}\\dfrac{\\mathrm{d}\\alpha}{\\cos\\alpha}$.",
            "$\\mathrm{d}B = \\dfrac{\\mu_0 I}{2\\pi d}\\cos\\alpha\\,\\mathrm{d}\\alpha$."
          ],
          "answer": 0,
          "explanation": "Từ $\\ell = d\\tan\\alpha \\Rightarrow \\mathrm{d}\\ell = \\dfrac{d\\,\\mathrm{d}\\alpha}{\\cos^2\\alpha}$, $r = \\dfrac{d}{\\cos\\alpha}$ và $\\sin\\theta = \\cos\\alpha$.\nThay vào định luật Biot–Savart–Laplace:\n$$\\mathrm{d}B = \\dfrac{\\mu_0 I\\,\\mathrm{d}\\ell\\sin\\theta}{4\\pi r^2} = \\dfrac{\\mu_0 I}{4\\pi}\\cdot\\dfrac{(d\\,\\mathrm{d}\\alpha/\\cos^2\\alpha)\\cdot\\cos\\alpha}{d^2/\\cos^2\\alpha} = \\dfrac{\\mu_0 I}{4\\pi d}\\cos\\alpha\\,\\mathrm{d}\\alpha.$$\nTích phân từ $\\alpha_1$ đến $\\alpha_2$ cho ngay $B = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin\\alpha_2 - \\sin\\alpha_1)$."
        },
        {
          "id": "ch4_p1_2_q4",
          "num": 4,
          "source": "Chủ điểm B – Trục vòng dây tròn & Hình 1.3",
          "level": "M2",
          "passageId": null,
          "question": "Trong bài toán thiết lập cảm ứng từ $\\vec{B}(z)$ tại điểm $M$ nằm trên trục đối xứng $Oz$ của vòng dây tròn bán kính $R$ mang dòng điện $I$ (như Hình 1.3), nhận xét nào sau đây là **CHÍNH XÁC**?",
          "figure": "assets/figs/ch4_p03_f02.png",
          "options": [
            "Góc $\\theta = (\\mathrm{d}\\vec{\\ell}, \\vec{r})$ thay đổi dọc theo vòng dây và phụ thuộc vào tọa độ $z$.",
            "$\\mathrm{d}\\vec{\\ell} \\perp \\vec{r}$ ($\\theta = 90^\\circ$) với mọi phần tử dòng; các thành phần $\\mathrm{d}\\vec{B}_\\perp$ triệt tiêu theo cặp đối xứng, chỉ còn $\\mathrm{d}B_z = \\mathrm{d}B\\sin\\varphi$ với $\\sin\\varphi = \\dfrac{R}{\\sqrt{R^2+z^2}}$.",
            "$\\mathrm{d}\\vec{\\ell} \\perp \\vec{r}$ với mọi phần tử dòng, nhưng thành phần dọc trục là $\\mathrm{d}B_z = \\mathrm{d}B\\cos\\varphi$ với $\\cos\\varphi = \\dfrac{z}{\\sqrt{R^2+z^2}}$.",
            "Cảm ứng từ tổng hợp tại $M$ có độ lớn bằng tích phân trực tiếp $\\displaystyle\\oint \\mathrm{d}B = \\dfrac{\\mu_0 I R}{2(R^2+z^2)}$."
          ],
          "answer": 1,
          "explanation": "Vì mỗi phần tử $\\mathrm{d}\\vec{\\ell}$ tiếp tuyến với đường tròn nằm trong mặt phẳng vuông góc $Oz$, còn $\\vec{r}$ nằm trong mặt phẳng kinh tuyến chứa $Oz$, nên luôn có $\\mathrm{d}\\vec{\\ell} \\perp \\vec{r}$ ($\\theta = 90^\\circ$, $\\sin\\theta = 1$).\nDo tính đối xứng trục, các thành phần vuông góc $Oz$ của hai phần tử đối diện nhau triệt tiêu hoàn toàn ($\\sum \\mathrm{d}\\vec{B}_\\perp = \\vec{0}$). Hình chiếu dọc trục $Oz$ là $\\mathrm{d}B_z = \\mathrm{d}B\\sin\\varphi$ (vì $\\mathrm{d}\\vec{B} \\perp \\vec{r}$, góc hợp bởi $\\mathrm{d}\\vec{B}$ và trục $Oz$ là $90^\\circ - \\varphi$), với $\\sin\\varphi = \\dfrac{R}{\\sqrt{R^2+z^2}}$. Tích phân dọc chu vi $2\\pi R$ cho $B_z = \\dfrac{\\mu_0 I R^2}{2(R^2+z^2)^{3/2}}$."
        },
        {
          "id": "ch4_p1_2_q5",
          "num": 5,
          "source": "Chủ điểm C – Định lý Ampère & Quy tắc dấu",
          "level": "M1",
          "passageId": null,
          "question": "Một đường cong kín $(C)$ nằm trong mặt phẳng hình vẽ được chọn chiều lấy tích phân ngược chiều kim đồng hồ. Xuyên qua diện tích giới hạn bởi $(C)$ có ba dòng điện: $I_1 = 5{,}0\\text{ A}$ hướng ra ngoài ($\\odot$), $I_2 = 8{,}0\\text{ A}$ hướng vào trong ($\\otimes$), và ngoài $(C)$ có dòng $I_3 = 10{,}0\\text{ A}$ hướng ra ngoài ($\\odot$). Lưu số $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell}$ bằng",
          "figure": null,
          "options": [
            "$+7{,}0\\text{ A}$.",
            "$+13{,}0\\text{ A}$.",
            "$-3{,}0\\text{ A}$.",
            "$+3{,}0\\text{ A}$."
          ],
          "answer": 2,
          "explanation": "Theo quy tắc vặn nút chai thuận (quy tắc bàn tay phải): khi khum các ngón tay theo chiều ngược chiều kim đồng hồ của $(C)$, ngón cái chỉ **hướng ra ngoài ($\\odot$)** là chiều dương.\n- Dòng $I_1 = 5{,}0\\text{ A}$ ($\\odot$) xuyên qua $(C)$ mang dấu dương: $+5{,}0\\text{ A}$.\n- Dòng $I_2 = 8{,}0\\text{ A}$ ($\\otimes$) xuyên qua $(C)$ mang dấu âm: $-8{,}0\\text{ A}$.\n- Dòng $I_3 = 10{,}0\\text{ A}$ nằm **bên ngoài** $(C)$ nên không đóng góp vào lưu số.\nVậy $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = +5{,}0 - 8{,}0 = -3{,}0\\text{ A}$."
        },
        {
          "id": "ch4_p1_2_q6",
          "num": 6,
          "source": "Chủ điểm C – Bảng so sánh Điện trường tĩnh & Từ trường dừng",
          "level": "M1",
          "passageId": null,
          "question": "So sánh giữa điện trường tĩnh ($\\vec{E}, \\vec{D}$) và từ trường dừng ($\\vec{B}, \\vec{H}$), khẳng định nào sau đây là **ĐÚNG**?",
          "figure": null,
          "options": [
            "Cả hai trường đều là trường thế vì lưu số dọc mọi vòng kín của $\\vec{E}$ và $\\vec{H}$ đều bằng không.",
            "Điện trường tĩnh là trường thế ($\\oint \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$) có đường sức hở; từ trường dừng là trường xoáy không thế ($\\oint \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$, $\\oint \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$) có đường sức kín.",
            "Thông lượng của $\\vec{D}$ qua mặt kín luôn bằng không, còn thông lượng của $\\vec{B}$ qua mặt kín bằng tổng dòng điện xuyên qua mặt đó.",
            "Đường sức điện trường tĩnh luôn khép kín bao quanh điện tích, còn đường sức từ xuất phát từ cực Bắc và kết thúc ở cực Nam."
          ],
          "answer": 1,
          "explanation": "Theo bảng so sánh chuẩn PH1120:\n- **Điện trường tĩnh:** Đường sức hở (từ $+q$ đến $-q$); $\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$; $\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$ (trường thế).\n- **Từ trường dừng:** Đường sức kín (trường xoáy); $\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$ (không có từ tích đơn cực); $\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_{\\text{tự do}}$ (trường không thế)."
        },
        {
          "id": "ch4_p1_2_q7",
          "num": 7,
          "source": "Chủ điểm A – Quá trình xả tụ RC",
          "level": "M1",
          "passageId": null,
          "question": "Một tụ điện $C$ đã tích điện tới điện tích ban đầu $Q_0$ được nối kín với điện trở $R$ để phóng điện tại $t = 0$. Chọn chiều dương dòng điện phù hợp sao cho $i = \\dfrac{\\mathrm{d}q}{\\mathrm{d}t}$. Phương trình vi phân và nghiệm mô tả quá trình xả tụ là",
          "figure": null,
          "options": [
            "$iR + \\dfrac{q}{C} = 0 \\Longrightarrow q(t) = Q_0 e^{-t/\\tau}$ và $|i(t)| = \\dfrac{Q_0}{RC}e^{-t/\\tau}$.",
            "$iR - \\dfrac{q}{C} = 0 \\Longrightarrow q(t) = Q_0(1 - e^{-t/\\tau})$ và $i(t) = \\dfrac{Q_0}{RC}e^{-t/\\tau}$.",
            "$iR + \\dfrac{q}{C} = 0 \\Longrightarrow q(t) = Q_0 e^{-t/\\tau}$ và $i(t)$ tăng dần theo thời gian.",
            "$iR + \\dfrac{q}{C} = \\dfrac{Q_0}{C} \\Longrightarrow q(t) = Q_0 e^{-t/(2\\tau)}$."
          ],
          "answer": 0,
          "explanation": "Khi xả tụ qua điện trở $R$ (không có nguồn), phương trình Kirchhoff là $iR + \\dfrac{q}{C} = 0$ với $i = \\dfrac{\\mathrm{d}q}{\\mathrm{d}t} < 0$.\nTách biến: $\\dfrac{\\mathrm{d}q}{q} = -\\dfrac{\\mathrm{d}t}{RC}$. Tích phân với điều kiện đầu $q(0) = Q_0$ thu được $q(t) = Q_0 e^{-t/\\tau}$ ($\\tau = RC$) và độ lớn dòng điện $|i(t)| = \\left|\\dfrac{\\mathrm{d}q}{\\mathrm{d}t}\\right| = \\dfrac{Q_0}{RC}e^{-t/\\tau} = I_0 e^{-t/\\tau}$."
        }
      ]
    },
    "sec1_3": {
      "id": "p1_3",
      "title": "1.3. Cảnh báo 6 bẫy tư duy kinh điển từ đề thi & giáo trình quốc tế",
      "traps": [
        {
          "num": 1,
          "title": "Bẫy vận tốc trôi $v_d$ vs tốc độ tín hiệu",
          "source": "Giancoli §18-8 & Halliday §26-2",
          "detail": "Khi đóng công tắc đèn, trường điện lan truyền dọc dây với tốc độ gần bằng $c$, còn vận tốc trôi của electron tự do trong kim loại chỉ cỡ $v_d = \\dfrac{j}{ne} \\sim 10^{-4}\\text{ m/s}$. Khi tiết diện dây thay đổi nối tiếp, $j$ và $v_d$ cùng biến thiên tỉ lệ nghịch $1/S$ vì $I = jS$ không đổi!"
        },
        {
          "num": 2,
          "title": "Bẫy hiệu suất nạp tụ & hằng số thời gian $RC$",
          "source": "Halliday Ch. 27 §27-4",
          "detail": "Khi nạp tụ $C$ từ nguồn $\\mathcal{E}$ qua $R$, tổng nhiệt lượng tỏa trên $R$ là $Q_R = \\dfrac{1}{2}C\\mathcal{E}^2$ luôn bằng $50\\%$ năng lượng nguồn cấp, hoàn toàn không phụ thuộc vào giá trị $R$. Khi có nhiều nhánh điện trở, $\\tau_{\\text{nạp}} = R_{\\text{Th}}C$ lấy theo điện trở tương đương Thévenin nhìn từ hai bản tụ (nguồn áp lý tưởng nối tắt)."
        },
        {
          "num": 3,
          "title": "Bẫy phần tử dây thẳng đi qua điểm khảo sát",
          "source": "Halliday Ch. 29 Q1",
          "detail": "Mọi điểm nằm trên đường kéo dài của đoạn dây thẳng mang dòng $I$ đều có $\\mathrm{d}\\vec{\\ell} \\parallel \\vec{r} \\Rightarrow \\mathrm{d}\\vec{\\ell}\\times\\vec{r} = \\vec{0} \\Rightarrow \\vec{B} = \\vec{0}$. Khi tính từ trường của dây gấp khúc hoặc khung có hai cạnh hướng tâm, nhớ loại bỏ ngay đóng góp của các đoạn thẳng hướng qua điểm tính!"
        },
        {
          "num": 4,
          "title": "Bẫy dấu góc $\\theta_1, \\theta_2$ & hạt tích điện âm quay đều",
          "source": "Halliday Ch. 29 §29-1",
          "detail": "Trong công thức $B = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin\\alpha_2 - \\sin\\alpha_1)$, nếu hai đầu đoạn dây nằm cùng một phía so với chân đường vuông góc hạ từ $M$, hai góc $\\alpha_1, \\alpha_2$ cùng dấu (trừ nhau, không cộng!). Với đĩa hoặc vành mang điện tích âm quay đều, chiều dòng điện quy ước ngược chiều quay."
        },
        {
          "num": 5,
          "title": "Bẫy điều kiện đối xứng của Định lý Ampère",
          "source": "Halliday Ch. 29, Mục 29-3",
          "detail": "Định lý $\\displaystyle\\oint \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I$ luôn đúng về nguyên lý, nhưng **không thể dùng để rút gọn tìm $B$** cho đoạn dây thẳng hữu hạn hay điểm trên trục vòng tròn vì không tồn tại đường cong kín có $H = \\text{const}$ và tiếp tuyến với $\\mathrm{d}\\vec{\\ell}$ dọc toàn vòng; bắt buộc phải dùng Biot–Savart!"
        },
        {
          "num": 6,
          "title": "Bẫy trụ dẫn khoét lỗ lệch tâm",
          "source": "Halliday Ch. 29 P73",
          "detail": "Không thể đặt vòng Ampère đồng tâm với lỗ khoét vì dòng không đối xứng quanh tâm lỗ. Phải dùng **nguyên lý chồng chất** ($\\vec{j}_0$ trên trụ đặc $R$ cộng $(-\\vec{j}_0)$ trên trụ lỗ $a$): $\\vec{B}_{\\text{lỗ}} = \\dfrac{\\mu_0}{2}(\\vec{j}_0\\times\\vec{d})$ là từ trường **đều hoàn toàn** bên trong lỗ, chỉ phụ thuộc độ lệch tâm $d$ chứ không phụ thuộc bán kính lỗ $a$!"
        }
      ],
      "questions": [
        {
          "id": "ch4_p1_3_q1",
          "num": 1,
          "source": "Bẫy #1 – Giancoli §18-8 & Halliday §26-2",
          "level": "M1",
          "passageId": null,
          "question": "Khi ta bật công tắc một bóng đèn nối với nguồn điện qua dây đồng dài hàng chục mét, đèn sáng gần như ngay lập tức mặc dù vận tốc trôi $v_d$ của electron tự do chỉ cỡ $10^{-4}\\text{ m/s}$. Đồng thời, nếu dây dẫn gồm hai đoạn nối tiếp bằng đồng có tiết diện $S_2 = S_1/2$, phát biểu nào sau đây đúng?",
          "figure": null,
          "options": [
            "Đèn sáng ngay do electron từ công tắc chạy tới bóng đèn với tốc độ gần bằng $c$; ở đoạn (2) có $v_{d2} = v_{d1}/2$.",
            "Đèn sáng ngay do điện trường (tín hiệu điện từ) thiết lập dọc toàn dây với tốc độ cỡ $c$ làm các electron có sẵn tại dây tóc cùng dịch chuyển tức thời; ở đoạn (2) có $j_2 = 2j_1$ và $v_{d2} = 2v_{d1}$.",
            "Đèn sáng ngay do điện trường lan truyền với tốc độ cỡ $c$; vì cường độ dòng $I$ không đổi nên $j_2 = j_1$ và $v_{d2} = v_{d1}$.",
            "Ở đoạn (2) có $j_2 = 2j_1$ nhưng vận tốc trôi electron không đổi ($v_{d2} = v_{d1}$) vì cùng làm bằng đồng."
          ],
          "answer": 1,
          "explanation": "**Phá Bẫy #1:** Tốc độ lan truyền tín hiệu điện trường dọc dây cỡ tốc độ ánh sáng $c$, kích thích đồng loạt các electron tự do đã có sẵn trong toàn mạch (kể cả tại dây tóc bóng đèn), trong khi vận tốc trôi $v_d$ chỉ cỡ $10^{-4}\\text{ m/s}$.\nVì hai đoạn mắc nối tiếp nên $I = j_1 S_1 = j_2 S_2 = \\text{const}$. Với $S_2 = S_1/2$ và cùng vật liệu ($n$ như nhau): $j_2 = 2j_1$ và $v_{d2} = \\dfrac{j_2}{ne} = 2v_{d1}$."
        },
        {
          "id": "ch4_p1_3_q2",
          "num": 2,
          "source": "Bẫy #2 – Halliday Ch. 27 §27-4",
          "level": "M2",
          "passageId": null,
          "question": "Xét hai tình huống mạch $RC$: (1) Nạp tụ $C$ từ nguồn lý tưởng $\\mathcal{E}$ qua điện trở $R$, sau đó lặp lại với điện trở $R' = R/3$; (2) Một mạch $RC$ có nhiều nhánh điện trở mắc vào nguồn lý tưởng $\\mathcal{E}$. Nhận định nào sau đây là **ĐÚNG**?",
          "figure": null,
          "options": [
            "Ở (1), giảm điện trở xuống $R/3$ giúp giảm nhiệt lượng tỏa ra trên điện trở đi 3 lần nên hiệu suất nạp tăng lên $75\\%$.",
            "Ở (1), hiệu suất nạp tụ luôn bằng $50\\%$ ($Q_R = \\frac{1}{2}C\\mathcal{E}^2$ không đổi); ở (2), hằng số thời gian nạp tính bằng $\\tau_{\\text{nạp}} = R_{\\text{Th}}C$ với $R_{\\text{Th}}$ là điện trở tương đương nhìn từ hai bản tụ khi nối tắt nguồn áp lý tưởng.",
            "Ở (1), hiệu suất nạp tụ luôn bằng $50\\%$; ở (2), hằng số thời gian nạp chỉ phụ thuộc điện trở mắc nối tiếp trực tiếp với tụ điện.",
            "Ở (2), khi tìm $R_{\\text{Th}}$ để tính $\\tau_{\\text{nạp}}$, ta phải hở mạch nguồn áp lý tưởng $\\mathcal{E}$."
          ],
          "answer": 1,
          "explanation": "**Phá Bẫy #2:**\n- Trong mạch $RC$ đơn nạp từ nguồn áp không đổi $\\mathcal{E}$, $W_{\\text{ng}} = C\\mathcal{E}^2$, $W_C = \\dfrac{1}{2}C\\mathcal{E}^2$, nên $Q_R = \\dfrac{1}{2}C\\mathcal{E}^2$ (hiệu suất luôn đúng $50\\%$, hoàn toàn **không phụ thuộc $R$**).\n- Trong mạch nhiều nhánh, áp dụng định lý Thévenin nhìn từ hai bản tụ: nguồn áp lý tưởng có điện trở trong bằng $0$ nên phải **nối tắt** nguồn áp khi tính $R_{\\text{Th}}$, rồi suy ra $\\tau_{\\text{nạp}} = R_{\\text{Th}}C$."
        },
        {
          "id": "ch4_p1_3_q3",
          "num": 3,
          "source": "Bẫy #3 – Halliday Ch. 29 Q1",
          "level": "M2",
          "passageId": null,
          "question": "Một dây dẫn đặt trong không khí gồm hai đoạn thẳng rất dài nằm trên hai tia hướng tâm $Ox$ (từ $+\\infty$ tới $A(R; 0)$) và $Oy$ (từ $B(0; R)$ tới $+\\infty$) nối với nhau bởi cung tròn phần tư đường tròn $AB$ tâm $O$, bán kính $R$. Cho dòng điện không đổi $I$ chạy dọc dây từ nhánh $Ox$ qua cung $AB$ ra nhánh $Oy$. Độ lớn cảm ứng từ tại gốc tọa độ $O$ bằng",
          "figure": null,
          "options": [
            "$B_O = \\dfrac{\\mu_0 I}{8R} + \\dfrac{\\mu_0 I}{2\\pi R}$.",
            "$B_O = \\dfrac{\\mu_0 I}{4R}$.",
            "$B_O = \\dfrac{\\mu_0 I}{8R}$.",
            "$B_O = \\dfrac{\\mu_0 I}{8R} + \\dfrac{\\mu_0 I}{4\\pi R}$."
          ],
          "answer": 2,
          "explanation": "**Phá Bẫy #3:** Hai đoạn dây thẳng bán vô hạn nằm trên trục $Ox$ và $Oy$ có đường kéo dài đi **đúng qua tâm $O$**, nên với mọi phần tử trên hai đoạn này ta có $\\mathrm{d}\\vec{\\ell} \\parallel \\vec{r} \\Rightarrow \\mathrm{d}\\vec{\\ell}\\times\\vec{r} = \\vec{0} \\Rightarrow \\vec{B}_{\\text{thẳng}} = \\vec{0}$!\nDo đó chỉ có duy nhất cung phần tư đường tròn ($\\alpha = \\pi/2$) đóng góp:\n$$B_O = \\dfrac{\\pi/2}{2\\pi}\\dfrac{\\mu_0 I}{2R} = \\dfrac{\\mu_0 I}{8R}.$$"
        },
        {
          "id": "ch4_p1_3_q4",
          "num": 4,
          "source": "Bẫy #4 – Halliday Ch. 29 §29-1",
          "level": "M2",
          "passageId": null,
          "question": "Xét hai bài toán sau: (1) Một đoạn dây thẳng $AB$ mang dòng $I$ mà cả hai đầu $A, B$ đều nằm về **cùng một phía** so với chân đường vuông góc $H$ hạ từ điểm khảo sát $M$ ($MH = d$), tạo các góc nhọn $\\alpha_1 = 30^\\circ$ và $\\alpha_2 = 60^\\circ$ với $MH$; (2) Một đĩa tròn cách điện tích điện **âm** đều ($\\sigma < 0$) quay đều ngược chiều kim đồng hồ khi nhìn từ phía $+Oz$. Kết luận nào sau đây **ĐÚNG**?",
          "figure": null,
          "options": [
            "$B_M = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin 60^\\circ + \\sin 30^\\circ)$; từ trường tại tâm đĩa hướng theo $+Oz$.",
            "$B_M = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin 60^\\circ - \\sin 30^\\circ)$; từ trường tại tâm đĩa hướng theo $+Oz$.",
            "$B_M = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin 60^\\circ + \\sin 30^\\circ)$; từ trường tại tâm đĩa hướng theo $-Oz$.",
            "$B_M = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin 60^\\circ - \\sin 30^\\circ)$; từ trường tại tâm đĩa hướng theo $-Oz$."
          ],
          "answer": 3,
          "explanation": "**Phá Bẫy #4:**\n- Khi hai đầu $A, B$ nằm **cùng một phía** so với chân đường vuông góc $H$, hai góc $\\alpha_1, \\alpha_2$ mang **cùng dấu**, nên phải lấy hiệu: $B_M = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin 60^\\circ - \\sin 30^\\circ)$ (bằng $\\cos\\theta_1 - \\cos\\theta_2$ với $\\theta_1 = 30^\\circ, \\theta_2 = 60^\\circ$).\n- Với đĩa mang **điện tích âm** ($\\sigma < 0$) quay ngược chiều kim đồng hồ, chiều dòng điện quy ước ngược chiều chuyển động của điện tích âm, tức chạy **cùng chiều kim đồng hồ** khi nhìn từ $+Oz$. Theo quy tắc nắm bàn tay phải, $\\vec{B}$ tại tâm đĩa hướng theo chiều **$-Oz$**."
        },
        {
          "id": "ch4_p1_3_q5",
          "num": 5,
          "source": "Bẫy #5 – Halliday Ch. 29, Mục 29-3",
          "level": "M2",
          "passageId": null,
          "question": "Khi sinh viên muốn tính độ lớn cảm ứng từ $B$ do một đoạn dây dẫn thẳng **hữu hạn** mang dòng điện không đổi $I$ gây ra tại điểm $M$ nằm trên đường trung trực, nhận định nào sau đây về việc áp dụng Định lý Ampère $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I$ là chính xác nhất?",
          "figure": null,
          "options": [
            "Định lý Ampère vẫn đúng về mặt nguyên lý (nếu mạch khép kín), nhưng không thể dùng để rút gọn tìm trực tiếp $B$ vì không có đủ đối xứng để chọn đường cong kín có $H = \\text{const}$ và tiếp tuyến với $\\mathrm{d}\\vec{\\ell}$; bắt buộc phải dùng định luật Biot–Savart–Laplace.",
            "Định lý Ampère hoàn toàn sai đối với mọi dây dẫn có chiều dài hữu hạn.",
            "Có thể đặt vòng tròn Ampère bán kính $d$ đồng tâm với trung điểm đoạn dây để suy ra ngay $B = \\dfrac{\\mu_0 I}{2\\pi d}$ giống dây dài vô hạn.",
            "Chỉ cần nhân kết quả định lý Ampère $B = \\dfrac{\\mu_0 I}{2\\pi d}$ với tỉ số $L/(2\\pi d)$ là thu được kết quả chính xác."
          ],
          "answer": 0,
          "explanation": "**Phá Bẫy #5:** Để rút $H$ ra khỏi tích phân lưu số $\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = H\\cdot L_C$, hệ dòng điện phải có **tính đối xứng cao** (dây thẳng dài vô hạn, trụ dài vô hạn, solenoid dài vô hạn, toroid, tấm dòng phẳng vô hạn). Với đoạn dây thẳng hữu hạn (hay điểm trên trục vòng dây tròn), thiếu đối xứng tịnh tiến dọc dây nên không thể rút $H$ ra khỏi dấu tích phân bằng Định lý Ampère — bắt buộc phải tích phân theo định luật Biot–Savart–Laplace!"
        },
        {
          "id": "ch4_p1_3_q6",
          "num": 6,
          "source": "Bẫy #6 – Halliday Ch. 29 P73",
          "level": "M3",
          "passageId": null,
          "question": "Một dây dẫn hình trụ tròn đặc rất dài bán kính $R = 6{,}0\\text{ cm}$ bị khoét một lỗ trụ tròn song song có tâm cách trục dây một khoảng $d = 2{,}5\\text{ cm}$, phần còn lại mang dòng điện dọc trục với mật độ dòng đều $\\vec{j}_0$. Nếu mở rộng bán kính lỗ khoét từ $a_1 = 1{,}0\\text{ cm}$ lên $a_2 = 2{,}0\\text{ cm}$ trong khi vẫn giữ nguyên mật độ dòng $\\vec{j}_0$ và khoảng lệch tâm $d$ (lỗ vẫn nằm trọn bên trong trụ), thì cảm ứng từ bên trong lỗ khoét sẽ thay đổi như thế nào?",
          "figure": null,
          "options": [
            "Tăng lên gấp đôi vì bán kính lỗ tăng gấp đôi.",
            "Tăng lên gấp 4 lần vì diện tích tiết diện lỗ tăng gấp 4 lần.",
            "Hoàn toàn không đổi cả về độ lớn lẫn hướng, vẫn là từ trường đều có $\\vec{B}_{\\text{lỗ}} = \\dfrac{\\mu_0}{2}(\\vec{j}_0\\times\\vec{d})$.",
            "Giảm đi một nửa vì tổng cường độ dòng điện trong phần vật dẫn còn lại giảm."
          ],
          "answer": 2,
          "explanation": "**Phá Bẫy #6:** Dùng nguyên lý chồng chất: xem trụ có lỗ tương đương trụ đặc lớn mang dòng $+\\vec{j}_0$ chồng chất với trụ nhỏ (vùng lỗ) mang dòng $-\\vec{j}_0$.\nTại điểm $P$ bất kỳ trong lỗ có $\\vec{r} = \\overrightarrow{OP}$ và $\\vec{r}' = \\overrightarrow{O'P}$ (với $\\vec{r} - \\vec{r}' = \\overrightarrow{OO'} = \\vec{d}$):\n$$\\vec{B}_{\\text{lỗ}} = \\dfrac{\\mu_0}{2}(\\vec{j}_0\\times\\vec{r}) + \\dfrac{\\mu_0}{2}(-\\vec{j}_0\\times\\vec{r}') = \\dfrac{\\mu_0}{2}\\vec{j}_0\\times(\\vec{r} - \\vec{r}') = \\dfrac{\\mu_0}{2}(\\vec{j}_0\\times\\vec{d}).$$\nBiểu thức chỉ phụ thuộc $\\vec{j}_0$ và độ lệch tâm $\\vec{d}$, **hoàn toàn độc lập với bán kính lỗ $a$**!"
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
        "title": "DẠNG 1: Mật độ dòng $\\vec{j}$, Định luật Ohm–Joule–Lenz vi phân, Điện trở khối dẫn & Dòng rò",
        "methods": [
          "**Bước 1 (Chia lớp đẳng thế theo đối xứng):** Với khối dẫn có dòng tỏa hướng tâm (hình trụ đồng trục, hình cầu đồng tâm) hoặc biến đổi dọc trục (hình nón cụt, $\\sigma(x)$), chia khối thành các lớp mỏng có bề dày $\\mathrm{d}r$ (hoặc $\\mathrm{d}x$) mắc nối tiếp nhau, mỗi lớp có diện tích tiết diện $S(r)$ vuông góc với đường dòng.",
          "**Bước 2 (Tích phân điện trở):** $\\mathrm{d}R = \\dfrac{\\mathrm{d}r}{\\sigma(r)\\,S(r)} \\Longrightarrow R = \\displaystyle\\int_{r_1}^{r_2} \\dfrac{\\mathrm{d}r}{\\sigma(r)\\,S(r)}$. Nếu là tụ điện bị rò qua điện môi $(\\varepsilon, \\sigma)$, kiểm chứng hệ thức bất biến theo hình học $R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma}$.",
          "**Bước 3 (Vi phân tại điểm $M$):** Cường độ dòng tổng $I = \\dfrac{U}{R}$, mật độ dòng $j(r) = \\dfrac{I}{S(r)}$, cường độ điện trường $E(r) = \\dfrac{j(r)}{\\sigma(r)}$ và công suất tỏa nhiệt thể tích $p_V(r) = \\sigma E^2 = \\dfrac{j^2}{\\sigma}$."
        ],
        "questions": [
          {
            "id": "ch4_p2_d1_q1",
            "num": 1,
            "source": "Ví dụ 1 – Irodov 3.155 & Halliday Ch. 26 §26-3",
            "level": "M2–M3",
            "passageId": null,
            "question": "**[Ví dụ 1]** Hai vỏ cầu kim loại đồng tâm rất mỏng có bán kính trong $R_1 = 4{,}0\\text{ cm}$ và bán kính ngoài $R_2 = 12{,}0\\text{ cm}$. Khoảng không gian giữa hai vỏ cầu được lấp đầy bởi một chất điện môi dẫn điện kém đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon = 4{,}50$ và độ dẫn điện $\\sigma = 2{,}00 \\cdot 10^{-10}\\text{ S/m}$. Đặt giữa hai vỏ cầu một hiệu điện thế không đổi $U = 600\\text{ V}$ (như hình vẽ). Giá trị điện trở rò $R_{\\text{rò}}$, điện dung $C$, mật độ dòng $j$ và mật độ công suất tỏa nhiệt $p_V$ tại điểm $M$ cách tâm chung $r = 6{,}0\\text{ cm}$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch4_p05_f03.png",
            "options": [
              "$R_{\\text{rò}} \\approx 6{,}63 \\cdot 10^9\\ \\Omega$; $C \\approx 30{,}0\\text{ pF}$; $j = 2{,}00 \\cdot 10^{-6}\\text{ A/m}^2$; $p_V = 2{,}00 \\cdot 10^{-2}\\text{ W/m}^3$.",
              "$R_{\\text{rò}} \\approx 3{,}32 \\cdot 10^9\\ \\Omega$; $C \\approx 60{,}1\\text{ pF}$; $j = 4{,}00 \\cdot 10^{-6}\\text{ A/m}^2$; $p_V = 8{,}00 \\cdot 10^{-2}\\text{ W/m}^3$.",
              "$R_{\\text{rò}} \\approx 6{,}63 \\cdot 10^9\\ \\Omega$; $C \\approx 30{,}0\\text{ pF}$; $j = 1{,}00 \\cdot 10^{-6}\\text{ A/m}^2$; $p_V = 5{,}00 \\cdot 10^{-3}\\text{ W/m}^3$.",
              "$R_{\\text{rò}} \\approx 1{,}33 \\cdot 10^{10}\\ \\Omega$; $C \\approx 15{,}0\\text{ pF}$; $j = 2{,}00 \\cdot 10^{-6}\\text{ A/m}^2$; $p_V = 2{,}00 \\cdot 10^{-2}\\text{ W/m}^3$."
            ],
            "answer": 0,
            "explanation": "**a) Thiết lập công thức:** Chia lớp điện môi thành các lớp cầu đồng tâm mỏng bán kính $r$, bề dày $\\mathrm{d}r$, diện tích $S(r) = 4\\pi r^2$:\n$$R_{\\text{rò}} = \\int_{R_1}^{R_2} \\dfrac{\\mathrm{d}r}{4\\pi\\sigma r^2} = \\dfrac{1}{4\\pi\\sigma}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right).$$\nTụ cầu có điện dung $C = \\dfrac{4\\pi\\varepsilon\\varepsilon_0}{\\frac{1}{R_1} - \\frac{1}{R_2}}$, suy ra tích bất biến $R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma}$.\n**b) Tính số (với $\\pi = 3{,}14$, $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}$):**\n- $\\dfrac{1}{R_1} - \\dfrac{1}{R_2} = \\dfrac{1}{0{,}04} - \\dfrac{1}{0{,}12} = \\dfrac{50}{3}\\text{ m}^{-1}$.\n- $R_{\\text{rò}} = \\dfrac{50/3}{4 \\cdot 3{,}14 \\cdot 2{,}00 \\cdot 10^{-10}} \\approx 6{,}63 \\cdot 10^9\\ \\Omega$.\n- $I_{\\text{rò}} = \\dfrac{U}{R_{\\text{rò}}} = \\dfrac{600}{6{,}635 \\cdot 10^9} \\approx 9{,}04 \\cdot 10^{-8}\\text{ A}$.\n- $C = \\dfrac{4 \\cdot 3{,}14 \\cdot 4{,}50 \\cdot 8{,}86 \\cdot 10^{-12}}{50/3} \\approx 30{,}0\\text{ pF}$ (kiểm chứng $R_{\\text{rò}}C = \\dfrac{4{,}50 \\cdot 8{,}86 \\cdot 10^{-12}}{2{,}00 \\cdot 10^{-10}} = 0{,}199\\text{ s}$).\n- Tại $r = 0{,}06\\text{ m}$: $j(r) = \\dfrac{I_{\\text{rò}}}{4\\pi r^2} = \\dfrac{U\\sigma}{(\\frac{1}{R_1}-\\frac{1}{R_2})r^2} = \\dfrac{600 \\cdot 2{,}00 \\cdot 10^{-10}}{(50/3)\\cdot(0{,}06)^2} = 2{,}00 \\cdot 10^{-6}\\text{ A/m}^2$.\n- $p_V(r) = \\dfrac{j^2}{\\sigma} = \\dfrac{(2{,}00 \\cdot 10^{-6})^2}{2{,}00 \\cdot 10^{-10}} = 2{,}00 \\cdot 10^{-2}\\text{ W/m}^3$."
          },
          {
            "id": "ch4_p2_d1_q2",
            "num": 2,
            "source": "Ví dụ 2 – Irodov 3.154 & Halliday Ch. 26",
            "level": "M2",
            "passageId": null,
            "question": "**[Ví dụ 2]** Một khối dẫn điện hình trụ rỗng đồng trục dài $L = 1{,}00\\text{ m}$, bán kính trong $R_1 = 2{,}0\\text{ cm}$, bán kính ngoài $R_2 = 6{,}0\\text{ cm}$, làm bằng vật liệu có độ dẫn điện đồng chất $\\sigma = 5{,}00 \\cdot 10^{-2}\\text{ S/m}$. Đặt giữa mặt trụ trong và mặt trụ ngoài một hiệu điện thế không đổi $U = 12{,}0\\text{ V}$. Điện trở hướng tâm $R$, cường độ dòng điện $I$, cường độ điện trường $E(r)$ và mật độ công suất tỏa nhiệt $p_V(r)$ tại điểm cách trục $r = 3{,}0\\text{ cm}$ lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$R \\approx 7{,}00\\ \\Omega$; $I \\approx 1{,}71\\text{ A}$; $E \\approx 182\\text{ V/m}$; $p_V \\approx 1\\,657\\text{ W/m}^3$.",
              "$R \\approx 3{,}50\\ \\Omega$; $I \\approx 3{,}43\\text{ A}$; $E \\approx 364\\text{ V/m}$; $p_V \\approx 6\\,628\\text{ W/m}^3$.",
              "$R \\approx 3{,}50\\ \\Omega$; $I \\approx 3{,}43\\text{ A}$; $E \\approx 400\\text{ V/m}$; $p_V \\approx 8\\,000\\text{ W/m}^3$.",
              "$R \\approx 1{,}75\\ \\Omega$; $I \\approx 6{,}86\\text{ A}$; $E \\approx 364\\text{ V/m}$; $p_V \\approx 6\\,628\\text{ W/m}^3$."
            ],
            "answer": 1,
            "explanation": "**a) Điện trở và dòng điện hướng tâm:** Chia thành các lớp trụ mỏng bán kính $r$, bề dày $\\mathrm{d}r$, diện tích $S(r) = 2\\pi r L$:\n$$R = \\int_{R_1}^{R_2} \\dfrac{\\mathrm{d}r}{2\\pi\\sigma L r} = \\dfrac{\\ln(R_2/R_1)}{2\\pi\\sigma L} = \\dfrac{\\ln 3}{2 \\cdot 3{,}14 \\cdot 5{,}00 \\cdot 10^{-2} \\cdot 1{,}00} \\approx 3{,}50\\ \\Omega.$$\nCường độ dòng điện: $I = \\dfrac{U}{R} = \\dfrac{12{,}0}{3{,}499} \\approx 3{,}43\\text{ A}$.\n**b) Tại $r = 3{,}0\\text{ cm} = 0{,}030\\text{ m}$:**\n- $E(r) = \\dfrac{j(r)}{\\sigma} = \\dfrac{I}{2\\pi\\sigma L r} = \\dfrac{U}{r\\ln(R_2/R_1)} = \\dfrac{12{,}0}{0{,}030 \\cdot \\ln 3} \\approx 364\\text{ V/m}$.\n- $p_V(r) = \\sigma E^2 = 5{,}00 \\cdot 10^{-2} \\cdot (364{,}1)^2 \\approx 6\\,628\\text{ W/m}^3$.\n**Kiểm chứng tích phân:** $\\displaystyle\\iiint_V p_V\\,\\mathrm{d}V = \\int_{R_1}^{R_2} \\sigma\\dfrac{U^2}{r^2\\ln^2(R_2/R_1)}\\cdot 2\\pi r L\\,\\mathrm{d}r = \\dfrac{2\\pi\\sigma L U^2}{\\ln(R_2/R_1)} = \\dfrac{U^2}{R} = UI \\approx 41{,}2\\text{ W}$."
          },
          {
            "id": "ch4_p2_d1_q3",
            "num": 3,
            "source": "Luyện tập 1 – Halliday Ch. 26 P35",
            "level": "M2–M3",
            "passageId": null,
            "question": "**[Luyện tập 1]** Một điện trở dạng hình nón cụt đặc đồng chất có chiều dài $L = 20{,}0\\text{ cm}$, bán kính hai mặt đáy lần lượt là $r_1 = 1{,}0\\text{ mm}$ và $r_2 = 3{,}0\\text{ mm}$, điện trở suất $\\rho = 1{,}57 \\cdot 10^{-6}\\ \\Omega\\cdot\\text{m}$. Cho dòng điện không đổi $I = 2{,}00\\text{ A}$ chạy dọc theo trục từ đáy nhỏ sang đáy lớn. Điện trở $R$, hiệu điện thế $U$ giữa hai đáy và cường độ điện trường $E_1, E_2$ tại hai mặt đáy lần lượt bằng",
            "figure": null,
            "options": [
              "$R \\approx 0{,}0500\\ \\Omega$; $U \\approx 0{,}100\\text{ V}$; $E_1 = 1{,}00\\text{ V/m}$; $E_2 = 0{,}333\\text{ V/m}$.",
              "$R \\approx 0{,}0333\\ \\Omega$; $U \\approx 0{,}0667\\text{ V}$; $E_1 = 1{,}00\\text{ V/m}$; $E_2 = 0{,}333\\text{ V/m}$.",
              "$R \\approx 0{,}0333\\ \\Omega$; $U \\approx 0{,}0667\\text{ V}$; $E_1 = 1{,}00\\text{ V/m}$; $E_2 = 0{,}111\\text{ V/m}$.",
              "$R \\approx 0{,}0250\\ \\Omega$; $U \\approx 0{,}0500\\text{ V}$; $E_1 = 0{,}500\\text{ V/m}$; $E_2 = 0{,}0556\\text{ V/m}$."
            ],
            "answer": 2,
            "explanation": "**a) Chứng minh & tính $R, U$:** Tại tọa độ $x \\in [0; L]$, bán kính mặt cắt là $r(x) = r_1 + \\dfrac{r_2 - r_1}{L}x \\Rightarrow \\mathrm{d}x = \\dfrac{L}{r_2 - r_1}\\mathrm{d}r$.\n$$R = \\int_0^L \\dfrac{\\rho\\,\\mathrm{d}x}{\\pi r^2(x)} = \\dfrac{\\rho L}{\\pi(r_2 - r_1)}\\int_{r_1}^{r_2} \\dfrac{\\mathrm{d}r}{r^2} = \\dfrac{\\rho L}{\\pi(r_2 - r_1)}\\left(\\dfrac{1}{r_1} - \\dfrac{1}{r_2}\\right) = \\dfrac{\\rho L}{\\pi r_1 r_2}.$$\nThay số ($\\pi = 3{,}14$, chú ý $\\rho/\\pi = 0{,}500 \\cdot 10^{-6}$):\n- $R = \\dfrac{1{,}57 \\cdot 10^{-6} \\cdot 0{,}20}{3{,}14 \\cdot 10^{-3} \\cdot 3 \\cdot 10^{-3}} = \\dfrac{1}{30}\\ \\Omega \\approx 0{,}0333\\ \\Omega$.\n- $U = IR = 2{,}00 \\cdot \\dfrac{1}{30} \\approx 0{,}0667\\text{ V}$.\n**b) Mật độ dòng và điện trường tại hai đáy:**\n- Tại đáy nhỏ ($r_1 = 1{,}0\\text{ mm}$): $j_1 = \\dfrac{I}{\\pi r_1^2} = \\dfrac{2{,}00}{3{,}14 \\cdot 10^{-6}} \\approx 6{,}37 \\cdot 10^5\\text{ A/m}^2$; $E_1 = \\rho j_1 = \\dfrac{1{,}57 \\cdot 10^{-6} \\cdot 2{,}00}{3{,}14 \\cdot 10^{-6}} = 1{,}00\\text{ V/m}$.\n- Tại đáy lớn ($r_2 = 3r_1$): $j_2 = \\dfrac{j_1}{9} \\approx 7{,}08 \\cdot 10^4\\text{ A/m}^2$; $E_2 = \\dfrac{E_1}{9} \\approx 0{,}111\\text{ V/m}$."
          }
        ]
      },
      {
        "id": "p2_d2",
        "num": 2,
        "title": "DẠNG 2: Mạch $RC$ quá độ (nạp/xả tụ điện), hằng số thời gian $\\tau = RC$ & Bảo toàn năng lượng",
        "methods": [
          "**Quy tắc chuyển mạch tại $t = 0^+$ và $t \\to \\infty$:** Điện áp $u_C = \\dfrac{q}{C}$ trên tụ điện biến thiên liên tục ($u_C(0^+) = u_C(0^-)$). Khi mới đóng khóa $K$ với tụ chưa tích điện ($u_C = 0$), tụ hoạt động như **dây nối tắt lý tưởng** ($u_C = 0$); khi mạch đã ổn định ($t \\to \\infty$), dòng qua tụ $i_C = 0$ nên nhánh chứa tụ coi như bị **hở mạch**.",
          "**Mạch $RC$ nhiều nhánh:** Khi nạp tụ (khóa $K$ đóng), tính hằng số thời gian $\\tau_{\\text{nạp}} = R_{\\text{Th}}C$, trong đó $R_{\\text{Th}}$ là điện trở tương đương nhìn từ hai bản tụ khi nối tắt nguồn áp lý tưởng. Khi ngắt khóa $K$, tụ xả qua vòng điện trở nối trực tiếp với nó ($\\tau_{\\text{xả}} = R_{\\text{vòng}}C$) và nhiệt lượng phân chia tỉ lệ thuận với điện trở nối tiếp (hoặc tỉ lệ nghịch với điện trở song song)."
        ],
        "questions": [
          {
            "id": "ch4_p2_d2_q1",
            "num": 1,
            "source": "Ví dụ 3 (ý a, b) – Halliday Ch. 27 P63 mở rộng",
            "level": "M3",
            "passageId": null,
            "question": "**[Ví dụ 3 – Phần 1]** Cho mạch điện như hình vẽ với nguồn một chiều lý tưởng $\\mathcal{E} = 24{,}0\\text{ V}$, các điện trở $R_1 = 4{,}0\\ \\Omega$, $R_2 = 12{,}0\\ \\Omega$, $R_3 = 6{,}0\\ \\Omega$ và tụ điện $C = 50{,}0\\ \\mu\\text{F}$ ban đầu chưa tích điện. Khi đóng khóa $K$: các dòng $(i_1, i_2, i_C)$ ngay tại $t = 0^+$, hằng số thời gian nạp $\\tau_{\\text{nạp}}$ và công suất nạp cực đại vào tụ $P_{C,\\max}$ lần lượt bằng",
            "figure": "assets/figs/ch4_custom_01.png",
            "options": [
              "$(3{,}00\\text{ A}; 1{,}00\\text{ A}; 2{,}00\\text{ A})$; $\\tau_{\\text{nạp}} = 0{,}450\\text{ ms}$; $P_{C,\\max} = 9{,}00\\text{ W}$.",
              "$(3{,}00\\text{ A}; 2{,}00\\text{ A}; 1{,}00\\text{ A})$; $\\tau_{\\text{nạp}} = 0{,}300\\text{ ms}$; $P_{C,\\max} = 18{,}0\\text{ W}$.",
              "$(1{,}50\\text{ A}; 1{,}50\\text{ A}; 0\\text{ A})$; $\\tau_{\\text{nạp}} = 0{,}900\\text{ ms}$; $P_{C,\\max} = 9{,}00\\text{ W}$.",
              "$(3{,}00\\text{ A}; 1{,}00\\text{ A}; 2{,}00\\text{ A})$; $\\tau_{\\text{nạp}} = 0{,}900\\text{ ms}$; $P_{C,\\max} = 4{,}50\\text{ W}$."
            ],
            "answer": 0,
            "explanation": "**a) Tại $t = 0^+$:** Tụ $C$ chưa tích điện nên coi như dây nối tắt $\\Rightarrow R_2 \\parallel R_3$.\n- $R_{23} = \\dfrac{R_2 R_3}{R_2 + R_3} = \\dfrac{12{,}0 \\cdot 6{,}0}{12{,}0 + 6{,}0} = 4{,}0\\ \\Omega \\Rightarrow R_{\\text{tđ}} = R_1 + R_{23} = 8{,}0\\ \\Omega$.\n- $i_1(0^+) = \\dfrac{\\mathcal{E}}{R_{\\text{tđ}}} = \\dfrac{24{,}0}{8{,}0} = 3{,}00\\text{ A}$; $U_{23} = i_1 R_{23} = 12{,}0\\text{ V}$.\n- $i_2(0^+) = \\dfrac{12{,}0}{12{,}0} = 1{,}00\\text{ A}$; $i_C(0^+) = \\dfrac{12{,}0}{6{,}0} = 2{,}00\\text{ A}$.\n**b) Trạng thái ổn định & quá trình nạp:**\n- Khi $t \\to \\infty$: $i_C = 0$, $i_1 = i_2 = \\dfrac{24{,}0}{4{,}0 + 12{,}0} = 1{,}50\\text{ A}$, $U_C = \\mathcal{E}_{\\text{Th}} = i_2 R_2 = 18{,}0\\text{ V}$, $W_C = \\dfrac{1}{2}CU_C^2 = 8{,}10\\text{ mJ}$.\n- Nối tắt nguồn $\\mathcal{E}$, điện trở Thévenin nhìn từ hai bản tụ: $R_{\\text{Th}} = R_3 + (R_1 \\parallel R_2) = 6{,}0 + \\dfrac{4{,}0 \\cdot 12{,}0}{4{,}0 + 12{,}0} = 9{,}0\\ \\Omega$.\n- $\\tau_{\\text{nạp}} = R_{\\text{Th}}C = 9{,}0 \\cdot 50{,}0 \\cdot 10^{-6} = 450\\ \\mu\\text{s} = 0{,}450\\text{ ms}$.\n- Công suất nạp cực đại vào tụ: $P_{C,\\max} = \\dfrac{\\mathcal{E}_{\\text{Th}}^2}{4R_{\\text{Th}}} = \\dfrac{18{,}0^2}{4 \\cdot 9{,}0} = 9{,}00\\text{ W}$."
          },
          {
            "id": "ch4_p2_d2_q2",
            "num": 2,
            "source": "Ví dụ 3 (ý c) – Halliday Ch. 27 P63 mở rộng",
            "level": "M3",
            "passageId": null,
            "question": "**[Ví dụ 3 – Phần 2]** Tiếp tục mạch điện của Ví dụ 3 ($\\mathcal{E} = 24{,}0\\text{ V}$, $R_1 = 4{,}0\\ \\Omega$, $R_2 = 12{,}0\\ \\Omega$, $R_3 = 6{,}0\\ \\Omega$, $C = 50{,}0\\ \\mu\\text{F}$). Sau khi đóng khóa $K$ rất lâu cho mạch đạt trạng thái ổn định, người ta ngắt khóa $K$. Hằng số thời gian xả $\\tau_{\\text{xả}}$, năng lượng ban đầu $W_C$ tích trữ trong tụ và tổng nhiệt lượng $Q_{R_2}$ tỏa ra trên điện trở $R_2$ cho tới khi tụ xả hết điện lần lượt bằng",
            "figure": "assets/figs/ch4_custom_01.png",
            "options": [
              "$\\tau_{\\text{xả}} = 0{,}450\\text{ ms}$; $W_C = 8{,}10\\text{ mJ}$; $Q_{R_2} = 2{,}70\\text{ mJ}$.",
              "$\\tau_{\\text{xả}} = 0{,}900\\text{ ms}$; $W_C = 14{,}4\\text{ mJ}$; $Q_{R_2} = 9{,}60\\text{ mJ}$.",
              "$\\tau_{\\text{xả}} = 0{,}900\\text{ ms}$; $W_C = 8{,}10\\text{ mJ}$; $Q_{R_2} = 5{,}40\\text{ mJ}$.",
              "$\\tau_{\\text{xả}} = 0{,}900\\text{ ms}$; $W_C = 8{,}10\\text{ mJ}$; $Q_{R_2} = 8{,}10\\text{ mJ}$."
            ],
            "answer": 2,
            "explanation": "- Lúc ổn định trước khi ngắt khóa $K$: $U_C = \\mathcal{E}\\dfrac{R_2}{R_1 + R_2} = 24{,}0 \\cdot \\dfrac{12{,}0}{16{,}0} = 18{,}0\\text{ V}$, nên năng lượng tích trữ trong tụ là:\n$$W_C = \\dfrac{1}{2}CU_C^2 = \\dfrac{1}{2} \\cdot 50{,}0 \\cdot 10^{-6} \\cdot 18{,}0^2 = 8{,}10\\text{ mJ}.$$\n- Sau khi ngắt khóa $K$, nhánh nguồn và $R_1$ bị hở, tụ $C$ xả qua vòng kín gồm $R_3$ nối tiếp $R_2$:\n$$\\tau_{\\text{xả}} = (R_2 + R_3)C = (12{,}0 + 6{,}0) \\cdot 50{,}0 \\cdot 10^{-6} = 900\\ \\mu\\text{s} = 0{,}900\\text{ ms}.$$\n- Vì $R_2$ và $R_3$ mắc nối tiếp có cùng dòng xả $i(t)$ nên nhiệt lượng phân chia tỉ lệ thuận với điện trở:\n$$Q_{R_2} = W_C \\cdot \\dfrac{R_2}{R_2 + R_3} = 8{,}10 \\cdot \\dfrac{12{,}0}{18{,}0} = 5{,}40\\text{ mJ}.$$"
          },
          {
            "id": "ch4_p2_d2_q3",
            "num": 3,
            "source": "Luyện tập 2 – Halliday Ch. 27 P58, P59 & P60",
            "level": "M2",
            "passageId": null,
            "question": "**[Luyện tập 2]** Một tụ điện có điện dung $C = 40{,}0\\ \\mu\\text{F}$ ban đầu chưa tích điện, được mắc nối tiếp với điện trở $R = 250\\ \\Omega$ vào nguồn điện một chiều lý tưởng $\\mathcal{E} = 10{,}0\\text{ V}$ qua khóa $K$ (đóng ở $t = 0$). Hằng số thời gian $\\tau$, thời gian $t_{75\\%}$ để điện tích trên tụ đạt $75\\%\\,Q_0$, công suất nạp cực đại $P_{C,\\max}$ vào tụ và tổng nhiệt lượng $Q_R$ tỏa trên $R$ khi tụ nạp đầy lần lượt bằng",
            "figure": null,
            "options": [
              "$\\tau = 10{,}0\\text{ ms}$; $t_{75\\%} \\approx 13{,}9\\text{ ms}$; $P_{C,\\max} = 0{,}100\\text{ W}$; $Q_R = 2{,}00\\text{ mJ}$.",
              "$\\tau = 10{,}0\\text{ ms}$; $t_{75\\%} \\approx 6{,}93\\text{ ms}$; $P_{C,\\max} = 0{,}400\\text{ W}$; $Q_R = 2{,}00\\text{ mJ}$.",
              "$\\tau = 10{,}0\\text{ ms}$; $t_{75\\%} \\approx 13{,}9\\text{ ms}$; $P_{C,\\max} = 0{,}200\\text{ W}$; $Q_R = 4{,}00\\text{ mJ}$.",
              "$\\tau = 20{,}0\\text{ ms}$; $t_{75\\%} \\approx 27{,}7\\text{ ms}$; $P_{C,\\max} = 0{,}100\\text{ W}$; $Q_R = 2{,}00\\text{ mJ}$."
            ],
            "answer": 0,
            "explanation": "- Hằng số thời gian: $\\tau = RC = 250 \\cdot 40{,}0 \\cdot 10^{-6} = 10{,}0\\text{ ms}$; điện tích cực đại $Q_0 = C\\mathcal{E} = 400\\ \\mu\\text{C}$.\n- Để $q(t) = 0{,}75\\,Q_0$: $1 - e^{-t/\\tau} = 0{,}75 \\Rightarrow e^{-t/\\tau} = \\dfrac{1}{4} \\Rightarrow t_{75\\%} = \\tau\\ln 4 \\approx 10{,}0 \\cdot 1{,}386 = 13{,}9\\text{ ms}$.\n- Công suất nạp vào tụ cực đại tại $t_{\\max} = \\tau\\ln 2 \\approx 6{,}93\\text{ ms}$ với $P_{C,\\max} = \\dfrac{\\mathcal{E}^2}{4R} = \\dfrac{10{,}0^2}{4 \\cdot 250} = 0{,}100\\text{ W}$.\n- Tổng nhiệt lượng tỏa trên $R$ khi nạp đầy: $Q_R = \\dfrac{1}{2}C\\mathcal{E}^2 = \\dfrac{1}{2} \\cdot 40{,}0 \\cdot 10^{-6} \\cdot 10{,}0^2 = 2{,}00\\text{ mJ}$."
          }
        ]
      },
      {
        "id": "p2_d3",
        "num": 3,
        "title": "DẠNG 3: Định luật Biot–Savart–Laplace: Dây thẳng hữu hạn, khung đa giác & dây kẹp tóc (hairpin)",
        "methods": [
          "**Phân rã hình học:** Chia mạch dây phức tạp thành các đoạn thẳng (hữu hạn/bán vô hạn/vô hạn) và các cung tròn. Bỏ qua mọi đoạn thẳng có đường kéo dài đi qua điểm cần tính $M$ ($\\vec{B} = \\vec{0}$).",
          "**Dây thẳng hữu hạn:** $B = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin\\alpha_2 - \\sin\\alpha_1)$ với $d$ là khoảng cách vuông góc từ $M$ đến đường thẳng chứa dây; góc $\\alpha$ tính từ đường vuông góc hướng về hai đầu mút (cùng phía mang cùng dấu, khác phía mang dấu ngược nhau).",
          "**Khung đa giác đều $n$ cạnh độ dài $a$:** Khoảng cách từ tâm đến mỗi cạnh $d = \\dfrac{a}{2\\tan(\\pi/n)}$, mỗi cạnh cho $B_1 = \\dfrac{\\mu_0 I}{\\pi a}\\sin\\dfrac{\\pi}{n}\\tan\\dfrac{\\pi}{n} \\Longrightarrow B_O = nB_1$."
        ],
        "questions": [
          {
            "id": "ch4_p2_d3_q1",
            "num": 1,
            "source": "Ví dụ 4 – Halliday Ch. 29 P5",
            "level": "M2–M3",
            "passageId": null,
            "question": "**[Ví dụ 4]** Một sợi dây dẫn thẳng rất dài được uốn thành dạng kẹp tóc (hairpin) nằm trong mặt phẳng hình vẽ, gồm hai đoạn thẳng song song rất dài cách nhau khoảng $2R = 10{,}0\\text{ cm}$ ($R = 5{,}0\\text{ cm}$) nối liền nhau ở đầu bên trái bởi một nửa đường tròn bán kính $R$ tâm $O$. Dòng điện không đổi $I = 20{,}0\\text{ A}$ chạy dọc theo nhánh trên sang trái, vòng qua nửa đường tròn ngược chiều kim đồng hồ và đi ra theo nhánh dưới sang phải. Độ lớn và chiều cảm ứng từ tại tâm $O$, tại $M$ (chính giữa hai nhánh ở rất xa) và tại $N$ (ngoài kẹp tóc, cách nhánh trên một khoảng $R$ ở rất xa) lần lượt bằng",
            "figure": "assets/figs/ch4_p06_f05.png",
            "options": [
              "$B_O \\approx 206\\ \\mu\\text{T}$ ($\\odot$); $B_M = 160\\ \\mu\\text{T}$ ($\\odot$); $B_N \\approx 53{,}3\\ \\mu\\text{T}$ ($\\otimes$).",
              "$B_O \\approx 206\\ \\mu\\text{T}$ ($\\otimes$); $B_M = 160\\ \\mu\\text{T}$ ($\\otimes$); $B_N \\approx 53{,}3\\ \\mu\\text{T}$ ($\\odot$).",
              "$B_O \\approx 126\\ \\mu\\text{T}$ ($\\odot$); $B_M = 80{,}0\\ \\mu\\text{T}$ ($\\odot$); $B_N \\approx 107\\ \\mu\\text{T}$ ($\\otimes$).",
              "$B_O \\approx 286\\ \\mu\\text{T}$ ($\\odot$); $B_M = 160\\ \\mu\\text{T}$ ($\\odot$); $B_N \\approx 53{,}3\\ \\mu\\text{T}$ ($\\odot$)."
            ],
            "answer": 0,
            "explanation": "**a) Tại tâm $O$:** Cả ba phần (nhánh thẳng bán vô hạn trên, nửa đường tròn, nhánh thẳng bán vô hạn dưới) đều gây cảm ứng từ hướng **ra ngoài mặt phẳng ($\\odot$)** theo quy tắc bàn tay phải:\n- Mỗi nhánh thẳng bán vô hạn (khoảng cách $d = R$): $B_1 = B_2 = \\dfrac{\\mu_0 I}{4\\pi R}$.\n- Nửa đường tròn: $B_3 = \\dfrac{1}{2}\\dfrac{\\mu_0 I}{2R} = \\dfrac{\\mu_0 I}{4R}$.\n- Tổng cộng: $B_O = \\dfrac{\\mu_0 I}{4\\pi R}(2 + \\pi) = \\dfrac{10^{-7} \\cdot 20{,}0}{0{,}050}(2 + 3{,}14) = 205{,}6\\ \\mu\\text{T} \\approx 206\\ \\mu\\text{T}$ ($\\odot$).\n**b) Ở rất xa chỗ uốn cong** (hai nhánh coi như hai dây thẳng dài vô hạn):\n- Tại $M$ (cách mỗi nhánh $R$): cả hai dây đều gây từ trường hướng ra ngoài ($\\odot$) nên $B_M = 2\\cdot\\dfrac{\\mu_0 I}{2\\pi R} = \\dfrac{4 \\cdot 10^{-7} \\cdot 20{,}0}{0{,}050} = 160\\ \\mu\\text{T}$ ($\\odot$).\n- Tại $N$ (cách nhánh trên $R$, cách nhánh dưới $3R$): nhánh trên gây từ trường hướng vào trong ($\\otimes$), nhánh dưới hướng ra ngoài ($\\odot$):\n$$B_N = \\dfrac{\\mu_0 I}{2\\pi R} - \\dfrac{\\mu_0 I}{2\\pi(3R)} = \\dfrac{2}{3}\\cdot\\dfrac{2 \\cdot 10^{-7} \\cdot 20{,}0}{0{,}050} \\approx 53{,}3\\ \\mu\\text{T}\\ (\\otimes).$$"
          },
          {
            "id": "ch4_p2_d3_q2",
            "num": 2,
            "source": "Ví dụ 5 – Irodov 3.220 & Halliday Ch. 29 P13",
            "level": "M2–M3",
            "passageId": null,
            "question": "**[Ví dụ 5]** Một sợi dây dẫn cứng uốn thành khung hình lục giác đều $ABCDEF$ cạnh $a = 10{,}0\\text{ cm}$ đặt trong không khí, mang dòng điện không đổi $I = 12{,}0\\text{ A}$ chạy ngược chiều kim đồng hồ. Độ lớn cảm ứng từ $B_O$ tại tâm lục giác đều và tỉ số $B_O / B_{\\text{tròn}}$ so với cảm ứng từ tại tâm vòng dây tròn ngoại tiếp khung (bán kính $R = a$, cùng dòng $I$) lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch4_p06_f06.png",
            "options": [
              "$B_O \\approx 75{,}4\\ \\mu\\text{T}$ và $B_O / B_{\\text{tròn}} \\approx 1{,}00$.",
              "$B_O \\approx 83{,}1\\ \\mu\\text{T}$ và $B_O / B_{\\text{tròn}} \\approx 1{,}10$.",
              "$B_O \\approx 41{,}6\\ \\mu\\text{T}$ và $B_O / B_{\\text{tròn}} \\approx 0{,}552$.",
              "$B_O \\approx 96{,}0\\ \\mu\\text{T}$ và $B_O / B_{\\text{tròn}} \\approx 1{,}27$."
            ],
            "answer": 1,
            "explanation": "**a) Công thức đa giác đều $n$ cạnh $a$:** Khoảng cách từ tâm đến mỗi cạnh $d = \\dfrac{a}{2\\tan(\\pi/n)}$, mỗi cạnh chắn góc $2\\cdot(\\pi/n)$:\n$$B_O = n\\cdot\\dfrac{\\mu_0 I}{4\\pi d}\\cdot 2\\sin\\dfrac{\\pi}{n} = \\dfrac{n\\mu_0 I}{\\pi a}\\sin\\dfrac{\\pi}{n}\\tan\\dfrac{\\pi}{n}.$$\nKhi $n \\to \\infty$ với chu vi $na = 2\\pi R$ không đổi: $\\sin\\dfrac{\\pi}{n} \\approx \\tan\\dfrac{\\pi}{n} \\approx \\dfrac{\\pi}{n} \\Rightarrow B_O \\to \\dfrac{n\\mu_0 I}{\\pi (2\\pi R/n)}\\cdot\\dfrac{\\pi^2}{n^2} = \\dfrac{\\mu_0 I}{2R}$ (đúng bằng vòng tròn!).\n**b) Với lục giác đều ($n = 6$, $a = 0{,}100\\text{ m}$, $I = 12{,}0\\text{ A}$):**\n- $B_O = \\dfrac{6\\mu_0 I}{\\pi a}\\sin 30^\\circ\\tan 30^\\circ = \\dfrac{\\sqrt{3}\\,\\mu_0 I}{\\pi a} = \\dfrac{4\\sqrt{3} \\cdot 10^{-7} \\cdot 12{,}0}{0{,}100} \\approx 83{,}1\\ \\mu\\text{T}$ ($\\odot$).\n- Vòng tròn ngoại tiếp bán kính $R = a$: $B_{\\text{tròn}} = \\dfrac{\\mu_0 I}{2a} = \\dfrac{4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 12{,}0}{2 \\cdot 0{,}100} \\approx 75{,}4\\ \\mu\\text{T}$.\n- Tỉ số: $\\dfrac{B_O}{B_{\\text{tròn}}} = \\dfrac{2\\sqrt{3}}{\\pi} \\approx 1{,}103 \\approx 1{,}10$ (lục giác lớn hơn vì các cạnh nằm gần tâm hơn vòng ngoại tiếp)."
          },
          {
            "id": "ch4_p2_d3_q3",
            "num": 3,
            "source": "Luyện tập 3 – Halliday Ch. 29 SP 29.02 & P9, P12",
            "level": "M2",
            "passageId": null,
            "question": "**[Luyện tập 3]** Hai dây dẫn thẳng dài song song đặt vuông góc với mặt phẳng $Oxy$, đi qua hai điểm $A(-d; 0)$ và $B(+d; 0)$ với $d = 6{,}0\\text{ cm}$. Dòng điện trong dây $A$ là $I_1 = 8{,}0\\text{ A}$ hướng ra ngoài ($\\odot, +Oz$); dòng điện trong dây $B$ là $I_2 = 12{,}0\\text{ A}$ hướng vào trong ($\\otimes, -Oz$). Độ lớn cảm ứng từ tổng hợp tại gốc $O(0; 0)$, tại điểm $M(0; 8{,}0\\text{ cm})$ và tọa độ $x_N$ trên trục $Ox$ nơi $\\vec{B}_N = \\vec{0}$ lần lượt bằng",
            "figure": "assets/figs/ch4_custom_02.png",
            "options": [
              "$B_O \\approx 13{,}3\\ \\mu\\text{T}$; $B_M \\approx 24{,}8\\ \\mu\\text{T}$; $x_N = -1{,}2\\text{ cm}$.",
              "$B_O \\approx 66{,}7\\ \\mu\\text{T}$; $B_M \\approx 40{,}0\\ \\mu\\text{T}$; $x_N = +30{,}0\\text{ cm}$.",
              "$B_O \\approx 66{,}7\\ \\mu\\text{T}$; $B_M \\approx 24{,}8\\ \\mu\\text{T}$; $x_N = -30{,}0\\text{ cm}$.",
              "$B_O \\approx 66{,}7\\ \\mu\\text{T}$; $B_M \\approx 28{,}8\\ \\mu\\text{T}$; $x_N = -18{,}0\\text{ cm}$."
            ],
            "answer": 2,
            "explanation": "**a) Tại $O(0; 0)$:** Theo quy tắc bàn tay phải, cả $\\vec{B}_1$ (do $I_1 \\odot$) và $\\vec{B}_2$ (do $I_2 \\otimes$) đều hướng dọc theo chiều $+Oy$:\n$$B_O = \\dfrac{\\mu_0(I_1 + I_2)}{2\\pi d} = \\dfrac{2 \\cdot 10^{-7} \\cdot (8{,}0 + 12{,}0)}{0{,}060} \\approx 66{,}7\\ \\mu\\text{T}\\ (\\text{theo }+Oy).$$\n**Tại $M(0; 8{,}0\\text{ cm})$:** Khoảng cách $r = \\sqrt{6^2 + 8^2} = 10{,}0\\text{ cm} = 0{,}100\\text{ m}$.\n- $B_1 = \\dfrac{2 \\cdot 10^{-7} \\cdot 8{,}0}{0{,}100} = 16{,}0\\ \\mu\\text{T}$ (hướng lên-trái, tạo với $Oy$ góc $\\varphi$ có $\\sin\\varphi = \\frac{8}{10} = 0{,}8$, $\\cos\\varphi = \\frac{6}{10} = 0{,}6$): $B_{1x} = -12{,}8\\ \\mu\\text{T}$, $B_{1y} = +9{,}6\\ \\mu\\text{T}$.\n- $B_2 = \\dfrac{2 \\cdot 10^{-7} \\cdot 12{,}0}{0{,}100} = 24{,}0\\ \\mu\\text{T}$ (hướng lên-phải): $B_{2x} = +19{,}2\\ \\mu\\text{T}$, $B_{2y} = +14{,}4\\ \\mu\\text{T}$.\n- Tổng hợp: $B_{Mx} = +6{,}4\\ \\mu\\text{T}$, $B_{My} = +24{,}0\\ \\mu\\text{T} \\Rightarrow B_M = \\sqrt{6{,}4^2 + 24{,}0^2} \\approx 24{,}8\\ \\mu\\text{T}$.\n**b) Điểm $N$ trên $Ox$ có $\\vec{B}_N = \\vec{0}$:** Vì hai dòng ngược chiều nên $N$ nằm ngoài đoạn $AB$, gần dòng nhỏ hơn ($I_1$), tức $x_N < -d$:\n$$\\dfrac{I_1}{-d - x_N} = \\dfrac{I_2}{d - x_N} \\Longleftrightarrow \\dfrac{8{,}0}{-6{,}0 - x_N} = \\dfrac{12{,}0}{6{,}0 - x_N} \\Longrightarrow x_N = -30{,}0\\text{ cm}.$$"
          }
        ]
      },
      {
        "id": "p2_d4",
        "num": 4,
        "title": "DẠNG 4: Từ trường của cung tròn, vòng dây tròn (tại tâm & trên trục) & đĩa/vành tích điện quay đều",
        "methods": [
          "**Cung tròn bán kính $R$ góc ở tâm $\\alpha$ (rad):** $B_O = \\dfrac{\\alpha}{2\\pi}\\dfrac{\\mu_0 I}{2R} = \\dfrac{\\mu_0 I\\alpha}{4\\pi R}$.",
          "**Đĩa/vành tích điện quay đều $\\omega$ quanh trục:** Chia vật thành các vành khăn đồng tâm bán kính $r$, bề rộng $\\mathrm{d}r$, điện tích $\\mathrm{d}q = \\sigma \\cdot 2\\pi r\\,\\mathrm{d}r$. Chu kỳ quay $T = \\dfrac{2\\pi}{\\omega} \\Longrightarrow$ dòng điện tương đương của vành là $\\mathrm{d}I = \\dfrac{\\mathrm{d}q}{T} = \\sigma\\omega r\\,\\mathrm{d}r$. Tích phân $\\mathrm{d}B_z$ từ $R_1$ đến $R_2$ để tìm $B(0)$ và $B(z)$.",
          "**Mômen từ của đĩa quay:** $\\mathrm{d}p_m = (\\pi r^2)\\,\\mathrm{d}I = \\pi\\sigma\\omega r^3\\,\\mathrm{d}r \\Longrightarrow p_m = \\dfrac{\\pi\\sigma\\omega R^4}{4}$ (cho đĩa bán kính $R$)."
        ],
        "questions": [
          {
            "id": "ch4_p2_d4_q1",
            "num": 1,
            "source": "Ví dụ 6 – Irodov 3.246 & Griffiths Ch. 5 P5.6",
            "level": "M3",
            "passageId": null,
            "question": "**[Ví dụ 6]** Một đĩa tròn mỏng bằng vật liệu cách điện, bán kính $R = 10{,}0\\text{ cm}$, tích điện đều trên bề mặt với mật độ điện mặt $\\sigma = +5{,}00\\ \\mu\\text{C/m}^2$. Đĩa quay đều quanh trục đối xứng $Oz$ vuông góc với mặt đĩa với tốc độ góc $\\omega = 400\\text{ rad/s}$ theo chiều ngược chiều kim đồng hồ khi nhìn từ phía $+Oz$. Giá trị cảm ứng từ tại tâm $B(0)$, tại $z = 10{,}0\\text{ cm}$ trên trục $Oz$ và mômen từ tổng hợp $p_m$ của đĩa quay lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch4_p07_f08.png",
            "options": [
              "$B(0) \\approx 0{,}251\\text{ nT}$; $B(z) \\approx 0{,}0305\\text{ nT}$; $p_m = 3{,}14 \\cdot 10^{-7}\\text{ A}\\cdot\\text{m}^2$.",
              "$B(0) \\approx 0{,}126\\text{ nT}$; $B(z) \\approx 0{,}0152\\text{ nT}$; $p_m = 1{,}57 \\cdot 10^{-7}\\text{ A}\\cdot\\text{m}^2$.",
              "$B(0) \\approx 0{,}126\\text{ nT}$; $B(z) \\approx 0{,}0444\\text{ nT}$; $p_m = 1{,}57 \\cdot 10^{-7}\\text{ A}\\cdot\\text{m}^2$.",
              "$B(0) \\approx 0{,}0628\\text{ nT}$; $B(z) \\approx 0{,}0152\\text{ nT}$; $p_m = 7{,}85 \\cdot 10^{-8}\\text{ A}\\cdot\\text{m}^2$."
            ],
            "answer": 1,
            "explanation": "**a) Thiết lập công thức:** Dòng điện nguyên tố của vành khăn $(r, \\mathrm{d}r)$ là $\\mathrm{d}I = \\sigma\\omega r\\,\\mathrm{d}r$.\n- Tại tâm $O$ ($z = 0$): $B(0) = \\displaystyle\\int_0^R \\dfrac{\\mu_0\\,\\mathrm{d}I}{2r} = \\int_0^R \\dfrac{\\mu_0\\sigma\\omega}{2}\\,\\mathrm{d}r = \\dfrac{1}{2}\\mu_0\\sigma\\omega R$.\n- Tại điểm $M$ trên trục $Oz$ ($z > 0$): đặt $u = r^2 + z^2$, ta được:\n$$B(z) = \\int_0^R \\dfrac{\\mu_0\\sigma\\omega r^3\\,\\mathrm{d}r}{2(r^2 + z^2)^{3/2}} = \\dfrac{1}{2}\\mu_0\\sigma\\omega\\left(\\dfrac{R^2 + 2z^2}{\\sqrt{R^2 + z^2}} - 2z\\right).$$\n**b) Thay số ($R = 0{,}100\\text{ m}$, $\\sigma = 5{,}00 \\cdot 10^{-6}\\text{ C/m}^2$, $\\omega = 400\\text{ rad/s}$, $\\pi = 3{,}14$):**\n- $\\dfrac{1}{2}\\mu_0\\sigma\\omega = \\dfrac{1}{2}(4 \\cdot 3{,}14 \\cdot 10^{-7})(5{,}00 \\cdot 10^{-6})(400) = 1{,}256 \\cdot 10^{-9}\\text{ T/m}$.\n- $B(0) = 1{,}256 \\cdot 10^{-9} \\cdot 0{,}100 = 0{,}1256\\text{ nT} \\approx 0{,}126\\text{ nT}$ (hướng $+Oz$).\n- Tại $z = R = 0{,}100\\text{ m}$: $\\dfrac{R^2 + 2z^2}{\\sqrt{R^2+z^2}} - 2z = R\\left(\\dfrac{3}{\\sqrt{2}} - 2\\right) \\approx 0{,}01213\\text{ m} \\Rightarrow B(z) \\approx 0{,}0152\\text{ nT}$ ($15{,}2\\text{ pT}$).\n- Mômen từ: $p_m = \\dfrac{\\pi\\sigma\\omega R^4}{4} = \\dfrac{3{,}14 \\cdot 5{,}00 \\cdot 10^{-6} \\cdot 400 \\cdot (0{,}100)^4}{4} = 1{,}57 \\cdot 10^{-7}\\text{ A}\\cdot\\text{m}^2$."
          },
          {
            "id": "ch4_p2_d4_q2",
            "num": 2,
            "source": "Luyện tập 4 – Halliday Ch. 29 P7 & P64",
            "level": "M2",
            "passageId": null,
            "question": "**[Luyện tập 4]** Một mạch dây phẳng gồm hai cung tròn đồng tâm bán kính $R_1 = 6{,}0\\text{ cm}$ và $R_2 = 12{,}0\\text{ cm}$ chắn góc ở tâm $\\alpha = 120^\\circ$, được nối kín ở hai đầu bởi hai đoạn dây thẳng hướng tâm qua tâm chung $O$. Dòng điện $I_1 = 9{,}0\\text{ A}$ chạy ngược chiều kim đồng hồ trên cung trong ($R_1$) và cùng chiều kim đồng hồ trên cung ngoài ($R_2$). Sau đó đặt thêm một vòng dây tròn kín đồng trục với tâm $O$, bán kính $R = 8{,}0\\text{ cm}$, tâm $O'$ nằm phía trên mặt phẳng khung một khoảng $z = 6{,}0\\text{ cm}$, mang dòng $I_2 = 5{,}0\\text{ A}$ cùng chiều $\\vec{B}_1$ tại $O$. Độ lớn $B_1$ (do riêng khung) và cảm ứng từ tổng hợp $B_{\\text{tổng}}$ tại $O$ lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$B_1 \\approx 47{,}1\\ \\mu\\text{T}$ và $B_{\\text{tổng}} \\approx 67{,}2\\ \\mu\\text{T}$.",
              "$B_1 \\approx 15{,}7\\ \\mu\\text{T}$ và $B_{\\text{tổng}} \\approx 55{,}0\\ \\mu\\text{T}$.",
              "$B_1 \\approx 15{,}7\\ \\mu\\text{T}$ và $B_{\\text{tổng}} \\approx 35{,}8\\ \\mu\\text{T}$.",
              "$B_1 \\approx 31{,}4\\ \\mu\\text{T}$ và $B_{\\text{tổng}} \\approx 51{,}5\\ \\mu\\text{T}$."
            ],
            "answer": 2,
            "explanation": "**a) Cảm ứng từ $\\vec{B}_1$ của khung phẳng tại $O$:** Hai đoạn thẳng hướng tâm qua $O$ cho từ trường bằng $0$. Hai cung tròn chắn góc $\\alpha = 120^\\circ = \\dfrac{2\\pi}{3}$ ($\\dfrac{\\alpha}{2\\pi} = \\dfrac{1}{3}$) tạo hai vectơ ngược chiều ($\\vec{B}_{R_1}$ hướng ra $\\odot$, $\\vec{B}_{R_2}$ hướng vào $\\otimes$):\n$$B_1 = \\dfrac{1}{3}\\dfrac{\\mu_0 I_1}{2}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right) = \\dfrac{4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 9{,}0}{6}\\left(\\dfrac{1}{0{,}060} - \\dfrac{1}{0{,}120}\\right) = 15{,}7\\ \\mu\\text{T}\\ (\\odot).$$\n**b) Đóng góp của vòng tròn đồng trục ($R = 8{,}0\\text{ cm}$, $z = 6{,}0\\text{ cm} \\Rightarrow \\sqrt{R^2 + z^2} = 10{,}0\\text{ cm}$):**\n$$B_2 = \\dfrac{\\mu_0 I_2 R^2}{2(R^2 + z^2)^{3/2}} = \\dfrac{4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 5{,}0 \\cdot (0{,}080)^2}{2 \\cdot (0{,}100)^3} = 20{,}1\\ \\mu\\text{T}.$$\nVì $\\vec{B}_2 \\uparrow\\uparrow \\vec{B}_1$, cảm ứng từ tổng hợp tại $O$ là $B_{\\text{tổng}} = B_1 + B_2 = 15{,}7 + 20{,}1 = 35{,}8\\ \\mu\\text{T}$."
          }
        ]
      },
      {
        "id": "p2_d5",
        "num": 5,
        "title": "DẠNG 5: Định lý Ampère cho dòng trụ đặc/rỗng, trụ khoét lỗ lệch tâm & Từ thông",
        "methods": [
          "**Dây dẫn trụ dài mật độ dòng $j(r)$ đối xứng trục:** Chọn vòng Ampère tròn đồng tâm bán kính $r$: $B(r)\\cdot 2\\pi r = \\mu_0 I_{\\text{trong}}(r)$, với $I_{\\text{trong}}(r) = \\displaystyle\\int_0^r j(r')\\,2\\pi r'\\,\\mathrm{d}r'$.",
          "**Trụ đặc khoét lỗ trụ song song lệch tâm (khoảng lệch $\\vec{d} = \\overrightarrow{OO'}$):** Áp dụng nguyên lý chồng chất ($+\\vec{j}_0$ trên trụ đặc $R$ cộng $-\\vec{j}_0$ trên trụ lỗ $a$). Dựa vào công thức vectơ $\\vec{B}_{\\text{trong}}(\\vec{r}) = \\dfrac{\\mu_0}{2}(\\vec{j}\\times\\vec{r})$, chứng minh từ trường bên trong lỗ là đều: $\\vec{B}_{\\text{lỗ}} = \\dfrac{\\mu_0}{2}(\\vec{j}_0\\times\\vec{d})$."
        ],
        "questions": [
          {
            "id": "ch4_p2_d5_q1",
            "num": 1,
            "source": "Ví dụ 7 – Halliday Ch. 29 P73",
            "level": "M3",
            "passageId": null,
            "question": "**[Ví dụ 7]** Một dây dẫn hình trụ tròn đặc rất dài bán kính $R = 6{,}0\\text{ cm}$ mang dòng điện chạy dọc theo trục hướng ra ngoài mặt phẳng hình vẽ ($\\odot, +Oz$) với mật độ dòng đều $j_0 = 2{,}00 \\cdot 10^4\\text{ A/m}^2$. Bên trong trụ khoét một lỗ trụ tròn dài song song với trục dây, bán kính $a = 2{,}0\\text{ cm}$, tâm $O'$ nằm trên trục $+Ox$ cách trục $O$ một đoạn $d = 3{,}0\\text{ cm}$. Độ lớn và hướng của cảm ứng từ đều $\\vec{B}_{\\text{lỗ}}$ bên trong lỗ khoét và cảm ứng từ $\\vec{B}_M$ tại điểm $M$ nằm bên ngoài trụ trên trục $+Ox$ ở tọa độ $x_M = 12{,}0\\text{ cm}$ lần lượt bằng",
            "figure": "assets/figs/ch4_p08_f09.png",
            "options": [
              "$B_{\\text{lỗ}} \\approx 0{,}377\\text{ mT}$ (theo $+Oy$); $B_M \\approx 0{,}321\\text{ mT}$ (theo $+Oy$).",
              "$B_{\\text{lỗ}} \\approx 0{,}377\\text{ mT}$ (theo $-Oy$); $B_M \\approx 0{,}321\\text{ mT}$ (theo $-Oy$).",
              "$B_{\\text{lỗ}} \\approx 0{,}251\\text{ mT}$ (theo $+Oy$); $B_M \\approx 0{,}377\\text{ mT}$ (theo $+Oy$).",
              "$B_{\\text{lỗ}} \\approx 0{,}377\\text{ mT}$ (theo $+Oy$); $B_M \\approx 0{,}433\\text{ mT}$ (theo $+Oy$)."
            ],
            "answer": 0,
            "explanation": "**a) Bên trong lỗ khoét:** Dùng nguyên lý chồng chất ($+\\vec{j}_0$ trên trụ $R$, $-\\vec{j}_0$ trên trụ lỗ $a$): $\\vec{B}_{\\text{lỗ}} = \\dfrac{\\mu_0}{2}(\\vec{j}_0\\times\\vec{d})$.\n- Hướng: $\\vec{j}_0$ theo $+Oz$, $\\vec{d}$ theo $+Ox \\Rightarrow (+Oz)\\times(+Ox) = +Oy$ (hướng thẳng đứng lên trên).\n- Độ lớn: $B_{\\text{lỗ}} = \\dfrac{1}{2}\\mu_0 j_0 d = \\dfrac{1}{2}(4 \\cdot 3{,}14 \\cdot 10^{-7})(2{,}00 \\cdot 10^4)(0{,}030) = 376{,}8\\ \\mu\\text{T} \\approx 0{,}377\\text{ mT}$.\n**b) Tại $M(x_M = 12{,}0\\text{ cm}; 0)$ ngoài trụ** (cách $O$ đoạn $x_M = 0{,}120\\text{ m}$, cách $O'$ đoạn $x_M - d = 0{,}090\\text{ m}$):\n- Trụ đặc $+\\vec{j}_0$ gây từ trường theo $+Oy$: $B_1 = \\dfrac{\\mu_0 I_{\\text{đặc}}}{2\\pi x_M} = \\dfrac{\\mu_0 j_0 R^2}{2x_M}$.\n- Trụ lỗ $-\\vec{j}_0$ gây từ trường ngược lại theo $-Oy$: $B_2 = \\dfrac{\\mu_0 j_0 a^2}{2(x_M - d)}$.\n- Tổng hợp theo $+Oy$: $B_M = \\dfrac{\\mu_0 j_0}{2}\\left(\\dfrac{R^2}{x_M} - \\dfrac{a^2}{x_M - d}\\right) = (1{,}256 \\cdot 10^{-2})\\left(\\dfrac{0{,}060^2}{0{,}120} - \\dfrac{0{,}020^2}{0{,}090}\\right) \\approx 0{,}321\\text{ mT}$."
          },
          {
            "id": "ch4_p2_d5_q2",
            "num": 2,
            "source": "Luyện tập 5 – Halliday Ch. 29 P47",
            "level": "M2–M3",
            "passageId": null,
            "question": "**[Luyện tập 5]** Một dây dẫn trụ thẳng rất dài bán kính $R = 5{,}0\\text{ cm}$ mang dòng điện dọc theo trục với mật độ dòng $j(r) = j_0\\dfrac{r}{R}$ ($0 \\le r \\le R$), trong đó $j_0 = 6{,}00 \\cdot 10^3\\text{ A/m}^2$. Tổng cường độ dòng điện $I$, cảm ứng từ $B$ tại $r = 2{,}5\\text{ cm}$ và $r = 10{,}0\\text{ cm}$, và từ thông trên mỗi mét dài $\\Phi_B/\\ell$ gửi qua dải chữ nhật nằm trong mặt phẳng kinh tuyến từ trục đến mặt ngoài ($0 \\le r \\le R$) lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$I = 47{,}1\\text{ A}$; $B(2{,}5\\text{ cm}) = 47{,}1\\ \\mu\\text{T}$; $B(10{,}0\\text{ cm}) = 94{,}2\\ \\mu\\text{T}$; $\\Phi_B/\\ell = 3{,}14\\ \\mu\\text{Wb/m}$.",
              "$I = 31{,}4\\text{ A}$; $B(2{,}5\\text{ cm}) = 62{,}8\\ \\mu\\text{T}$; $B(10{,}0\\text{ cm}) = 62{,}8\\ \\mu\\text{T}$; $\\Phi_B/\\ell = 4{,}19\\ \\mu\\text{Wb/m}$.",
              "$I = 31{,}4\\text{ A}$; $B(2{,}5\\text{ cm}) = 31{,}4\\ \\mu\\text{T}$; $B(10{,}0\\text{ cm}) = 62{,}8\\ \\mu\\text{T}$; $\\Phi_B/\\ell = 2{,}09\\ \\mu\\text{Wb/m}$.",
              "$I = 15{,}7\\text{ A}$; $B(2{,}5\\text{ cm}) = 15{,}7\\ \\mu\\text{T}$; $B(10{,}0\\text{ cm}) = 31{,}4\\ \\mu\\text{T}$; $\\Phi_B/\\ell = 1{,}05\\ \\mu\\text{Wb/m}$."
            ],
            "answer": 2,
            "explanation": "**a) Dòng điện và $B(r)$:**\n- Dòng qua vòng tròn bán kính $r \\le R$: $I(r) = \\displaystyle\\int_0^r j_0\\dfrac{r'}{R}\\cdot 2\\pi r'\\,\\mathrm{d}r' = \\dfrac{2\\pi j_0 r^3}{3R}$.\n- Tổng cường độ dòng điện: $I = I(R) = \\dfrac{2}{3}\\pi j_0 R^2 = \\dfrac{2}{3}\\cdot 3{,}14 \\cdot 6{,}00 \\cdot 10^3 \\cdot (0{,}050)^2 = 31{,}4\\text{ A}$.\n- Áp dụng Định lý Ampère ($B(r)\\cdot 2\\pi r = \\mu_0 I(r)$):\n  • Bên trong ($r \\le R$): $B(r) = \\dfrac{\\mu_0 j_0 r^2}{3R}$. Tại $r = 2{,}5\\text{ cm} = R/2$: $B = \\dfrac{\\mu_0 j_0 R}{12} = 31{,}4\\ \\mu\\text{T}$.\n  • Bên ngoài ($r > R$): $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$. Tại $r = 10{,}0\\text{ cm}$: $B = \\dfrac{2 \\cdot 10^{-7} \\cdot 31{,}4}{0{,}100} = 62{,}8\\ \\mu\\text{T}$.\n**b) Từ thông trên $1\\text{ m}$ dài qua dải kinh tuyến $0 \\le r \\le R$:**\n$$\\dfrac{\\Phi_B}{\\ell} = \\int_0^R B(r)\\,\\mathrm{d}r = \\int_0^R \\dfrac{\\mu_0 j_0 r^2}{3R}\\,\\mathrm{d}r = \\dfrac{\\mu_0 j_0 R^2}{9} = \\dfrac{4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 6{,}00 \\cdot 10^3 \\cdot (0{,}050)^2}{9} \\approx 2{,}09\\ \\mu\\text{Wb/m}.$$"
          }
        ]
      },
      {
        "id": "p2_d6",
        "num": 6,
        "title": "DẠNG 6: Ứng dụng Định lý Ampère cho Cáp đồng trục, Solenoid, Cuộn hình xuyến (Toroid) & Tấm dòng phẳng",
        "methods": [
          "**Ống dây trụ thẳng dài (Solenoid):** Dùng vòng Ampère chữ nhật một cạnh dài $\\ell$ nằm trong lòng ống, một cạnh ở ngoài ($B_{\\text{ngoài}} \\approx 0$), hai cạnh bên $\\perp \\vec{B}$: $B\\ell = \\mu_0(n\\ell)I \\Longrightarrow B = \\mu_0 nI$.",
          "**Cuộn dây hình xuyến (Toroid):** Vòng Ampère tròn đồng tâm bán kính $r$ ($R_1 < r < R_2$) bao $N$ sợi dây: $B(r) = \\dfrac{\\mu_0 NI}{2\\pi r}$; vùng tâm ($r < R_1$) và vùng ngoài ($r > R_2$) có $B = 0$. Nếu tiết diện chữ nhật cao $h$, từ thông qua 1 vòng dây bằng $\\Phi_B = \\dfrac{\\mu_0 NIh}{2\\pi}\\ln\\dfrac{R_2}{R_1}$.",
          "**Tấm dòng phẳng vô hạn mật độ dòng mặt $K$ ($\\text{A/m}$):** Dùng vòng Ampère chữ nhật đối xứng cắt qua tấm dòng ($2B\\ell = \\mu_0 K\\ell \\Longrightarrow B = \\dfrac{1}{2}\\mu_0 K$ đều hai phía)."
        ],
        "questions": [
          {
            "id": "ch4_p2_d6_q1",
            "num": 1,
            "source": "Ví dụ 8 – Halliday Ch. 29 §29-4 & P49",
            "level": "M2–M3",
            "passageId": null,
            "question": "**[Ví dụ 8]** Một cuộn dây hình xuyến (toroid) lõi không khí gồm $N = 1\\,200$ vòng dây quấn đều sát nhau, tiết diện ngang hình chữ nhật có bán kính trong $R_1 = 10{,}0\\text{ cm}$, bán kính ngoài $R_2 = 20{,}0\\text{ cm}$ và chiều cao $h = 5{,}0\\text{ cm}$, mang dòng $I = 2{,}50\\text{ A}$. Cảm ứng từ tại thành trong $B(R_1)$, bán kính trung bình $B(r_m = 15{,}0\\text{ cm})$, thành ngoài $B(R_2)$ và từ thông chính xác $\\Phi_B$ qua 1 vòng dây lần lượt bằng",
            "figure": "assets/figs/ch4_p08_f10.png",
            "options": [
              "$6{,}00\\text{ mT}$; $4{,}00\\text{ mT}$; $3{,}00\\text{ mT}$; $\\Phi_B \\approx 20{,}8\\ \\mu\\text{Wb}$ (lớn hơn $\\Phi_{\\text{tb}} = 20{,}0\\ \\mu\\text{Wb}$ khoảng $3{,}8\\%$).",
              "$6{,}00\\text{ mT}$; $4{,}50\\text{ mT}$; $3{,}00\\text{ mT}$; $\\Phi_B = 20{,}0\\ \\mu\\text{Wb}$ (bằng đúng $\\Phi_{\\text{tb}}$).",
              "$3{,}00\\text{ mT}$; $4{,}00\\text{ mT}$; $6{,}00\\text{ mT}$; $\\Phi_B \\approx 20{,}8\\ \\mu\\text{Wb}$.",
              "$12{,}0\\text{ mT}$; $8{,}00\\text{ mT}$; $6{,}00\\text{ mT}$; $\\Phi_B \\approx 41{,}6\\ \\mu\\text{Wb}$."
            ],
            "answer": 0,
            "explanation": "**a) Cảm ứng từ trong lõi toroid:** $B(r) = \\dfrac{\\mu_0 NI}{2\\pi r} = \\dfrac{2 \\cdot 10^{-7} \\cdot 1\\,200 \\cdot 2{,}50}{r} = \\dfrac{6{,}00 \\cdot 10^{-4}}{r}\\text{ (T)}$.\n- Tại $R_1 = 0{,}100\\text{ m}$: $B(R_1) = 6{,}00\\text{ mT}$.\n- Tại $r_m = 0{,}150\\text{ m}$: $B(r_m) = 4{,}00\\text{ mT}$.\n- Tại $R_2 = 0{,}200\\text{ m}$: $B(R_2) = 3{,}00\\text{ mT}$.\n(Tại $r < R_1$: $\\sum I = 0 \\Rightarrow B = 0$; tại $r > R_2$: $N$ dòng đi lên triệt tiêu $N$ dòng đi xuống $\\Rightarrow \\sum I = 0 \\Rightarrow B = 0$.)\n**b) Từ thông qua tiết diện 1 vòng dây:**\n- Chính xác: $\\Phi_B = \\dfrac{\\mu_0 NIh}{2\\pi}\\ln\\dfrac{R_2}{R_1} = (6{,}00 \\cdot 10^{-4})(0{,}050)\\ln 2 \\approx 20{,}8\\ \\mu\\text{Wb}$.\n- Gần đúng: $\\Phi_{\\text{tb}} = B(r_m)\\cdot(R_2 - R_1)h = (4{,}00 \\cdot 10^{-3})(0{,}100)(0{,}050) = 20{,}0\\ \\mu\\text{Wb}$ (sai lệch tương đối $\\approx 3{,}82\\%$)."
          },
          {
            "id": "ch4_p2_d6_q2",
            "num": 2,
            "source": "Luyện tập 6 (ý a) – Halliday Ch. 29 P81",
            "level": "M2",
            "passageId": null,
            "question": "**[Luyện tập 6a]** Hai tấm dẫn phẳng rộng vô hạn đặt song song cách nhau một khoảng $d$ trong không khí (song song mặt phẳng $Oxy$), mang các dòng điện mặt phân bố đều có cùng mật độ dòng dài $K = 400\\text{ A/m}$ nhưng ngược chiều nhau: tấm dưới mang dòng theo $+Oy$, tấm trên mang dòng theo $-Oy$. Cảm ứng từ ở khoảng giữa hai tấm và ở bên ngoài hai tấm lần lượt là",
            "figure": null,
            "options": [
              "Ở giữa: $B = 0$; ở ngoài: $B \\approx 0{,}502\\text{ mT}$.",
              "Ở giữa: $B \\approx 0{,}251\\text{ mT}$ (theo $+Ox$); ở ngoài: $B = 0$.",
              "Ở giữa: $B \\approx 0{,}502\\text{ mT}$ (theo $+Ox$); ở ngoài: $B = 0$.",
              "Ở giữa: $B \\approx 0{,}502\\text{ mT}$ (theo $-Ox$); ở ngoài: $B \\approx 0{,}251\\text{ mT}$."
            ],
            "answer": 2,
            "explanation": "Mỗi tấm phẳng vô hạn mang mật độ dòng mặt $K$ tạo ra từ trường đều hai phía có độ lớn $B_1 = \\dfrac{1}{2}\\mu_0 K$.\nÁp dụng quy tắc bàn tay phải:\n- Tấm dưới (dòng $+Oy$) tạo $\\vec{B}_{\\text{dưới}}$ hướng theo **$+Ox$ ở phía trên** (trong khoảng giữa) và hướng theo **$-Ox$ ở phía dưới**.\n- Tấm trên (dòng $-Oy$) tạo $\\vec{B}_{\\text{trên}}$ hướng theo **$+Ox$ ở phía dưới** (trong khoảng giữa) và hướng theo **$-Ox$ ở phía trên**.\nDo đó:\n- **Khoảng giữa hai tấm:** hai vectơ cùng chiều $+Ox$ nên cộng nhau:\n$$B_{\\text{giữa}} = \\mu_0 K = (4 \\cdot 3{,}14 \\cdot 10^{-7}) \\cdot 400 = 502{,}4\\ \\mu\\text{T} \\approx 0{,}502\\text{ mT}\\ (\\text{theo }+Ox).$$\n- **Hai vùng bên ngoài:** hai vectơ bằng nhau và ngược chiều nên triệt tiêu: $B_{\\text{ngoài}} = 0$."
          },
          {
            "id": "ch4_p2_d6_q3",
            "num": 3,
            "source": "Luyện tập 6 (ý b) – Halliday Ch. 29 P50",
            "level": "M2",
            "passageId": null,
            "question": "**[Luyện tập 6b]** Một ống dây trụ thẳng rất dài (solenoid) lõi không khí dài $\\ell = 60{,}0\\text{ cm}$, đường kính $D = 4{,}0\\text{ cm}$, gồm $N = 1\\,500$ vòng dây quấn đều một lớp. Cần cho dòng điện cường độ $I$ bằng bao nhiêu chạy qua ống để cảm ứng từ trong lòng ống đạt $B = 15{,}7\\text{ mT}$, và từ thông $\\Phi_B$ gửi qua một tiết diện ngang bên trong ống khi đó bằng bao nhiêu?",
            "figure": null,
            "options": [
              "$I = 2{,}50\\text{ A}$ và $\\Phi_B \\approx 19{,}7\\ \\mu\\text{Wb}$.",
              "$I = 5{,}00\\text{ A}$ và $\\Phi_B \\approx 78{,}9\\ \\mu\\text{Wb}$.",
              "$I = 10{,}0\\text{ A}$ và $\\Phi_B \\approx 19{,}7\\ \\mu\\text{Wb}$.",
              "$I = 5{,}00\\text{ A}$ và $\\Phi_B \\approx 19{,}7\\ \\mu\\text{Wb}$."
            ],
            "answer": 3,
            "explanation": "- Mật độ vòng dây: $n = \\dfrac{N}{\\ell} = \\dfrac{1\\,500}{0{,}600} = 2\\,500\\text{ vòng/m}$.\n- Từ $B = \\mu_0 nI$ (lấy $\\pi = 3{,}14$):\n$$I = \\dfrac{B}{\\mu_0 n} = \\dfrac{15{,}7 \\cdot 10^{-3}}{4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 2\\,500} = \\dfrac{15{,}7 \\cdot 10^{-3}}{3{,}14 \\cdot 10^{-3}} = 5{,}00\\text{ A}.$$\n- Bán kính ống $r = D/2 = 2{,}0\\text{ cm} = 0{,}020\\text{ m}$, từ thông qua 1 tiết diện ngang:\n$$\\Phi_B = B \\cdot \\pi r^2 = (15{,}7 \\cdot 10^{-3}) \\cdot 3{,}14 \\cdot (0{,}020)^2 \\approx 19{,}7\\ \\mu\\text{Wb}.$$"
          }
        ]
      }
    ]
  },
  "part3": {
    "id": "p3",
    "title": "PHẦN III. TRẮC NGHIỆM TỔNG HỢP CHUẨN FORM THI CK (16 CÂU)",
    "passages": {
      "g1": {
        "title": "Dữ kiện dùng chung cho Câu 13 và Câu 14 (Mạch điện RC quá độ đóng/ngắt khóa K)",
        "text": "Cho mạch điện như hình bên với nguồn điện không đổi lý tưởng suất điện động $\\mathcal{E} = 18{,}0\\text{ V}$, khóa $K$, các điện trở $R_1 = 3{,}0\\ \\Omega$, $R_2 = 6{,}0\\ \\Omega$, $R_3 = 3{,}0\\ \\Omega$ và tụ điện $C = 20{,}0\\ \\mu\\text{F}$ ban đầu chưa tích điện. Khóa $K$ được đóng tại thời điểm $t = 0$.",
        "figure": "assets/figs/ch4_p10_f13.png"
      },
      "g2": {
        "title": "Dữ kiện dùng chung cho Câu 15 và Câu 16 (Từ trường & Từ thông cạnh dây dẫn thẳng rất dài)",
        "text": "Trong mặt phẳng $Oxy$, một dây dẫn thẳng rất dài đặt dọc theo trục $Oy$ mang dòng điện không đổi $I_1 = 20{,}0\\text{ A}$ hướng thẳng lên trên (chiều $+Oy$). Bên phải dây thẳng, xét một diện tích phẳng hình chữ nhật $(S)$ chiều cao $h = 30{,}0\\text{ cm}$, bề rộng $b = 15{,}0\\text{ cm}$ có cạnh gần song song và cách dây khoảng $a = 5{,}0\\text{ cm}$, đồng thời xét một vòng dây dẫn tròn phẳng bán kính $R = 5{,}0\\text{ cm}$ đặt cố định trong mặt phẳng $Oxy$ có tâm $C$ cách dây thẳng khoảng $x_0 = 10{,}0\\text{ cm}$, mang dòng điện không đổi $I_2 = 10{,}0\\text{ A}$ chạy ngược chiều kim đồng hồ.",
        "figure": "assets/figs/ch4_p10_f14.png"
      }
    },
    "questions": [
      {
        "id": "ch4_p3_q1",
        "num": 1,
        "source": "Halliday Ch. 26 – §26-2 & Giancoli §18-8",
        "level": "M1",
        "passageId": null,
        "question": "Một dây dẫn bằng đồng đồng chất gồm hai đoạn hình trụ mắc nối tiếp với nhau: đoạn (1) có bán kính $r_1 = 2r_2$ và đoạn (2) có bán kính $r_2$. Khi cho dòng điện không đổi cường độ $I$ chạy dọc theo dây, so sánh mật độ dòng điện $j$ và vận tốc trôi trung bình $v_d$ của electron tự do trong hai đoạn dây:",
        "figure": null,
        "options": [
          "$j_2 = j_1$ và $v_{d2} = 4v_{d1}$.",
          "$j_2 = 4j_1$ và $v_{d2} = 4v_{d1}$.",
          "$j_2 = 2j_1$ và $v_{d2} = 2v_{d1}$.",
          "$j_2 = 4j_1$ và $v_{d2} = \\dfrac{1}{4}v_{d1}$."
        ],
        "answer": 1,
        "explanation": "Hai đoạn mắc nối tiếp nên cường độ dòng điện $I$ như nhau. Tiết diện hình trụ tỉ lệ với bình phương bán kính: $S_1 = \\pi r_1^2 = 4\\pi r_2^2 = 4S_2$.\n- Mật độ dòng điện: $j_2 = \\dfrac{I}{S_2} = \\dfrac{I}{S_1/4} = 4j_1$.\n- Vì cùng bằng đồng (mật độ electron tự do $n$ như nhau) nên $v_d = \\dfrac{j}{ne} \\Longrightarrow v_{d2} = 4v_{d1}$."
      },
      {
        "id": "ch4_p3_q2",
        "num": 2,
        "source": "Halliday Ch. 26 – §26-3 & P15",
        "level": "M2",
        "passageId": null,
        "question": "Một đoạn dây hợp kim hình trụ dài $\\ell = 50{,}0\\text{ cm}$, tiết diện đều $S = 2{,}00\\text{ mm}^2$, có điện trở suất $\\rho = 4{,}00 \\cdot 10^{-7}\\ \\Omega\\cdot\\text{m}$. Khi đặt hiệu điện thế không đổi $U = 1{,}50\\text{ V}$ vào hai đầu đoạn dây, cường độ điện trường $E$ và mật độ công suất tỏa nhiệt $p_V$ bên trong dây bằng",
        "figure": null,
        "options": [
          "$E = 0{,}75\\text{ V/m}$ và $p_V = 1{,}41 \\cdot 10^6\\text{ W/m}^3$.",
          "$E = 3{,}00\\text{ V/m}$ và $p_V = 7{,}50 \\cdot 10^6\\text{ W/m}^3$.",
          "$E = 1{,}50\\text{ V/m}$ và $p_V = 5{,}63 \\cdot 10^6\\text{ W/m}^3$.",
          "$E = 3{,}00\\text{ V/m}$ và $p_V = 2{,}25 \\cdot 10^7\\text{ W/m}^3$."
        ],
        "answer": 3,
        "explanation": "Dây tiết diện đều, đồng chất nên điện trường bên trong dây đều:\n- $E = \\dfrac{U}{\\ell} = \\dfrac{1{,}50}{0{,}500} = 3{,}00\\text{ V/m}$.\n- Theo định luật Joule–Lenz dạng vi phân:\n$$p_V = \\sigma E^2 = \\dfrac{E^2}{\\rho} = \\dfrac{3{,}00^2}{4{,}00 \\cdot 10^{-7}} = 2{,}25 \\cdot 10^7\\text{ W/m}^3.$$"
      },
      {
        "id": "ch4_p3_q3",
        "num": 3,
        "source": "Irodov 3.160 & Halliday Ch. 26–27",
        "level": "M2",
        "passageId": null,
        "question": "Một tụ điện phẳng được nhúng đầy trong một loại dầu cách điện dẫn điện yếu có hằng số điện môi $\\varepsilon = 2{,}50$ và điện trở suất $\\rho = 4{,}00 \\cdot 10^{10}\\ \\Omega\\cdot\\text{m}$. Sau khi tích điện cho tụ tới hiệu điện thế $U_0 = 100\\text{ V}$ rồi ngắt khỏi nguồn, thời gian để hiệu điện thế trên tụ tự phóng rò giảm xuống còn $U_0/e$ (tức hằng số thời gian $\\tau$) xấp xỉ bằng",
        "figure": null,
        "options": [
          "$0{,}886\\text{ s}$.",
          "$0{,}354\\text{ s}$.",
          "$1{,}77\\text{ s}$.",
          "$2{,}22\\text{ s}$."
        ],
        "answer": 0,
        "explanation": "Hằng số thời gian tự phóng rò của tụ điện lấp đầy điện môi đồng chất $(\\varepsilon, \\rho)$ không phụ thuộc kích thước hình học:\n$$\\tau = R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma} = \\varepsilon\\varepsilon_0\\rho = 2{,}50 \\cdot (8{,}86 \\cdot 10^{-12}) \\cdot (4{,}00 \\cdot 10^{10}) = 0{,}886\\text{ s}.$$"
      },
      {
        "id": "ch4_p3_q4",
        "num": 4,
        "source": "Halliday Ch. 27 – §27-4",
        "level": "M1",
        "passageId": null,
        "question": "Một tụ điện điện dung $C$ ban đầu chưa tích điện được mắc nối tiếp với điện trở $R$ vào nguồn một chiều lý tưởng $\\mathcal{E}$ qua khóa $K$. Nếu thực hiện lại thí nghiệm nạp tụ trên nhưng thay điện trở $R$ bằng $R' = 2R$ thì so với lần đầu, khi tụ đã nạp đầy ($t \\to \\infty$):",
        "figure": null,
        "options": [
          "công suất nạp cực đại và tổng nhiệt lượng tỏa ra trên điện trở đều giảm một nửa.",
          "hằng số thời gian nạp tăng gấp đôi và tổng nhiệt lượng tỏa ra trên điện trở tăng gấp đôi.",
          "hằng số thời gian nạp tăng gấp đôi nhưng tổng nhiệt lượng tỏa ra trên điện trở không đổi và luôn bằng $\\dfrac{1}{2}C\\mathcal{E}^2$.",
          "tổng năng lượng nguồn điện cung cấp tăng gấp đôi để thắng lại điện trở lớn hơn."
        ],
        "answer": 2,
        "explanation": "Khi thay $R$ bằng $R' = 2R$:\n- Hằng số thời gian nạp $\\tau' = R'C = 2RC = 2\\tau$ (tăng gấp đôi).\n- Khi tụ nạp đầy, công của nguồn vẫn là $W_{\\text{ng}} = C\\mathcal{E}^2$, năng lượng tụ vẫn là $W_C = \\dfrac{1}{2}C\\mathcal{E}^2$, nên tổng nhiệt lượng tỏa trên điện trở **không đổi** và luôn bằng $Q_R = W_{\\text{ng}} - W_C = \\dfrac{1}{2}C\\mathcal{E}^2$ (không phụ thuộc $R$)."
      },
      {
        "id": "ch4_p3_q5",
        "num": 5,
        "source": "Halliday Ch. 29 – P85",
        "level": "M2",
        "passageId": null,
        "question": "Một ống trụ kim loại thành dày thẳng rất dài (bán kính trong $R_1 = 2{,}0\\text{ cm}$, bán kính ngoài $R_2 = 4{,}0\\text{ cm}$) mang dòng điện không đổi phân bố đều trên phần vật dẫn với mật độ dòng $j$. Đồ thị phụ thuộc của độ lớn cảm ứng từ $B$ theo khoảng cách hướng tâm $r$ tính từ trục ống được cho như hình bên, đạt cực đại $B_{\\max} = 4{,}0\\text{ mT}$ tại $r = 4{,}0\\text{ cm}$. Cường độ dòng điện toàn phần $I$ chạy trong ống và mật độ dòng $j$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch4_p09_f11.png",
        "options": [
          "$I = 800\\text{ A}$ và $j \\approx 2{,}12 \\cdot 10^5\\text{ A/m}^2$.",
          "$I = 400\\text{ A}$ và $j \\approx 1{,}06 \\cdot 10^5\\text{ A/m}^2$.",
          "$I = 800\\text{ A}$ và $j \\approx 1{,}59 \\cdot 10^5\\text{ A/m}^2$.",
          "$I = 1\\,600\\text{ A}$ và $j \\approx 4{,}25 \\cdot 10^5\\text{ A/m}^2$."
        ],
        "answer": 0,
        "explanation": "Áp dụng Định lý Ampère tại mặt ngoài ống $r = R_2 = 4{,}0\\text{ cm} = 0{,}040\\text{ m}$ (bao trọn toàn bộ dòng điện $I$):\n$$B_{\\max} = \\dfrac{\\mu_0 I}{2\\pi R_2} \\Longrightarrow I = \\dfrac{2\\pi R_2 B_{\\max}}{\\mu_0} = \\dfrac{0{,}040 \\cdot 4{,}0 \\cdot 10^{-3}}{2 \\cdot 10^{-7}} = 800\\text{ A}.$$\nDiện tích tiết diện phần vật dẫn hình vành khăn: $S = \\pi(R_2^2 - R_1^2) = 3{,}14 \\cdot (0{,}040^2 - 0{,}020^2) = 3{,}768 \\cdot 10^{-3}\\text{ m}^2$.\nSuy ra mật độ dòng điện:\n$$j = \\dfrac{I}{S} = \\dfrac{800}{3{,}768 \\cdot 10^{-3}} \\approx 2{,}12 \\cdot 10^5\\text{ A/m}^2.$$"
      },
      {
        "id": "ch4_p3_q6",
        "num": 6,
        "source": "Halliday Ch. 29 – P13",
        "level": "M2",
        "passageId": null,
        "question": "Một đoạn dây dẫn thẳng có chiều dài $L = 12{,}0\\text{ cm}$ mang dòng điện không đổi $I = 15{,}0\\text{ A}$ đặt trong không khí. Điểm $M$ nằm trên đường trung trực của đoạn dây và cách dây một khoảng $d = 8{,}0\\text{ cm}$. Cảm ứng từ do đoạn dây này gây ra tại $M$ có độ lớn bằng",
        "figure": null,
        "options": [
          "$37{,}5\\ \\mu\\text{T}$.",
          "$11{,}3\\ \\mu\\text{T}$.",
          "$30{,}0\\ \\mu\\text{T}$.",
          "$22{,}5\\ \\mu\\text{T}$."
        ],
        "answer": 3,
        "explanation": "Điểm $M$ nằm trên đường trung trực nên hai góc nhọn từ đường vuông góc tới hai đầu đoạn dây đối xứng nhau: $\\alpha_1 = -\\alpha, \\alpha_2 = +\\alpha$, với:\n$$\\sin\\alpha = \\dfrac{L/2}{\\sqrt{(L/2)^2 + d^2}} = \\dfrac{6{,}0}{\\sqrt{6{,}0^2 + 8{,}0^2}} = \\dfrac{6{,}0}{10{,}0} = 0{,}60.$$ \nCảm ứng từ tại $M$:\n$$B = \\dfrac{\\mu_0 I}{4\\pi d}(2\\sin\\alpha) = \\dfrac{10^{-7} \\cdot 15{,}0}{0{,}080} \\cdot (2 \\cdot 0{,}60) = 22{,}5 \\cdot 10^{-6}\\text{ T} = 22{,}5\\ \\mu\\text{T}.$$"
      },
      {
        "id": "ch4_p3_q7",
        "num": 7,
        "source": "Halliday Ch. 29 – §29-5 & P61",
        "level": "M2",
        "passageId": null,
        "question": "Một cuộn dây tròn phẳng gồm $N = 10$ vòng dây quấn sát nhau, bán kính $R = 6{,}0\\text{ cm}$, mang dòng điện không đổi $I = 4{,}0\\text{ A}$. Độ lớn cảm ứng từ tại điểm $M$ nằm trên trục đối xứng của cuộn dây và cách tâm cuộn dây một khoảng $z = 8{,}0\\text{ cm}$ xấp xỉ bằng",
        "figure": null,
        "options": [
          "$419\\ \\mu\\text{T}$.",
          "$90{,}4\\ \\mu\\text{T}$.",
          "$151\\ \\mu\\text{T}$.",
          "$45{,}2\\ \\mu\\text{T}$."
        ],
        "answer": 1,
        "explanation": "Áp dụng công thức cảm ứng từ trên trục của cuộn dây tròn gồm $N$ vòng dây ($\\sqrt{R^2 + z^2} = \\sqrt{6^2 + 8^2} = 10{,}0\\text{ cm} = 0{,}100\\text{ m}$):\n$$B_z = \\dfrac{N\\mu_0 I R^2}{2(R^2 + z^2)^{3/2}} = \\dfrac{10 \\cdot (4 \\cdot 3{,}14 \\cdot 10^{-7}) \\cdot 4{,}0 \\cdot (0{,}060)^2}{2 \\cdot (0{,}100)^3} = 90{,}43 \\cdot 10^{-6}\\text{ T} \\approx 90{,}4\\ \\mu\\text{T}.$$"
      },
      {
        "id": "ch4_p3_q8",
        "num": 8,
        "source": "Tính chất xoáy của từ trường",
        "level": "M1",
        "passageId": null,
        "question": "Một mặt kín được tạo bởi một chỏm bán cầu bán kính $R = 10{,}0\\text{ cm}$ úp lên mặt đáy phẳng hình tròn cũng có bán kính $R$. Đặt toàn bộ mặt kín trong từ trường đều $B = 0{,}40\\text{ T}$ có các đường sức hướng vuông góc từ ngoài đi thẳng **vào** mặt đáy phẳng để lọt vào bên trong chỏm cầu. Từ thông $\\Phi_{\\text{chỏm}}$ đi ra ngoài qua bề mặt cong của chỏm bán cầu bằng",
        "figure": null,
        "options": [
          "$0\\text{ mWb}$.",
          "$+25{,}1\\text{ mWb}$.",
          "$+12{,}6\\text{ mWb}$.",
          "$-12{,}6\\text{ mWb}$."
        ],
        "answer": 2,
        "explanation": "Áp dụng tính chất xoáy của từ trường cho mặt kín $(S) = (S_{\\text{đáy}}) \\cup (S_{\\text{chỏm}})$ (với pháp tuyến hướng ra ngoài mặt kín):\n$$\\Phi_{\\text{đáy}} + \\Phi_{\\text{chỏm}} = \\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0.$$ \nVì $\\vec{B}$ đi thẳng **vào** mặt đáy (ngược chiều pháp tuyến ngoài $\\vec{n}_{\\text{đáy}}$) nên $\\Phi_{\\text{đáy}} = -B\\cdot\\pi R^2$. Suy ra:\n$$\\Phi_{\\text{chỏm}} = -\\Phi_{\\text{đáy}} = +B\\pi R^2 = +0{,}40 \\cdot 3{,}14 \\cdot (0{,}100)^2 = +12{,}56 \\cdot 10^{-3}\\text{ Wb} \\approx +12{,}6\\text{ mWb}.$$"
      },
      {
        "id": "ch4_p3_q9",
        "num": 9,
        "source": "Halliday Ch. 29 – SP 29.01 & P10",
        "level": "M2",
        "passageId": null,
        "question": "Trong mặt phẳng $Oxy$, một sợi dây dẫn rất dài mang dòng điện $I = 10{,}0\\text{ A}$ đi từ xa vô cùng theo phương ngang từ trái sang phải dọc theo đường $y = R$ tới điểm $(0; R)$, uốn cong một góc $90^\\circ$ theo cung tròn tâm $O(0; 0)$ bán kính $R = 5{,}0\\text{ cm}$ tới điểm $(R; 0)$, rồi đi thẳng đứng xuống dưới ra xa vô cùng dọc theo đường $x = R$ (như hình bên). Vectơ cảm ứng từ $\\vec{B}_O$ tại gốc tọa độ $O$ có độ lớn và hướng là",
        "figure": "assets/figs/ch4_p10_f12.png",
        "options": [
          "$71{,}4\\ \\mu\\text{T}$, hướng ra ngoài mặt phẳng hình vẽ ($\\odot$).",
          "$31{,}4\\ \\mu\\text{T}$, hướng vào trong mặt phẳng hình vẽ ($\\otimes$).",
          "$51{,}4\\ \\mu\\text{T}$, hướng vào trong mặt phẳng hình vẽ ($\\otimes$).",
          "$71{,}4\\ \\mu\\text{T}$, hướng vào trong mặt phẳng hình vẽ ($\\otimes$)."
        ],
        "answer": 3,
        "explanation": "Phân rã dây dẫn thành 3 phần; theo quy tắc nắm bàn tay phải, cả 3 phần đều gây tại $O$ cảm ứng từ hướng **vào trong mặt phẳng hình vẽ ($\\otimes$)**:\n- Đoạn thẳng bán vô hạn ngang từ $(-\\infty; R)$ đến $(0; R)$: $B_1 = \\dfrac{\\mu_0 I}{4\\pi R} = \\dfrac{10^{-7} \\cdot 10{,}0}{0{,}050} = 20{,}0\\ \\mu\\text{T}$.\n- Cung phần tư đường tròn ($90^\\circ = \\pi/2$): $B_2 = \\dfrac{1}{4}\\dfrac{\\mu_0 I}{2R} = \\dfrac{4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 10{,}0}{8 \\cdot 0{,}050} = 31{,}4\\ \\mu\\text{T}$.\n- Đoạn thẳng bán vô hạn dọc từ $(R; 0)$ đến $(R; -\\infty)$: $B_3 = \\dfrac{\\mu_0 I}{4\\pi R} = 20{,}0\\ \\mu\\text{T}$.\nTổng cộng: $B_O = B_1 + B_2 + B_3 = 20{,}0 + 31{,}4 + 20{,}0 = 71{,}4\\ \\mu\\text{T}$, hướng vào trong ($\\otimes$)."
      },
      {
        "id": "ch4_p3_q10",
        "num": 10,
        "source": "Vành tích điện quay đều",
        "level": "M3",
        "passageId": null,
        "question": "Một vành tròn mảnh bằng nhựa cách điện bán kính $R = 8{,}0\\text{ cm}$ mang điện tích dương phân bố đều có tổng điện lượng $q = +4{,}00\\ \\mu\\text{C}$. Cho vành quay đều quanh trục đối xứng vuông góc mặt vành với tần số $f = 50{,}0\\text{ vòng/s}$. Cảm ứng từ tại tâm của vành tròn có độ lớn bằng",
        "figure": null,
        "options": [
          "$1{,}57\\text{ nT}$.",
          "$0{,}785\\text{ nT}$.",
          "$3{,}14\\text{ nT}$.",
          "$9{,}86\\text{ nT}$."
        ],
        "answer": 0,
        "explanation": "Khi vành tích điện $q$ quay đều với tần số $f$ (chu kỳ $T = 1/f$), dòng điện tương đương chạy dọc vành tròn là:\n$$I = \\dfrac{q}{T} = qf = (4{,}00 \\cdot 10^{-6}) \\cdot 50{,}0 = 2{,}00 \\cdot 10^{-4}\\text{ A}.$$\nCảm ứng từ tại tâm vành tròn:\n$$B_O = \\dfrac{\\mu_0 I}{2R} = \\dfrac{(4 \\cdot 3{,}14 \\cdot 10^{-7}) \\cdot (2{,}00 \\cdot 10^{-4})}{2 \\cdot 0{,}080} = 1{,}57 \\cdot 10^{-9}\\text{ T} = 1{,}57\\text{ nT}.$$"
      },
      {
        "id": "ch4_p3_q11",
        "num": 11,
        "source": "Halliday Ch. 29 – Mục 29-3",
        "level": "M2",
        "passageId": null,
        "question": "Một đoạn cáp đồng trục thẳng rất dài đặt trong không khí gồm lõi dẫn bán kính $R_1 = 2{,}0\\text{ mm}$ mang dòng điện $I = 10{,}0\\text{ A}$ đi tới và vỏ trụ mỏng đồng trục bán kính $R_2 = 10{,}0\\text{ mm}$ dẫn dòng $I = 10{,}0\\text{ A}$ đi ngược lại. Độ lớn cảm ứng từ tại điểm $A$ cách trục $r_A = 5{,}0\\text{ mm}$ (nằm giữa lõi và vỏ) và tại điểm $B$ cách trục $r_B = 15{,}0\\text{ mm}$ (bên ngoài cáp) lần lượt bằng",
        "figure": null,
        "options": [
          "$B_A = 0{,}400\\text{ mT}$ và $B_B = 0{,}133\\text{ mT}$.",
          "$B_A = 0{,}800\\text{ mT}$ và $B_B = 0$.",
          "$B_A = 0{,}400\\text{ mT}$ và $B_B = 0$.",
          "$B_A = 0$ và $B_B = 0{,}267\\text{ mT}$."
        ],
        "answer": 2,
        "explanation": "Áp dụng Định lý Ampère với vòng tròn đồng trục bán kính $r$:\n- Tại $A$ ($R_1 < r_A = 5{,}0\\text{ mm} < R_2$): vòng Ampère chỉ bao quanh dòng lõi $I = 10{,}0\\text{ A}$:\n$$B_A = \\dfrac{\\mu_0 I}{2\\pi r_A} = \\dfrac{2 \\cdot 10^{-7} \\cdot 10{,}0}{5{,}0 \\cdot 10^{-3}} = 4{,}00 \\cdot 10^{-4}\\text{ T} = 0{,}400\\text{ mT}.$$\n- Tại $B$ ($r_B = 15{,}0\\text{ mm} > R_2$): vòng Ampère bao cả hai dòng bằng nhau và ngược chiều nên tổng dòng xuyên qua $\\sum I = +I - I = 0 \\Longrightarrow B_B = 0$."
      },
      {
        "id": "ch4_p3_q12",
        "num": 12,
        "source": "Halliday Ch. 29 – P73",
        "level": "M3",
        "passageId": null,
        "question": "Một dây dẫn hình trụ đặc rất dài bán kính $R = 4{,}0\\text{ cm}$ bị khoét một lỗ trụ tròn song song có bán kính $a = 1{,}5\\text{ cm}$ mà trục của lỗ cách trục trụ lớn một khoảng $d = 2{,}0\\text{ cm}$. Phần vật dẫn còn lại mang dòng điện dọc trục với mật độ dòng đều $j = 5{,}00 \\cdot 10^4\\text{ A/m}^2$. Cảm ứng từ bên trong lỗ khoét có tính chất và độ lớn bằng",
        "figure": null,
        "options": [
          "không đều, biến thiên từ $0$ tại tâm lỗ tới $0{,}471\\text{ mT}$ ở thành lỗ.",
          "đều tại mọi điểm trong lỗ với độ lớn $0{,}628\\text{ mT}$.",
          "đều tại mọi điểm trong lỗ với độ lớn $1{,}26\\text{ mT}$.",
          "đều tại mọi điểm trong lỗ với độ lớn $0{,}471\\text{ mT}$."
        ],
        "answer": 1,
        "explanation": "Theo nguyên lý chồng chất cho trụ đặc khoét lỗ lệch tâm (xem Bẫy #6 & Dạng 5), từ trường bên trong lỗ khoét là **từ trường đều** có biểu thức $\\vec{B}_{\\text{lỗ}} = \\dfrac{\\mu_0}{2}(\\vec{j}\\times\\vec{d})$, không phụ thuộc bán kính lỗ $a$:\n$$B_{\\text{lỗ}} = \\dfrac{1}{2}\\mu_0 j d = \\dfrac{1}{2}(4 \\cdot 3{,}14 \\cdot 10^{-7})(5{,}00 \\cdot 10^4)(0{,}020) = 6{,}28 \\cdot 10^{-4}\\text{ T} = 0{,}628\\text{ mT}.$$"
      },
      {
        "id": "ch4_p3_q13",
        "num": 13,
        "source": "Chùm 1 – Mạch RC quá độ",
        "level": "M2",
        "passageId": "g1",
        "question": "Ngay tại thời điểm $t = 0^+$ vừa đóng khóa $K$, cường độ dòng điện $i_1$ qua $R_1$ và cường độ dòng $i_C$ nạp vào tụ $C$ lần lượt bằng",
        "figure": null,
        "options": [
          "$i_1 = 3{,}60\\text{ A}$ và $i_C = 2{,}40\\text{ A}$.",
          "$i_1 = 2{,}00\\text{ A}$ và $i_C = 0$.",
          "$i_1 = 3{,}00\\text{ A}$ và $i_C = 3{,}00\\text{ A}$.",
          "$i_1 = 6{,}00\\text{ A}$ và $i_C = 4{,}00\\text{ A}$."
        ],
        "answer": 0,
        "explanation": "Tại $t = 0^+$, tụ $C$ ban đầu chưa tích điện nên $u_C(0^+) = 0$ (coi tụ như dây nối tắt). Khi đó $R_2 \\parallel R_3$:\n- $R_{23} = \\dfrac{R_2 R_3}{R_2 + R_3} = \\dfrac{6{,}0 \\cdot 3{,}0}{6{,}0 + 3{,}0} = 2{,}0\\ \\Omega$.\n- Điện trở tương đương toàn mạch: $R_{\\text{tđ}} = R_1 + R_{23} = 3{,}0 + 2{,}0 = 5{,}0\\ \\Omega$.\n- $i_1(0^+) = \\dfrac{\\mathcal{E}}{R_{\\text{tđ}}} = \\dfrac{18{,}0}{5{,}0} = 3{,}60\\text{ A}$.\n- Điện áp trên hai nhánh song song: $U_{23} = i_1 R_{23} = 3{,}60 \\cdot 2{,}0 = 7{,}20\\text{ V}$.\n- Dòng nạp vào tụ: $i_C(0^+) = \\dfrac{U_{23}}{R_3} = \\dfrac{7{,}20}{3{,}0} = 2{,}40\\text{ A}$."
      },
      {
        "id": "ch4_p3_q14",
        "num": 14,
        "source": "Chùm 1 – Mạch RC quá độ",
        "level": "M3",
        "passageId": "g1",
        "question": "Chờ cho mạch đạt trạng thái ổn định ($t \\to \\infty$), sau đó ngắt khóa $K$. Năng lượng điện trường $W_C$ tích trữ trong tụ lúc ổn định và tổng nhiệt lượng $Q_{R_2}$ tỏa ra trên $R_2$ sau khi ngắt khóa $K$ cho tới khi tụ phóng hết điện lần lượt bằng",
        "figure": null,
        "options": [
          "$W_C = 3{,}24\\text{ mJ}$ và $Q_{R_2} = 2{,}16\\text{ mJ}$.",
          "$W_C = 1{,}44\\text{ mJ}$ và $Q_{R_2} = 1{,}44\\text{ mJ}$.",
          "$W_C = 1{,}44\\text{ mJ}$ và $Q_{R_2} = 0{,}960\\text{ mJ}$.",
          "$W_C = 1{,}44\\text{ mJ}$ và $Q_{R_2} = 0{,}480\\text{ mJ}$."
        ],
        "answer": 2,
        "explanation": "- Khi mạch ổn định ($t \\to \\infty$), nhánh tụ $C$ hở mạch ($i_C = 0$), dòng chỉ chạy qua $R_1$ nối tiếp $R_2$:\n$$i_1 = i_2 = \\dfrac{\\mathcal{E}}{R_1 + R_2} = \\dfrac{18{,}0}{3{,}0 + 6{,}0} = 2{,}00\\text{ A} \\Longrightarrow U_C = i_2 R_2 = 12{,}0\\text{ V}.$$\n- Năng lượng điện trường tích trữ trong tụ lúc ổn định:\n$$W_C = \\dfrac{1}{2}CU_C^2 = \\dfrac{1}{2} \\cdot (20{,}0 \\cdot 10^{-6}) \\cdot 12{,}0^2 = 1{,}44 \\cdot 10^{-3}\\text{ J} = 1{,}44\\text{ mJ}.$$\n- Sau khi ngắt khóa $K$, toàn bộ năng lượng $W_C$ phóng qua vòng kín gồm $R_3$ nối tiếp $R_2$, nên nhiệt lượng trên $R_2$ tỉ lệ với $R_2$:\n$$Q_{R_2} = W_C \\cdot \\dfrac{R_2}{R_2 + R_3} = 1{,}44 \\cdot \\dfrac{6{,}0}{6{,}0 + 3{,}0} = 0{,}960\\text{ mJ}.$$"
      },
      {
        "id": "ch4_p3_q15",
        "num": 15,
        "source": "Chùm 2 – Từ trường & Từ thông cạnh dây thẳng",
        "level": "M2",
        "passageId": "g2",
        "question": "Độ lớn từ thông $\\Phi_B$ do riêng dòng điện thẳng $I_1$ gửi qua diện tích hình chữ nhật $(S)$ xấp xỉ bằng",
        "figure": null,
        "options": [
          "$1{,}20\\ \\mu\\text{Wb}$.",
          "$0{,}832\\ \\mu\\text{Wb}$.",
          "$1{,}44\\ \\mu\\text{Wb}$.",
          "$1{,}66\\ \\mu\\text{Wb}$."
        ],
        "answer": 3,
        "explanation": "Chia diện tích hình chữ nhật $(S)$ thành các dải hẹp song song dây dẫn, ở tọa độ $x \\in [a; a+b]$, chiều rộng $\\mathrm{d}x$, diện tích $\\mathrm{d}S = h\\,\\mathrm{d}x$. Tại đó $B_1(x) = \\dfrac{\\mu_0 I_1}{2\\pi x}$ vuông góc mặt phẳng $(S)$:\n$$\\Phi_B = \\int_a^{a+b} \\dfrac{\\mu_0 I_1}{2\\pi x}\\,h\\,\\mathrm{d}x = \\dfrac{\\mu_0 I_1 h}{2\\pi}\\ln\\dfrac{a + b}{a}.$$\nThay $I_1 = 20{,}0\\text{ A}$, $h = 0{,}300\\text{ m}$, $a = 5{,}0\\text{ cm}$, $a + b = 20{,}0\\text{ cm}$:\n$$\\Phi_B = (2 \\cdot 10^{-7}) \\cdot 20{,}0 \\cdot 0{,}300 \\cdot \\ln\\dfrac{20{,}0}{5{,}0} = 1{,}20 \\cdot 10^{-6} \\cdot \\ln 4 \\approx 1{,}66 \\cdot 10^{-6}\\text{ Wb} = 1{,}66\\ \\mu\\text{Wb}.$$"
      },
      {
        "id": "ch4_p3_q16",
        "num": 16,
        "source": "Chùm 2 – Từ trường & Từ thông cạnh dây thẳng",
        "level": "M3",
        "passageId": "g2",
        "question": "Tại tâm $C$ của vòng dây tròn, vectơ cảm ứng từ tổng hợp do cả hai dòng điện $I_1$ và $I_2$ gây ra có độ lớn và hướng là",
        "figure": null,
        "options": [
          "$166\\ \\mu\\text{T}$, hướng ra ngoài mặt phẳng hình vẽ ($\\odot$).",
          "$85{,}6\\ \\mu\\text{T}$, hướng ra ngoài mặt phẳng hình vẽ ($\\odot$).",
          "$85{,}6\\ \\mu\\text{T}$, hướng vào trong mặt phẳng hình vẽ ($\\otimes$).",
          "$45{,}6\\ \\mu\\text{T}$, hướng ra ngoài mặt phẳng hình vẽ ($\\odot$)."
        ],
        "answer": 1,
        "explanation": "Áp dụng nguyên lý chồng chất tại tâm $C$ (cách dây thẳng $x_0 = 10{,}0\\text{ cm} = 0{,}100\\text{ m}$, bán kính vòng $R = 5{,}0\\text{ cm} = 0{,}050\\text{ m}$):\n- Do dây thẳng $I_1$ (hướng lên $+Oy$) gây tại bên phải: hướng **vào trong ($\\otimes$)** với độ lớn:\n$$B_1 = \\dfrac{\\mu_0 I_1}{2\\pi x_0} = \\dfrac{2 \\cdot 10^{-7} \\cdot 20{,}0}{0{,}100} = 40{,}0\\ \\mu\\text{T}\\ (\\otimes).$$\n- Do vòng tròn $I_2$ (chạy ngược chiều kim đồng hồ) gây tại tâm $C$: hướng **ra ngoài ($\\odot$)** với độ lớn:\n$$B_2 = \\dfrac{\\mu_0 I_2}{2R} = \\dfrac{4 \\cdot 3{,}14 \\cdot 10^{-7} \\cdot 10{,}0}{2 \\cdot 0{,}050} = 125{,}6\\ \\mu\\text{T}\\ (\\odot).$$\nVì $\\vec{B}_1 \\uparrow\\downarrow \\vec{B}_2$ và $B_2 > B_1$, vectơ tổng hợp hướng **ra ngoài ($\\odot$)** với độ lớn:\n$$B_C = B_2 - B_1 = 125{,}6 - 40{,}0 = 85{,}6\\ \\mu\\text{T}\\ (\\odot).$$"
      }
    ]
  },
  "part4": {
    "id": "p4",
    "title": "PHẦN IV. BÀI TẬP TỰ LUẬN CHUẨN FORM THI CK PH1120 (04 BÀI)",
    "essays": [
      {
        "num": 1,
        "title": "BÀI 1 (2,0 điểm – Chương 4 Mục 4.1 & Halliday Ch. 26)",
        "partA_prompt": "Trình bày định nghĩa cường độ dòng điện $I$, vectơ mật độ dòng $\\vec{j}$ và thiết lập phương trình liên tục. Từ dạng tích phân của định luật Ohm và công suất điện, hãy thiết lập dạng vi phân của định luật Ohm ($\\vec{j} = \\sigma\\vec{E}$) và định luật Joule–Lenz ($p_V = \\vec{j}\\cdot\\vec{E}$).",
        "partA_solution": "**1. Định nghĩa $I$ và $\\vec{j}$ (0,25 đ):**\n- Cường độ dòng điện $I = \\dfrac{\\mathrm{d}q}{\\mathrm{d}t}$ là điện lượng chuyển qua một tiết diện trong một đơn vị thời gian (đơn vị A).\n- Vectơ mật độ dòng $\\vec{j}$ tại một điểm có chiều là chiều chuyển động của hạt mang điện dương (chiều dòng quy ước) và độ lớn bằng cường độ dòng qua một đơn vị diện tích vuông góc với chiều dòng: $j = \\dfrac{\\mathrm{d}I}{\\mathrm{d}S_\\perp}$ ($\\text{A/m}^2$); $\\vec{j} = \\rho_q\\vec{v}_d = nq\\vec{v}_d$. Cường độ dòng qua mặt $(S)$ bất kỳ: $I = \\displaystyle\\iint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S}$.\n\n**2. Thiết lập phương trình liên tục (0,25 đ):**\n- Xét mặt kín $(S)$ bao quanh thể tích $V$ chứa điện tích $q_{\\text{trong}}$. Theo định luật bảo toàn điện tích, điện lượng thoát ra khỏi $(S)$ trong thời gian $\\mathrm{d}t$ bằng độ giảm điện tích bên trong $V$: $I = -\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t}$.\n- Thay $I = \\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S}$ ta thu được phương trình liên tục dạng tích phân:\n$$\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = -\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t}.$$\n(Dạng vi phân nhờ định lý Ostrogradsky–Gauss: $\\nabla\\cdot\\vec{j} = -\\dfrac{\\partial\\rho_q}{\\partial t}$; với dòng không đổi thì $\\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = 0$.)\n\n**3. Thiết lập định luật Ohm và Joule–Lenz dạng vi phân (0,50 đ):**\n- Xét ống dòng hình trụ vô cùng nhỏ tiết diện $\\mathrm{d}S$, chiều dài $\\mathrm{d}\\ell$ dọc theo đường sức $\\vec{E}$ trong môi trường đẳng hướng điện trở suất $\\rho$ (độ dẫn $\\sigma = 1/\\rho$).\n- Ta có $\\mathrm{d}I = j\\,\\mathrm{d}S$, hiệu điện thế hai đầu $U = E\\,\\mathrm{d}\\ell$, điện trở $R = \\rho\\dfrac{\\mathrm{d}\\ell}{\\mathrm{d}S}$. Áp dụng định luật Ohm tích phân $\\mathrm{d}I = \\dfrac{U}{R}$:\n$$j\\,\\mathrm{d}S = \\dfrac{E\\,\\mathrm{d}\\ell}{\\rho\\,\\mathrm{d}\\ell/\\mathrm{d}S} \\Longrightarrow j = \\dfrac{E}{\\rho} = \\sigma E \\Longrightarrow \\vec{j} = \\sigma\\vec{E}.$$\n- Công suất tỏa nhiệt trong thể tích nguyên tố $\\mathrm{d}V = \\mathrm{d}S\\,\\mathrm{d}\\ell$: $\\mathrm{d}P = U\\,\\mathrm{d}I = (E\\,\\mathrm{d}\\ell)(j\\,\\mathrm{d}S) = jE\\,\\mathrm{d}V$. Chia cho $\\mathrm{d}V$ thu được mật độ công suất tỏa nhiệt (định luật Joule–Lenz vi phân):\n$$p_V = \\dfrac{\\mathrm{d}P}{\\mathrm{d}V} = \\vec{j}\\cdot\\vec{E} = \\sigma E^2 = \\rho j^2\\ (\\text{W/m}^3).$$",
        "partB_prompt": "Một tụ điện trụ đồng trục chiều dài $L = 0{,}80\\text{ m}$, gồm lõi trụ kim loại bán kính $R_1 = 2{,}0\\text{ cm}$ và vỏ trụ kim loại đồng trục bán kính trong $R_2 = 6{,}0\\text{ cm}$. Khoảng không gian giữa lõi và vỏ chứa chất điện môi dẫn điện kém có hằng số điện môi $\\varepsilon = 4{,}00$ và độ dẫn điện $\\sigma = 2{,}50 \\cdot 10^{-4}\\text{ S/m}$. Đặt giữa lõi trong $(+)$ và vỏ ngoài $(-)$ một hiệu điện thế không đổi $U = 120\\text{ V}$.\n(i) Thiết lập và tính điện trở rò $R_{\\text{rò}}$, điện dung $C$ và kiểm chứng tích $R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma}$.\n(ii) Tính cường độ dòng rò $I$, mật độ dòng $j(r)$ và mật độ công suất tỏa nhiệt $p_V(r)$ tại điểm $M$ cách trục tụ $r = 4{,}0\\text{ cm}$.",
        "partB_figure": "assets/figs/ch4_p11_f15.png",
        "partB_solution": "**(i) Thiết lập & tính $R_{\\text{rò}}$, $C$ (0,50 đ):**\n- Chia điện môi thành các lớp vỏ trụ đồng trục mỏng bán kính $r$, bề dày $\\mathrm{d}r$, diện tích xung quanh $S(r) = 2\\pi r L$ mắc nối tiếp:\n$$\\mathrm{d}R = \\dfrac{\\mathrm{d}r}{\\sigma\\cdot 2\\pi r L} \\Longrightarrow R_{\\text{rò}} = \\int_{R_1}^{R_2} \\dfrac{\\mathrm{d}r}{2\\pi\\sigma L r} = \\dfrac{\\ln(R_2/R_1)}{2\\pi\\sigma L}.$$\n- Thay số ($\\pi = 3{,}14$, $R_2/R_1 = 3$):\n$$R_{\\text{rò}} = \\dfrac{\\ln 3}{2 \\cdot 3{,}14 \\cdot (2{,}50 \\cdot 10^{-4}) \\cdot 0{,}80} \\approx 874{,}7\\ \\Omega \\approx 875\\ \\Omega.$$\n- Điện dung tụ trụ đồng trục:\n$$C = \\dfrac{2\\pi\\varepsilon\\varepsilon_0 L}{\\ln(R_2/R_1)} = \\dfrac{2 \\cdot 3{,}14 \\cdot 4{,}00 \\cdot (8{,}86 \\cdot 10^{-12}) \\cdot 0{,}80}{\\ln 3} \\approx 162{,}1\\text{ pF} \\approx 162\\text{ pF}.$$\n- Kiểm chứng tích bất biến:\n$$R_{\\text{rò}}C = \\dfrac{\\ln(R_2/R_1)}{2\\pi\\sigma L}\\cdot\\dfrac{2\\pi\\varepsilon\\varepsilon_0 L}{\\ln(R_2/R_1)} = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma} = \\dfrac{4{,}00 \\cdot 8{,}86 \\cdot 10^{-12}}{2{,}50 \\cdot 10^{-4}} = 1{,}42 \\cdot 10^{-7}\\text{ s}.$$\n(Trực tiếp: $874{,}7 \\cdot 162{,}07 \\cdot 10^{-12} = 1{,}418 \\cdot 10^{-7}\\text{ s}$, hoàn toàn khớp!)\n\n**(ii) Dòng rò $I$, $j(r)$ và $p_V(r)$ tại $r = 4{,}0\\text{ cm} = 0{,}040\\text{ m}$ (0,50 đ):**\n- Cường độ dòng rò: $I = \\dfrac{U}{R_{\\text{rò}}} = \\dfrac{120}{874{,}7} \\approx 0{,}137\\text{ A}$.\n- Mật độ dòng tại $r = 4{,}0\\text{ cm}$:\n$$j(r) = \\dfrac{I}{2\\pi r L} = \\dfrac{U\\sigma}{r\\ln(R_2/R_1)} = \\dfrac{120 \\cdot 2{,}50 \\cdot 10^{-4}}{0{,}040 \\cdot \\ln 3} \\approx 0{,}683\\text{ A/m}^2.$$\n- Mật độ công suất tỏa nhiệt tại $r = 4{,}0\\text{ cm}$:\n$$p_V(r) = \\dfrac{j^2(r)}{\\sigma} = \\dfrac{(0{,}6827)^2}{2{,}50 \\cdot 10^{-4}} \\approx 1\\,864\\text{ W/m}^3 \\approx 1{,}86\\text{ kW/m}^3.$$"
      },
      {
        "num": 2,
        "title": "BÀI 2 (2,0 điểm – Mạch RC quá độ & Halliday Ch. 27)",
        "partA_prompt": "Thiết lập biểu thức điện tích $q(t)$ và cường độ dòng điện $i(t)$ trong quá trình nạp một tụ điện $C$ ban đầu chưa tích điện qua điện trở $R$ từ nguồn không đổi $\\mathcal{E}$. Chứng minh khi nạp đầy tụ, đúng $50\\%$ năng lượng nguồn cấp tỏa nhiệt trên $R$ và tìm điện tích $q$ tại thời điểm công suất nạp vào tụ đạt cực đại.",
        "partA_solution": "**1. Thiết lập $q(t)$ và $i(t)$ khi nạp tụ (0,50 đ):**\n- Áp dụng định luật Kirchhoff cho vòng kín tại thời điểm $t$ (với $i = \\dfrac{\\mathrm{d}q}{\\mathrm{d}t}$ và điều kiện đầu $q(0) = 0$):\n$$iR + \\dfrac{q}{C} = \\mathcal{E} \\Longleftrightarrow R\\dfrac{\\mathrm{d}q}{\\mathrm{d}t} = \\mathcal{E} - \\dfrac{q}{C} \\Longleftrightarrow \\dfrac{\\mathrm{d}q}{C\\mathcal{E} - q} = \\dfrac{\\mathrm{d}t}{RC}.$$\n- Tích phân hai vế từ $(0, 0)$ đến $(t, q)$ với $\\tau = RC$, $Q_0 = C\\mathcal{E}$, $I_0 = \\mathcal{E}/R$:\n$$-\\ln\\dfrac{C\\mathcal{E} - q}{C\\mathcal{E}} = \\dfrac{t}{RC} \\Longrightarrow q(t) = C\\mathcal{E}\\left(1 - e^{-t/\\tau}\\right).$$\n- Lấy đạo hàm theo thời gian thu được cường độ dòng điện:\n$$i(t) = \\dfrac{\\mathrm{d}q}{\\mathrm{d}t} = \\dfrac{\\mathcal{E}}{R}e^{-t/\\tau} = I_0 e^{-t/\\tau}.$$\n\n**2. Chứng minh hiệu suất $50\\%$ & công suất nạp cực đại (0,50 đ):**\n- Công do nguồn điện cung cấp trong toàn bộ quá trình nạp ($q: 0 \\to Q_0 = C\\mathcal{E}$):\n$$W_{\\text{ng}} = \\int_0^\\infty \\mathcal{E}\\,i\\,\\mathrm{d}t = \\int_0^{Q_0} \\mathcal{E}\\,\\mathrm{d}q = \\mathcal{E}Q_0 = C\\mathcal{E}^2.$$\n- Năng lượng điện trường tích trữ trong tụ khi nạp đầy: $W_C = \\dfrac{1}{2}C\\mathcal{E}^2$.\n- Nhiệt lượng tỏa trên điện trở $R$: $Q_R = \\displaystyle\\int_0^\\infty i^2 R\\,\\mathrm{d}t = \\dfrac{\\mathcal{E}^2}{R}\\int_0^\\infty e^{-2t/\\tau}\\,\\mathrm{d}t = \\dfrac{\\mathcal{E}^2}{R}\\cdot\\dfrac{RC}{2} = \\dfrac{1}{2}C\\mathcal{E}^2 = \\dfrac{1}{2}W_{\\text{ng}}$ ($50\\%$ năng lượng nguồn cấp, không phụ thuộc $R$).\n- Công suất nạp tức thời vào tụ: $P_C = u_C i = \\dfrac{q}{C}\\cdot\\dfrac{\\mathcal{E} - q/C}{R} = \\dfrac{q(C\\mathcal{E} - q)}{RC^2}$. Tam thức bậc hai đạt cực đại $P_{C,\\max} = \\dfrac{\\mathcal{E}^2}{4R}$ khi $q = \\dfrac{C\\mathcal{E}}{2} = \\dfrac{Q_0}{2}$ (ứng với $u_C = \\dfrac{\\mathcal{E}}{2}$ và $t = \\tau\\ln 2$).",
        "partB_prompt": "Cho mạch điện như hình vẽ với nguồn lý tưởng $\\mathcal{E} = 32{,}0\\text{ V}$, các điện trở $R_1 = 10{,}0\\ \\Omega$, $R_2 = 15{,}0\\ \\Omega$, $R_3 = 10{,}0\\ \\Omega$ và tụ điện $C = 100\\ \\mu\\text{F}$ ban đầu chưa tích điện.\n(i) Xác định cường độ dòng qua các nhánh $i_1, i_2, i_C$ ngay khi đóng khóa $K$ ($t = 0^+$) và khi mạch ổn định ($t \\to \\infty$); tính hằng số thời gian nạp tụ $\\tau_{\\text{nạp}}$.\n(ii) Sau khi ổn định, ngắt khóa $K$. Tính hằng số thời gian xả $\\tau_{\\text{xả}}$, năng lượng ban đầu $W_C$ của tụ và nhiệt lượng tỏa ra trên điện trở $R_2$ sau khi tụ phóng hết điện.",
        "partB_figure": "assets/figs/ch4_custom_03.png",
        "partB_solution": "**(i) Trạng thái tại $t = 0^+$, $t \\to \\infty$ và $\\tau_{\\text{nạp}}$ (0,50 đ):**\n- **Tại $t = 0^+$:** Tụ chưa tích điện nên $u_C(0^+) = 0$ (tụ như dây nối tắt) $\\Rightarrow R_2 \\parallel R_3$:\n  • $R_{23} = \\dfrac{R_2 R_3}{R_2 + R_3} = \\dfrac{15{,}0 \\cdot 10{,}0}{25{,}0} = 6{,}0\\ \\Omega \\Rightarrow R_{\\text{tđ}} = R_1 + R_{23} = 16{,}0\\ \\Omega$.\n  • $i_1(0^+) = \\dfrac{\\mathcal{E}}{R_{\\text{tđ}}} = \\dfrac{32{,}0}{16{,}0} = 2{,}00\\text{ A}$; $U_{AB}(0^+) = i_1 R_{23} = 12{,}0\\text{ V}$.\n  • $i_2(0^+) = \\dfrac{12{,}0}{15{,}0} = 0{,}80\\text{ A}$; $i_C(0^+) = \\dfrac{12{,}0}{10{,}0} = 1{,}20\\text{ A}$.\n- **Khi ổn định ($t \\to \\infty$):** Tụ hở mạch nên $i_C(\\infty) = 0$:\n  • $i_1(\\infty) = i_2(\\infty) = \\dfrac{\\mathcal{E}}{R_1 + R_2} = \\dfrac{32{,}0}{10{,}0 + 15{,}0} = 1{,}28\\text{ A}$.\n  • Điện áp trên tụ: $U_C = U_{AB}(\\infty) = i_2 R_2 = 1{,}28 \\cdot 15{,}0 = 19{,}2\\text{ V}$.\n- **Hằng số thời gian nạp:** Nối tắt nguồn lý tưởng $\\mathcal{E}$, điện trở Thévenin nhìn từ hai bản tụ là:\n$$R_{\\text{Th}} = R_3 + (R_1 \\parallel R_2) = 10{,}0 + \\dfrac{10{,}0 \\cdot 15{,}0}{10{,}0 + 15{,}0} = 16{,}0\\ \\Omega \\Longrightarrow \\tau_{\\text{nạp}} = R_{\\text{Th}}C = 16{,}0 \\cdot 100 \\cdot 10^{-6} = 1{,}60\\text{ ms}.$$\n\n**(ii) Quá trình xả khi ngắt khóa $K$ (0,50 đ):**\n- Khi ngắt $K$, tụ $C$ phóng điện qua vòng kín gồm $R_3$ nối tiếp $R_2$:\n$$\\tau_{\\text{xả}} = (R_2 + R_3)C = (15{,}0 + 10{,}0) \\cdot 100 \\cdot 10^{-6} = 2{,}50\\text{ ms}.$$\n- Năng lượng ban đầu tích trữ trong tụ:\n$$W_C = \\dfrac{1}{2}CU_C^2 = \\dfrac{1}{2} \\cdot (100 \\cdot 10^{-6}) \\cdot (19{,}2)^2 = 18{,}432\\text{ mJ} \\approx 18{,}4\\text{ mJ}.$$\n- Nhiệt lượng tỏa trên điện trở $R_2$ (phân chia tỉ lệ thuận với điện trở nối tiếp):\n$$Q_{R_2} = W_C \\cdot \\dfrac{R_2}{R_2 + R_3} = 18{,}432 \\cdot \\dfrac{15{,}0}{25{,}0} = 11{,}059\\text{ mJ} \\approx 11{,}1\\text{ mJ}.$$"
      },
      {
        "num": 3,
        "title": "BÀI 3 (2,0 điểm – Biot–Savart–Laplace & Đĩa tích điện quay đều)",
        "partA_prompt": "Phát biểu và viết biểu thức định luật Biot–Savart–Laplace. Vận dụng định luật này thiết lập biểu thức cảm ứng từ $\\vec{B}$ tại điểm $M$ nằm trên trục đối xứng của một vòng dây tròn bán kính $R$ mang dòng điện không đổi $I$, cách tâm vòng dây một đoạn $z$.",
        "partA_solution": "**1. Định luật Biot–Savart–Laplace (0,40 đ):**\n- Cảm ứng từ nguyên tố $\\mathrm{d}\\vec{B}$ do phần tử dòng điện $I\\,\\mathrm{d}\\vec{\\ell}$ gây ra tại điểm $M$ xác định bởi vectơ vị trí $\\vec{r}$ (hướng từ $\\mathrm{d}\\vec{\\ell}$ tới $M$) trong chân không có phương vuông góc với mặt phẳng chứa $\\mathrm{d}\\vec{\\ell}$ và $\\vec{r}$, chiều tuân theo quy tắc bàn tay phải (tích có hướng), biểu thức:\n$$\\mathrm{d}\\vec{B} = \\dfrac{\\mu_0 I}{4\\pi}\\dfrac{\\mathrm{d}\\vec{\\ell}\\times\\vec{r}}{r^3}, \\qquad \\mathrm{d}B = \\dfrac{\\mu_0 I\\,\\mathrm{d}\\ell\\sin\\theta}{4\\pi r^2},$$\nvới $\\theta = (\\mathrm{d}\\vec{\\ell}, \\vec{r})$ và $\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ H/m}$. Cảm ứng từ tổng hợp: $\\vec{B} = \\displaystyle\\int \\mathrm{d}\\vec{B}$.\n\n**2. Thiết lập $\\vec{B}$ trên trục vòng dây tròn (0,60 đ):**\n- Chọn trục $Oz$ đi qua tâm $O$, vuông góc với mặt phẳng vòng dây, chiều thuận theo quy tắc vặn nút chai đối với chiều dòng $I$; $M$ nằm trên $Oz$ ở tọa độ $z$.\n- Mọi phần tử $I\\,\\mathrm{d}\\vec{\\ell}$ đều cách $M$ một khoảng $r = \\sqrt{R^2 + z^2}$ và luôn vuông góc với $\\vec{r}$ ($\\theta = 90^\\circ \\Rightarrow \\sin\\theta = 1$), nên:\n$$\\mathrm{d}B = \\dfrac{\\mu_0 I\\,\\mathrm{d}\\ell}{4\\pi(R^2 + z^2)}.$$\n- Phân tích $\\mathrm{d}\\vec{B} = \\mathrm{d}\\vec{B}_z + \\mathrm{d}\\vec{B}_\\perp$. Xét từng cặp phần tử đối xứng qua tâm $O$, các thành phần vuông góc trục $Oz$ triệt tiêu nhau từng đôi một ($\\sum \\mathrm{d}\\vec{B}_\\perp = \\vec{0}$), do đó $\\vec{B}$ hướng dọc trục $Oz$.\n- Chiếu lên trục $Oz$: $\\mathrm{d}B_z = \\mathrm{d}B\\sin\\varphi$ với $\\sin\\varphi = \\dfrac{R}{\\sqrt{R^2 + z^2}}$. Tích phân dọc cả vòng dây ($\\displaystyle\\oint \\mathrm{d}\\ell = 2\\pi R$):\n$$B_z = \\oint \\dfrac{\\mu_0 I\\,\\mathrm{d}\\ell}{4\\pi(R^2 + z^2)}\\cdot\\dfrac{R}{\\sqrt{R^2 + z^2}} = \\dfrac{\\mu_0 I R}{4\\pi(R^2 + z^2)^{3/2}}\\cdot 2\\pi R = \\dfrac{\\mu_0 I R^2}{2(R^2 + z^2)^{3/2}}.$$\n(Trường hợp đặc biệt tại tâm $z = 0$: $B_O = \\dfrac{\\mu_0 I}{2R}$.)",
        "partB_prompt": "Một đĩa tròn mỏng phẳng bằng chất cách điện bán kính $R = 12{,}0\\text{ cm}$ tích điện đều với mật độ điện mặt $\\sigma = +8{,}00\\ \\mu\\text{C/m}^2$, quay đều quanh trục đối xứng $Oz$ vuông góc với mặt đĩa với tốc độ góc $\\omega = 250\\text{ rad/s}$ (ngược chiều kim đồng hồ nhìn từ $+Oz$).\n(i) Thiết lập dòng điện nguyên tố $\\mathrm{d}I$ của vành khăn bán kính $r$, bề rộng $\\mathrm{d}r$ và tính độ lớn cảm ứng từ $B_O$ tại tâm $O$ của đĩa.\n(ii) Tính cảm ứng từ tại điểm $M$ trên trục $Oz$ cách tâm $O$ một đoạn $z = 16{,}0\\text{ cm}$.",
        "partB_figure": "assets/figs/ch4_p12_f17.png",
        "partB_solution": "**(i) Dòng nguyên tố $\\mathrm{d}I$ và cảm ứng từ tại tâm $O$ (0,50 đ):**\n- Xét vành khăn mỏng đồng tâm bán kính $r$, bề rộng $\\mathrm{d}r$, diện tích $\\mathrm{d}S = 2\\pi r\\,\\mathrm{d}r$, mang điện tích $\\mathrm{d}q = \\sigma\\cdot 2\\pi r\\,\\mathrm{d}r$.\n- Chu kỳ quay $T = \\dfrac{2\\pi}{\\omega}$, suy ra dòng điện tương đương của vành khăn (chạy ngược chiều kim đồng hồ nhìn từ $+Oz$ vì $\\sigma > 0$):\n$$\\mathrm{d}I = \\dfrac{\\mathrm{d}q}{T} = \\dfrac{2\\pi\\sigma r\\,\\mathrm{d}r}{2\\pi/\\omega} = \\sigma\\omega r\\,\\mathrm{d}r.$$\n- Cảm ứng từ nguyên tố tại tâm $O$ hướng theo $+Oz$: $\\mathrm{d}B_O = \\dfrac{\\mu_0\\,\\mathrm{d}I}{2r} = \\dfrac{1}{2}\\mu_0\\sigma\\omega\\,\\mathrm{d}r$.\n- Tích phân từ $r = 0$ đến $r = R$:\n$$B_O = \\int_0^R \\dfrac{1}{2}\\mu_0\\sigma\\omega\\,\\mathrm{d}r = \\dfrac{1}{2}\\mu_0\\sigma\\omega R.$$\n- Thay số ($R = 0{,}120\\text{ m}$, $\\sigma = 8{,}00 \\cdot 10^{-6}\\text{ C/m}^2$, $\\omega = 250\\text{ rad/s}$, $\\pi = 3{,}14$):\n$$B_O = \\dfrac{1}{2}(4 \\cdot 3{,}14 \\cdot 10^{-7})(8{,}00 \\cdot 10^{-6})(250)(0{,}120) = 1{,}507 \\cdot 10^{-10}\\text{ T} \\approx 0{,}151\\text{ nT}\\ (= 151\\text{ pT}),\\ \\text{hướng }+Oz.$$\n\n**(ii) Cảm ứng từ tại $M$ ($z = 16{,}0\\text{ cm} = 0{,}160\\text{ m}$) trên trục $Oz$ (0,50 đ):**\n- Áp dụng kết quả ý a) cho từng vành khăn bán kính $r$:\n$$B_z = \\int_0^R \\dfrac{\\mu_0 r^2\\,\\mathrm{d}I}{2(r^2 + z^2)^{3/2}} = \\dfrac{1}{2}\\mu_0\\sigma\\omega\\int_0^R \\dfrac{r^3\\,\\mathrm{d}r}{(r^2 + z^2)^{3/2}}.$$\n- Đặt $u = r^2 + z^2 \\Rightarrow r\\,\\mathrm{d}r = \\dfrac{\\mathrm{d}u}{2}$, $r^2 = u - z^2$, thu được:\n$$B_z = \\dfrac{1}{2}\\mu_0\\sigma\\omega\\left(\\dfrac{R^2 + 2z^2}{\\sqrt{R^2 + z^2}} - 2z\\right).$$\n- Chú ý $\\sqrt{R^2 + z^2} = \\sqrt{12{,}0^2 + 16{,}0^2} = 20{,}0\\text{ cm} = 0{,}200\\text{ m}$:\n$$\\dfrac{R^2 + 2z^2}{\\sqrt{R^2 + z^2}} - 2z = \\dfrac{0{,}120^2 + 2 \\cdot 0{,}160^2}{0{,}200} - 0{,}320 = 0{,}328 - 0{,}320 = 0{,}00800\\text{ m}.$$\n- Vậy $B_M = \\dfrac{1}{2}(4 \\cdot 3{,}14 \\cdot 10^{-7})(8{,}00 \\cdot 10^{-6})(250)(0{,}00800) = 1{,}005 \\cdot 10^{-11}\\text{ T} \\approx 0{,}0100\\text{ nT}\\ (= 10{,}0\\text{ pT})$, hướng $+Oz$."
      },
      {
        "num": 4,
        "title": "BÀI 4 (2,0 điểm – Tính chất xoáy, Định lý Ampère & Trụ dòng không đều)",
        "partA_prompt": "Phát biểu nguyên lý từ thông qua mặt kín ($\\displaystyle\\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0$) và Định lý Ampère về lưu số vectơ cường độ từ trường $\\vec{H}$ trong chân không. Vận dụng định lý Ampère chứng minh công thức cảm ứng từ bên trong lòng một ống dây trụ thẳng rất dài (solenoid) có mật độ $n$ vòng trên một đơn vị dài mang dòng $I$.",
        "partA_solution": "**1. Nguyên lý từ thông qua mặt kín & Định lý Ampère (0,50 đ):**\n- **Định lý Ostrogradsky–Gauss cho từ trường (Tính chất xoáy):** Từ thông gửi qua mọi mặt kín $(S)$ bất kỳ trong từ trường luôn bằng không:\n$$\\Phi_B = \\oint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = 0.$$\nÝ nghĩa: Đường sức từ luôn là những đường cong khép kín, không có nguồn từ tích đơn cực.\n- **Định lý Ampère về lưu số $\\vec{H}$:** Lưu số của vectơ cường độ từ trường $\\vec{H}$ dọc theo một đường cong kín $(C)$ bất kỳ bằng tổng đại số các dòng điện xuyên qua diện tích giới hạn bởi $(C)$:\n$$\\oint_{(C)} \\vec{H}\\cdot\\mathrm{d}\\vec{\\ell} = \\sum I_k \\Longleftrightarrow \\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0\\sum I_k\\quad (\\text{chân không, }\\vec{B} = \\mu_0\\vec{H}).$$\nDấu của $I_k$ xác định theo quy tắc vặn nút chai thuận ứng với chiều chọn của $\\mathrm{d}\\vec{\\ell}$ dọc theo $(C)$.\n\n**2. Chứng minh công thức $B = \\mu_0 n I$ của solenoid rất dài (0,50 đ):**\n- Do solenoid rất dài quấn đều, từ trường bên trong lòng ống là đều và song song trục ống ($\\vec{B} = \\text{const}$), còn từ trường bên ngoài ống coi như bằng không ($\\vec{B}_{\\text{ngoài}} \\approx \\vec{0}$).\n- Chọn vòng Ampère hình chữ nhật $ABCD$ nằm trong mặt phẳng kinh tuyến của ống sao cho:\n  • Cạnh $AB$ dài $\\ell$ nằm hoàn toàn trong lòng ống, song song và cùng chiều với $\\vec{B}$: $\\displaystyle\\int_A^B \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = B\\ell$.\n  • Cạnh $CD$ nằm ngoài ống nơi $B_{\\text{ngoài}} \\approx 0$: $\\displaystyle\\int_C^D \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = 0$.\n  • Hai cạnh bên $BC$ và $DA$ vuông góc với $\\vec{B}$ ở phần bên trong (và $B \\approx 0$ ở ngoài): $\\displaystyle\\int_B^C \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\int_D^A \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = 0$.\n- Số vòng dây xuyên qua hình chữ nhật $ABCD$ là $N_{\\text{xuyên}} = n\\ell$, mỗi vòng mang dòng $I$ cùng chiều dương theo quy tắc vặn nút chai, nên $\\sum I_k = n\\ell I$.\n- Áp dụng Định lý Ampère: $B\\ell = \\mu_0 (n\\ell I) \\Longrightarrow B = \\mu_0 nI$.",
        "partB_prompt": "Một dây dẫn hình trụ tròn đặc thẳng rất dài bán kính $R = 4{,}0\\text{ cm}$ mang dòng điện dọc theo trục hướng theo $+Oz$ với mật độ dòng phụ thuộc theo khoảng cách tới trục $r$ theo quy luật $j(r) = j_0\\left(1 - \\dfrac{r}{R}\\right)$ ($0 \\le r \\le R$), với $j_0 = 3{,}00 \\cdot 10^4\\text{ A/m}^2$.\n(i) Tính tổng cường độ dòng điện $I$ qua tiết diện dây và áp dụng định lý Ampère thiết lập biểu thức $B(r)$ cho hai miền $r \\le R$ và $r > R$; tính giá trị $B$ tại $r = R/2$ và giá trị cực đại $B_{\\max}$.\n(ii) Tính từ thông $\\Phi_B$ gửi qua một hình chữ nhật phẳng nằm trong mặt phẳng kinh tuyến bên trong dây có chiều rộng từ trục tới mặt ngoài ($0 \\le r \\le R$) và chiều dài dọc trục $\\ell = 1{,}00\\text{ m}$.",
        "partB_figure": "assets/figs/ch4_p12_f18.png",
        "partB_solution": "**(i) Tổng dòng $I$, biểu thức $B(r)$, $B(R/2)$ và $B_{\\max}$ (0,60 đ):**\n- Cường độ dòng xuyên qua vòng tròn đồng tâm bán kính $r \\le R$:\n$$I(r) = \\int_0^r j_0\\left(1 - \\dfrac{r'}{R}\\right)2\\pi r'\\,\\mathrm{d}r' = 2\\pi j_0\\left(\\dfrac{r^2}{2} - \\dfrac{r^3}{3R}\\right) = \\pi j_0 r^2\\left(1 - \\dfrac{2r}{3R}\\right).$$\n- Tổng cường độ dòng điện qua toàn tiết diện ($r = R$):\n$$I = I(R) = \\dfrac{1}{3}\\pi j_0 R^2 = \\dfrac{1}{3}\\cdot 3{,}14 \\cdot (3{,}00 \\cdot 10^4) \\cdot (0{,}040)^2 = 50{,}24\\text{ A} \\approx 50{,}2\\text{ A}.$$\n- Áp dụng Định lý Ampère cho vòng tròn đồng trục bán kính $r$ ($B(r)\\cdot 2\\pi r = \\mu_0 I_{\\text{trong}}$):\n  • **Bên trong dây ($0 \\le r \\le R$):** $B(r) = \\dfrac{\\mu_0 j_0}{2}\\left(r - \\dfrac{2r^2}{3R}\\right)$.\n  • **Bên ngoài dây ($r > R$):** $B(r) = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{\\mu_0 j_0 R^2}{6r}$.\n- Tại $r = R/2 = 2{,}0\\text{ cm}$:\n$$B(R/2) = \\dfrac{\\mu_0 j_0}{2}\\left(\\dfrac{R}{2} - \\dfrac{R}{6}\\right) = \\dfrac{1}{6}\\mu_0 j_0 R = \\dfrac{1}{6}(4 \\cdot 3{,}14 \\cdot 10^{-7})(3{,}00 \\cdot 10^4)(0{,}040) = 251{,}2\\ \\mu\\text{T} \\approx 0{,}251\\text{ mT}.$$\n- Tìm cực đại $B_{\\max}$ trên đoạn $[0; R]$: $\\dfrac{\\mathrm{d}B}{\\mathrm{d}r} = \\dfrac{\\mu_0 j_0}{2}\\left(1 - \\dfrac{4r}{3R}\\right) = 0 \\Longrightarrow r_{\\max} = \\dfrac{3}{4}R = 3{,}0\\text{ cm}$ (nằm bên trong trụ!):\n$$B_{\\max} = B\\!\\left(\\dfrac{3R}{4}\\right) = \\dfrac{3}{16}\\mu_0 j_0 R = \\dfrac{3}{16}(4 \\cdot 3{,}14 \\cdot 10^{-7})(3{,}00 \\cdot 10^4)(0{,}040) = 282{,}6\\ \\mu\\text{T} \\approx 0{,}283\\text{ mT}.$$\n(Chú ý: $B(R) = \\dfrac{1}{6}\\mu_0 j_0 R \\approx 0{,}251\\text{ mT} < B_{\\max}$ nên cực đại đạt ở bên trong dây tại $r = 3R/4$, không phải ở mặt ngoài $r = R$!)\n\n**(ii) Từ thông $\\Phi_B$ qua mặt phẳng kinh tuyến $0 \\le r \\le R$, $\\ell = 1{,}00\\text{ m}$ (0,40 đ):**\n- Đường sức từ vuông góc với mặt phẳng kinh tuyến trên toàn miền $0 \\le r \\le R$:\n$$\\Phi_B = \\int_0^R B(r)\\,\\ell\\,\\mathrm{d}r = \\dfrac{\\mu_0 j_0 \\ell}{2}\\int_0^R \\left(r - \\dfrac{2r^2}{3R}\\right)\\mathrm{d}r = \\dfrac{\\mu_0 j_0 \\ell}{2}\\left(\\dfrac{R^2}{2} - \\dfrac{2R^2}{9}\\right) = \\dfrac{5}{36}\\mu_0 j_0 R^2 \\ell.$$\n- Thay số: $\\Phi_B = \\dfrac{5}{36}(4 \\cdot 3{,}14 \\cdot 10^{-7})(3{,}00 \\cdot 10^4)(0{,}040)^2(1{,}00) = 8{,}373 \\cdot 10^{-6}\\text{ Wb} \\approx 8{,}37\\ \\mu\\text{Wb}$."
      }
    ],
    "questions": [
      {
        "id": "ch4_p4_q1",
        "num": 1,
        "source": "Bài 1 (ý a – Lý thuyết)",
        "level": "M1",
        "passageId": null,
        "question": "**[Kiểm tra Bài 1a]** Trong phương trình liên tục $\\displaystyle\\oint_{(S)} \\vec{j}\\cdot\\mathrm{d}\\vec{S} = -\\dfrac{\\mathrm{d}q_{\\text{trong}}}{\\mathrm{d}t}$ và định luật Ohm–Joule–Lenz vi phân ($\\vec{j} = \\sigma\\vec{E}$, $p_V = \\vec{j}\\cdot\\vec{E}$), nhận định nào sau đây là **SAI**?",
        "figure": null,
        "options": [
          "Với dòng điện không đổi (dòng dừng), thông lượng của vectơ mật độ dòng $\\vec{j}$ qua mọi mặt kín $(S)$ bất kỳ luôn bằng không.",
          "Đơn vị SI của mật độ công suất tỏa nhiệt $p_V$ là $\\text{W/m}^3$, còn đơn vị của độ dẫn điện $\\sigma$ là $\\text{S/m}$ (hay $\\Omega^{-1}\\cdot\\text{m}^{-1}$).",
          "Nếu vật liệu có điện trở suất $\\rho$ không đổi thì $p_V = \\rho j^2 = E^2/\\rho$.",
          "Phương trình $\\vec{j} = \\sigma\\vec{E}$ chỉ áp dụng được khi dòng điện phân bố đều trên toàn bộ tiết diện dây dẫn."
        ],
        "answer": 3,
        "explanation": "Định luật Ohm dạng vi phân $\\vec{j} = \\sigma\\vec{E}$ là hệ thức **định xứ tại từng điểm** trong môi trường dẫn đẳng hướng — nó đúng ngay cả khi $\\vec{j}$ và $\\vec{E}$ biến đổi theo vị trí (như trong khối cầu, trụ đồng trục hay nón cụt). Do đó phát biểu D là **SAI**."
      },
      {
        "id": "ch4_p4_q2",
        "num": 2,
        "source": "Bài 1 (ý b – Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "**[Kiểm tra Bài 1b]** Một tụ điện trụ đồng trục dài $L = 0{,}80\\text{ m}$, bán kính trong $R_1 = 2{,}0\\text{ cm}$, bán kính ngoài $R_2 = 6{,}0\\text{ cm}$, chứa điện môi đồng chất có $\\varepsilon = 4{,}00$ và độ dẫn điện $\\sigma = 2{,}50 \\cdot 10^{-4}\\text{ S/m}$, đặt dưới hiệu điện thế $U = 120\\text{ V}$ (như hình vẽ). Giá trị điện trở rò $R_{\\text{rò}}$, điện dung $C$ và mật độ công suất tỏa nhiệt $p_V$ tại điểm $M$ cách trục $r = 4{,}0\\text{ cm}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch4_p11_f15.png",
        "options": [
          "$R_{\\text{rò}} \\approx 875\\ \\Omega$; $C \\approx 162\\text{ pF}$; $p_V \\approx 1\\,864\\text{ W/m}^3$.",
          "$R_{\\text{rò}} \\approx 437\\ \\Omega$; $C \\approx 324\\text{ pF}$; $p_V \\approx 3\\,728\\text{ W/m}^3$.",
          "$R_{\\text{rò}} \\approx 875\\ \\Omega$; $C \\approx 162\\text{ pF}$; $p_V \\approx 932\\text{ W/m}^3$.",
          "$R_{\\text{rò}} \\approx 1\\,750\\ \\Omega$; $C \\approx 81{,}0\\text{ pF}$; $p_V \\approx 1\\,864\\text{ W/m}^3$."
        ],
        "answer": 0,
        "explanation": "- $R_{\\text{rò}} = \\dfrac{\\ln(R_2/R_1)}{2\\pi\\sigma L} = \\dfrac{\\ln 3}{2 \\cdot 3{,}14 \\cdot 2{,}50 \\cdot 10^{-4} \\cdot 0{,}80} \\approx 875\\ \\Omega$.\n- $C = \\dfrac{2\\pi\\varepsilon\\varepsilon_0 L}{\\ln(R_2/R_1)} \\approx 162\\text{ pF}$ (thỏa $R_{\\text{rò}}C = \\dfrac{\\varepsilon\\varepsilon_0}{\\sigma} = 1{,}42 \\cdot 10^{-7}\\text{ s}$).\n- Tại $r = 0{,}040\\text{ m}$: $j = \\dfrac{U\\sigma}{r\\ln 3} \\approx 0{,}683\\text{ A/m}^2 \\Longrightarrow p_V = \\dfrac{j^2}{\\sigma} \\approx 1\\,864\\text{ W/m}^3$."
      },
      {
        "id": "ch4_p4_q3",
        "num": 3,
        "source": "Bài 2 (ý a – Lý thuyết)",
        "level": "M2",
        "passageId": null,
        "question": "**[Kiểm tra Bài 2a]** Trong quá trình nạp tụ điện $C$ ban đầu chưa tích điện từ nguồn không đổi $\\mathcal{E}$ qua điện trở $R$, khi công suất nạp vào tụ đạt giá trị cực đại $P_{C,\\max}$ thì điện tích $q$ trên tụ và tỉ số phần trăm năng lượng nguồn cấp đã chuyển hóa thành nhiệt trên $R$ tính đến khi tụ nạp đầy lần lượt là",
        "figure": null,
        "options": [
          "$q = 0{,}632\\,C\\mathcal{E}$ và $50\\%$.",
          "$q = \\dfrac{1}{2}C\\mathcal{E}$ và $50\\%$.",
          "$q = \\dfrac{1}{2}C\\mathcal{E}$ và phụ thuộc vào giá trị $R$.",
          "$q = \\dfrac{1}{4}C\\mathcal{E}$ và $25\\%$."
        ],
        "answer": 1,
        "explanation": "Công suất nạp vào tụ $P_C = u_C i = \\dfrac{q(C\\mathcal{E} - q)}{RC^2}$ đạt cực đại khi $q = C\\mathcal{E} - q \\Longleftrightarrow q = \\dfrac{1}{2}C\\mathcal{E}$. Khi tụ nạp đầy, công của nguồn là $W_{\\text{ng}} = C\\mathcal{E}^2$ chia đều thành $W_C = \\dfrac{1}{2}C\\mathcal{E}^2$ và $Q_R = \\dfrac{1}{2}C\\mathcal{E}^2$ (đúng $50\\%$, không phụ thuộc $R$)."
      },
      {
        "id": "ch4_p4_q4",
        "num": 4,
        "source": "Bài 2 (ý b – Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "**[Kiểm tra Bài 2b]** Trong mạch điện hình vẽ với $\\mathcal{E} = 32{,}0\\text{ V}$, $R_1 = 10{,}0\\ \\Omega$, $R_2 = 15{,}0\\ \\Omega$, $R_3 = 10{,}0\\ \\Omega$, $C = 100\\ \\mu\\text{F}$ (ban đầu chưa tích điện). Giá trị dòng $i_C(0^+)$ ngay khi đóng $K$, hằng số thời gian nạp $\\tau_{\\text{nạp}}$, hằng số thời gian xả $\\tau_{\\text{xả}}$ khi ngắt $K$ sau ổn định, và nhiệt lượng $Q_{R_2}$ tỏa trên $R_2$ khi tụ xả hết lần lượt bằng",
        "figure": "assets/figs/ch4_custom_03.png",
        "options": [
          "$i_C(0^+) = 2{,}00\\text{ A}$; $\\tau_{\\text{nạp}} = 1{,}00\\text{ ms}$; $\\tau_{\\text{xả}} = 2{,}50\\text{ ms}$; $Q_{R_2} \\approx 18{,}4\\text{ mJ}$.",
          "$i_C(0^+) = 1{,}20\\text{ A}$; $\\tau_{\\text{nạp}} = 2{,}50\\text{ ms}$; $\\tau_{\\text{xả}} = 1{,}60\\text{ ms}$; $Q_{R_2} \\approx 7{,}37\\text{ mJ}$.",
          "$i_C(0^+) = 1{,}20\\text{ A}$; $\\tau_{\\text{nạp}} = 1{,}60\\text{ ms}$; $\\tau_{\\text{xả}} = 2{,}50\\text{ ms}$; $Q_{R_2} \\approx 11{,}1\\text{ mJ}$.",
          "$i_C(0^+) = 0{,}80\\text{ A}$; $\\tau_{\\text{nạp}} = 1{,}60\\text{ ms}$; $\\tau_{\\text{xả}} = 2{,}50\\text{ ms}$; $Q_{R_2} \\approx 11{,}1\\text{ mJ}$."
        ],
        "answer": 2,
        "explanation": "- Tại $t = 0^+$: $R_{23} = 15 \\parallel 10 = 6{,}0\\ \\Omega$, $i_1 = \\dfrac{32{,}0}{16{,}0} = 2{,}00\\text{ A}$, $U_{AB} = 12{,}0\\text{ V} \\Rightarrow i_C(0^+) = \\dfrac{12{,}0}{10{,}0} = 1{,}20\\text{ A}$.\n- $\\tau_{\\text{nạp}} = [R_3 + (R_1 \\parallel R_2)]C = (10{,}0 + 6{,}0)\\cdot 100 \\cdot 10^{-6} = 1{,}60\\text{ ms}$.\n- Lúc ổn định: $U_C = 32{,}0 \\cdot \\dfrac{15{,}0}{25{,}0} = 19{,}2\\text{ V} \\Rightarrow W_C = \\dfrac{1}{2}CU_C^2 = 18{,}43\\text{ mJ}$.\n- Khi ngắt $K$: $\\tau_{\\text{xả}} = (R_2 + R_3)C = 25{,}0 \\cdot 100 \\cdot 10^{-6} = 2{,}50\\text{ ms}$ và $Q_{R_2} = W_C\\dfrac{R_2}{R_2 + R_3} = 18{,}43 \\cdot \\dfrac{15}{25} \\approx 11{,}1\\text{ mJ}$."
      },
      {
        "id": "ch4_p4_q5",
        "num": 5,
        "source": "Bài 3 (ý a – Lý thuyết)",
        "level": "M2",
        "passageId": null,
        "question": "**[Kiểm tra Bài 3a]** Từ công thức cảm ứng từ trên trục đối xứng của vòng dây tròn bán kính $R$ mang dòng điện $I$: $B_z = \\dfrac{\\mu_0 I R^2}{2(R^2 + z^2)^{3/2}}$, hãy xác định khoảng cách $z > 0$ tính từ tâm vòng dây để độ lớn cảm ứng từ giảm xuống còn đúng $\\dfrac{1}{8}$ giá trị cảm ứng từ tại tâm $B_O$:",
        "figure": null,
        "options": [
          "$z = R$.",
          "$z = R\\sqrt{2}$.",
          "$z = 2R$.",
          "$z = R\\sqrt{3}$."
        ],
        "answer": 3,
        "explanation": "Ta có $\\dfrac{B_z}{B_O} = \\dfrac{R^3}{(R^2 + z^2)^{3/2}} = \\dfrac{1}{8} = \\left(\\dfrac{1}{2}\\right)^3$.\nLấy căn bậc ba hai vế: $\\dfrac{R}{\\sqrt{R^2 + z^2}} = \\dfrac{1}{2} \\Longleftrightarrow R^2 + z^2 = 4R^2 \\Longleftrightarrow z = R\\sqrt{3}$."
      },
      {
        "id": "ch4_p4_q6",
        "num": 6,
        "source": "Bài 3 (ý b – Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "**[Kiểm tra Bài 3b]** Một đĩa tròn phẳng cách điện bán kính $R = 12{,}0\\text{ cm}$, tích điện đều $\\sigma = +8{,}00\\ \\mu\\text{C/m}^2$, quay đều quanh trục $Oz$ với tốc độ góc $\\omega = 250\\text{ rad/s}$ (ngược chiều kim đồng hồ nhìn từ $+Oz$). Cảm ứng từ tại tâm $B_O$ và tại điểm $M$ trên trục $Oz$ cách tâm $z = 16{,}0\\text{ cm}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch4_p12_f17.png",
        "options": [
          "$B_O \\approx 0{,}151\\text{ nT}$ và $B_M \\approx 0{,}0100\\text{ nT}$ (cùng hướng $+Oz$).",
          "$B_O \\approx 0{,}301\\text{ nT}$ và $B_M \\approx 0{,}0201\\text{ nT}$ (cùng hướng $+Oz$).",
          "$B_O \\approx 0{,}151\\text{ nT}$ và $B_M \\approx 0{,}0326\\text{ nT}$ (cùng hướng $+Oz$).",
          "$B_O \\approx 0{,}151\\text{ nT}$ và $B_M \\approx 0{,}0100\\text{ nT}$ (cùng hướng $-Oz$)."
        ],
        "answer": 0,
        "explanation": "Với $\\dfrac{1}{2}\\mu_0\\sigma\\omega = \\dfrac{1}{2}(4 \\cdot 3{,}14 \\cdot 10^{-7})(8{,}00 \\cdot 10^{-6})(250) = 1{,}256 \\cdot 10^{-9}\\text{ T/m}$:\n- $B_O = \\dfrac{1}{2}\\mu_0\\sigma\\omega R = (1{,}256 \\cdot 10^{-9})(0{,}120) \\approx 0{,}151\\text{ nT}$ ($+Oz$).\n- Tại $z = 0{,}160\\text{ m}$ ($\\sqrt{R^2+z^2} = 0{,}200\\text{ m}$): $\\dfrac{R^2+2z^2}{\\sqrt{R^2+z^2}} - 2z = 0{,}00800\\text{ m} \\Rightarrow B_M = (1{,}256 \\cdot 10^{-9})(0{,}00800) \\approx 0{,}0100\\text{ nT}$ ($+Oz$)."
      },
      {
        "id": "ch4_p4_q7",
        "num": 7,
        "source": "Bài 4 (ý a – Lý thuyết)",
        "level": "M1",
        "passageId": null,
        "question": "**[Kiểm tra Bài 4a]** Khi dùng Định lý Ampère với vòng chữ nhật $ABCD$ (cạnh $AB = \\ell$ dọc trục trong lòng solenoid dài, cạnh $CD$ ở ngoài ống, hai cạnh $BC, DA$ vuông góc trục ống) để chứng minh $B = \\mu_0 nI$, lý do đóng góp lưu số trên các cạnh $BC, CD, DA$ đều bằng $0$ là gì?",
        "figure": null,
        "options": [
          "Vì từ trường bên trong solenoid bằng $0$ ở gần thành ống.",
          "Vì trên $CD$ ở ngoài ống có $B_{\\text{ngoài}} \\approx 0$, còn trên hai cạnh $BC$ và $DA$ vectơ $\\vec{B}$ vuông góc với $\\mathrm{d}\\vec{\\ell}$ ở phần trong ống (và $B \\approx 0$ ở phần ngoài ống).",
          "Vì chiều dòng điện đi lên và đi xuống cắt qua vòng $ABCD$ triệt tiêu nhau.",
          "Vì tích phân trên $BC$ và $DA$ khác $0$ nhưng bằng nhau và trái dấu nên tự triệt tiêu dù $\\vec{B}$ không vuông góc với chúng."
        ],
        "answer": 1,
        "explanation": "Trong solenoid lý tưởng rất dài, các đường sức từ bên trong song song đều theo trục ống nên vuông góc hoàn toàn với hai cạnh $BC, DA$ ($\\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = 0$), còn bên ngoài ống từ trường coi như bằng $0$ ($B_{\\text{ngoài}} \\approx 0$ trên $CD$ và phần ngoài của $BC, DA$). Chỉ còn duy nhất cạnh $AB$ cho lưu số $B\\ell = \\mu_0(n\\ell)I \\Rightarrow B = \\mu_0 nI$."
      },
      {
        "id": "ch4_p4_q8",
        "num": 8,
        "source": "Bài 4 (ý b – Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "**[Kiểm tra Bài 4b]** Một dây dẫn hình trụ tròn đặc thẳng rất dài bán kính $R = 4{,}0\\text{ cm}$ mang dòng dọc trục với mật độ dòng $j(r) = j_0\\left(1 - \\dfrac{r}{R}\\right)$ ($0 \\le r \\le R$, $j_0 = 3{,}00 \\cdot 10^4\\text{ A/m}^2$). Vị trí $r_{\\max}$ nơi cảm ứng từ đạt cực đại, giá trị $B_{\\max}$ và từ thông $\\Phi_B$ gửi qua mặt chữ nhật kinh tuyến ($0 \\le r \\le R$, dài $\\ell = 1{,}00\\text{ m}$) lần lượt bằng",
        "figure": "assets/figs/ch4_p12_f18.png",
        "options": [
          "$r_{\\max} = R = 4{,}0\\text{ cm}$; $B_{\\max} \\approx 251\\ \\mu\\text{T}$; $\\Phi_B \\approx 8{,}37\\ \\mu\\text{Wb}$.",
          "$r_{\\max} = \\dfrac{R}{2} = 2{,}0\\text{ cm}$; $B_{\\max} \\approx 251\\ \\mu\\text{T}$; $\\Phi_B \\approx 6{,}28\\ \\mu\\text{Wb}$.",
          "$r_{\\max} = \\dfrac{3R}{4} = 3{,}0\\text{ cm}$; $B_{\\max} \\approx 283\\ \\mu\\text{T}$; $\\Phi_B \\approx 10{,}5\\ \\mu\\text{Wb}$.",
          "$r_{\\max} = \\dfrac{3R}{4} = 3{,}0\\text{ cm}$; $B_{\\max} \\approx 283\\ \\mu\\text{T}$; $\\Phi_B \\approx 8{,}37\\ \\mu\\text{Wb}$."
        ],
        "answer": 3,
        "explanation": "Bên trong dây ($r \\le R$): $B(r) = \\dfrac{\\mu_0 j_0}{2}\\left(r - \\dfrac{2r^2}{3R}\\right)$.\n- Đạo hàm $B'(r) = 0 \\Longleftrightarrow 1 - \\dfrac{4r}{3R} = 0 \\Longrightarrow r_{\\max} = \\dfrac{3R}{4} = 3{,}0\\text{ cm}$.\n- $B_{\\max} = \\dfrac{3}{16}\\mu_0 j_0 R = \\dfrac{3}{16}(4 \\cdot 3{,}14 \\cdot 10^{-7})(3{,}00 \\cdot 10^4)(0{,}040) \\approx 283\\ \\mu\\text{T}$ (lớn hơn $B(R) \\approx 251\\ \\mu\\text{T}$).\n- Từ thông kinh tuyến: $\\Phi_B = \\ell\\displaystyle\\int_0^R B(r)\\,\\mathrm{d}r = \\dfrac{5}{36}\\mu_0 j_0 R^2 \\ell \\approx 8{,}37\\ \\mu\\text{Wb}$."
      }
    ]
  }
});
