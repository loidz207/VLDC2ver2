window.VLDC2_CHAPTERS = window.VLDC2_CHAPTERS || [];
window.VLDC2_CHAPTERS.push({
  "id": "ch6",
  "order": 6,
  "chapterLabel": "Chương 5 & 7.1",
  "title": "Hiện tượng cảm ứng điện từ",
  "subtitle": "Chương 5 & Mục 7.1 Đề cương PH1120 | Halliday Ch. 30 & Giancoli Ch. 21",
  "sourceFile": "PH1120_CK_CD_CamUngDienTu_HS.pdf",
  "constants": "Cho biết: $\\pi = 3{,}14$; $g = 9{,}81\\text{ m/s}^2$; $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$; $\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ H/m}$; $e = 1{,}60 \\cdot 10^{-19}\\text{ C}$; $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9 \\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$.",
  "overview": "Hiện tượng cảm ứng điện từ là sợi chỉ đỏ xuyên suốt phần Điện–Từ học trong đề thi Cuối kỳ học phần PH1120, kết nối trực tiếp định luật Faraday–Lenz cổ điển, động lực học thanh dẫn chuyển động, phương trình Maxwell thứ nhất (điện trường xoáy), hiện tượng tự cảm–hỗ cảm, mạch quá độ $RL$ và năng lượng trường từ.",
  "part1": {
    "title": "PHẦN I. HỆ THỐNG KIẾN THỨC TRỌNG TÂM & LÝ THUYẾT CHUẨN THI CK (Chương 5 & Bridge Chương 7.1)",
    "sec1_1": {
      "id": "p1_1",
      "title": "1.1. Sơ đồ hệ thống kiến thức & Bảng công thức cốt lõi",
      "mindmap": {
        "rootTitle": "CẢM ỨNG ĐIỆN TỪ (CHƯƠNG 5 & MỤC 7.1 PH1120)",
        "rootSub": "Từ thông biến thiên $\\Phi_B(t) \\longrightarrow$ Suất điện động cảm ứng $\\mathcal{E}_c = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$",
        "branches": [
          {
            "title": "1. Faraday–Lenz & Chuyển động",
            "bullets": [
              "$\\Phi_B = \\iint \\vec{B}\\cdot\\mathrm{d}\\vec{S}$; $q = \\dfrac{|\\Delta\\Phi_B|}{R}$",
              "$\\mathcal{E}_{cd} = B\\ell v$, $\\dfrac{1}{2}B\\omega L^2$",
              "Dòng Foucault & phanh điện từ"
            ]
          },
          {
            "title": "2. Điện trường xoáy (Mục 7.1)",
            "bullets": [
              "Luận điểm I Maxwell: $\\displaystyle\\oint_{(C)} \\vec{E}_x \\cdot \\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$",
              "$\\vec{E}_x$ tồn tại cả trong chân không"
            ]
          },
          {
            "title": "3. Tự cảm, Mạch RL & Năng lượng",
            "bullets": [
              "$L = \\mu\\mu_0 n^2 V$; $M = \\mu\\mu_0 n_1 n_2 V$",
              "Quá độ $RL$ ($\\tau = L/R$) & Skin effect",
              "$W_m = \\dfrac{1}{2}LI^2$; $w_m = \\dfrac{B^2}{2\\mu\\mu_0}$"
            ]
          }
        ]
      },
      "formulaGroups": [
        {
          "groupTitle": "Bảng công thức nhóm A: Cảm ứng Faraday–Lenz & Điện trường xoáy (1–5)",
          "rows": [
            {
              "num": "1",
              "name": "Từ thông qua mặt $(S)$",
              "formula": "$\\Phi_B = \\displaystyle\\iint_{(S)} \\vec{B}\\cdot\\mathrm{d}\\vec{S} = BS\\cos\\alpha$",
              "note": "Dạng tích phân khi $\\vec{B}$ không đều; $\\alpha = (\\vec{B}, \\vec{n})$, đơn vị $\\text{Wb}$."
            },
            {
              "num": "2",
              "name": "Định luật Faraday–Lenz",
              "formula": "$\\mathcal{E}_c = -N\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$",
              "note": "Dấu trừ biểu thị quy tắc Lenz chống lại nguyên nhân sinh ra nó."
            },
            {
              "num": "3",
              "name": "Điện lượng cảm ứng",
              "formula": "$q = \\dfrac{|\\Delta\\Phi_B|}{R_{\\text{tổng}}} = \\dfrac{N|\\Phi_2 - \\Phi_1|}{R_{\\text{tổng}}}$",
              "note": "Không phụ thuộc thời gian và tốc độ biến thiên $\\Phi_B$; xét $\\Phi$ có dấu."
            },
            {
              "num": "4",
              "name": "Sđđ chuyển động",
              "formula": "$|\\mathcal{E}_{cd}| = B\\ell v\\sin\\theta$; $\\mathcal{E}_{\\text{quay}} = \\dfrac{1}{2}B\\omega L^2$",
              "note": "Áp dụng cho thanh tịnh tiến cắt đường sức ($\\perp$) hoặc quay đều quanh 1 đầu."
            },
            {
              "num": "5",
              "name": "Phương trình Maxwell–Faraday",
              "formula": "$\\displaystyle\\oint_{(C)} \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$",
              "note": "Trụ bán kính $R$: $E_x(r) = \\dfrac{r}{2}\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right|$ ($r \\le R$); $\\dfrac{R^2}{2r}\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right|$ ($r > R$)."
            }
          ]
        },
        {
          "groupTitle": "Bảng công thức nhóm B: Tự cảm, Mạch RL & Năng lượng từ trường (6–10)",
          "rows": [
            {
              "num": "6",
              "name": "Độ tự cảm $L$",
              "formula": "$\\Phi_L = LI$; $L_{\\text{sol}} = \\mu\\mu_0 n^2 V = \\mu\\mu_0\\dfrac{N^2 S}{\\ell}$",
              "note": "Cáp đồng trục ($R_1 < r < R_2$): $\\dfrac{L}{\\ell} = \\dfrac{\\mu_0}{2\\pi}\\ln\\dfrac{R_2}{R_1}$."
            },
            {
              "num": "7",
              "name": "Tự cảm, Hỗ cảm & Ghép $L$",
              "formula": "$\\mathcal{E}_{tc} = -L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t}$; $M = \\mu\\mu_0 n_1 n_2 V_{\\text{chung}}$",
              "note": "Nối tiếp: $L_1 + L_2$; song song: $\\dfrac{1}{L_1} + \\dfrac{1}{L_2}$ (khi $M = 0$)."
            },
            {
              "num": "8",
              "name": "Mạch quá độ $RL$ ($\\tau = \\dfrac{L}{R}$)",
              "formula": "Đóng: $I(t) = I_0\\left(1 - e^{-t/\\tau}\\right)$\nNgắt: $I(t) = I_0 e^{-t/\\tau}$",
              "note": "$I_0 = \\dfrac{\\mathcal{E}}{R_{\\text{tổng}}}$. Tại $t = 0^+$ sau đóng: $I_L = 0$ (coi như hở); khi ổn định: coi như nối tắt."
            },
            {
              "num": "9",
              "name": "Năng lượng từ trường ống dây",
              "formula": "$W_m = \\dfrac{1}{2}LI^2 = \\dfrac{\\Phi_L^2}{2L}$",
              "note": "Năng lượng bảo toàn liên tục qua dòng $i_L$ không nhảy bậc tại $t = 0^+$."
            },
            {
              "num": "10",
              "name": "Mật độ năng lượng trường từ",
              "formula": "$w_m = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H} = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2}\\mu\\mu_0 H^2$",
              "note": "Đúng cho mọi từ trường; so sánh mật độ năng lượng điện $w_e = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2$."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "ch6_p1_1_q1",
          "num": 1,
          "source": "Công thức #1 & #2 – Faraday–Lenz",
          "level": "M1",
          "passageId": null,
          "question": "Trong định luật Faraday–Lenz về cảm ứng điện từ $\\mathcal{E}_c = -N\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$, ý nghĩa vật lý của dấu trừ ($-$) là gì?",
          "figure": null,
          "options": [
            "Suất điện động cảm ứng luôn có giá trị âm trong mọi hệ quy chiếu.",
            "Dòng điện cảm ứng sinh ra luôn có chiều chống lại sự biến thiên của từ thông sinh ra nó (quy tắc Lenz).",
            "Từ thông gửi qua mặt kín luôn giảm theo thời gian.",
            "Suất điện động cảm ứng tỉ lệ nghịch với số vòng dây $N$ của cuộn dây."
          ],
          "answer": 1,
          "explanation": "Theo **định luật Faraday–Lenz** (Bảng công thức nhóm A, TT 2), dấu trừ trong biểu thức $\\mathcal{E}_c = -N\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$ phản ánh **quy tắc Lenz**: dòng điện cảm ứng có chiều sao cho từ trường cảm ứng $\\vec{B}_c$ do nó sinh ra có tác dụng chống lại nguyên nhân (sự biến thiên từ thông $\\Delta\\Phi_B$) sinh ra nó."
        },
        {
          "id": "ch6_p1_1_q2",
          "num": 2,
          "source": "Công thức #3 – Điện lượng cảm ứng",
          "level": "M2",
          "passageId": null,
          "question": "Một cuộn dây phẳng kín gồm $N = 100$ vòng dây, diện tích mỗi vòng $S = 20{,}0\\text{ cm}^2$, điện trở toàn phần $R = 10{,}0\\ \\Omega$, đặt vuông góc với từ trường đều $B = 0{,}50\\text{ T}$. Nếu quay nhanh cuộn dây một góc $180^\\circ$ quanh một đường kính của nó thì tổng điện lượng cảm ứng $q$ dịch chuyển qua tiết diện dây bằng bao nhiêu?",
          "figure": null,
          "options": [
            "$10{,}0\\text{ mC}$.",
            "Phụ thuộc vào thời gian quay $\\Delta t$ nên không xác định được.",
            "$0\\text{ C}$.",
            "$20{,}0\\text{ mC}$."
          ],
          "answer": 3,
          "explanation": "Khi quay cuộn dây một góc $180^\\circ$ từ vị trí vuông góc với $\\vec{B}$, từ thông qua mỗi vòng đổi dấu từ $\\Phi_1 = +BS$ sang $\\Phi_2 = -BS$, nên độ biến thiên độ lớn là $|\\Delta\\Phi| = |\\Phi_2 - \\Phi_1| = 2BS$.\nÁp dụng công thức điện lượng cảm ứng (TT 3):\n$$q = \\frac{N|\\Phi_2 - \\Phi_1|}{R} = \\frac{2NBS}{R} = \\frac{2 \\cdot 100 \\cdot 0{,}50 \\cdot 20{,}0\\cdot 10^{-4}}{10{,}0} = 0{,}020\\text{ C} = 20{,}0\\text{ mC}.$$\nLưu ý: $q$ hoàn toàn không phụ thuộc vào thời gian quay $\\Delta t$ nhanh hay chậm!"
        },
        {
          "id": "ch6_p1_1_q3",
          "num": 3,
          "source": "Công thức #4 – Sđđ chuyển động",
          "level": "M1",
          "passageId": null,
          "question": "Một thanh kim loại thẳng dài $L$ quay đều với tốc độ góc $\\omega$ quanh một đầu cố định trong mặt phẳng vuông góc với từ trường đều $\\vec{B}$. Biểu thức độ lớn suất điện động cảm ứng xuất hiện giữa hai đầu thanh là",
          "figure": null,
          "options": [
            "$|\\mathcal{E}_{\\text{quay}}| = \\dfrac{1}{2}B\\omega L^2$.",
            "$|\\mathcal{E}_{\\text{quay}}| = B\\omega L^2$.",
            "$|\\mathcal{E}_{\\text{quay}}| = \\dfrac{1}{2}B\\omega^2 L$.",
            "$|\\mathcal{E}_{\\text{quay}}| = B\\omega L$."
          ],
          "answer": 0,
          "explanation": "Mỗi phần tử chiều dài $\\mathrm{d}r$ cách trục quay khoảng $r$ có vận tốc dài $v(r) = \\omega r$ vuông góc với cả thanh và $\\vec{B}$, nên đóng góp $\\mathrm{d}\\mathcal{E} = B\\omega r\\,\\mathrm{d}r$. Lấy tích phân dọc theo chiều dài thanh:\n$$|\\mathcal{E}_{\\text{quay}}| = \\int_0^L B\\omega r\\,\\mathrm{d}r = \\frac{1}{2}B\\omega L^2.$$"
        },
        {
          "id": "ch6_p1_1_q4",
          "num": 4,
          "source": "Công thức #5 – Maxwell–Faraday",
          "level": "M2",
          "passageId": null,
          "question": "Xét một miền hình trụ tròn rất dài bán kính $R$ chứa từ trường đều $\\vec{B}(t)$ dọc theo trục trụ và biến thiên với tốc độ không đổi $\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right|$. Sự phụ thuộc của cường độ điện trường xoáy cảm ứng $E_x(r)$ theo khoảng cách $r$ tính từ trục trụ là",
          "figure": null,
          "options": [
            "không đổi khi $r \\le R$ và bằng $0$ khi $r > R$.",
            "tỉ lệ thuận với $r^2$ khi $r \\le R$ và tỉ lệ nghịch với $r^2$ khi $r > R$.",
            "tỉ lệ thuận với $r$ khi $r \\le R$ và tỉ lệ nghịch với $r$ khi $r > R$.",
            "bằng $0$ khi $r \\le R$ và tỉ lệ nghịch với $r$ khi $r > R$."
          ],
          "answer": 2,
          "explanation": "Áp dụng phương trình Maxwell–Faraday (TT 5) trên đường tròn đồng trục bán kính $r$:\n- Với $r \\le R$: $E_x(r)\\cdot 2\\pi r = \\pi r^2 \\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right| \\Rightarrow E_x(r) = \\dfrac{r}{2}\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right| \\propto r$.\n- Với $r > R$: từ thông chỉ nằm trong lõi bán kính $R$ nên $E_x(r)\\cdot 2\\pi r = \\pi R^2 \\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right| \\Rightarrow E_x(r) = \\dfrac{R^2}{2r}\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right| \\propto \\dfrac{1}{r}$."
        },
        {
          "id": "ch6_p1_1_q5",
          "num": 5,
          "source": "Công thức #6 – Độ tự cảm ống dây",
          "level": "M2",
          "passageId": null,
          "question": "Một ống dây trụ thẳng dài (solenoid) lõi không khí chiều dài $\\ell = 25{,}0\\text{ cm}$, tiết diện $S = 10{,}0\\text{ cm}^2$, gồm $N = 500$ vòng dây quấn đều. Bỏ qua hiệu ứng mép, độ tự cảm $L$ của ống dây xấp xỉ bằng",
          "figure": null,
          "options": [
            "$0{,}628\\text{ mH}$.",
            "$1{,}26\\text{ mH}$.",
            "$2{,}51\\text{ mH}$.",
            "$5{,}02\\text{ mH}$."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức độ tự cảm của ống dây thẳng dài lõi không khí ($\\mu = 1$, TT 6):\n$$L = \\mu_0\\frac{N^2 S}{\\ell} = 4\\pi\\cdot 10^{-7} \\cdot \\frac{500^2 \\cdot 10{,}0\\cdot 10^{-4}}{0{,}250} = 4\\cdot 3{,}14\\cdot 10^{-7} \\cdot 10^3 = 1{,}256\\cdot 10^{-3}\\text{ H} \\approx 1{,}26\\text{ mH}.$$"
        },
        {
          "id": "ch6_p1_1_q6",
          "num": 6,
          "source": "Công thức #6 – Cáp đồng trục",
          "level": "M2",
          "passageId": null,
          "question": "Một cáp đồng trục dài đặt trong không khí gồm lõi trụ bán kính $R_1$ và vỏ trụ đồng trục bán kính $R_2$ (bỏ qua từ thông bên trong lõi). Nếu tỉ số bán kính là $R_2/R_1 = 10$ thì độ tự cảm trên mỗi mét dài $L/\\ell$ của cáp xấp xỉ bằng",
          "figure": null,
          "options": [
            "$0{,}461\\ \\mu\\text{H/m}$.",
            "$0{,}200\\ \\mu\\text{H/m}$.",
            "$0{,}921\\ \\mu\\text{H/m}$.",
            "$2{,}00\\ \\mu\\text{H/m}$."
          ],
          "answer": 0,
          "explanation": "Áp dụng công thức độ tự cảm trên một đơn vị chiều dài của cáp đồng trục lõi không khí (TT 6):\n$$\\frac{L}{\\ell} = \\frac{\\mu_0}{2\\pi}\\ln\\frac{R_2}{R_1} = 2\\cdot 10^{-7}\\cdot \\ln 10 \\approx 2\\cdot 10^{-7}\\cdot 2{,}3026 \\approx 4{,}61\\cdot 10^{-7}\\text{ H/m} = 0{,}461\\ \\mu\\text{H/m}.$$"
        },
        {
          "id": "ch6_p1_1_q7",
          "num": 7,
          "source": "Công thức #7 – Tự cảm, Hỗ cảm & Ghép L",
          "level": "M1",
          "passageId": null,
          "question": "Hai cuộn cảm thuần có độ tự cảm $L_1$ và $L_2$ đặt rất xa nhau sao cho không có hiện tượng hỗ cảm ($M = 0$). Khi mắc song song hai cuộn cảm này thì độ tự cảm tương đương $L_{\\text{tđ}}$ thỏa mãn biểu thức nào?",
          "figure": null,
          "options": [
            "$L_{\\text{tđ}} = L_1 + L_2$.",
            "$L_{\\text{tđ}} = |L_1 - L_2|$.",
            "$L_{\\text{tđ}} = \\sqrt{L_1 L_2}$.",
            "$\\dfrac{1}{L_{\\text{tđ}}} = \\dfrac{1}{L_1} + \\dfrac{1}{L_2}$."
          ],
          "answer": 3,
          "explanation": "Khi hai cuộn cảm không có hỗ cảm ($M = 0$), quy tắc ghép cuộn cảm giống quy tắc ghép điện trở (TT 7):\n- Mắc nối tiếp: $L_{\\text{tđ}} = L_1 + L_2$.\n- Mắc song song: $\\dfrac{1}{L_{\\text{tđ}}} = \\dfrac{1}{L_1} + \\dfrac{1}{L_2}$."
        },
        {
          "id": "ch6_p1_1_q8",
          "num": 8,
          "source": "Công thức #8 – Mạch quá độ RL",
          "level": "M1",
          "passageId": null,
          "question": "Trong mạch $RL$ nối tiếp mắc vào nguồn điện một chiều không đổi $\\mathcal{E}$ qua khóa $K$, trạng thái tương đương của một cuộn cảm thuần $L$ ngay tại thời điểm đóng khóa $t = 0^+$ (ban đầu chưa có dòng) và khi mạch đã đạt trạng thái ổn định ($t \\to \\infty$) lần lượt là",
          "figure": null,
          "options": [
            "coi như nối tắt tại $t = 0^+$; coi như hở mạch khi $t \\to \\infty$.",
            "coi như điện trở bằng $R$ tại $t = 0^+$; coi như hở mạch khi $t \\to \\infty$.",
            "coi như hở mạch ($i_L = 0$) tại $t = 0^+$; coi như dây nối tắt ($u_L = 0$) khi $t \\to \\infty$.",
            "cả hai thời điểm đều coi như dây nối tắt vì cuộn cảm thuần có $r = 0$."
          ],
          "answer": 2,
          "explanation": "Theo TT 8 (Bảng công thức nhóm B): dòng điện qua cuộn cảm $i_L$ không thể thay đổi đột ngột.\n- Ngay sau khi đóng khóa ($t = 0^+$): $i_L(0^+) = i_L(0^-) = 0$, nên cuộn cảm hành xử như **đoạn hở mạch**.\n- Khi mạch ổn định ($t \\to \\infty$): $\\dfrac{\\mathrm{d}i_L}{\\mathrm{d}t} = 0 \\Rightarrow u_L = L\\dfrac{\\mathrm{d}i_L}{\\mathrm{d}t} = 0$, nên cuộn cảm thuần hành xử như **dây nối tắt lý tưởng**."
        },
        {
          "id": "ch6_p1_1_q9",
          "num": 9,
          "source": "Công thức #9 & #10 – Năng lượng từ trường",
          "level": "M2",
          "passageId": null,
          "question": "Mật độ năng lượng từ trường $w_m$ trong môi trường từ môi đồng chất, đẳng hướng có độ từ thẩm tỉ đối $\\mu$ được biểu diễn đúng qua cảm ứng từ $\\vec{B}$ và cường độ từ trường $\\vec{H}$ bởi công thức nào sau đây?",
          "figure": null,
          "options": [
            "$w_m = \\vec{B}\\cdot\\vec{H} = \\dfrac{B^2}{\\mu\\mu_0} = \\mu\\mu_0 H^2$.",
            "$w_m = \\dfrac{1}{2}\\vec{B}\\cdot\\vec{H} = \\dfrac{B^2}{2\\mu\\mu_0} = \\dfrac{1}{2}\\mu\\mu_0 H^2$.",
            "$w_m = \\dfrac{1}{2}\\mu\\mu_0 B^2 = \\dfrac{H^2}{2\\mu\\mu_0}$.",
            "$w_m = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 B^2$."
          ],
          "answer": 1,
          "explanation": "Theo TT 10 (Bảng công thức nhóm B), vì $\\vec{B} = \\mu\\mu_0\\vec{H}$ nên mật độ năng lượng từ trường có ba dạng tương đương:\n$$w_m = \\frac{1}{2}\\vec{B}\\cdot\\vec{H} = \\frac{B^2}{2\\mu\\mu_0} = \\frac{1}{2}\\mu\\mu_0 H^2.$$"
        }
      ]
    },
    "sec1_2": {
      "id": "p1_2",
      "title": "1.2. Trọng tâm Lý thuyết Tự luận chuẩn Ngân hàng Câu hỏi PH1120 (ĐHBK Hà Nội)",
      "intro": "Trong cấu trúc đề thi Cuối kỳ PH1120, câu tự luận Phần Từ thường lấy trực tiếp ý a) (1,0 điểm Lý thuyết) từ **Câu 18**, **Câu 19** (Chương 5) hoặc **Luận điểm I Maxwell** (Mục 7.1). Sinh viên cần trình bày đủ cơ sở vật lý và phép chứng minh súc tích dưới đây.",
      "topics": [
        {
          "label": "Chủ điểm A",
          "title": "Tự cảm, thiết lập mạch RL và hiệu ứng bề mặt (Câu 18 Đề cương PH1120)",
          "points": [
            {
              "heading": "1. Định nghĩa & Biểu thức",
              "content": "Hiện tượng **tự cảm** là hiện tượng cảm ứng điện từ xảy ra trong chính mạch điện khi cường độ dòng điện qua mạch biến thiên, làm từ thông riêng $\\Phi_L = LI$ biến thiên theo. Suất điện động tự cảm $\\mathcal{E}_{tc} = -L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t}$ luôn chống lại sự biến thiên của dòng điện (đặc trưng cho \"quán tính điện từ\" của mạch)."
            },
            {
              "heading": "2. Thiết lập biểu thức dòng điện quá độ trong mạch RL nối tiếp",
              "content": "Xét mạch gồm nguồn không đổi $\\mathcal{E}$, điện trở toàn phần $R$ và cuộn cảm thuần $L$:\n• **Khi đóng mạch ($t = 0$, $I(0) = 0$):** Phương trình Kirchhoff–Faraday:\n$$IR = \\mathcal{E} + \\mathcal{E}_{tc} = \\mathcal{E} - L\\frac{\\mathrm{d}I}{\\mathrm{d}t} \\Rightarrow \\frac{\\mathrm{d}I}{\\mathcal{E}/R - I} = \\frac{R}{L}\\mathrm{d}t.$$\nLấy tích phân từ $0$ đến $t$ với $I_0 = \\dfrac{\\mathcal{E}}{R}$ và $\\tau = \\dfrac{L}{R}$ cho:\n$$I(t) = I_0\\left(1 - e^{-t/\\tau}\\right).$$\n• **Khi ngắt nguồn nối tắt qua $R$ ($I(0) = I_0$):**\n$$IR = -L\\frac{\\mathrm{d}I}{\\mathrm{d}t} \\Rightarrow \\frac{\\mathrm{d}I}{I} = -\\frac{R}{L}\\mathrm{d}t \\Rightarrow I(t) = I_0 e^{-t/\\tau}.$$"
            },
            {
              "heading": "3. Hiệu ứng bề mặt (Skin effect)",
              "content": "Khi dòng điện xoay chiều tần số cao chạy qua lõi dây dẫn đặc, các đường dây dòng ở phần trục dây bị bao bọc bởi từ thông biến thiên mạnh hơn ở lớp ngoài, làm xuất hiện suất điện động tự cảm lớn cản trở dòng chạy trong lõi. Kết quả dòng điện phân bố tập trung ở lớp mỏng sát bề mặt ngoài của dây, làm giảm tiết diện hiệu dụng và tăng điện trở biểu kiến theo tần số (nên dây cao tần thường làm rỗng hoặc bện nhiều sợi mảnh)."
            }
          ],
          "figure": "assets/figs/ch6_p02_f01.png"
        },
        {
          "label": "Chủ điểm B",
          "title": "Thiết lập Năng lượng Từ trường & Mật độ Năng lượng (Câu 19 Đề cương PH1120)",
          "points": [
            {
              "heading": "1. Chứng minh năng lượng từ trường ống dây ($W_m = \\frac{1}{2}LI^2$)",
              "content": "Trong quá trình thiết lập dòng điện từ $0$ đến giá trị ổn định $I$, nguồn điện phải thực hiện một công thắng lại suất điện động tự cảm $\\mathcal{E}_{tc}$ (bên cạnh nhiệt lượng Joule $I^2 R$). Công nguyên tố nguồn chi trả để thắng lực tự cảm trong khoảng $\\mathrm{d}t$ chuyển hóa thành năng lượng từ trường:\n$$\\mathrm{d}W_m = -\\mathcal{E}_{tc} i\\,\\mathrm{d}t = \\left(L\\frac{\\mathrm{d}i}{\\mathrm{d}t}\\right)i\\,\\mathrm{d}t = Li\\,\\mathrm{d}i \\implies W_m = \\int_0^I Li\\,\\mathrm{d}i = \\frac{1}{2}LI^2.$$"
            },
            {
              "heading": "2. Suy ra mật độ năng lượng từ trường",
              "content": "Xét ống dây trụ dài đồng nhất tiết diện $S$, chiều dài $\\ell$, thể tích lõi $V = S\\ell$, mật độ vòng $n$, lõi đồng chất độ từ thẩm $\\mu$: ta có $L = \\mu\\mu_0 n^2 V$ và $B = \\mu\\mu_0 n I \\Rightarrow I = \\dfrac{B}{\\mu\\mu_0 n}$. Thay vào biểu thức $W_m$:\n$$W_m = \\frac{1}{2}\\left(\\mu\\mu_0 n^2 V\\right)\\left(\\frac{B}{\\mu\\mu_0 n}\\right)^2 = \\frac{B^2}{2\\mu\\mu_0}V \\implies w_m = \\frac{\\mathrm{d}W_m}{\\mathrm{d}V} = \\frac{B^2}{2\\mu\\mu_0} = \\frac{1}{2}\\mu\\mu_0 H^2 = \\frac{1}{2}\\vec{B}\\cdot\\vec{H}.$$\nCông thức mật độ $w_m$ có giá trị tổng quát cho **mọi từ trường bất kỳ** (kể cả không đều và biến thiên theo thời gian), cho phép tính $W_m = \\iiint_V w_m\\,\\mathrm{d}V$ và suy ra $L = \\dfrac{2W_m}{I^2}$."
            }
          ],
          "figure": null
        },
        {
          "label": "Chủ điểm C",
          "title": "Luận điểm I Maxwell về Điện trường xoáy (Mục 7.1) & So sánh $\\vec{E}_t$ vs $\\vec{E}_x$",
          "points": [
            {
              "heading": "Luận điểm I của Maxwell",
              "content": "Mọi từ trường biến thiên theo thời gian đều sinh ra trong không gian xung quanh (kể cả trong chân không hoặc trong vòng cách điện) một điện trường xoáy cảm ứng $\\vec{E}_x$. Lưu số của vectơ $\\vec{E}_x$ dọc theo một đường cong kín $(C)$ bất kỳ làm biên cho mặt $(S)$ bằng tốc độ giảm từ thông qua $(S)$ (Phương trình Maxwell–Faraday):\n$$\\oint_{(C)} \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} = -\\iint_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot\\mathrm{d}\\vec{S}.$$"
            }
          ],
          "figure": null
        }
      ],
      "summaryTable": {
        "caption": "Bảng so sánh Điện trường tĩnh ($\\vec{E}_t$) và Điện trường xoáy ($\\vec{E}_x$)",
        "headers": [
          "Tiêu chí so sánh",
          "Điện trường tĩnh ($\\vec{E}_t$)",
          "Điện trường xoáy ($\\vec{E}_x$)"
        ],
        "rows": [
          [
            "1. Nguồn gốc sinh ra",
            "Do các điện tích đứng yên sinh ra.",
            "Do từ trường biến thiên theo thời gian ($\\partial\\vec{B}/\\partial t \\neq \\vec{0}$)."
          ],
          [
            "2. Hình dạng đường sức",
            "Các đường cong **hở** (bắt đầu từ $+$, kết thúc ở $-$ hoặc $\\infty$).",
            "Các đường cong **kín** (xoáy khép kín, không đầu không cuối)."
          ],
          [
            "3. Tính chất thế & Lưu số",
            "Là **trường thế**: $\\displaystyle\\oint_{(C)} \\vec{E}_t\\cdot\\mathrm{d}\\vec{\\ell} = 0$ trên mọi vòng kín.",
            "**Không phải trường thế**: $\\displaystyle\\oint_{(C)} \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} \\neq 0$."
          ],
          [
            "4. Hàm thế tĩnh điện $V$",
            "Tồn tại thế điện tích $V$ sao cho $\\vec{E}_t = -\\nabla V$.",
            "Không định nghĩa được thế vô hướng $V$ đơn trị."
          ]
        ]
      },
      "questions": [
        {
          "id": "ch6_p1_2_q1",
          "num": 1,
          "source": "Chủ điểm A – Câu 18 Đề cương PH1120",
          "level": "M1",
          "passageId": null,
          "question": "Trong mạch $RL$ nối tiếp (nguồn không đổi $\\mathcal{E}$, điện trở toàn phần $R$, cuộn cảm thuần $L$), phương trình vi phân mô tả quá trình đóng khóa $K$ tại $t = 0$ là",
          "figure": null,
          "options": [
            "$IR + L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} = 0$.",
            "$IR - L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} = \\mathcal{E}$.",
            "$IR + L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} = \\mathcal{E}$.",
            "$\\dfrac{I}{R} + L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} = \\mathcal{E}$."
          ],
          "answer": 2,
          "explanation": "Áp dụng định luật Kirchhoff–Faraday cho vòng mạch khi đóng khóa $K$: tổng độ giảm thế trên điện trở bằng tổng suất điện động trong mạch:\n$$IR = \\mathcal{E} + \\mathcal{E}_{tc} = \\mathcal{E} - L\\frac{\\mathrm{d}I}{\\mathrm{d}t} \\iff IR + L\\frac{\\mathrm{d}I}{\\mathrm{d}t} = \\mathcal{E}.$$"
        },
        {
          "id": "ch6_p1_2_q2",
          "num": 2,
          "source": "Chủ điểm A – Đồ thị Hình 1.2",
          "level": "M2",
          "passageId": null,
          "question": "Quan sát đồ thị Hình 1.2 biểu diễn tỉ số $I/I_0$ theo thời gian trong mạch $RL$ với hằng số thời gian $\\tau = L/R$. Tại đúng thời điểm $t = \\tau$, tỉ số $I/I_0$ trong quá trình đóng mạch và trong quá trình ngắt nguồn nối tắt lần lượt xấp xỉ bằng",
          "figure": "assets/figs/ch6_p02_f01.png",
          "options": [
            "$0{,}632$ và $0{,}368$.",
            "$0{,}368$ và $0{,}632$.",
            "$0{,}500$ và $0{,}500$.",
            "$0{,}865$ và $0{,}135$."
          ],
          "answer": 0,
          "explanation": "- Khi **đóng mạch**: $\\dfrac{I(\\tau)}{I_0} = 1 - e^{-1} \\approx 1 - 0{,}368 = 0{,}632$ (đạt $63{,}2\\%$ dòng ổn định).\n- Khi **ngắt nguồn nối tắt**: $\\dfrac{I(\\tau)}{I_0} = e^{-1} \\approx 0{,}368$ (giảm còn $36{,}8\\%$ dòng ban đầu)."
        },
        {
          "id": "ch6_p1_2_q3",
          "num": 3,
          "source": "Chủ điểm A – Hiệu ứng bề mặt (Skin effect)",
          "level": "M2",
          "passageId": null,
          "question": "Bản chất vật lý của hiệu ứng bề mặt (Skin effect) đối với dòng điện xoay chiều tần số cao chạy trong dây dẫn trụ đặc là gì?",
          "figure": null,
          "options": [
            "Lực đẩy tĩnh điện giữa các electron tự do đẩy chúng hoàn toàn ra bề mặt ngoài của dây.",
            "Từ trường ngoài của Trái Đất ép các hạt tải điện dạt ra sát vỏ dây.",
            "Nhiệt độ ở bề mặt ngoài dây thấp hơn lõi nên điện trở suất ở bề mặt nhỏ hơn.",
            "Các đường dây dòng gần trục lõi bị bao bọc bởi từ thông biến thiên mạnh hơn nên chịu suất điện động tự cảm cản trở lớn hơn, khiến dòng tập trung ở lớp mỏng sát bề mặt ngoài."
          ],
          "answer": 3,
          "explanation": "Trong **hiệu ứng bề mặt (Skin effect)**, hiện tượng tự cảm cản trở mạnh phần dòng điện ở sâu bên trong trục lõi dây (nơi bị bao bọc bởi từ thông biến thiên lớn hơn lớp ngoài). Do đó, khi tần số tăng cao, dòng điện dồn ra lớp mỏng sát bề mặt ngoài, làm giảm tiết diện hiệu dụng và tăng điện trở biểu kiến (vì vậy dây dẫn cao tần thường làm ống rỗng hoặc bện nhiều sợi mảnh cách điện nhau — dây Litz)."
        },
        {
          "id": "ch6_p1_2_q4",
          "num": 4,
          "source": "Chủ điểm B – Câu 19 Đề cương PH1120",
          "level": "M2",
          "passageId": null,
          "question": "Trong phép chứng minh công thức năng lượng từ trường $W_m = \\dfrac{1}{2}LI^2$ tích trữ trong cuộn dây, phần công nguyên tố $\\mathrm{d}W_m$ mà nguồn điện phải chi trả để thắng suất điện động tự cảm $\\mathcal{E}_{tc}$ trong khoảng thời gian $\\mathrm{d}t$ được viết đúng là",
          "figure": null,
          "options": [
            "$\\mathrm{d}W_m = +\\mathcal{E}_{tc} i\\,\\mathrm{d}t = -Li\\,\\mathrm{d}i$.",
            "$\\mathrm{d}W_m = -\\mathcal{E}_{tc} i\\,\\mathrm{d}t = Li\\,\\mathrm{d}i$.",
            "$\\mathrm{d}W_m = i^2 R\\,\\mathrm{d}t$.",
            "$\\mathrm{d}W_m = \\mathcal{E} i\\,\\mathrm{d}t$."
          ],
          "answer": 1,
          "explanation": "Khi dòng điện tăng từ $0$ đến $I$, $\\mathcal{E}_{tc} = -L\\dfrac{\\mathrm{d}i}{\\mathrm{d}t}$ có tác dụng cản trở nguồn. Công nguyên tố nguồn thực hiện **chỉ để thắng lại** suất điện động tự cảm (ngoài phần tỏa nhiệt $i^2 R\\,\\mathrm{d}t$) chuyển hóa thành năng lượng từ trường:\n$$\\mathrm{d}W_m = -\\mathcal{E}_{tc} i\\,\\mathrm{d}t = \\left(L\\frac{\\mathrm{d}i}{\\mathrm{d}t}\\right)i\\,\\mathrm{d}t = Li\\,\\mathrm{d}i \\implies W_m = \\int_0^I Li\\,\\mathrm{d}i = \\frac{1}{2}LI^2.$$"
        },
        {
          "id": "ch6_p1_2_q5",
          "num": 5,
          "source": "Chủ điểm B – Mật độ năng lượng từ trường",
          "level": "M2",
          "passageId": null,
          "question": "Một ống dây thẳng dài lõi đồng chất độ từ thẩm $\\mu$ có thể tích lõi $V$ chứa từ trường đều độ lớn $B$. Nếu giữ nguyên độ lớn cảm ứng từ $B$ nhưng thay lõi sắt từ ($\\mu > 1$) bằng lõi không khí ($\\mu = 1$) thì mật độ năng lượng từ trường $w_m$ trong lòng ống dây sẽ",
          "figure": null,
          "options": [
            "giảm đi $\\mu$ lần.",
            "không thay đổi vì $B$ không đổi.",
            "tăng lên $\\mu$ lần.",
            "tăng lên $\\mu^2$ lần."
          ],
          "answer": 2,
          "explanation": "Từ biểu thức $w_m = \\dfrac{B^2}{2\\mu\\mu_0}$: khi giữ **cố định $B$**, mật độ năng lượng từ trường tỉ lệ nghịch với $\\mu$. Vì vậy, thay lõi có độ từ thẩm $\\mu > 1$ bằng lõi không khí ($\\mu = 1$) thì $w_m$ **tăng lên $\\mu$ lần** (lưu ý: nếu giữ cố định dòng $I$ tức cố định $H$ thì $w_m = \\dfrac{1}{2}\\mu\\mu_0 H^2$ sẽ giảm $\\mu$ lần — cần đọc kỹ đại lượng nào giữ không đổi!)."
        },
        {
          "id": "ch6_p1_2_q6",
          "num": 6,
          "source": "Chủ điểm C – Luận điểm I Maxwell",
          "level": "M1",
          "passageId": null,
          "question": "Theo Luận điểm I của Maxwell (Mục 7.1), phát biểu nào sau đây về điện trường xoáy $\\vec{E}_x$ là **chính xác**?",
          "figure": null,
          "options": [
            "Mọi từ trường biến thiên theo thời gian đều sinh ra trong không gian xung quanh (kể cả chân không) một điện trường xoáy cảm ứng $\\vec{E}_x$.",
            "Điện trường xoáy chỉ tồn tại bên trong vật dẫn kim loại đặt trong từ trường biến thiên.",
            "Điện trường xoáy có các đường sức hở đi từ cực Bắc sang cực Nam của nam châm.",
            "Điện trường xoáy là trường thế nên lưu số của $\\vec{E}_x$ dọc theo mọi đường cong kín bằng $0$."
          ],
          "answer": 0,
          "explanation": "Theo **Luận điểm I của Maxwell**, bất kỳ từ trường biến thiên theo thời gian nào ($\\partial\\vec{B}/\\partial t \\neq \\vec{0}$) đều sinh ra trong không gian xung quanh — kể cả trong chân không hay môi trường cách điện — một điện trường xoáy $\\vec{E}_x$ có đường sức khép kín và thỏa mãn $\\displaystyle\\oint_{(C)}\\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$."
        },
        {
          "id": "ch6_p1_2_q7",
          "num": 7,
          "source": "Chủ điểm C – Bảng so sánh Et vs Ex",
          "level": "M2",
          "passageId": null,
          "question": "Điểm khác biệt cơ bản giữa điện trường tĩnh ($\\vec{E}_t$) và điện trường xoáy ($\\vec{E}_x$) thể hiện qua tính chất thế và hàm thế điện $V$ là",
          "figure": null,
          "options": [
            "cả hai đều có thể biểu diễn dưới dạng $\\vec{E} = -\\nabla V$ với hàm thế vô hướng đơn trị $V$.",
            "điện trường xoáy không tác dụng lực lên điện tích điểm đứng yên, còn điện trường tĩnh thì có.",
            "$\\vec{E}_x$ là trường thế vì có đường sức khép kín, còn $\\vec{E}_t$ không phải trường thế.",
            "$\\vec{E}_t$ là trường thế ($\\oint \\vec{E}_t\\cdot\\mathrm{d}\\vec{\\ell} = 0$, tồn tại $V$ đơn trị), còn $\\vec{E}_x$ không phải trường thế ($\\oint \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} \\neq 0$, không định nghĩa được hàm thế $V$ đơn trị)."
          ],
          "answer": 3,
          "explanation": "Theo bảng so sánh trong Chủ điểm C:\n- **Điện trường tĩnh $\\vec{E}_t$**: trường thế, $\\displaystyle\\oint_{(C)}\\vec{E}_t\\cdot\\mathrm{d}\\vec{\\ell} = 0$, tồn tại hàm thế vô hướng đơn trị $V$ sao cho $\\vec{E}_t = -\\nabla V$.\n- **Điện trường xoáy $\\vec{E}_x$**: không phải trường thế, $\\displaystyle\\oint_{(C)}\\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} \\neq 0$, do đó không tồn tại hàm thế vô hướng $V$ đơn trị (tuy nhiên $\\vec{E}_x$ vẫn tác dụng lực $\\vec{F} = q\\vec{E}_x$ lên điện tích đứng yên!)."
        }
      ]
    },
    "sec1_3": {
      "id": "p1_3",
      "title": "1.3. Cảnh báo 6 bẫy tư duy kinh điển từ đề thi & giáo trình quốc tế",
      "traps": [
        {
          "num": 1,
          "title": "Bẫy vòng cách điện",
          "source": "Giancoli MisConceptual Q6",
          "detail": "Vòng nhựa cách điện đặt trong từ trường biến thiên vẫn xuất hiện điện trường xoáy $\\vec{E}_x$ và suất điện động cảm ứng $\\mathcal{E}_c \\neq 0$ dọc theo vòng; chỉ có cường độ dòng cảm ứng $I_c = 0$ vì điện trở vô cùng lớn!"
        },
        {
          "num": 2,
          "title": "Bẫy nam châm rơi qua ống/vòng dây",
          "source": "Giancoli Q14, Q16, Q18",
          "detail": "Nam châm rơi trong ống kim loại rỗng không khí đạt tới **vận tốc giới hạn không đổi** do lực từ thắng trọng lực; thanh kim loại có **khe xẻ rãnh** rơi nhanh hơn thanh đặc vì điện trở đường dòng Foucault tăng vọt $\\Rightarrow$ lực cản giảm."
        },
        {
          "num": 3,
          "title": "Bẫy thanh tịnh tiến vs từ thông",
          "source": "Halliday Ch. 30 Q3 & P5",
          "detail": "Đường tròn tâm trên dây thẳng dài vô hạn (mang dòng biến thiên) luôn có $\\Phi_B = 0$ vì hai nửa trái–phải có $\\vec{B}$ ngược chiều đối xứng $\\Rightarrow \\mathcal{E}_c = 0$. Tương tự, thanh tịnh tiến **song song** dây thẳng mang dòng không đổi có $\\mathcal{E}_c = 0$ dù $B \\neq 0$."
        },
        {
          "num": 4,
          "title": "Bẫy hằng số thời gian mạch RL",
          "source": "Giancoli Q24 & Halliday Q8",
          "detail": "Thời gian dòng điện đạt đến cùng một tỉ lệ phần trăm (ví dụ $50\\%$ hay $90\\%\\, I_0$) chỉ phụ thuộc $\\tau = L/R$, hoàn toàn không phụ thuộc suất điện động $\\mathcal{E}$ của nguồn; nhưng thời gian đạt một **giá trị dòng cụ thể** $I_1$ lại phụ thuộc $\\mathcal{E}$!"
        },
        {
          "num": 5,
          "title": "Bẫy dòng qua cuộn cảm tại $t = 0^+$ và ngay khi ngắt khóa K",
          "source": "Halliday Q7 & Q9",
          "detail": "Dòng điện $i_L$ qua cuộn cảm **không thể nhảy đột biến** ($\\mathrm{d}i_L/\\mathrm{d}t$ hữu hạn): ngay khi đóng khóa $K$, $i_L(0^+) = 0$ nhưng $\\mathrm{d}i_L/\\mathrm{d}t \\neq 0$; ngay khi ngắt $K$, $i_L$ vẫn giữ nguyên giá trị tức thời trước lúc ngắt và tự khép kín qua nhánh song song (có thể sinh quá áp lớn nếu nhánh song song có $R$ lớn!)."
        },
        {
          "num": 6,
          "title": "Bẫy ghép ống dây giữ nguyên chiều dài dây",
          "source": "Giancoli Ch. 21 P91",
          "detail": "Tháo dây một ống dây dài $\\ell$ đường kính $d$ để quấn thành ống dây mới có đường kính $2d$ (cùng độ dài sợi dây quấn sát): số vòng giảm một nửa ($N' = N/2$), chiều dài ống cũng giảm một nửa ($\\ell' = \\ell/2$), nhưng diện tích tăng $4$ lần ($S' = 4S$) $\\Rightarrow L' = \\mu_0\\dfrac{(N/2)^2(4S)}{\\ell/2} = 2L$ (tăng gấp đôi, không phải tăng $4$ lần!)."
        }
      ],
      "questions": [
        {
          "id": "ch6_p1_3_q1",
          "num": 1,
          "source": "Bẫy #1 – Giancoli MisConceptual Q6",
          "level": "M1",
          "passageId": null,
          "question": "Đặt một vòng tròn bằng thủy tinh cách điện (bán kính $r$) vuông góc với một từ trường đều $\\vec{B}(t)$ đang tăng đều theo thời gian. Khẳng định nào sau đây là **đúng**?",
          "figure": null,
          "options": [
            "Dọc theo vòng thủy tinh không có điện trường xoáy và không có suất điện động cảm ứng.",
            "Dọc theo vòng thủy tinh vẫn có điện trường xoáy $\\vec{E}_x \\neq \\vec{0}$ và suất điện động cảm ứng $\\mathcal{E}_c \\neq 0$, nhưng cường độ dòng điện cảm ứng $I_c = 0$.",
            "Vì là chất cách điện nên từ thông gửi qua mặt vòng thủy tinh luôn bằng $0$.",
            "Có dòng điện cảm ứng nhỏ chạy trong vòng thủy tinh tỉ lệ với $\\mathrm{d}B/\\mathrm{d}t$."
          ],
          "answer": 1,
          "explanation": "**Phá bẫy #1 (Vòng cách điện):** Điện trường xoáy $\\vec{E}_x$ và suất điện động cảm ứng $\\mathcal{E}_c = \\oint \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$ là tính chất của trường điện từ trong không gian, hoàn toàn **không phụ thuộc** vòng làm bằng kim loại hay cách điện. Chỉ có cường độ dòng $I_c = \\mathcal{E}_c/R = 0$ do điện trở của thủy tinh $R \\to \\infty$."
        },
        {
          "id": "ch6_p1_3_q2",
          "num": 2,
          "source": "Bẫy #2 – Giancoli Q14, Q16, Q18",
          "level": "M2",
          "passageId": null,
          "question": "Thả hai con lắc dạng tấm nhôm cùng khối lượng và kích thước dao động từ cùng một góc lệch đi vào khe giữa hai cực của một nam châm điện mạnh: tấm (1) là tấm nhôm đặc, tấm (2) được xẻ nhiều rãnh lược dọc sâu. Nhận định nào sau đây là **đúng**?",
          "figure": null,
          "options": [
            "Tấm (1) và tấm (2) dừng lại nhanh như nhau vì có cùng khối lượng nhôm.",
            "Tấm (2) bị hãm dừng nhanh hơn tấm (1) vì diện tích tiếp xúc không khí lớn hơn.",
            "Cả hai tấm đều không chịu lực từ vì nhôm không phải vật liệu sắt từ.",
            "Tấm (1) bị hãm dừng rất nhanh, còn tấm (2) dao động lâu hơn nhiều vì các khe xẻ rãnh làm tăng mạnh điện trở đường dòng Foucault nên lực cản từ giảm mạnh."
          ],
          "answer": 3,
          "explanation": "**Phá bẫy #2 (Dòng Foucault & xẻ rãnh):** Dù nhôm không phải sắt từ, nó là kim loại dẫn điện tốt nên khi chuyển động vào/ra từ trường mạnh sẽ xuất hiện **dòng Foucault** chịu lực từ cản (phanh điện từ). Khi xẻ rãnh lược trên tấm (2), các vòng dòng Foucault bị cắt đứt thành các vòng nhỏ có điện trở lớn hơn rất nhiều $\\Rightarrow$ cường độ dòng Foucault và công suất hãm giảm mạnh $\\Rightarrow$ tấm xẻ rãnh rơi/dao động ít bị hãm hơn hẳn tấm đặc!"
        },
        {
          "id": "ch6_p1_3_q3",
          "num": 3,
          "source": "Bẫy #3 – Halliday Ch. 30 Q3 & P5",
          "level": "M2",
          "passageId": null,
          "question": "Một thanh kim loại thẳng dài $L$ nằm trong mặt phẳng chứa một dây dẫn thẳng rất dài mang dòng điện không đổi $I$, sao cho thanh đặt **song song** với dây dẫn và cách dây một khoảng không đổi $a$. Cho thanh chuyển động tịnh tiến dọc theo phương song song với dây dẫn với vận tốc $\\vec{v}$ không đổi. Suất điện động cảm ứng giữa hai đầu thanh bằng bao nhiêu?",
          "figure": null,
          "options": [
            "$\\mathcal{E}_c = \\dfrac{\\mu_0 I L v}{2\\pi a}$.",
            "$\\mathcal{E}_c = \\dfrac{\\mu_0 I v}{2\\pi}\\ln\\dfrac{a+L}{a}$.",
            "$\\mathcal{E}_c = 0$ dù $B \\neq 0$ tại mọi điểm trên thanh.",
            "$\\mathcal{E}_c$ khác $0$ và tăng tuyến tính theo thời gian."
          ],
          "answer": 2,
          "explanation": "**Phá bẫy #3 (Thanh tịnh tiến song song dây thẳng):** Từ trường $\\vec{B}$ do dây thẳng dài gây ra vuông góc với mặt phẳng chứa dây và thanh. Khi thanh đặt song song với dây và tịnh tiến dọc theo phương dây, vectơ $\\vec{v}\\times\\vec{B}$ vuông góc với cả $\\vec{v}$ lẫn $\\vec{B}$ — tức là **vuông góc với chiều dài thanh** $\\mathrm{d}\\vec{\\ell}$! Do đó:\n$$\\mathcal{E}_{cd} = \\int (\\vec{v}\\times\\vec{B})\\cdot\\mathrm{d}\\vec{\\ell} = 0.$$"
        },
        {
          "id": "ch6_p1_3_q4",
          "num": 4,
          "source": "Bẫy #4 – Giancoli Q24 & Halliday Q8",
          "level": "M2",
          "passageId": null,
          "question": "Xét mạch $RL$ nối tiếp đóng vào nguồn một chiều lý tưởng suất điện động $\\mathcal{E}$. Nếu giữ nguyên $L$ và $R$ nhưng tăng suất điện động của nguồn lên gấp đôi ($\\mathcal{E}' = 2\\mathcal{E}$), thì:\n(1) Thời gian $t_{90\\%}$ để dòng điện đạt $90\\%$ giá trị ổn định mới $I'_0$ thay đổi thế nào?\n(2) Thời gian $t_1$ để dòng điện đạt tới cùng một giá trị tuyệt đối $I_1 = 0{,}5\\,I_0$ thay đổi thế nào?",
          "figure": null,
          "options": [
            "$t_{90\\%}$ không đổi; $t_1$ giảm xuống (đạt nhanh hơn).",
            "$t_{90\\%}$ giảm một nửa; $t_1$ giảm một nửa.",
            "$t_{90\\%}$ không đổi; $t_1$ cũng không đổi.",
            "$t_{90\\%}$ tăng gấp đôi; $t_1$ không đổi."
          ],
          "answer": 0,
          "explanation": "**Phá bẫy #4 (Hằng số thời gian mạch RL):**\n(1) Tỉ lệ phần trăm: $1 - e^{-t_{90\\%}/\\tau} = 0{,}90 \\Rightarrow t_{90\\%} = \\tau\\ln 10 = \\dfrac{L}{R}\\ln 10$, chỉ phụ thuộc $\\tau = L/R$, **hoàn toàn không phụ thuộc $\\mathcal{E}$**!\n(2) Giá trị dòng cụ thể $I_1 = 0{,}5\\,I_0$: lúc đầu $t_1 = \\tau\\ln 2$; khi $\\mathcal{E}' = 2\\mathcal{E}$ thì $I'_0 = 2I_0$, nên $I_1/I'_0 = 0{,}25 \\Rightarrow t'_1 = \\tau\\ln\\dfrac{1}{1-0{,}25} = \\tau\\ln(4/3) < \\tau\\ln 2$, tức là **đạt nhanh hơn** (do tốc độ tăng dòng ban đầu $\\mathcal{E}'/L$ lớn gấp đôi)."
        },
        {
          "id": "ch6_p1_3_q5",
          "num": 5,
          "source": "Bẫy #5 – Halliday Q7 & Q9",
          "level": "M3",
          "passageId": null,
          "question": "Một cuộn cảm thuần $L = 2{,}0\\text{ H}$ mắc song song với một điện trở lớn $R_p = 1000\\ \\Omega$, cả cụm được cấp dòng ổn định $I_L = 0{,}50\\text{ A}$ qua cuộn cảm từ nguồn $12\\text{ V}$. Nếu ngắt đột ngột công tắc nguồn chính thì ngay tại khoảnh khắc vừa ngắt công tắc, hiệu điện thế cực đại xuất hiện trên điện trở song song $R_p$ xấp xỉ bằng",
          "figure": null,
          "options": [
            "$0\\text{ V}$ vì đã ngắt nguồn.",
            "$12\\text{ V}$ bằng đúng suất điện động nguồn ban đầu.",
            "$250\\text{ V}$.",
            "$500\\text{ V}$ — lớn hơn rất nhiều so với nguồn $12\\text{ V}$ (hiện tượng quá áp tự cảm)."
          ],
          "answer": 3,
          "explanation": "**Phá bẫy #5 (Liên tục dòng $i_L$ khi ngắt khóa $K$):** Dòng điện qua cuộn cảm không thể giảm đột ngột về $0$: ngay tại thời điểm ngắt nguồn, $i_L(0^+) = I_L = 0{,}50\\text{ A}$ phải tự khép kín chạy qua nhánh song song $R_p$. Do đó điện áp tức thời trên $R_p$ (bằng $|\\mathcal{E}_{tc}|$) là:\n$$u_p(0^+) = i_L(0^+)\\cdot R_p = 0{,}50 \\cdot 1000 = 500\\text{ V} \\gg 12\\text{ V}!$$\nĐây chính là lý do ngắt mạch có cuộn cảm lớn thường gây hồ quang điện / đánh thủng linh kiện nếu không có điốt dập xung."
        },
        {
          "id": "ch6_p1_3_q6",
          "num": 6,
          "source": "Bẫy #6 – Giancoli Ch. 21 P91",
          "level": "M3",
          "passageId": null,
          "question": "Một sợi dây đồng dài mảnh được quấn sát khít thành một lớp trên lõi trụ không khí đường kính $d$, tạo thành ống dây thẳng dài có độ tự cảm $L$. Nếu tháo toàn bộ sợi dây đó ra và quấn sát khít thành một lớp trên lõi trụ mới có đường kính $3d$ thì độ tự cảm mới $L'$ của ống dây là",
          "figure": null,
          "options": [
            "$L' = 9L$.",
            "$L' = 3L$.",
            "$L' = L$.",
            "$L' = \\dfrac{1}{3}L$."
          ],
          "answer": 1,
          "explanation": "**Phá bẫy #6 (Giữ nguyên tổng chiều dài dây khi quấn lại solenoid):** Khi đường kính ống dây tăng $k = 3$ lần ($d' = 3d$):\n- Chu vi mỗi vòng tăng $3$ lần $\\Rightarrow$ với cùng tổng chiều dài sợi dây, số vòng giảm $3$ lần: $N' = N/3$.\n- Vì quấn sát khít cùng sợi dây (đường kính sợi $d_{\\text{dây}}$ không đổi), chiều dài ống $\\ell = N d_{\\text{dây}}$ cũng giảm $3$ lần: $\\ell' = \\ell/3$.\n- Diện tích tiết diện ống tăng $3^2 = 9$ lần: $S' = 9S$.\nSuy ra:\n$$L' = \\mu_0\\frac{(N')^2 S'}{\\ell'} = \\mu_0\\frac{(N/3)^2 (9S)}{\\ell/3} = 3\\mu_0\\frac{N^2 S}{\\ell} = 3L.$$"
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
        "title": "Từ thông biến thiên theo thời gian, quy tắc Lenz & điện lượng cảm ứng",
        "methods": [
          "**Bước 1 (Thiết lập hàm từ thông $\\Phi_B(t)$):** Chọn chiều pháp tuyến $\\vec{n}$ dương (thường cùng chiều với $\\vec{B}$ để dễ kiểm soát dấu). Nếu $\\vec{B}(r)$ không đều (ví dụ do dây thẳng dài $B(r) = \\dfrac{\\mu_0 i}{2\\pi r}$), chia mặt phẳng khung thành dải hẹp $b\\,\\mathrm{d}r$ và lấy tích phân $\\Phi_B = \\int_{r_1}^{r_2} B(r)\\,b\\,\\mathrm{d}r$.",
          "**Bước 2 (Suất điện động & Dòng cảm ứng):** Lấy đạo hàm $\\mathcal{E}_c(t) = -N\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$, suy ra $I_c(t) = \\dfrac{|\\mathcal{E}_c(t)|}{R_{\\text{tổng}}}$. Xác định chiều $I_c$ bằng quy tắc Lenz ($\\vec{B}_c$ chống $\\Delta\\vec{B}$, sau đó dùng quy tắc nắm tay phải).",
          "**Bước 3 (Điện lượng & Nhiệt lượng):** Điện lượng chuyển qua tiết diện dây $q = \\int |I_c|\\,\\mathrm{d}t = \\dfrac{N|\\Phi_2 - \\Phi_1|}{R_{\\text{tổng}}}$ (chỉ cần đúng dấu $\\Phi_1, \\Phi_2$; khi đảo chiều $\\vec{B}$ hay quay $180^\\circ$ thì $|\\Delta\\Phi| = 2BS$!). Nhiệt lượng tỏa ra khi $|\\mathcal{E}_c|$ không đổi: $Q = I_c^2 R\\Delta t = \\dfrac{\\mathcal{E}_c^2}{R}\\Delta t$."
        ],
        "questions": [
          {
            "id": "ch6_p2_d1_q1",
            "num": 1,
            "source": "Ví dụ 1 [Halliday Ch. 30 – P26]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một khung dây dẫn hình vuông cạnh $b = 20{,}0\\text{ cm}$, điện trở $R = 0{,}50\\ \\Omega$, đặt đồng phẳng cạnh một dây dẫn thẳng rất dài. Cạnh gần của khung song song và cách dây dẫn khoảng $a = 10{,}0\\text{ cm}$ (như hình vẽ). Dòng điện trong dây thẳng biến thiên theo biểu thức $i(t) = 4{,}0t^2 - 6{,}0t$ ($\\text{A}$, $t$ tính bằng $\\text{s}$; quy ước $i > 0$ có chiều hướng thẳng đứng lên trên). Tại thời điểm $t = 2{,}0\\text{ s}$, độ lớn suất điện động cảm ứng $|\\mathcal{E}_c|$, cường độ $I_c$ và chiều dòng điện cảm ứng trong khung lần lượt là",
            "figure": "assets/figs/ch6_custom_01.png",
            "options": [
              "$|\\mathcal{E}_c| \\approx 0{,}176\\ \\mu\\text{V}$; $I_c \\approx 0{,}352\\ \\mu\\text{A}$; ngược chiều kim đồng hồ.",
              "$|\\mathcal{E}_c| \\approx 0{,}439\\ \\mu\\text{V}$; $I_c \\approx 0{,}879\\ \\mu\\text{A}$; cùng chiều kim đồng hồ.",
              "$|\\mathcal{E}_c| \\approx 0{,}439\\ \\mu\\text{V}$; $I_c \\approx 0{,}879\\ \\mu\\text{A}$; ngược chiều kim đồng hồ.",
              "$|\\mathcal{E}_c| \\approx 0{,}879\\ \\mu\\text{V}$; $I_c \\approx 1{,}76\\ \\mu\\text{A}$; cùng chiều kim đồng hồ."
            ],
            "answer": 2,
            "explanation": "**a) Thiết lập biểu thức từ thông $\\Phi_B(t)$:**\nChọn chiều pháp tuyến dương $\\vec{n}$ hướng vào trong mặt phẳng hình vẽ ($\\otimes$, cùng chiều $\\vec{B}$ khi $i > 0$). Chia khung thành các dải song song dây dài $b$, bề rộng $\\mathrm{d}r$ ở khoảng cách $r$:\n$$\\Phi_B(t) = \\int_a^{a+b} \\frac{\\mu_0 i(t)}{2\\pi r}\\,b\\,\\mathrm{d}r = \\frac{\\mu_0 b}{2\\pi}\\ln\\left(\\frac{a+b}{a}\\right) i(t).$$\nThay $\\dfrac{\\mu_0}{2\\pi} = 2\\cdot 10^{-7}\\text{ H/m}$, $b = 0{,}20\\text{ m}$, $\\dfrac{a+b}{a} = \\dfrac{30}{10} = 3$:\n$$\\Phi_B(t) = 2\\cdot 10^{-7}\\cdot 0{,}20\\cdot \\ln 3 \\cdot (4{,}0t^2 - 6{,}0t) \\approx 4{,}394\\cdot 10^{-8}(4{,}0t^2 - 6{,}0t)\\text{ (Wb)}.$$\n**b) Tính tại $t = 2{,}0\\text{ s}$:**\nTa có $i(2) = 4{,}0(4) - 6{,}0(2) = +4{,}0\\text{ A} > 0$ và $\\dfrac{\\mathrm{d}i}{\\mathrm{d}t}(2) = 8{,}0(2) - 6{,}0 = +10{,}0\\text{ A/s} > 0$.\n$$|\\mathcal{E}_c| = \\left|\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}\\right| = 4{,}394\\cdot 10^{-8}\\cdot 10{,}0 \\approx 0{,}439\\ \\mu\\text{V},\\quad I_c = \\frac{|\\mathcal{E}_c|}{R} = \\frac{0{,}439\\ \\mu\\text{V}}{0{,}50\\ \\Omega} \\approx 0{,}879\\ \\mu\\text{A}.$$\n**Chiều dòng cảm ứng:** Tại $t = 2{,}0\\text{ s}$, dòng $i$ hướng lên và đang tăng nên $\\vec{B}$ (hướng vào $\\otimes$) đang tăng $\\Rightarrow \\vec{B}_c$ hướng ra ($\\odot$) $\\Rightarrow$ theo quy tắc nắm tay phải, dòng $I_c$ chạy **ngược chiều kim đồng hồ**."
          },
          {
            "id": "ch6_p2_d1_q2",
            "num": 2,
            "source": "Ví dụ 2 [Giancoli Ch. 21 – SL6 & Halliday P13]",
            "level": "M2",
            "passageId": null,
            "question": "Một cuộn dây dò từ trường (flip coil) gồm $N = 200$ vòng dây quấn sát, bán kính mỗi vòng $r = 5{,}0\\text{ cm}$, mắc nối tiếp với điện kế xung kích tạo thành mạch kín có điện trở toàn phần $R = 25{,}0\\ \\Omega$. Ban đầu mặt phẳng cuộn dây đặt vuông góc với từ trường đều $\\vec{B}$. Khi xoay nhanh cuộn dây góc $180^\\circ$ quanh một đường kính, đo được tổng điện lượng qua điện kế $q = 6{,}28\\text{ mC}$. Nếu giữ nguyên cuộn dây ở vị trí ban đầu và cho $B$ giảm đều về $0$ trong $\\Delta t = 20{,}0\\text{ ms}$ thì độ lớn $B$, suất điện động trung bình $|\\mathcal{E}_{c,\\text{tb}}|$ và nhiệt lượng $Q$ tỏa ra lần lượt là",
            "figure": null,
            "options": [
              "$B = 0{,}050\\text{ T}$; $|\\mathcal{E}_{c,\\text{tb}}| = 3{,}93\\text{ V}$; $Q = 12{,}3\\text{ mJ}$.",
              "$B = 0{,}100\\text{ T}$; $|\\mathcal{E}_{c,\\text{tb}}| = 7{,}85\\text{ V}$; $Q = 49{,}3\\text{ mJ}$.",
              "$B = 0{,}050\\text{ T}$; $|\\mathcal{E}_{c,\\text{tb}}| = 7{,}85\\text{ V}$; $Q = 24{,}6\\text{ mJ}$.",
              "$B = 0{,}025\\text{ T}$; $|\\mathcal{E}_{c,\\text{tb}}| = 1{,}96\\text{ V}$; $Q = 6{,}16\\text{ mJ}$."
            ],
            "answer": 0,
            "explanation": "**a) Tìm độ lớn cảm ứng từ $B$:**\nXoay $180^\\circ$ làm từ thông mỗi vòng đổi dấu từ $+BS$ sang $-BS$, nên $|\\Delta\\Phi| = 2BS = 2B\\pi r^2$.\n$$q = \\frac{N|\\Delta\\Phi|}{R} = \\frac{2NB\\pi r^2}{R} \\implies B = \\frac{qR}{2N\\pi r^2} = \\frac{6{,}28\\cdot 10^{-3} \\cdot 25{,}0}{2 \\cdot 200 \\cdot 3{,}14 \\cdot 0{,}050^2} = 0{,}0500\\text{ T} = 50{,}0\\text{ mT}.$$\n**b) Cho $B$ giảm đều về $0$ trong $\\Delta t = 20{,}0\\text{ ms}$:**\nLúc này độ biến thiên từ thông qua mỗi vòng là $BS = \\dfrac{qR}{2N}$, nên:\n$$|\\mathcal{E}_{c,\\text{tb}}| = \\frac{NBS}{\\Delta t} = \\frac{qR}{2\\Delta t} = \\frac{6{,}28\\cdot 10^{-3}\\cdot 25{,}0}{2\\cdot 0{,}020} = 3{,}925\\text{ V} \\approx 3{,}93\\text{ V}.$$\nVì $B$ giảm đều nên $|\\mathcal{E}_c|$ không đổi trong suốt $\\Delta t$, nhiệt lượng tỏa ra trên mạch là:\n$$Q = \\frac{\\mathcal{E}_c^2}{R}\\Delta t = \\frac{3{,}925^2}{25{,}0}\\cdot 0{,}020 \\approx 12{,}32\\cdot 10^{-3}\\text{ J} \\approx 12{,}3\\text{ mJ}.$$"
          },
          {
            "id": "ch6_p2_d1_q3",
            "num": 3,
            "source": "Luyện tập 1 [Halliday Ch. 30 – P24]",
            "level": "M3",
            "passageId": null,
            "question": "Một sợi dây đồng điện trở tổng cộng $R = 0{,}20\\ \\Omega$ được uốn thành vòng kín gồm ba cung một phần tư đường tròn giống nhau bán kính $r = 10{,}0\\text{ cm}$: cung $ab$ trong mặt phẳng $Oxy$, cung $bc$ trong mặt phẳng $Oyz$ và cung $ca$ trong mặt phẳng $Ozx$ (hệ trục $Oxyz$ thuận tay phải như hình bên). Đặt vòng dây trong từ trường đều $\\vec{B}$ hướng dọc chiều dương trục $Ox$ và tăng đều với tốc độ $\\dfrac{\\mathrm{d}B}{\\mathrm{d}t} = 0{,}80\\text{ T/s}$. Độ lớn suất điện động cảm ứng, cường độ dòng điện cảm ứng và chiều dòng điện trên đoạn cung $bc$ lần lượt là",
            "figure": "assets/figs/ch6_p04_f03.png",
            "options": [
              "$|\\mathcal{E}_c| = 25{,}1\\text{ mV}$; $I_c = 126\\text{ mA}$; chiều từ $b$ đến $c$.",
              "$|\\mathcal{E}_c| = 6{,}28\\text{ mV}$; $I_c = 31{,}4\\text{ mA}$; chiều từ $b$ đến $c$.",
              "$|\\mathcal{E}_c| = 18{,}8\\text{ mV}$; $I_c = 94{,}2\\text{ mA}$; chiều từ $c$ đến $b$.",
              "$|\\mathcal{E}_c| = 6{,}28\\text{ mV}$; $I_c = 31{,}4\\text{ mA}$; chiều từ $c$ đến $b$."
            ],
            "answer": 3,
            "explanation": "Mặt giới hạn bởi vòng dây $abca$ có thể tách thành $3$ mảnh $1/4$ hình tròn nằm trong ba mặt phẳng tọa độ $Oxy$, $Oyz$ và $Ozx$.\nVì $\\vec{B}$ hướng dọc $+Ox$, nên $\\vec{B}$ **song song** với mặt $Oxy$ và $Ozx$ (từ thông qua hai mảnh này bằng $0$), chỉ có mảnh $1/4$ hình tròn $Obc$ trong mặt $Oyz$ vuông góc với $\\vec{B}$ có diện tích $S_{yz} = \\dfrac{1}{4}\\pi r^2$.\n- Độ lớn suất điện động cảm ứng:\n$$|\\mathcal{E}_c| = S_{yz}\\frac{\\mathrm{d}B}{\\mathrm{d}t} = \\frac{3{,}14\\cdot 0{,}10^2}{4}\\cdot 0{,}80 = 6{,}28\\cdot 10^{-3}\\text{ V} = 6{,}28\\text{ mV}.$$\n- Cường độ dòng cảm ứng:\n$$I_c = \\frac{|\\mathcal{E}_c|}{R} = \\frac{6{,}28\\text{ mV}}{0{,}20\\ \\Omega} = 31{,}4\\text{ mA}.$$\n- **Chiều dòng trên cung $bc$:** $\\vec{B}$ hướng theo $+Ox$ đang tăng $\\Rightarrow \\vec{B}_c$ hướng theo $-Ox$. Trong hệ trục thuận tay phải $Oxyz$ ($\\hat{e}_y \\times \\hat{e}_z = +\\hat{e}_x$), để nắm tay phải có ngón cái chỉ dọc $-Ox$, dòng điện phải chạy từ $+Oz$ sang $+Oy$, tức là **từ $c$ đến $b$** trên cung $bc$."
          }
        ]
      },
      {
        "id": "p2_d2",
        "num": 2,
        "title": "Suất điện động chuyển động, động lực học thanh trượt & chuyển hóa cơ–điện",
        "methods": [
          "**Cách 1 (Công thức Lorentz trực tiếp):** Với đoạn dây thẳng chiều dài $\\vec{\\ell}$ chuyển động tịnh tiến vận tốc $\\vec{v}$ trong $\\vec{B}$: $\\mathcal{E}_{cd} = \\int_A^B (\\vec{v}\\times\\vec{B})\\cdot\\mathrm{d}\\vec{\\ell}$. Đầu nào có $\\vec{v}\\times\\vec{B}$ hướng tới sẽ tích điện dương (đóng vai cực $+$ khi hở mạch).",
          "**Cách 2 (Diện tích quét / định luật Faraday):** Khi đoạn dây nối khép kín thành vòng (trượt trên hai thanh ray hoặc mở rộng góc), tính $\\mathcal{E}_c = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$ theo tọa độ thanh $x(t)$.",
          "**Bài toán động lực học thanh trượt:** Thành lập phương trình Newton II cho thanh chịu trọng lực, phản lực và lực từ cản $\\vec{F}_t = I_c\\vec{\\ell}\\times\\vec{B}$. Khi đạt tốc độ giới hạn $v_t$ ($\\mathrm{d}v/\\mathrm{d}t = 0$), công suất cơ học của lực kéo/trọng lực chuyển hóa hoàn toàn thành công suất tỏa nhiệt $P_{\\text{cơ}} = P_R = I_c^2 R$."
        ],
        "questions": [
          {
            "id": "ch6_p2_d2_q1",
            "num": 1,
            "source": "Ví dụ 3 [Giancoli Ch. 21 – P82]",
            "level": "M3",
            "passageId": null,
            "question": "Hai thanh ray dẫn điện song song điện trở không đáng kể, đặt cách nhau $\\ell = 40{,}0\\text{ cm}$ trên một mặt phẳng nghiêng góc $\\alpha = 30^\\circ$ so với mặt phẳng ngang, đầu trên nối khép kín qua điện trở $R = 0{,}20\\ \\Omega$. Một thanh đồng khối lượng $m = 80{,}0\\text{ g}$ (điện trở không đáng kể) đặt vuông góc trên hai ray và trượt không ma sát từ trạng thái nghỉ đi xuống trong từ trường đều $\\vec{B}$ hướng thẳng đứng lên trên, $B = 0{,}50\\text{ T}$ (như hình bên). Chiều dòng điện qua thanh, vận tốc giới hạn $v_t$, cường độ $I_t$ và công suất tỏa nhiệt $P_R$ khi thanh trượt đều lần lượt là",
            "figure": "assets/figs/ch6_p05_f04.png",
            "options": [
              "Hướng vào ($\\otimes$); $v_t \\approx 1{,}96\\text{ m/s}$; $I_t \\approx 1{,}96\\text{ A}$; $P_R \\approx 0{,}77\\text{ W}$.",
              "Hướng ra ($\\odot$); $v_t \\approx 2{,}62\\text{ m/s}$; $I_t \\approx 2{,}27\\text{ A}$; $P_R \\approx 1{,}03\\text{ W}$.",
              "Hướng ra ($\\odot$); $v_t \\approx 1{,}96\\text{ m/s}$; $I_t \\approx 1{,}96\\text{ A}$; $P_R \\approx 0{,}77\\text{ W}$.",
              "Hướng ra ($\\odot$); $v_t \\approx 3{,}92\\text{ m/s}$; $I_t \\approx 3{,}40\\text{ A}$; $P_R \\approx 2{,}31\\text{ W}$."
            ],
            "answer": 1,
            "explanation": "**a) Chiều dòng cảm ứng & lực từ:**\nThành phần cảm ứng từ vuông góc với mặt phẳng nghiêng là $B_\\perp = B\\cos\\alpha$. Khi thanh trượt xuống, diện tích khung dây tăng nên từ thông hướng lên qua khung tăng $\\Rightarrow \\vec{B}_c$ hướng xuống $\\Rightarrow$ trên thanh dẫn (mặt cắt ngang như hình), dòng cảm ứng hướng **ra ngoài mặt phẳng hình vẽ ($\\odot$)** (kiểm tra bằng $\\vec{v}\\times\\vec{B}$ cũng hướng ra $\\odot$).\nLực từ $\\vec{F}_t = I_c\\vec{\\ell}\\times\\vec{B}$ có phương **nằm ngang hướng sang trái**.\n**b) Vận tốc giới hạn $v_t$, cường độ $I_t$ và công suất $P_R$:**\nSuất điện động cảm ứng: $\\mathcal{E}_c = B\\ell v\\cos\\alpha \\Rightarrow I = \\dfrac{B\\ell v\\cos\\alpha}{R}$.\nKhi thanh đạt vận tốc giới hạn $v_t$, hợp lực dọc theo mặt phẳng nghiêng bằng $0$:\n$$mg\\sin\\alpha = F_t\\cos\\alpha = (I_t\\ell B)\\cos\\alpha = \\frac{B^2\\ell^2\\cos^2\\alpha}{R}v_t.$$\nSuy ra:\n$$v_t = \\frac{mgR\\sin\\alpha}{B^2\\ell^2\\cos^2\\alpha} = \\frac{0{,}080\\cdot 9{,}81\\cdot 0{,}20\\cdot \\sin 30^\\circ}{0{,}50^2\\cdot 0{,}40^2\\cdot \\cos^2 30^\\circ} = \\frac{0{,}07848}{0{,}030} = 2{,}616\\text{ m/s} \\approx 2{,}62\\text{ m/s}.$$\n$$I_t = \\frac{mg\\tan\\alpha}{B\\ell} = \\frac{0{,}080\\cdot 9{,}81\\cdot \\tan 30^\\circ}{0{,}50\\cdot 0{,}40} \\approx 2{,}27\\text{ A},\\quad P_R = I_t^2 R = mgv_t\\sin\\alpha \\approx 1{,}03\\text{ W}.$$"
          },
          {
            "id": "ch6_p2_d2_q2",
            "num": 2,
            "source": "Ví dụ 4 [Halliday Ch. 30 – P18 mở rộng]",
            "level": "M3",
            "passageId": null,
            "question": "Hai thanh dây dẫn thẳng đồng chất tạo với nhau góc vuông tại đỉnh $O$. Một thanh dẫn cùng chất và cùng mật độ điện trở dài $\\lambda = 0{,}25\\ \\Omega/\\text{m}$ bắt đầu trượt từ đỉnh $O$ tại $t = 0$ vuông góc với đường phân giác của góc vuông với vận tốc không đổi $v = 2{,}50\\text{ m/s}$ trong từ trường đều $B = 0{,}40\\text{ T}$ hướng ra ngoài ($\\odot$, như hình vẽ). Giá trị từ thông $\\Phi_B$ và suất điện động $|\\mathcal{E}_c|$ tại $t = 2{,}0\\text{ s}$, cùng cường độ $I_c$ và chiều dòng cảm ứng trong tam giác kín lần lượt là",
            "figure": "assets/figs/ch6_p05_f05.png",
            "options": [
              "$\\Phi_B = 10{,}0\\text{ Wb}$; $|\\mathcal{E}_c| = 10{,}0\\text{ V}$; $I_c \\approx 1{,}66\\text{ A}$ (không đổi, cùng chiều kim đồng hồ).",
              "$\\Phi_B = 5{,}0\\text{ Wb}$; $|\\mathcal{E}_c| = 5{,}0\\text{ V}$; $I_c \\approx 1{,}66\\text{ A}$ (không đổi, ngược chiều kim đồng hồ).",
              "$\\Phi_B = 10{,}0\\text{ Wb}$; $|\\mathcal{E}_c| = 10{,}0\\text{ V}$; $I_c \\approx 2{,}00\\text{ A}$ (tăng dần theo $t$, cùng chiều kim đồng hồ).",
              "$\\Phi_B = 10{,}0\\text{ Wb}$; $|\\mathcal{E}_c| = 5{,}0\\text{ V}$; $I_c \\approx 0{,}83\\text{ A}$ (không đổi, cùng chiều kim đồng hồ)."
            ],
            "answer": 0,
            "explanation": "**a) Từ thông và suất điện động theo thời gian $t$:**\nTại thời điểm $t$, khoảng cách từ đỉnh $O$ đến thanh là $x = vt$. Vì tam giác tạo thành vuông cân tại $O$ có đường cao $x$, chiều dài đoạn thanh giữa hai ray là $2x = 2vt$ và mỗi cạnh góc vuông dài $x\\sqrt{2}$.\nDiện tích tam giác: $S(t) = \\dfrac{1}{2}(2x)x = x^2 = v^2 t^2$.\n$$\\Phi_B(t) = Bv^2 t^2 = 0{,}40\\cdot 2{,}50^2 t^2 = 2{,}50t^2\\text{ (Wb)} \\implies \\Phi_B(2{,}0\\text{ s}) = 10{,}0\\text{ Wb}.$$\n$$|\\mathcal{E}_c(t)| = \\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} = 2Bv^2 t = 5{,}00t\\text{ (V)} \\implies |\\mathcal{E}_c(2{,}0\\text{ s})| = 10{,}0\\text{ V}.$$\n**b) Chứng minh $I_c$ không đổi và xác định chiều:**\nChu vi tam giác kín: $P(t) = 2x + 2x\\sqrt{2} = 2(1+\\sqrt{2})vt \\Rightarrow R(t) = \\lambda P(t) = 2\\lambda(1+\\sqrt{2})vt$.\n$$I_c = \\frac{|\\mathcal{E}_c(t)|}{R(t)} = \\frac{2Bv^2 t}{2\\lambda(1+\\sqrt{2})vt} = \\frac{Bv}{\\lambda(1+\\sqrt{2})} = \\frac{0{,}40\\cdot 2{,}50}{0{,}25(1+\\sqrt{2})} \\approx 1{,}66\\text{ A} = \\text{const}.$$\nVì từ thông hướng ra ($\\odot$) đang tăng nên $\\vec{B}_c$ hướng vào ($\\otimes$) $\\Rightarrow I_c$ chạy **cùng chiều kim đồng hồ**."
          },
          {
            "id": "ch6_p2_d2_q3",
            "num": 3,
            "source": "Luyện tập 2 [Halliday Ch. 30 – P33]",
            "level": "M3",
            "passageId": null,
            "question": "Một thanh kim loại dài $L = 18{,}0\\text{ cm}$, điện trở $R = 0{,}20\\ \\Omega$, trượt với vận tốc không đổi $v = 4{,}0\\text{ m/s}$ trên hai thanh ray thẳng dài song song (điện trở ray không đáng kể, nối kín ở một đầu) đặt song song với một dây dẫn thẳng rất dài mang dòng điện không đổi $I_0 = 100\\text{ A}$. Ray gần và ray xa lần lượt cách dây thẳng một khoảng $a = 2{,}0\\text{ cm}$ và $a + L = 20{,}0\\text{ cm}$. Độ lớn suất điện động cảm ứng $|\\mathcal{E}_c|$, cường độ $I_c$, công suất tỏa nhiệt $P$ và độ lớn ngoại lực tối thiểu $F_{\\min}$ giữ $v$ không đổi lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$|\\mathcal{E}_c| \\approx 368\\ \\mu\\text{V}$; $I_c \\approx 1{,}84\\text{ mA}$; $P \\approx 0{,}678\\ \\mu\\text{W}$; $F_{\\min} \\approx 0{,}170\\ \\mu\\text{N}$.",
              "$|\\mathcal{E}_c| \\approx 80{,}0\\ \\mu\\text{V}$; $I_c \\approx 0{,}400\\text{ mA}$; $P \\approx 0{,}0320\\ \\mu\\text{W}$; $F_{\\min} \\approx 0{,}0080\\ \\mu\\text{N}$.",
              "$|\\mathcal{E}_c| \\approx 184\\ \\mu\\text{V}$; $I_c \\approx 0{,}921\\text{ mA}$; $P \\approx 0{,}170\\ \\mu\\text{W}$; $F_{\\min} \\approx 0{,}0424\\ \\mu\\text{N}$.",
              "$|\\mathcal{E}_c| \\approx 184\\ \\mu\\text{V}$; $I_c \\approx 0{,}921\\text{ mA}$; $P \\approx 0{,}170\\ \\mu\\text{W}$; $F_{\\min} \\approx 0{,}678\\ \\mu\\text{N}$."
            ],
            "answer": 2,
            "explanation": "**a) Suất điện động và dòng cảm ứng:**\nDo $B(r) = \\dfrac{\\mu_0 I_0}{2\\pi r}$ biến thiên dọc theo chiều dài thanh, lấy tích phân Lorentz dọc từ $r = a$ đến $r = a + L$:\n$$|\\mathcal{E}_c| = \\int_a^{a+L} v\\,B(r)\\,\\mathrm{d}r = \\frac{\\mu_0 I_0 v}{2\\pi}\\ln\\left(\\frac{a+L}{a}\\right) = 2\\cdot 10^{-7}\\cdot 100\\cdot 4{,}0\\cdot \\ln\\left(\\frac{20{,}0}{2{,}0}\\right) = 8{,}0\\cdot 10^{-5}\\ln 10 \\approx 184{,}2\\ \\mu\\text{V}.$$\n$$I_c = \\frac{|\\mathcal{E}_c|}{R} = \\frac{184{,}2\\cdot 10^{-6}}{0{,}20} \\approx 0{,}921\\text{ mA}.$$\n**b) Công suất tỏa nhiệt và ngoại lực tối thiểu:**\n$$P = I_c^2 R = (0{,}921\\cdot 10^{-3})^2\\cdot 0{,}20 \\approx 0{,}170\\ \\mu\\text{W}.$$\nVì thanh trượt đều ($v = \\text{const}$), công suất ngoại lực bằng công suất tỏa nhiệt $F_{\\min} v = P$:\n$$F_{\\min} = \\frac{P}{v} = \\frac{0{,}170\\cdot 10^{-6}}{4{,}0} \\approx 0{,}0424\\ \\mu\\text{N} = 4{,}24\\cdot 10^{-8}\\text{ N}.$$"
          }
        ]
      },
      {
        "id": "p2_d3",
        "num": 3,
        "title": "Điện trường xoáy cảm ứng $\\vec{E}_x$ & Phương trình Maxwell–Faraday",
        "methods": [
          "**Dạng tổng quát:** Chọn chiều dương đường cong kín $(C)$ (quy ước ngược chiều kim đồng hồ $\\Rightarrow$ pháp tuyến $\\vec{n}$ dương hướng ra $\\odot$), sau đó tính đại số $\\displaystyle\\oint_{(C)}\\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$ theo tổng tất cả các miền từ trường biến thiên lọt vào bên trong $(C)$.",
          "**Miền trụ tròn đối xứng bán kính $R$:** Trên đường tròn bán kính $r$ đồng trục, $\\vec{E}_x$ có độ lớn đều và tiếp tuyến đường tròn: $E_x(r)\\cdot 2\\pi r = \\left|\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}\\right| \\implies E_x(r) = \\dfrac{r}{2}\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right|$ ($r \\le R$) và $E_x(r) = \\dfrac{R^2}{2r}\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right|$ ($r > R$).",
          "**Đặt thanh hở mạch trong vùng có $\\vec{E}_x$:** Khép kín tam giác $OAB$ qua hai bán kính $OA, BO$ (nơi $\\vec{E}_x \\perp \\mathrm{d}\\vec{\\ell}$ nên tích phân bằng $0$), suy ra ngay $\\left|\\int_A^B \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell}\\right| = S_{\\triangle OAB}\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right|$."
        ],
        "questions": [
          {
            "id": "ch6_p2_d3_q1",
            "num": 1,
            "source": "Ví dụ 5 [Halliday Ch. 30 – P36]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Hai vùng không gian hình trụ tròn tách biệt có bán kính mặt cắt lần lượt là $r_1 = 10{,}0\\text{ cm}$ (vùng $R_1$) và $r_2 = 15{,}0\\text{ cm}$ (vùng $R_2$). Trong $R_1$, từ trường đều $\\vec{B}_1$ hướng vào trong ($\\otimes$); trong $R_2$, từ trường đều $\\vec{B}_2$ hướng ra ngoài ($\\odot$). Biết độ lớn cả hai từ trường đều đang **giảm** với cùng tốc độ $12{,}0\\text{ mT/s}$. Lưu số $\\displaystyle\\oint_{(C)}\\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell}$ lấy theo chiều **ngược chiều kim đồng hồ** dọc theo ba đường cong kín $(C_1)$, $(C_2)$ và $(C_3)$ như hình vẽ lần lượt bằng",
            "figure": "assets/figs/ch6_p06_f06.png",
            "options": [
              "$+377\\ \\mu\\text{V}$; $-848\\ \\mu\\text{V}$; $-471\\ \\mu\\text{V}$.",
              "$-377\\ \\mu\\text{V}$; $+848\\ \\mu\\text{V}$; $+471\\ \\mu\\text{V}$.",
              "$+377\\ \\mu\\text{V}$; $+848\\ \\mu\\text{V}$; $+1225\\ \\mu\\text{V}$.",
              "$-377\\ \\mu\\text{V}$; $-848\\ \\mu\\text{V}$; $-1225\\ \\mu\\text{V}$."
            ],
            "answer": 1,
            "explanation": "Lấy tích phân theo chiều **ngược chiều kim đồng hồ** $\\Rightarrow$ vectơ pháp tuyến dương $\\vec{n}$ hướng **ra ngoài mặt giấy ($\\odot$)**.\n- **Trên $(C_1)$** (chỉ bao $R_1$, $\\vec{B}_1$ hướng vào $\\otimes$ ngược $\\vec{n}$): $\\Phi_1 = -B_1\\pi r_1^2$. Vì $B_1$ đang giảm ($\\dfrac{\\mathrm{d}B_1}{\\mathrm{d}t} = -0{,}012\\text{ T/s}$):\n$$\\oint_{(C_1)}\\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\frac{\\mathrm{d}\\Phi_1}{\\mathrm{d}t} = +\\pi r_1^2\\frac{\\mathrm{d}B_1}{\\mathrm{d}t} = 3{,}14\\cdot 0{,}10^2\\cdot (-0{,}012) = -376{,}8\\ \\mu\\text{V} \\approx -377\\ \\mu\\text{V}.$$\n- **Trên $(C_2)$** (chỉ bao $R_2$, $\\vec{B}_2$ hướng ra $\\odot$ cùng $\\vec{n}$): $\\Phi_2 = +B_2\\pi r_2^2$. Vì $B_2$ đang giảm ($\\dfrac{\\mathrm{d}B_2}{\\mathrm{d}t} = -0{,}012\\text{ T/s}$):\n$$\\oint_{(C_2)}\\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\frac{\\mathrm{d}\\Phi_2}{\\mathrm{d}t} = -\\pi r_2^2\\frac{\\mathrm{d}B_2}{\\mathrm{d}t} = -3{,}14\\cdot 0{,}15^2\\cdot (-0{,}012) = +847{,}8\\ \\mu\\text{V} \\approx +848\\ \\mu\\text{V}.$$\n- **Trên $(C_3)$** (bao cả $R_1$ và $R_2$): lưu số bằng tổng đại số:\n$$\\oint_{(C_3)}\\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -376{,}8 + 847{,}8 = +471{,}0\\ \\mu\\text{V} \\approx +471\\ \\mu\\text{V}.$$"
          },
          {
            "id": "ch6_p2_d3_q2",
            "num": 2,
            "source": "Luyện tập 3 [Halliday Ch. 30 – P37]",
            "level": "M2",
            "passageId": null,
            "question": "Một ống dây trụ thẳng dài có bán kính mặt cắt $R = 6{,}0\\text{ cm}$. Cảm ứng từ $\\vec{B}$ dọc trục bên trong ống dây coi như đều và đang thay đổi đều theo thời gian với tốc độ $\\left|\\dfrac{\\mathrm{d}B}{\\mathrm{d}t}\\right| = 0{,}50\\text{ T/s}$. Cường độ điện trường xoáy $E_M$ tại điểm $M$ trong ống cách trục $r_1 = 4{,}0\\text{ cm}$, cường độ $E_N$ tại điểm $N$ ngoài ống cách trục $r_2 = 12{,}0\\text{ cm}$ và độ lớn gia tốc tức thời ban đầu $a_e$ của một electron tự do ($m_e = 9{,}11\\cdot 10^{-31}\\text{ kg}$) đặt tại $M$ lần lượt bằng",
            "figure": null,
            "options": [
              "$E_M = 10{,}0\\text{ mV/m}$; $E_N = 0\\text{ mV/m}$; $a_e \\approx 1{,}76\\cdot 10^9\\text{ m/s}^2$.",
              "$E_M = 10{,}0\\text{ mV/m}$; $E_N = 30{,}0\\text{ mV/m}$; $a_e \\approx 1{,}76\\cdot 10^9\\text{ m/s}^2$.",
              "$E_M = 15{,}0\\text{ mV/m}$; $E_N = 7{,}50\\text{ mV/m}$; $a_e \\approx 2{,}63\\cdot 10^9\\text{ m/s}^2$.",
              "$E_M = 10{,}0\\text{ mV/m}$; $E_N = 7{,}50\\text{ mV/m}$; $a_e \\approx 1{,}76\\cdot 10^9\\text{ m/s}^2$."
            ],
            "answer": 3,
            "explanation": "**a) Tính $E_M$ và $E_N$:**\n- Điểm $M$ ở **bên trong** ống ($r_1 = 4{,}0\\text{ cm} < R = 6{,}0\\text{ cm}$):\n$$E_M = \\frac{r_1}{2}\\left|\\frac{\\mathrm{d}B}{\\mathrm{d}t}\\right| = \\frac{0{,}040}{2}\\cdot 0{,}50 = 0{,}010\\text{ V/m} = 10{,}0\\text{ mV/m}.$$\n- Điểm $N$ ở **bên ngoài** ống ($r_2 = 12{,}0\\text{ cm} > R = 6{,}0\\text{ cm}$):\n$$E_N = \\frac{R^2}{2r_2}\\left|\\frac{\\mathrm{d}B}{\\mathrm{d}t}\\right| = \\frac{0{,}060^2}{2\\cdot 0{,}120}\\cdot 0{,}50 = 0{,}0075\\text{ V/m} = 7{,}50\\text{ mV/m}.$$\n**b) Gia tốc tức thời ban đầu của electron tại $M$:**\n$$a_e = \\frac{e E_M}{m_e} = \\frac{1{,}60\\cdot 10^{-19}\\cdot 0{,}010}{9{,}11\\cdot 10^{-31}} \\approx 1{,}76\\cdot 10^9\\text{ m/s}^2.$$"
          }
        ]
      },
      {
        "id": "p2_d4",
        "num": 4,
        "title": "Hiện tượng Tự cảm $L$, Hỗ cảm $M$ & Ghép cuộn cảm",
        "methods": [
          "**Độ tự cảm $L$:** Tính theo định nghĩa $L = \\dfrac{N\\Phi_B}{I}$ hoặc công thức chuẩn cho ống dây dài lõi $\\mu$: $L = \\mu\\mu_0 n^2 V = \\mu\\mu_0\\dfrac{N^2 S}{\\ell}$.",
          "**Hệ số hỗ cảm $M$ giữa hai mạch ghép từ:** Khi dòng $I_1$ tạo từ thông qua mỗi vòng mạch $2$ là $\\Phi_{21}$ thì $M = \\dfrac{N_2\\Phi_{21}}{I_1}$. Đặc biệt với cuộn thứ cấp $N_2$ quấn sát quanh lõi solenoid $1$ (dài $\\ell_1$, tiết diện $S_1$, số vòng $N_1$) thì toàn bộ từ thông của ống $1$ đi qua ống $2$: $M = \\mu\\mu_0\\dfrac{N_1 N_2 S_1}{\\ell_1}$ và $\\mathcal{E}_{21} = -M\\dfrac{\\mathrm{d}I_1}{\\mathrm{d}t}$.",
          "**Ghép nhiều cuộn cảm không có hỗ cảm ($M = 0$):** Mắc nối tiếp $L_{\\text{tđ}} = \\sum L_i$; mắc song song $\\dfrac{1}{L_{\\text{tđ}}} = \\sum \\dfrac{1}{L_i}$ (giống quy tắc ghép điện trở)."
        ],
        "questions": [
          {
            "id": "ch6_p2_d4_q1",
            "num": 1,
            "source": "Ví dụ 6 [Giancoli Ch. 21 – P46 & Halliday P72]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một ống dây trụ thẳng dài (cuộn 1) lõi không khí chiều dài $\\ell_1 = 50{,}0\\text{ cm}$, tiết diện $S_1 = 10{,}0\\text{ cm}^2$, gồm $N_1 = 1\\,000$ vòng dây quấn đều. Ở chính giữa ống dây quấn sát bên ngoài một cuộn dây thứ cấp ngắn (cuộn 2) gồm $N_2 = 200$ vòng (như hình bên). Bỏ qua hiệu ứng mép. Cho dòng xoay chiều $i_1(t) = 6{,}0\\sin(100\\pi t)\\text{ A}$ chạy qua ống 1. Độ tự cảm $L_1$, hệ số hỗ cảm $M$ và biên độ suất điện động cực đại $\\mathcal{E}_{1,\\max}$, $\\mathcal{E}_{2,\\max}$ trong hai cuộn lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch6_p06_f07.png",
            "options": [
              "$L_1 \\approx 1{,}26\\text{ mH}$; $M \\approx 0{,}502\\text{ mH}$; $\\mathcal{E}_{1,\\max} \\approx 2{,}37\\text{ V}$; $\\mathcal{E}_{2,\\max} \\approx 0{,}947\\text{ V}$.",
              "$L_1 \\approx 5{,}02\\text{ mH}$; $M \\approx 1{,}00\\text{ mH}$; $\\mathcal{E}_{1,\\max} \\approx 9{,}47\\text{ V}$; $\\mathcal{E}_{2,\\max} \\approx 1{,}89\\text{ V}$.",
              "$L_1 \\approx 2{,}51\\text{ mH}$; $M \\approx 0{,}100\\text{ mH}$; $\\mathcal{E}_{1,\\max} \\approx 4{,}73\\text{ V}$; $\\mathcal{E}_{2,\\max} \\approx 0{,}189\\text{ V}$.",
              "$L_1 \\approx 2{,}51\\text{ mH}$; $M \\approx 0{,}502\\text{ mH}$; $\\mathcal{E}_{1,\\max} \\approx 4{,}73\\text{ V}$; $\\mathcal{E}_{2,\\max} \\approx 0{,}947\\text{ V}$."
            ],
            "answer": 3,
            "explanation": "**a) Tính $L_1$ và $M$:**\n$$L_1 = \\mu_0\\frac{N_1^2 S_1}{\\ell_1} = 4\\cdot 3{,}14\\cdot 10^{-7}\\cdot \\frac{1000^2\\cdot 10{,}0\\cdot 10^{-4}}{0{,}500} = 2{,}512\\cdot 10^{-3}\\text{ H} \\approx 2{,}51\\text{ mH}.$$\nVì toàn bộ từ thông của ống 1 đi qua mỗi vòng của cuộn 2:\n$$M = \\mu_0\\frac{N_1 N_2 S_1}{\\ell_1} = \\frac{N_2}{N_1}L_1 = \\frac{200}{1000}\\cdot 2{,}512\\text{ mH} = 0{,}5024\\text{ mH} \\approx 0{,}502\\text{ mH}.$$\n**b) Biên độ suất điện động cực đại khi $i_1(t) = 6{,}0\\sin(100\\pi t)\\text{ A}$:**\nTa có $\\left|\\dfrac{\\mathrm{d}i_1}{\\mathrm{d}t}\\right|_{\\max} = I_0\\omega = 6{,}0\\cdot 100\\cdot 3{,}14 = 1884\\text{ A/s}$.\n$$\\mathcal{E}_{1,\\max} = L_1 I_0\\omega = 2{,}512\\cdot 10^{-3}\\cdot 1884 \\approx 4{,}73\\text{ V},\\quad \\mathcal{E}_{2,\\max} = M I_0\\omega = 0{,}5024\\cdot 10^{-3}\\cdot 1884 \\approx 0{,}947\\text{ V}.$$"
          },
          {
            "id": "ch6_p2_d4_q2",
            "num": 2,
            "source": "Luyện tập 4a [Halliday Ch. 30 – P49]",
            "level": "M2",
            "passageId": null,
            "question": "Cho bốn cuộn cảm đặt xa nhau (không có hỗ cảm) ghép theo sơ đồ: cuộn $L_1 = 30{,}0\\text{ mH}$ mắc nối tiếp với cụm hai nhánh song song gồm một nhánh chỉ có $L_2 = 60{,}0\\text{ mH}$ và nhánh còn lại gồm $L_3 = 20{,}0\\text{ mH}$ mắc nối tiếp với $L_4 = 40{,}0\\text{ mH}$. Độ tự cảm tương đương $L_{\\text{tđ}}$ của đoạn mạch bằng",
            "figure": null,
            "options": [
              "$150\\text{ mH}$.",
              "$60{,}0\\text{ mH}$.",
              "$45{,}0\\text{ mH}$.",
              "$30{,}0\\text{ mH}$."
            ],
            "answer": 1,
            "explanation": "Vì các cuộn cảm đặt xa nhau ($M = 0$), áp dụng quy tắc ghép tương tự điện trở:\n- Nhánh nối tiếp $L_3, L_4$: $L_{34} = L_3 + L_4 = 20{,}0 + 40{,}0 = 60{,}0\\text{ mH}$.\n- Cụm song song $L_2 \\parallel L_{34}$: $L_{234} = \\dfrac{L_2 L_{34}}{L_2 + L_{34}} = \\dfrac{60{,}0\\cdot 60{,}0}{60{,}0 + 60{,}0} = 30{,}0\\text{ mH}$.\n- Nối tiếp với $L_1$: $L_{\\text{tđ}} = L_1 + L_{234} = 30{,}0 + 30{,}0 = 60{,}0\\text{ mH}$."
          },
          {
            "id": "ch6_p2_d4_q3",
            "num": 3,
            "source": "Luyện tập 4b [Giancoli Ch. 21 – P43]",
            "level": "M2",
            "passageId": null,
            "question": "Một ống dây thẳng dài $\\ell = 30{,}0\\text{ cm}$, đường kính $d = 4{,}0\\text{ cm}$, gồm $N = 1\\,200$ vòng dây lõi không khí. Độ tự cảm $L$ của ống dây và số vòng dây $N'$ cần quấn lại (với cùng $\\ell, d$) để độ tự cảm vẫn giữ nguyên giá trị $L$ khi luồn lõi sắt từ có độ từ thẩm $\\mu = 900$ lần lượt bằng",
            "figure": null,
            "options": [
              "$L \\approx 30{,}3\\text{ mH}$; $N' = 40$ vòng.",
              "$L \\approx 7{,}57\\text{ mH}$; $N' = 400$ vòng.",
              "$L \\approx 7{,}57\\text{ mH}$; $N' = 40$ vòng.",
              "$L \\approx 15{,}1\\text{ mH}$; $N' = 30$ vòng."
            ],
            "answer": 2,
            "explanation": "- Bán kính ống $r = d/2 = 2{,}0\\text{ cm} = 0{,}020\\text{ m}$, diện tích tiết diện $S = \\pi r^2 = 3{,}14\\cdot 4{,}0\\cdot 10^{-4} = 1{,}256\\cdot 10^{-3}\\text{ m}^2$.\n- Độ tự cảm lõi không khí:\n$$L = \\mu_0\\frac{N^2 S}{\\ell} = 4\\cdot 3{,}14\\cdot 10^{-7}\\cdot \\frac{1200^2 \\cdot 1{,}256\\cdot 10^{-3}}{0{,}300} \\approx 7{,}57\\cdot 10^{-3}\\text{ H} = 7{,}57\\text{ mH}.$$\n- Khi luồn lõi sắt từ $\\mu = 900$, để $L' = L$ với cùng $\\ell, S$:\n$$\\mu (N')^2 = N^2 \\implies N' = \\frac{N}{\\sqrt{\\mu}} = \\frac{1200}{\\sqrt{900}} = \\frac{1200}{30} = 40\\text{ vòng}.$$"
          }
        ]
      },
      {
        "id": "p2_d5",
        "num": 5,
        "title": "Mạch $RL$ quá độ đóng/ngắt khóa $K$ & mạch nhiều nhánh chứa cuộn cảm",
        "methods": [
          "**Nguyên tắc vàng tại thời điểm chuyển mạch:** Dòng điện $i_L$ qua cuộn cảm có độ tự cảm $L$ luôn liên tục ($i_L(0^+) = i_L(0^-)$). Vì $u_L = L\\dfrac{\\mathrm{d}i_L}{\\mathrm{d}t}$ không thể vô hạn nên dòng qua $L$ không thể nhảy bậc.",
          "**Khi mới đóng khóa $K$ ($t = 0^+$, ban đầu $i_L(0^-) = 0$):** Coi nhánh chứa $L$ như bị ngắt hở ($i_L = 0$); giải mạng điện trở còn lại để tìm điện áp $u_L(0^+)$, từ đó suy ra ngay tốc độ tăng dòng ban đầu $\\left(\\dfrac{\\mathrm{d}i_L}{\\mathrm{d}t}\\right)_{0^+} = \\dfrac{u_L(0^+)}{L}$.",
          "**Khi mạch đã ổn định ($t \\to \\infty$, $\\mathrm{d}i_L/\\mathrm{d}t = 0$):** Cuộn cảm thuần có $u_L = 0$ (coi như dây nối tắt lý tưởng).",
          "**Ngay sau khi ngắt khóa $K$:** Nguồn tách khỏi mạch chính ($i_{\\text{nguồn}} = 0$), dòng $i_L$ vẫn giữ giá trị $i_L(\\infty)$ và chạy khép kín thành vòng qua các điện trở song song với nó. Áp dụng định luật Kirchhoff vòng kín để tìm ngay $u_L = -i_L R_{\\text{vòng}}$ và $\\mathrm{d}i_L/\\mathrm{d}t$."
        ],
        "questions": [
          {
            "id": "ch6_p2_d5_q1",
            "num": 1,
            "source": "Ví dụ 7a–b [Halliday Ch. 30 – P54 & P79]",
            "level": "M3",
            "passageId": null,
            "question": "Cho mạch điện như hình vẽ với nguồn lý tưởng $\\mathcal{E} = 60{,}0\\text{ V}$, $R_1 = 10{,}0\\ \\Omega$, $R_2 = 20{,}0\\ \\Omega$, $R_3 = 20{,}0\\ \\Omega$ và cuộn cảm thuần $L = 2{,}00\\text{ H}$. Tại thời điểm $t = 0^+$ ngay sau khi đóng khóa $K$, giá trị $(i_1, i_L, \\mathrm{d}i_L/\\mathrm{d}t)$; và sau khi đóng khóa $K$ rất lâu (trạng thái ổn định), giá trị $(i_1, i_L)$ lần lượt bằng",
            "figure": "assets/figs/ch6_custom_02.png",
            "options": [
              "Lúc $t = 0^+$: $2{,}00\\text{ A}$; $0\\text{ A}$; $+20{,}0\\text{ A/s}$. Khi ổn định: $3{,}00\\text{ A}$; $1{,}50\\text{ A}$.",
              "Lúc $t = 0^+$: $3{,}00\\text{ A}$; $1{,}50\\text{ A}$; $+30{,}0\\text{ A/s}$. Khi ổn định: $2{,}00\\text{ A}$; $0\\text{ A}$.",
              "Lúc $t = 0^+$: $2{,}00\\text{ A}$; $0\\text{ A}$; $+30{,}0\\text{ A/s}$. Khi ổn định: $3{,}00\\text{ A}$; $1{,}50\\text{ A}$.",
              "Lúc $t = 0^+$: $0\\text{ A}$; $0\\text{ A}$; $+20{,}0\\text{ A/s}$. Khi ổn định: $3{,}00\\text{ A}$; $3{,}00\\text{ A}$."
            ],
            "answer": 0,
            "explanation": "**a) Ngay sau khi đóng khóa $K$ ($t = 0^+$):**\nNhánh chứa $L$ coi như hở mạch nên $i_L(0^+) = 0$. Mạch chỉ còn $R_1$ nối tiếp $R_2$:\n$$i_1(0^+) = i_2(0^+) = \\frac{\\mathcal{E}}{R_1 + R_2} = \\frac{60{,}0}{10{,}0 + 20{,}0} = 2{,}00\\text{ A}.$$\nVì $i_L = 0$ nên độ giảm thế trên $R_3$ bằng $0$, điện áp trên $L$ đúng bằng điện áp trên $R_2$: $u_L(0^+) = i_2 R_2 = 2{,}00\\cdot 20{,}0 = 40{,}0\\text{ V}$.\n$$\\left(\\frac{\\mathrm{d}i_L}{\\mathrm{d}t}\\right)_{0^+} = \\frac{u_L(0^+)}{L} = \\frac{40{,}0}{2{,}00} = +20{,}0\\text{ A/s}.$$\n**b) Khi mạch ổn định ($t \\to \\infty$):**\nCuộn cảm thuần coi như nối tắt ($u_L = 0$), nên $R_2 \\parallel R_3 \\Rightarrow R_{23} = 10{,}0\\ \\Omega \\Rightarrow R_{\\text{tđ}} = R_1 + R_{23} = 20{,}0\\ \\Omega$.\n$$i_1(\\infty) = \\frac{60{,}0}{20{,}0} = 3{,}00\\text{ A};\\quad \\text{vì } R_2 = R_3 \\implies i_2(\\infty) = i_L(\\infty) = \\frac{i_1}{2} = 1{,}50\\text{ A}.$$"
          },
          {
            "id": "ch6_p2_d5_q2",
            "num": 2,
            "source": "Ví dụ 7c [Halliday Ch. 30 – P54 & P79]",
            "level": "M4",
            "passageId": null,
            "question": "Tiếp tục bài toán mạch điện Ví dụ 7 ($\\mathcal{E} = 60{,}0\\text{ V}$, $R_1 = 10{,}0\\ \\Omega$, $R_2 = R_3 = 20{,}0\\ \\Omega$, $L = 2{,}00\\text{ H}$; quy ước chiều dương $i_1, i_2, i_L$ như hình). Sau khi đóng khóa $K$ rất lâu, người ta **ngắt đột ngột khóa $K$**. Ngay tại khoảnh khắc vừa ngắt $K$, giá trị của $i_1$, $i_2$, $i_L$, độ lớn suất điện động tự cảm $|\\mathcal{E}_{tc}|$ trên cuộn $L$ và tốc độ $\\dfrac{\\mathrm{d}i_L}{\\mathrm{d}t}$ lần lượt bằng",
            "figure": "assets/figs/ch6_custom_02.png",
            "options": [
              "$i_1 = 0$; $i_2 = +1{,}50\\text{ A}$; $i_L = 1{,}50\\text{ A}$; $|\\mathcal{E}_{tc}| = 30{,}0\\text{ V}$; $\\dfrac{\\mathrm{d}i_L}{\\mathrm{d}t} = -15{,}0\\text{ A/s}$.",
              "$i_1 = 0$; $i_2 = -1{,}50\\text{ A}$; $i_L = 1{,}50\\text{ A}$; $|\\mathcal{E}_{tc}| = 60{,}0\\text{ V}$; $\\dfrac{\\mathrm{d}i_L}{\\mathrm{d}t} = -30{,}0\\text{ A/s}$.",
              "$i_1 = 0$; $i_2 = 0$; $i_L = 0$; $|\\mathcal{E}_{tc}| = 0\\text{ V}$; $\\dfrac{\\mathrm{d}i_L}{\\mathrm{d}t} = 0$.",
              "$i_1 = 0$; $i_2 = -1{,}50\\text{ A}$; $i_L = 1{,}50\\text{ A}$; $|\\mathcal{E}_{tc}| = 30{,}0\\text{ V}$; $\\dfrac{\\mathrm{d}i_L}{\\mathrm{d}t} = -15{,}0\\text{ A/s}$."
            ],
            "answer": 1,
            "explanation": "Ngay tại khoảnh khắc vừa ngắt khóa $K$:\n- Nhánh chứa nguồn bị hở nên $i_1 = 0$.\n- Do tính liên tục của dòng qua cuộn cảm, $i_L$ vẫn giữ nguyên giá trị ổn định ngay trước khi ngắt: $i_L = 1{,}50\\text{ A}$ (hướng xuống).\n- Dòng $i_L$ tự khép kín qua vòng $(L - R_2 - R_3)$, chạy **ngược lên trên** qua $R_2$ (ngược chiều quy ước của $i_2$), nên $i_2 = -i_L = -1{,}50\\text{ A}$.\n- Áp dụng định luật Kirchhoff cho vòng kín $(L - R_2 - R_3)$:\n$$|\\mathcal{E}_{tc}| = i_L(R_2 + R_3) = 1{,}50\\cdot (20{,}0 + 20{,}0) = 60{,}0\\text{ V},\\quad \\frac{\\mathrm{d}i_L}{\\mathrm{d}t} = -\\frac{|\\mathcal{E}_{tc}|}{L} = -\\frac{60{,}0}{2{,}00} = -30{,}0\\text{ A/s}.$$"
          },
          {
            "id": "ch6_p2_d5_q3",
            "num": 3,
            "source": "Luyện tập 5 [Halliday Ch. 30 – P53 & P83]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một cuộn dây thực tế có độ tự cảm $L = 40{,}0\\text{ mH}$ và điện trở thuần trong $r = 5{,}0\\ \\Omega$, mắc nối tiếp với điện trở tải $R = 15{,}0\\ \\Omega$ vào nguồn một chiều lý tưởng $\\mathcal{E} = 12{,}0\\text{ V}$ qua khóa $K$ (đóng ở $t = 0$). Hằng số thời gian $\\tau$, dòng ổn định $I_0$, thời điểm $t_1$ để $|\\mathcal{E}_{tc}| = I(t)(R+r)$ và thời điểm $t_2$ để dòng đạt $80\\%\\,I_0$ lần lượt là",
            "figure": null,
            "options": [
              "$\\tau = 8{,}00\\text{ ms}$; $I_0 = 0{,}60\\text{ A}$; $t_1 \\approx 5{,}55\\text{ ms}$; $t_2 \\approx 12{,}9\\text{ ms}$.",
              "$\\tau = 2{,}67\\text{ ms}$; $I_0 = 0{,}80\\text{ A}$; $t_1 \\approx 1{,}85\\text{ ms}$; $t_2 \\approx 4{,}29\\text{ ms}$.",
              "$\\tau = 2{,}00\\text{ ms}$; $I_0 = 0{,}60\\text{ A}$; $t_1 \\approx 1{,}00\\text{ ms}$; $t_2 \\approx 1{,}60\\text{ ms}$.",
              "$\\tau = 2{,}00\\text{ ms}$; $I_0 = 0{,}60\\text{ A}$; $t_1 \\approx 1{,}39\\text{ ms}$; $t_2 \\approx 3{,}22\\text{ ms}$."
            ],
            "answer": 3,
            "explanation": "**a) Hằng số thời gian $\\tau$ và dòng ổn định $I_0$:**\nTổng điện trở của mạch: $R_{\\text{tổng}} = R + r = 15{,}0 + 5{,}0 = 20{,}0\\ \\Omega$.\n$$\\tau = \\frac{L}{R_{\\text{tổng}}} = \\frac{0{,}040}{20{,}0} = 2{,}00\\cdot 10^{-3}\\text{ s} = 2{,}00\\text{ ms};\\quad I_0 = \\frac{\\mathcal{E}}{R_{\\text{tổng}}} = \\frac{12{,}0}{20{,}0} = 0{,}60\\text{ A}.$$\n**b) Thời điểm $t_1$ để $|\\mathcal{E}_{tc}| = I(t)(R+r)$:**\nVì $|\\mathcal{E}_{tc}| + I(t)(R+r) = \\mathcal{E}$, hai số hạng bằng nhau khi mỗi số hạng bằng $\\mathcal{E}/2$, tức $I(t_1) = 0{,}5\\,I_0$:\n$$1 - e^{-t_1/\\tau} = 0{,}5 \\implies e^{-t_1/\\tau} = 0{,}5 \\implies t_1 = \\tau\\ln 2 = 2{,}00\\cdot 0{,}6931 \\approx 1{,}39\\text{ ms}.$$\n**c) Thời điểm $t_2$ để $I(t_2) = 0{,}80\\,I_0$:**\n$$1 - e^{-t_2/\\tau} = 0{,}80 \\implies e^{-t_2/\\tau} = 0{,}20 \\implies t_2 = \\tau\\ln 5 = 2{,}00\\cdot 1{,}6094 \\approx 3{,}22\\text{ ms}.$$"
          }
        ]
      },
      {
        "id": "p2_d6",
        "num": 6,
        "title": "Năng lượng từ trường $W_m$, Mật độ năng lượng $w_m$ & Bảo toàn năng lượng trong mạch $RL$",
        "methods": [
          "**Tốc độ tích lũy năng lượng từ trường:** Nhân phương trình $\\mathcal{E} = iR + L\\dfrac{\\mathrm{d}i}{\\mathrm{d}t}$ với dòng $i$ cho ta phương trình cân bằng công suất tức thời: $P_{\\text{nguồn}} = \\mathcal{E}i = P_R + \\dfrac{\\mathrm{d}W_m}{\\mathrm{d}t} = i^2 R + Li\\dfrac{\\mathrm{d}i}{\\mathrm{d}t}$.",
          "**So sánh mật độ năng lượng điện và từ:** $w_m = \\dfrac{B^2}{2\\mu\\mu_0}$ và $w_e = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2$; để hai mật độ bằng nhau trong chân không thì $E = \\dfrac{B}{\\sqrt{\\varepsilon_0\\mu_0}} = cB$."
        ],
        "questions": [
          {
            "id": "ch6_p2_d6_q1",
            "num": 1,
            "source": "Ví dụ 8 [Halliday Ch. 30 – P68 & P69]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một ống dây trụ thẳng dài lõi không khí có $L = 80{,}0\\text{ mH}$, điện trở thuần $R = 4{,}0\\ \\Omega$, chiều dài $\\ell = 40{,}0\\text{ cm}$, tiết diện $S = 20{,}0\\text{ cm}^2$, mắc trực tiếp vào nguồn không đổi $\\mathcal{E} = 24{,}0\\text{ V}$ (đóng khóa ở $t = 0$). Giá trị $(W_{m,\\max},\\; w_{m,\\max})$, cường độ điện trường đều $E$ trong chân không có cùng mật độ năng lượng với $w_{m,\\max}$, và tốc độ tích lũy năng lượng $\\dfrac{\\mathrm{d}W_m}{\\mathrm{d}t}$ tại thời điểm $i = I_0/2$ lần lượt bằng",
            "figure": null,
            "options": [
              "$1{,}44\\text{ J}$; $1\\,800\\text{ J/m}^3$; $2{,}02\\cdot 10^7\\text{ V/m}$; $36{,}0\\text{ W}$.",
              "$2{,}88\\text{ J}$; $3\\,600\\text{ J/m}^3$; $2{,}85\\cdot 10^7\\text{ V/m}$; $72{,}0\\text{ W}$.",
              "$1{,}44\\text{ J}$; $1\\,800\\text{ J/m}^3$; $1{,}43\\cdot 10^7\\text{ V/m}$; $18{,}0\\text{ W}$.",
              "$1{,}44\\text{ J}$; $1\\,800\\text{ J/m}^3$; $2{,}02\\cdot 10^7\\text{ V/m}$; $72{,}0\\text{ W}$."
            ],
            "answer": 0,
            "explanation": "**a) Dòng ổn định, năng lượng và mật độ năng lượng cực đại:**\n$$I_0 = \\frac{\\mathcal{E}}{R} = \\frac{24{,}0}{4{,}0} = 6{,}0\\text{ A};\\quad W_{m,\\max} = \\frac{1}{2}LI_0^2 = \\frac{1}{2}\\cdot 0{,}080\\cdot 6{,}0^2 = 1{,}44\\text{ J}.$$\nThể tích lõi: $V = S\\ell = 20{,}0\\cdot 10^{-4}\\cdot 0{,}40 = 8{,}0\\cdot 10^{-4}\\text{ m}^3$.\n$$w_{m,\\max} = \\frac{W_{m,\\max}}{V} = \\frac{1{,}44}{8{,}0\\cdot 10^{-4}} = 1\\,800\\text{ J/m}^3.$$\n**b) Cường độ điện trường $E$ có cùng mật độ năng lượng trong chân không:**\n$$\\frac{1}{2}\\varepsilon_0 E^2 = w_{m,\\max} \\implies E = \\sqrt{\\frac{2w_{m,\\max}}{\\varepsilon_0}} = \\sqrt{\\frac{3\\,600}{8{,}86\\cdot 10^{-12}}} \\approx 2{,}02\\cdot 10^7\\text{ V/m}.$$\n**c) Cân bằng công suất tại $i = I_0/2 = 3{,}0\\text{ A}$:**\n- Công suất nguồn: $P_{\\text{nguồn}} = \\mathcal{E}i = 24{,}0\\cdot 3{,}0 = 72{,}0\\text{ W}$.\n- Công suất tỏa nhiệt: $P_R = i^2 R = 3{,}0^2\\cdot 4{,}0 = 36{,}0\\text{ W}$.\n- Tốc độ tích lũy vào từ trường: $\\dfrac{\\mathrm{d}W_m}{\\mathrm{d}t} = P_{\\text{nguồn}} - P_R = 72{,}0 - 36{,}0 = 36{,}0\\text{ W}$."
          },
          {
            "id": "ch6_p2_d6_q2",
            "num": 2,
            "source": "Luyện tập 6 [Halliday Ch. 30 – P68 & P66]",
            "level": "M2",
            "passageId": null,
            "question": "Một cuộn cảm hình xuyến có độ tự cảm $L = 90{,}0\\text{ mH}$, bao kín thể tích lõi không khí $V = 2{,}00\\cdot 10^{-3}\\text{ m}^3$, có mật độ năng lượng từ trường trung bình $w_m = 90{,}0\\text{ J/m}^3$. Nếu ngay sau đó ngắt nguồn và nối tắt cuộn cảm qua một điện trở thuần $R = 18{,}0\\ \\Omega$ thì cường độ dòng ban đầu $I$, tổng nhiệt lượng $Q$ tỏa ra trên $R$ cho tới khi dòng tắt hẳn và khoảng thời gian $t$ kể từ lúc nối tắt để năng lượng từ trường còn lại $25\\%$ giá trị ban đầu lần lượt bằng",
            "figure": null,
            "options": [
              "$I = 1{,}41\\text{ A}$; $Q = 0{,}090\\text{ J}$; $t \\approx 3{,}47\\text{ ms}$.",
              "$I = 2{,}00\\text{ A}$; $Q = 0{,}180\\text{ J}$; $t \\approx 6{,}93\\text{ ms}$.",
              "$I = 2{,}00\\text{ A}$; $Q = 0{,}180\\text{ J}$; $t \\approx 3{,}47\\text{ ms}$.",
              "$I = 2{,}00\\text{ A}$; $Q = 0{,}360\\text{ J}$; $t \\approx 1{,}73\\text{ ms}$."
            ],
            "answer": 2,
            "explanation": "**a) Năng lượng ban đầu và dòng điện $I$:**\n$$W_m = w_m V = 90{,}0\\cdot 2{,}00\\cdot 10^{-3} = 0{,}180\\text{ J};\\quad I = \\sqrt{\\frac{2W_m}{L}} = \\sqrt{\\frac{2\\cdot 0{,}180}{0{,}090}} = 2{,}00\\text{ A}.$$\n**b) Nối tắt qua $R = 18{,}0\\ \\Omega$:**\n- Theo bảo toàn năng lượng, toàn bộ năng lượng từ trường chuyển hóa thành nhiệt lượng tỏa ra trên $R$: $Q = W_m = 0{,}180\\text{ J}$.\n- Hằng số thời gian: $\\tau = \\dfrac{L}{R} = \\dfrac{0{,}090}{18{,}0} = 5{,}00\\text{ ms}$.\n- Vì $I(t) = I e^{-t/\\tau}$, năng lượng từ trường giảm theo quy luật:\n$$W_m(t) = \\frac{1}{2}L I(t)^2 = W_m e^{-2t/\\tau}.$$\nĐể $W_m(t) = 0{,}25\\,W_m = \\dfrac{1}{4}W_m$: $e^{-2t/\\tau} = \\dfrac{1}{4} \\Rightarrow e^{-t/\\tau} = \\dfrac{1}{2} \\Rightarrow t = \\tau\\ln 2 = 5{,}00\\cdot 0{,}6931 \\approx 3{,}47\\text{ ms}$."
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
        "title": "Dữ kiện dùng chung cho Câu 13 và Câu 14 (Halliday Ch. 30 – P81: Khung dây chuyển động qua hai vùng từ trường ngược chiều)",
        "text": "Một khung dây dẫn hình chữ nhật cứng chiều cao $H = 2{,}0\\text{ cm}$, chiều dài $D = 4{,}0\\text{ cm}$, điện trở toàn phần $R = 0{,}050\\ \\Omega$, được kéo tịnh tiến sang phải dọc trục $Ox$ với vận tốc không đổi $v = 0{,}50\\text{ m/s}$ lần lượt đi qua hai vùng từ trường đều tiếp giáp nhau: vùng 1 ($0 \\le x < D$) có $\\vec{B}_1$ độ lớn $0{,}25\\text{ T}$ hướng vuông góc **vào trong** ($\\otimes$); vùng 2 ($D \\le x < 2D$) có $\\vec{B}_2$ độ lớn $0{,}15\\text{ T}$ hướng vuông góc **ra ngoài** ($\\odot$). Ngoài hai vùng trên không có từ trường.",
        "figure": "assets/figs/ch6_p09_f10.png"
      },
      "g2": {
        "title": "Dữ kiện dùng chung cho Câu 15 và Câu 16 (Halliday Ch. 30 – P52 & P65: Mạch quá độ RL đóng khóa K)",
        "text": "Mạch điện nối tiếp gồm nguồn điện không đổi lý tưởng suất điện động $\\mathcal{E} = 18{,}0\\text{ V}$, khóa $K$, điện trở thuần $R = 6{,}0\\ \\Omega$ và cuộn cảm thuần có độ tự cảm $L = 3{,}00\\text{ H}$ (như hình bên). Khóa $K$ được đóng tại thời điểm ban đầu $t = 0$ (lấy $e^{-1} \\approx 0{,}3679$, $e^{-2} \\approx 0{,}1353$).",
        "figure": "assets/figs/ch6_p09_f11.png"
      }
    },
    "questions": [
      {
        "id": "ch6_p3_q1",
        "num": 1,
        "source": "Giancoli Ch. 21 – MisConceptual Q6",
        "level": "M1",
        "passageId": null,
        "question": "Một vòng dây **nhựa cách điện** phẳng, kín đặt nằm ngang trong một từ trường đều $\\vec{B}$ có đường sức hướng thẳng đứng từ dưới lên trên. Nếu tăng đều độ lớn cảm ứng từ $B$ theo thời gian thì nhận định nào sau đây là **đúng** đối với vòng nhựa?",
        "figure": null,
        "options": [
          "Không xuất hiện cả điện trường xoáy lẫn suất điện động cảm ứng.",
          "Xuất hiện dòng điện cảm ứng chạy cùng chiều kim đồng hồ nhìn từ trên xuống.",
          "Vẫn xuất hiện điện trường xoáy và suất điện động cảm ứng dọc theo vòng nhưng cường độ dòng điện bằng 0.",
          "Vòng nhựa không chứa electron tự do nên không có từ thông gửi qua mặt vòng."
        ],
        "answer": 2,
        "explanation": "Theo Luận điểm I của Maxwell, từ trường biến thiên $\\partial\\vec{B}/\\partial t \\neq \\vec{0}$ luôn sinh ra điện trường xoáy $\\vec{E}_x$ trong không gian xung quanh và do đó vẫn có suất điện động cảm ứng $\\mathcal{E}_c = \\oint \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} \\neq 0$ dọc theo vòng nhựa. Tuy nhiên, vì nhựa là chất cách điện ($R \\to \\infty$) nên cường độ dòng điện cảm ứng $I_c = 0$."
      },
      {
        "id": "ch6_p3_q2",
        "num": 2,
        "source": "Halliday Ch. 30 – Q3",
        "level": "M2",
        "passageId": null,
        "question": "Một dây dẫn thẳng rất dài mang dòng điện $i(t)$ đặt cố định trong mặt phẳng trang giấy, đi xuyên qua tâm đối xứng của một khung dây hình chữ nhật (có lớp vỏ cách điện không tiếp xúc điện) cũng nằm trong mặt phẳng đó. Khi dòng điện $i(t)$ đang tăng nhanh theo thời gian thì",
        "figure": null,
        "options": [
          "suất điện động cảm ứng trong khung bằng $0$ vì từ thông tổng hợp qua khung luôn bằng $0$.",
          "trong khung xuất hiện dòng cảm ứng cùng chiều kim đồng hồ chống lại sự tăng của $i(t)$.",
          "trong khung xuất hiện dòng cảm ứng ngược chiều kim đồng hồ tăng cường cho $i(t)$.",
          "xuất hiện dòng cảm ứng tỉ lệ thuận với $\\dfrac{\\mathrm{d}i}{\\mathrm{d}t}$ nhưng không phụ thuộc kích thước khung."
        ],
        "answer": 0,
        "explanation": "Vì dây dẫn thẳng đi xuyên qua tâm đối xứng của khung hình chữ nhật đồng phẳng, hai nửa đối xứng ở hai bên dây có diện tích bằng nhau nhưng cảm ứng từ $\\vec{B}$ do dây gây ra hướng **ngược chiều nhau** (một bên hướng vào $\\otimes$, một bên hướng ra $\\odot$) với cùng phân bố độ lớn. Do đó từ thông tổng hợp qua khung luôn triệt tiêu: $\\Phi_B(t) \\equiv 0 \\implies \\mathcal{E}_c = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} = 0$."
      },
      {
        "id": "ch6_p3_q3",
        "num": 3,
        "source": "Giancoli Ch. 21 – Q16 & Q18",
        "level": "M2",
        "passageId": null,
        "question": "Hai nam châm giống hệt nhau được thả rơi tự do từ cùng một độ cao trong chân không: nam châm (1) rơi dọc trục qua một vòng đồng kín dày đặt cố định; nam châm (2) rơi dọc trục qua một vòng đồng có **một khe hở cắt ngang**. Bỏ qua mọi lực cản không khí, so sánh vận tốc chạm đất $v_1$ và $v_2$ ngay bên dưới vòng:",
        "figure": null,
        "options": [
          "$v_1 = v_2$ vì chân không không có lực cản không khí.",
          "$v_1 > v_2$ vì vòng kín tạo ra lực hút từ kéo nam châm (1) xuống.",
          "$v_1 = v_2 < \\sqrt{2gh}$ vì dòng Foucault xuất hiện giống nhau trên cả hai vòng.",
          "$v_1 < v_2$ vì vòng hở không có dòng cảm ứng nên không hãm nam châm (2)."
        ],
        "answer": 3,
        "explanation": "Khi nam châm (1) đi qua vòng đồng kín, từ thông biến thiên sinh ra dòng điện cảm ứng mạnh trong vòng kín, theo định luật Lenz tạo lực từ luôn **hãm** chuyển động rơi của nam châm (cơ năng chuyển một phần thành nhiệt Joule trên vòng đồng). Ngược lại, vòng đồng có khe hở bị ngắt mạch nên không có dòng cảm ứng toàn vòng chạy qua, không hãm nam châm (2). Do đó $v_1 < v_2$."
      },
      {
        "id": "ch6_p3_q4",
        "num": 4,
        "source": "Giancoli Ch. 21 – P91",
        "level": "M2–M3",
        "passageId": null,
        "question": "Một ống dây trụ thẳng dài lõi không khí gồm các vòng dây mảnh quấn sát nhau có độ tự cảm $L$. Người ta tháo hết toàn bộ sợi dây đó ra để quấn thành một ống dây trụ thẳng khác cũng quấn sát khít nhau nhưng có đường kính lớn gấp **hai lần** đường kính ban đầu. Độ tự cảm $L'$ của ống dây mới bằng",
        "figure": null,
        "options": [
          "$4L$.",
          "$2L$.",
          "$L$.",
          "$\\dfrac{1}{2}L$."
        ],
        "answer": 1,
        "explanation": "Gọi đường kính ban đầu là $d$, tổng chiều dài sợi dây là $\\ell_{\\text{dây}} = N(\\pi d)$ và đường kính sợi dây là $d_0$ nên chiều dài ống dây quấn sát là $\\ell = N d_0$.\nKhi quấn sát với đường kính mới $d' = 2d$:\n- Số vòng dây giảm một nửa: $N' = \\dfrac{\\ell_{\\text{dây}}}{\\pi(2d)} = \\dfrac{N}{2}$.\n- Chiều dài ống dây giảm một nửa: $\\ell' = N' d_0 = \\dfrac{\\ell}{2}$.\n- Diện tích tiết diện ống tăng $4$ lần: $S' = \\dfrac{\\pi (2d)^2}{4} = 4S$.\nSuy ra:\n$$L' = \\mu_0\\frac{(N')^2 S'}{\\ell'} = \\mu_0\\frac{(N/2)^2 (4S)}{\\ell/2} = 2\\mu_0\\frac{N^2 S}{\\ell} = 2L.$$"
      },
      {
        "id": "ch6_p3_q5",
        "num": 5,
        "source": "Halliday Ch. 30 – P2",
        "level": "M2",
        "passageId": null,
        "question": "Một vòng dây tròn đàn hồi bán kính ban đầu $r = 10{,}0\\text{ cm}$ đặt vuông góc với từ trường đều $B = 0{,}80\\text{ T}$. Ngay khi thả tay cho vòng co lại với tốc độ tức thời $-\\dfrac{\\mathrm{d}r}{\\mathrm{d}t} = 0{,}50\\text{ m/s}$, độ lớn suất điện động cảm ứng xuất hiện trong vòng ngay tại khoảnh khắc đó xấp xỉ bằng",
        "figure": null,
        "options": [
          "$0{,}251\\text{ V}$.",
          "$0{,}126\\text{ V}$.",
          "$0{,}502\\text{ V}$.",
          "$0{,}025\\text{ V}$."
        ],
        "answer": 0,
        "explanation": "Từ thông qua vòng tròn bán kính $r(t)$: $\\Phi_B = B\\pi r^2$.\nĐộ lớn suất điện động cảm ứng tức thời:\n$$|\\mathcal{E}_c| = \\left|\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}\\right| = B\\cdot 2\\pi r\\left|\\frac{\\mathrm{d}r}{\\mathrm{d}t}\\right| = 0{,}80\\cdot 2\\cdot 3{,}14\\cdot 0{,}100\\cdot 0{,}50 = 0{,}2512\\text{ V} \\approx 0{,}251\\text{ V}.$$"
      },
      {
        "id": "ch6_p3_q6",
        "num": 6,
        "source": "Halliday Ch. 30 – P7",
        "level": "M1",
        "passageId": null,
        "question": "Từ thông gửi qua một khung dây kín có điện trở $R = 5{,}0\\ \\Omega$ biến thiên theo thời gian theo quy luật $\\Phi_B(t) = 6{,}0t^2 + 8{,}0t + 4{,}0$ ($\\text{mWb}$, với $t$ tính bằng $\\text{s}$). Tại thời điểm $t = 2{,}0\\text{ s}$, cường độ dòng điện cảm ứng trong khung dây bằng",
        "figure": null,
        "options": [
          "$8{,}80\\text{ mA}$.",
          "$16{,}0\\text{ mA}$.",
          "$4{,}00\\text{ mA}$.",
          "$6{,}40\\text{ mA}$."
        ],
        "answer": 3,
        "explanation": "Độ lớn suất điện động cảm ứng theo thời gian:\n$$|\\mathcal{E}_c(t)| = \\left|\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}\\right| = 12{,}0t + 8{,}0\\text{ (mV)}.$$\nTại $t = 2{,}0\\text{ s}$: $|\\mathcal{E}_c| = 12{,}0\\cdot 2{,}0 + 8{,}0 = 32{,}0\\text{ mV}$.\nCường độ dòng điện cảm ứng:\n$$I_c = \\frac{|\\mathcal{E}_c|}{R} = \\frac{32{,}0\\text{ mV}}{5{,}0\\ \\Omega} = 6{,}40\\text{ mA}.$$"
      },
      {
        "id": "ch6_p3_q7",
        "num": 7,
        "source": "Halliday Ch. 30 – P34",
        "level": "M3",
        "passageId": null,
        "question": "Một khung dây chữ nhật đứng bề ngang $L = 20{,}0\\text{ cm}$, khối lượng $m = 10{,}0\\text{ g}$, điện trở $R = 0{,}16\\ \\Omega$, được thả rơi thẳng đứng từ vùng từ trường đều nằm ngang $B = 0{,}50\\text{ T}$ (vuông góc mặt khung) sao cho cạnh dưới đã ra khỏi vùng từ trường còn cạnh trên vẫn nằm hoàn toàn trong vùng từ trường. Bỏ qua lực cản không khí, vận tốc giới hạn $v_t$ của khung là",
        "figure": null,
        "options": [
          "$3{,}14\\text{ m/s}$.",
          "$0{,}785\\text{ m/s}$.",
          "$1{,}57\\text{ m/s}$.",
          "$2{,}45\\text{ m/s}$."
        ],
        "answer": 2,
        "explanation": "Khi cạnh trên chuyển động trong từ trường còn cạnh dưới đã ở ngoài, suất điện động cảm ứng là $|\\mathcal{E}_c| = BLv$, dòng cảm ứng $I_c = \\dfrac{BLv}{R}$ và lực từ cản hướng thẳng đứng lên trên tác dụng lên cạnh trên có độ lớn:\n$$F_t = I_c L B = \\frac{B^2 L^2 v}{R}.$$\nKhi khung đạt vận tốc giới hạn $v_t$, lực từ cân bằng với trọng lực $F_t = mg$:\n$$v_t = \\frac{mgR}{B^2 L^2} = \\frac{0{,}010\\cdot 9{,}81\\cdot 0{,}16}{0{,}50^2\\cdot 0{,}20^2} = \\frac{0{,}015696}{0{,}010} = 1{,}5696\\text{ m/s} \\approx 1{,}57\\text{ m/s}.$$"
      },
      {
        "id": "ch6_p3_q8",
        "num": 8,
        "source": "Halliday Ch. 30 – §30-2",
        "level": "M2",
        "passageId": null,
        "question": "Một thanh kim loại thẳng dài $L = 50{,}0\\text{ cm}$ quay đều với tần số $f = 10{,}0\\text{ vòng/s}$ quanh một đầu cố định trong mặt phẳng vuông góc với từ trường đều $B = 0{,}20\\text{ T}$. Độ lớn hiệu điện thế cảm ứng giữa hai đầu thanh bằng",
        "figure": null,
        "options": [
          "$3{,}14\\text{ V}$.",
          "$1{,}57\\text{ V}$.",
          "$0{,}785\\text{ V}$.",
          "$6{,}28\\text{ V}$."
        ],
        "answer": 1,
        "explanation": "Tốc độ góc $\\omega = 2\\pi f = 2\\cdot 3{,}14\\cdot 10{,}0 = 62{,}8\\text{ rad/s}$.\nĐộ lớn hiệu điện thế (suất điện động) cảm ứng giữa hai đầu thanh quay đều quanh một đầu:\n$$U = \\frac{1}{2}B\\omega L^2 = \\frac{1}{2}\\cdot 0{,}20\\cdot 62{,}8\\cdot 0{,}50^2 = 1{,}57\\text{ V}.$$"
      },
      {
        "id": "ch6_p3_q9",
        "num": 9,
        "source": "Halliday Ch. 30 – P38",
        "level": "M3",
        "passageId": null,
        "question": "Một vùng không gian hình trụ tròn rất dài đặt dọc trục $Oz$ mang từ trường đều $B(t) = at$ ($a$ là hằng số dương). Đồ thị phụ thuộc của cường độ điện trường xoáy cảm ứng $E$ theo khoảng cách hướng tâm $r$ tính từ trục trụ được cho như hình bên, với giá trị cực đại $E_{\\max} = 400\\ \\mu\\text{V/m}$ tại $r_0 = 4{,}0\\text{ cm}$. Giá trị của hằng số $a = \\dfrac{\\mathrm{d}B}{\\mathrm{d}t}$ bằng",
        "figure": "assets/figs/ch6_p09_f09.png",
        "options": [
          "$10{,}0\\text{ mT/s}$.",
          "$40{,}0\\text{ mT/s}$.",
          "$5{,}00\\text{ mT/s}$.",
          "$20{,}0\\text{ mT/s}$."
        ],
        "answer": 3,
        "explanation": "Cường độ điện trường xoáy $E_x(r)$ tăng tuyến tính trong lõi ($r \\le R$) và giảm theo $1/r$ ở ngoài lõi ($r > R$), đạt cực đại tại mặt biên hình trụ $r = R = r_0 = 4{,}0\\text{ cm} = 0{,}040\\text{ m}$:\n$$E_{\\max} = \\frac{R}{2}\\left|\\frac{\\mathrm{d}B}{\\mathrm{d}t}\\right| = \\frac{r_0}{2}a \\implies a = \\frac{2E_{\\max}}{r_0} = \\frac{2\\cdot 400\\cdot 10^{-6}}{0{,}040} = 0{,}020\\text{ T/s} = 20{,}0\\text{ mT/s}.$$\n(Kiểm tra chéo trên đồ thị tại $r = 8{,}0\\text{ cm} = 2R$: $E = E_{\\max}/2 = 200\\ \\mu\\text{V/m}$, hoàn toàn khớp!)"
      },
      {
        "id": "ch6_p3_q10",
        "num": 10,
        "source": "Giancoli Ch. 21 – P44",
        "level": "M2",
        "passageId": null,
        "question": "Một cuộn dây có độ tự cảm $L = 0{,}12\\text{ H}$ và điện trở thuần $r = 2{,}5\\ \\Omega$. Tại thời điểm dòng điện $I = 4{,}0\\text{ A}$ chạy theo chiều từ đầu $A$ sang đầu $B$ và đang tăng đều với tốc độ $\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} = +25\\text{ A/s}$, hiệu điện thế $U_{AB} = V_A - V_B$ giữa hai đầu cuộn dây bằng",
        "figure": null,
        "options": [
          "$13{,}0\\text{ V}$.",
          "$7{,}0\\text{ V}$.",
          "$10{,}0\\text{ V}$.",
          "$3{,}0\\text{ V}$."
        ],
        "answer": 0,
        "explanation": "Đi theo chiều dòng điện từ $A$ sang $B$, điện thế giảm một lượng $Ir$ qua điện trở thuần và giảm thêm một lượng $L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t}$ do suất điện động tự cảm chống lại sự tăng dòng ($V_A - Ir - L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} = V_B$):\n$$U_{AB} = V_A - V_B = Ir + L\\frac{\\mathrm{d}I}{\\mathrm{d}t} = 4{,}0\\cdot 2{,}5 + 0{,}12\\cdot 25 = 10{,}0 + 3{,}0 = 13{,}0\\text{ V}.$$"
      },
      {
        "id": "ch6_p3_q11",
        "num": 11,
        "source": "Halliday Ch. 30 – P51",
        "level": "M2",
        "passageId": null,
        "question": "Sau khi ngắt nguồn điện và nối tắt một mạch $RL$ nối tiếp có $L = 4{,}0\\text{ H}$, cường độ dòng điện trong mạch giảm từ $2{,}0\\text{ A}$ xuống còn $0{,}20\\text{ A}$ chỉ trong thời gian $0{,}50\\text{ s}$ đầu tiên. Điện trở $R$ của mạch xấp xỉ bằng",
        "figure": null,
        "options": [
          "$8{,}00\\ \\Omega$.",
          "$18{,}4\\ \\Omega$.",
          "$11{,}1\\ \\Omega$.",
          "$23{,}0\\ \\Omega$."
        ],
        "answer": 1,
        "explanation": "Khi ngắt nguồn nối tắt mạch $RL$: $I(t) = I_0 e^{-Rt/L}$.\nLấy logarit tự nhiên hai vế:\n$$\\frac{Rt}{L} = \\ln\\left(\\frac{I_0}{I}\\right) = \\ln\\left(\\frac{2{,}0}{0{,}20}\\right) = \\ln 10 \\approx 2{,}3026.$$\nSuy ra:\n$$R = \\frac{L}{t}\\ln 10 = \\frac{4{,}0}{0{,}50}\\cdot 2{,}3026 \\approx 18{,}42\\ \\Omega \\approx 18{,}4\\ \\Omega.$$"
      },
      {
        "id": "ch6_p3_q12",
        "num": 12,
        "source": "Halliday Ch. 30 – P69",
        "level": "M2",
        "passageId": null,
        "question": "Cường độ của một điện trường đều đặt trong chân không phải bằng bao nhiêu để mật độ năng lượng điện trường $w_e$ bằng đúng mật độ năng lượng từ trường $w_m$ tại nơi có cảm ứng từ $B = 0{,}50\\text{ T}$?",
        "figure": null,
        "options": [
          "$7{,}50\\cdot 10^7\\text{ V/m}$.",
          "$3{,}00\\cdot 10^8\\text{ V/m}$.",
          "$1{,}50\\cdot 10^8\\text{ V/m}$.",
          "$2{,}25\\cdot 10^8\\text{ V/m}$."
        ],
        "answer": 2,
        "explanation": "Điều kiện cân bằng mật độ năng lượng trong chân không ($w_e = w_m$):\n$$\\frac{1}{2}\\varepsilon_0 E^2 = \\frac{B^2}{2\\mu_0} \\implies E = \\frac{B}{\\sqrt{\\varepsilon_0\\mu_0}} = cB.$$\nThay $c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3{,}00\\cdot 10^8\\text{ m/s}$ và $B = 0{,}50\\text{ T}$:\n$$E = 3{,}00\\cdot 10^8 \\cdot 0{,}50 = 1{,}50\\cdot 10^8\\text{ V/m}.$$"
      },
      {
        "id": "ch6_p3_q13",
        "num": 13,
        "source": "Halliday Ch. 30 – P81 (Chùm 1)",
        "level": "M2",
        "passageId": "g1",
        "question": "Khi cạnh phải của khung đang đi hoàn toàn bên trong vùng 1 ($0 < x < D$), chiều và độ lớn dòng điện cảm ứng $I_1$ chạy trong khung bằng",
        "figure": null,
        "options": [
          "cùng chiều kim đồng hồ; $I_1 = 50{,}0\\text{ mA}$.",
          "ngược chiều kim đồng hồ; $I_1 = 50{,}0\\text{ mA}$.",
          "ngược chiều kim đồng hồ; $I_1 = 25{,}0\\text{ mA}$.",
          "cùng chiều kim đồng hồ; $I_1 = 80{,}0\\text{ mA}$."
        ],
        "answer": 1,
        "explanation": "Khi $0 < x < D$, chỉ có cạnh phải (chiều cao $H = 2{,}0\\text{ cm}$) cắt đường sức của $\\vec{B}_1$ (cạnh trái đang ở ngoài, $B = 0$):\n- Độ lớn suất điện động và dòng cảm ứng:\n$$|\\mathcal{E}_1| = B_1 H v = 0{,}25\\cdot 0{,}020\\cdot 0{,}50 = 2{,}50\\cdot 10^{-3}\\text{ V} = 2{,}50\\text{ mV},\\quad I_1 = \\frac{|\\mathcal{E}_1|}{R} = \\frac{2{,}50\\text{ mV}}{0{,}050\\ \\Omega} = 50{,}0\\text{ mA}.$$\n- **Chiều dòng:** Từ thông hướng vào ($\\otimes$) qua khung đang **tăng** $\\Rightarrow \\vec{B}_c$ hướng ra ($\\odot$) $\\Rightarrow$ dòng cảm ứng $I_1$ chạy **ngược chiều kim đồng hồ**."
      },
      {
        "id": "ch6_p3_q14",
        "num": 14,
        "source": "Halliday Ch. 30 – P81 (Chùm 1)",
        "level": "M3",
        "passageId": "g1",
        "question": "Khi cạnh phải của khung đang đi bên trong vùng 2 ($D < x < 2D$, khi đó cạnh trái vẫn nằm trong vùng 1), cường độ dòng điện cảm ứng $I_2$ và độ lớn ngoại lực $F_2$ kéo khung khi đó bằng",
        "figure": null,
        "options": [
          "$I_2 = 20{,}0\\text{ mA}$; $F_2 = 4{,}00\\cdot 10^{-5}\\text{ N}$.",
          "$I_2 = 50{,}0\\text{ mA}$; $F_2 = 2{,}50\\cdot 10^{-4}\\text{ N}$.",
          "$I_2 = 80{,}0\\text{ mA}$; $F_2 = 6{,}40\\cdot 10^{-4}\\text{ N}$.",
          "$I_2 = 80{,}0\\text{ mA}$; $F_2 = 3{,}20\\cdot 10^{-4}\\text{ N}$."
        ],
        "answer": 2,
        "explanation": "Khi $D < x < 2D$, cạnh phải đi trong vùng 2 ($\\vec{B}_2$ hướng ra $\\odot$) và cạnh trái đi trong vùng 1 ($\\vec{B}_1$ hướng vào $\\otimes$).\n- Do $\\vec{B}_1$ và $\\vec{B}_2$ **ngược chiều nhau**, suất điện động chuyển động trên hai cạnh **cộng hợp cùng chiều** (cả hai đều đẩy dòng chạy cùng chiều kim đồng hồ; tương đương xét từ thông $\\Phi(x) = (2D-x)HB_1 - (x-D)HB_2 \\Rightarrow \\left|\\dfrac{\\mathrm{d}\\Phi}{\\mathrm{d}t}\\right| = (B_1 + B_2)Hv$):\n$$|\\mathcal{E}_2| = (B_1 + B_2)Hv = (0{,}25 + 0{,}15)\\cdot 0{,}020\\cdot 0{,}50 = 4{,}00\\text{ mV} \\implies I_2 = \\frac{4{,}00\\text{ mV}}{0{,}050\\ \\Omega} = 80{,}0\\text{ mA}.$$\n- Ngoại lực kéo giữ $v$ không đổi cân bằng tổng lực từ cản trên cả hai cạnh (hoặc dùng $F_2 v = I_2^2 R$):\n$$F_2 = I_2 H (B_1 + B_2) = \\frac{I_2^2 R}{v} = 0{,}080\\cdot 0{,}020\\cdot (0{,}25 + 0{,}15) = 6{,}40\\cdot 10^{-4}\\text{ N}.$$"
      },
      {
        "id": "ch6_p3_q15",
        "num": 15,
        "source": "Halliday Ch. 30 – P52 & P65 (Chùm 2)",
        "level": "M2",
        "passageId": "g2",
        "question": "Hằng số thời gian $\\tau$ của mạch và cường độ dòng điện $I$ chạy trong mạch tại thời điểm $t = 1{,}00\\text{ s}$ lần lượt bằng",
        "figure": null,
        "options": [
          "$\\tau = 0{,}50\\text{ s}$ và $I \\approx 2{,}59\\text{ A}$.",
          "$\\tau = 2{,}00\\text{ s}$ và $I \\approx 1{,}18\\text{ A}$.",
          "$\\tau = 0{,}50\\text{ s}$ và $I \\approx 1{,}90\\text{ A}$.",
          "$\\tau = 1{,}50\\text{ s}$ và $I \\approx 2{,}85\\text{ A}$."
        ],
        "answer": 0,
        "explanation": "- Hằng số thời gian của mạch $RL$:\n$$\\tau = \\frac{L}{R} = \\frac{3{,}00}{6{,}0} = 0{,}50\\text{ s}.$$\n- Cường độ dòng ổn định: $I_0 = \\dfrac{\\mathcal{E}}{R} = \\dfrac{18{,}0}{6{,}0} = 3{,}00\\text{ A}$.\n- Tại $t = 1{,}00\\text{ s} = 2\\tau$:\n$$I(1{,}00\\text{ s}) = I_0\\left(1 - e^{-2}\\right) = 3{,}00\\cdot (1 - 0{,}1353) = 2{,}594\\text{ A} \\approx 2{,}59\\text{ A}.$$"
      },
      {
        "id": "ch6_p3_q16",
        "num": 16,
        "source": "Halliday Ch. 30 – P52 & P65 (Chùm 2)",
        "level": "M3",
        "passageId": "g2",
        "question": "Tại đúng thời điểm $t = \\tau = 0{,}50\\text{ s}$, năng lượng từ trường $W_m$ tích trữ trong cuộn cảm và tốc độ tích lũy năng lượng từ trường $\\dfrac{\\mathrm{d}W_m}{\\mathrm{d}t}$ lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$W_m \\approx 5{,}39\\text{ J}$ và $\\dfrac{\\mathrm{d}W_m}{\\mathrm{d}t} \\approx 21{,}6\\text{ W}$.",
          "$W_m \\approx 13{,}5\\text{ J}$ và $\\dfrac{\\mathrm{d}W_m}{\\mathrm{d}t} \\approx 12{,}6\\text{ W}$.",
          "$W_m \\approx 2{,}70\\text{ J}$ và $\\dfrac{\\mathrm{d}W_m}{\\mathrm{d}t} \\approx 34{,}1\\text{ W}$.",
          "$W_m \\approx 5{,}39\\text{ J}$ và $\\dfrac{\\mathrm{d}W_m}{\\mathrm{d}t} \\approx 12{,}6\\text{ W}$."
        ],
        "answer": 3,
        "explanation": "Tại $t = \\tau = 0{,}50\\text{ s}$:\n- Cường độ dòng điện: $I(\\tau) = I_0(1 - e^{-1}) = 3{,}00\\cdot (1 - 0{,}3679) = 1{,}8963\\text{ A}$.\n- Năng lượng từ trường tích trữ trong cuộn cảm:\n$$W_m = \\frac{1}{2}L I(\\tau)^2 = \\frac{1}{2}\\cdot 3{,}00\\cdot (1{,}8963)^2 \\approx 5{,}394\\text{ J} \\approx 5{,}39\\text{ J}.$$\n- Điện áp trên cuộn cảm tại $t = \\tau$: $u_L(\\tau) = L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} = \\mathcal{E} e^{-1} = 18{,}0\\cdot 0{,}3679 = 6{,}622\\text{ V}$.\n- Tốc độ tích lũy năng lượng từ trường:\n$$\\frac{\\mathrm{d}W_m}{\\mathrm{d}t} = L I\\frac{\\mathrm{d}I}{\\mathrm{d}t} = I(\\tau)\\cdot u_L(\\tau) = 1{,}8963\\cdot 6{,}622 \\approx 12{,}56\\text{ W} \\approx 12{,}6\\text{ W}.$$"
      }
    ]
  },
  "part4": {
    "id": "p4",
    "title": "PHẦN IV. BÀI TẬP TỰ LUẬN CHUẨN FORM THI CK PH1120 (04 BÀI)",
    "essays": [
      {
        "num": 1,
        "title": "BÀI 1 (2,0 điểm – Halliday Ch. 30 P27)",
        "partA_prompt": "Phát biểu và viết biểu thức định luật Faraday–Lenz về cảm ứng điện từ. Từ đó thiết lập biểu thức tính tổng điện lượng cảm ứng $q$ dịch chuyển qua tiết diện vòng dây kín điện trở $R$ khi từ thông biến thiên từ $\\Phi_1$ đến $\\Phi_2$.",
        "partA_solution": "**1. Định luật Faraday–Lenz (0,5 điểm):**\n- **Phát biểu:** Khi từ thông $\\Phi_B$ gửi qua một mạch điện kín biến thiên theo thời gian, trong mạch xuất hiện suất điện động cảm ứng $\\mathcal{E}_c$ có độ lớn tỉ lệ với tốc độ biến thiên từ thông qua mạch; chiều của dòng điện cảm ứng sao cho từ trường cảm ứng do nó sinh ra chống lại sự biến thiên của từ thông ban đầu (quy tắc Lenz).\n- **Biểu thức:** Đối với mạch kín gồm $N$ vòng dây giống nhau:\n$$\\mathcal{E}_c = -N\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}.$$\n(Với 1 vòng dây kín: $\\mathcal{E}_c = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$.)\n\n**2. Thiết lập biểu thức tổng điện lượng cảm ứng $q$ (0,5 điểm):**\n- Xét vòng dây kín ($N=1$) có điện trở thuần $R$. Tại thời điểm $t$, cường độ dòng điện cảm ứng tức thời là:\n$$i_c(t) = \\frac{\\mathcal{E}_c(t)}{R} = -\\frac{1}{R}\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}.$$\n- Điện lượng nguyên tố dịch chuyển qua tiết diện dây trong khoảng thời gian $\\mathrm{d}t$ là $\\mathrm{d}q = i_c\\,\\mathrm{d}t = -\\dfrac{1}{R}\\mathrm{d}\\Phi_B$.\n- Khi từ thông biến thiên đơn điệu từ $\\Phi_1$ đến $\\Phi_2$ (từ $t_1$ đến $t_2$), lấy tích phân hai vế ta thu được độ lớn tổng điện lượng cảm ứng:\n$$q = \\left|\\int_{t_1}^{t_2} i_c\\,\\mathrm{d}t\\right| = \\left|-\\frac{1}{R}\\int_{\\Phi_1}^{\\Phi_2} \\mathrm{d}\\Phi_B\\right| = \\frac{|\\Phi_2 - \\Phi_1|}{R} = \\frac{|\\Delta\\Phi_B|}{R}.$$\n(Với cuộn $N$ vòng: $q = \\dfrac{N|\\Phi_2 - \\Phi_1|}{R}$. Tổng điện lượng $q$ chỉ phụ thuộc trạng thái đầu – cuối của từ thông và điện trở $R$, không phụ thuộc thời gian và tốc độ biến thiên.)",
        "partB_prompt": "Trong mặt phẳng $Oxy$, đặt một khung dây dẫn cứng hình vuông cạnh $a = 10{,}0\\text{ cm}$, điện trở $R = 0{,}40\\ \\Omega$ ở góc phần tư thứ nhất sao cho hai cạnh tựa dọc theo các tia $+Ox$ và $+Oy$ (như hình vẽ). Từ trường vuông góc ra ngoài mặt phẳng $Oxy$ ($\\odot$) có cảm ứng từ phụ thuộc đồng thời theo vị trí $y$ và thời gian $t$ với biểu thức $B(y, t) = c\\,t^2 y$, trong đó $c = 40{,}0\\text{ T}/(\\text{m}\\cdot\\text{s}^2)$, $t$ tính bằng $\\text{s}$ và $y$ tính bằng $\\text{m}$. Tính tại $t = 2{,}5\\text{ s}$:\n(i) Từ thông $\\Phi_B(t)$, suất điện động cảm ứng, cường độ và chiều dòng cảm ứng trong khung.\n(ii) Tổng điện lượng $q$ đã chạy qua một tiết diện dây từ $t = 0$ đến $t = 2{,}5\\text{ s}$.",
        "partB_figure": "assets/figs/ch6_p10_f12.png",
        "partB_solution": "**(i) Từ thông, suất điện động, cường độ và chiều dòng cảm ứng tại $t = 2{,}5\\text{ s}$ (0,7 điểm):**\n- Chọn chiều pháp tuyến dương $\\vec{n}$ hướng ra ngoài ($\\odot$, cùng chiều $\\vec{B}$). Chia khung vuông thành các dải ngang song song trục $Ox$ dài $a$, rộng $\\mathrm{d}y$ tại tung độ $y$ ($0 \\le y \\le a$), diện tích $\\mathrm{d}S = a\\,\\mathrm{d}y$:\n$$\\Phi_B(t) = \\int_0^a B(y, t)\\,a\\,\\mathrm{d}y = \\int_0^a c t^2 y\\,a\\,\\mathrm{d}y = c a t^2\\left.\\frac{y^2}{2}\\right|_0^a = \\frac{1}{2}c a^3 t^2.$$\nThay $c = 40{,}0\\text{ T}/(\\text{m}\\cdot\\text{s}^2)$, $a = 0{,}100\\text{ m}$:\n$$\\Phi_B(t) = \\frac{1}{2}\\cdot 40{,}0\\cdot (0{,}100)^3\\,t^2 = 0{,}0200\\,t^2\\text{ (Wb)}.$$\nTại $t = 2{,}5\\text{ s}$:\n$$\\Phi_B(2{,}5) = 0{,}0200\\cdot (2{,}5)^2 = 0{,}125\\text{ Wb} = 125\\text{ mWb}.$$\n- Suất điện động cảm ứng:\n$$\\mathcal{E}_c(t) = -\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} = -c a^3 t = -0{,}0400\\,t\\text{ (V)}.$$\nTại $t = 2{,}5\\text{ s}$: $|\\mathcal{E}_c| = 0{,}0400\\cdot 2{,}5 = 0{,}100\\text{ V} = 100\\text{ mV}$.\n- Cường độ dòng cảm ứng:\n$$I_c = \\frac{|\\mathcal{E}_c|}{R} = \\frac{0{,}100}{0{,}40} = 0{,}250\\text{ A} = 250\\text{ mA}.$$\n- **Chiều dòng cảm ứng:** Từ thông hướng ra ($\\odot$) đang tăng theo thời gian $\\Rightarrow \\vec{B}_c$ hướng vào trong ($\\otimes$) $\\Rightarrow$ theo quy tắc nắm tay phải, dòng $I_c$ chạy **cùng chiều kim đồng hồ**.\n\n**(ii) Tổng điện lượng $q$ từ $t = 0$ đến $t = 2{,}5\\text{ s}$ (0,3 điểm):**\nVì $\\Phi_B(t)$ tăng đơn điệu từ $\\Phi_B(0) = 0$ đến $\\Phi_B(2{,}5) = 0{,}125\\text{ Wb}$:\n$$q = \\frac{|\\Phi_B(2{,}5) - \\Phi_B(0)|}{R} = \\frac{0{,}125 - 0}{0{,}40} = 0{,}3125\\text{ C} = 312{,}5\\text{ mC}.$$"
      },
      {
        "num": 2,
        "title": "BÀI 2 (2,0 điểm – Mục 7.1 Maxwell–Faraday & Halliday §30-3)",
        "partA_prompt": "Trình bày Luận điểm I của Maxwell về điện trường xoáy và viết phương trình Maxwell–Faraday dạng tích phân. Nêu 3 điểm khác biệt cơ bản giữa điện trường tĩnh và điện trường xoáy.",
        "partA_solution": "**1. Luận điểm I của Maxwell & Phương trình Maxwell–Faraday (0,5 điểm):**\n- **Nội dung:** Mọi từ trường biến thiên theo thời gian đều sinh ra trong không gian xung quanh (kể cả trong chân không và môi trường cách điện) một điện trường xoáy cảm ứng $\\vec{E}_x$ có các đường sức là những đường cong khép kín.\n- **Phương trình Maxwell–Faraday dạng tích phân:** Lưu số của vectơ cường độ điện trường xoáy dọc theo một đường cong kín $(C)$ bất kỳ làm biên cho mặt $(S)$ bằng tốc độ giảm từ thông qua mặt $(S)$:\n$$\\oint_{(C)} \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} = -\\iint_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot\\mathrm{d}\\vec{S}.$$\n\n**2. Ba điểm khác biệt cơ bản giữa điện trường tĩnh ($\\vec{E}_t$) và điện trường xoáy ($\\vec{E}_x$) (0,5 điểm):**\n1. **Nguồn gốc sinh ra:** $\\vec{E}_t$ do các điện tích đứng yên sinh ra; còn $\\vec{E}_x$ do từ trường biến thiên theo thời gian ($\\partial\\vec{B}/\\partial t \\neq \\vec{0}$) sinh ra.\n2. **Hình dạng đường sức:** Đường sức của $\\vec{E}_t$ là các đường cong **hở** (bắt đầu từ điện tích dương, kết thúc ở điện tích âm hoặc ra vô cùng); còn đường sức của $\\vec{E}_x$ là các đường cong **khép kín** (không đầu, không cuối).\n3. **Tính chất thế & hàm thế $V$:** $\\vec{E}_t$ là trường thế ($\\oint \\vec{E}_t\\cdot\\mathrm{d}\\vec{\\ell} = 0$, tồn tại hàm thế vô hướng đơn trị $V$ sao cho $\\vec{E}_t = -\\nabla V$); còn $\\vec{E}_x$ **không phải trường thế** ($\\oint \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} \\neq 0$, không định nghĩa được hàm thế vô hướng $V$ đơn trị).",
        "partB_prompt": "Một ống dây trụ thẳng dài bán kính mặt cắt $R = 5{,}0\\text{ cm}$ chứa từ trường đều hướng vuông góc vào trong mặt giấy ($\\otimes$) và tăng đều với tốc độ $\\dfrac{\\mathrm{d}B}{\\mathrm{d}t} = 0{,}60\\text{ T/s}$.\n(i) Xác định giá trị cực đại của cường độ điện trường xoáy $E_{\\max}$ và cường độ dòng cảm ứng trong một vòng dây dẫn tròn đồng trục bán kính $r_0 = 8{,}0\\text{ cm}$, điện trở $R_0 = 0{,}50\\ \\Omega$.\n(ii) Đặt bên trong mặt cắt một thanh dẫn thẳng mảnh hở mạch $AB$ dài $L = 6{,}0\\text{ cm}$ cách tâm $O$ một đoạn $d = 4{,}0\\text{ cm}$ (như hình bên, hai đầu $A, B$ nằm đúng trên đường biên ống). Tính độ lớn suất điện động cảm ứng xuất hiện giữa hai đầu $A, B$ và cho biết đầu nào tích điện dương.",
        "partB_figure": "assets/figs/ch6_p10_f13.png",
        "partB_solution": "**(i) Tính $E_{\\max}$ và dòng cảm ứng trong vòng $r_0 = 8{,}0\\text{ cm}$ (0,5 điểm):**\n- Từ phương trình Maxwell–Faraday trên đường tròn đồng trục bán kính $r$:\n$$E_x(r) = \\begin{cases} \\dfrac{r}{2}\\dfrac{\\mathrm{d}B}{\\mathrm{d}t} & (r \\le R) \\\\[6pt] \\dfrac{R^2}{2r}\\dfrac{\\mathrm{d}B}{\\mathrm{d}t} & (r > R) \\end{cases}$$\n- Cường độ điện trường xoáy đạt cực đại ngay trên biên ống dây ($r = R = 0{,}050\\text{ m}$):\n$$E_{\\max} = \\frac{R}{2}\\frac{\\mathrm{d}B}{\\mathrm{d}t} = \\frac{0{,}050}{2}\\cdot 0{,}60 = 0{,}015\\text{ V/m} = 15{,}0\\text{ mV/m}.$$\n- Với vòng dây dẫn đồng trục bán kính $r_0 = 8{,}0\\text{ cm} > R$, toàn bộ từ thông biến thiên chỉ đi qua diện tích ống $\\pi R^2$:\n$$|\\mathcal{E}_c| = \\pi R^2\\frac{\\mathrm{d}B}{\\mathrm{d}t} = 3{,}14\\cdot (0{,}050)^2\\cdot 0{,}60 = 4{,}71\\cdot 10^{-3}\\text{ V} = 4{,}71\\text{ mV}.$$\n- Cường độ dòng cảm ứng chạy trong vòng $r_0$:\n$$I_0 = \\frac{|\\mathcal{E}_c|}{R_0} = \\frac{4{,}71\\text{ mV}}{0{,}50\\ \\Omega} = 9{,}42\\text{ mA}.$$\n\n**(ii) Suất điện động trên thanh hở mạch $AB$ và cực tính (0,5 điểm):**\n- Kiểm tra hình học: $\\sqrt{d^2 + (L/2)^2} = \\sqrt{4{,}0^2 + 3{,}0^2} = 5{,}0\\text{ cm} = R$ (đúng hai đầu $A, B$ nằm trên biên ống).\n- Xét vòng tam giác kín $OABO$: dọc hai đoạn bán kính $OA$ và $BO$, vectơ $\\vec{E}_x$ tiếp tuyến đường tròn nên luôn **vuông góc** với $\\mathrm{d}\\vec{\\ell}$ ($\\int_O^A \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = \\int_B^O \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = 0$). Áp dụng phương trình Maxwell–Faraday cho tam giác $OABO$:\n$$|\\mathcal{E}_{AB}| = \\left|\\int_A^B \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell}\\right| = S_{\\triangle OAB}\\frac{\\mathrm{d}B}{\\mathrm{d}t} = \\left(\\frac{1}{2}L d\\right)\\frac{\\mathrm{d}B}{\\mathrm{d}t}.$$\nThay $L = 0{,}060\\text{ m}$, $d = 0{,}040\\text{ m}$, $\\dfrac{\\mathrm{d}B}{\\mathrm{d}t} = 0{,}60\\text{ T/s}$:\n$$S_{\\triangle OAB} = \\frac{1}{2}\\cdot 0{,}060\\cdot 0{,}040 = 1{,}20\\cdot 10^{-3}\\text{ m}^2 \\implies |\\mathcal{E}_{AB}| = 1{,}20\\cdot 10^{-3}\\cdot 0{,}60 = 0{,}720\\text{ mV}.$$\n- **Xác định đầu tích điện dương:** Vì $\\vec{B}$ hướng vào trong ($\\otimes$) và đang tăng, theo quy tắc Lenz đường sức điện trường xoáy $\\vec{E}_x$ hướng **ngược chiều kim đồng hồ**. Trên đoạn dây $AB$ ở nửa dưới hình tròn ($A$ bên trái, $B$ bên phải), hình chiếu của $\\vec{E}_x$ dọc theo thanh hướng từ **$A$ sang $B$**, đẩy điện tích dương về phía $B$ (đẩy electron tự do về phía $A$). Vậy **đầu $B$ tích điện dương** ($V_B > V_A$)."
      },
      {
        "num": 3,
        "title": "BÀI 3 (2,0 điểm – Câu 18 Đề cương PH1120 & Giancoli P50 / Halliday P78)",
        "partA_prompt": "Định nghĩa hiện tượng tự cảm, độ tự cảm $L$. Thiết lập biểu thức cường độ dòng điện tức thời $I(t)$ khi ngắt nguồn điện nối tắt một mạch $RL$ nối tiếp và giải thích ngắn gọn bản chất hiệu ứng bề mặt (skin effect).",
        "partA_solution": "**1. Định nghĩa hiện tượng tự cảm và độ tự cảm $L$ (0,35 điểm):**\n- **Hiện tượng tự cảm** là hiện tượng cảm ứng điện từ xảy ra trong chính một mạch điện khi cường độ dòng điện chạy trong mạch đó biến thiên theo thời gian, làm từ thông riêng $\\Phi_L$ gửi qua mạch biến thiên theo.\n- **Độ tự cảm $L$** của mạch là hệ số tỉ lệ giữa từ thông riêng $\\Phi_L$ và cường độ dòng điện $I$ (khi không có vật liệu sắt từ bão hòa): $\\Phi_L = LI \\Rightarrow L = \\dfrac{\\Phi_L}{I}$ (đơn vị SI là Henry, $\\text{H}$). Suất điện động tự cảm: $\\mathcal{E}_{tc} = -L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t}$.\n\n**2. Thiết lập $I(t)$ khi ngắt nguồn nối tắt mạch $RL$ nối tiếp (0,4 điểm):**\n- Giả sử trước thời điểm $t = 0$, trong mạch có dòng ổn định $I(0) = I_0$. Tại $t = 0$, ngắt nguồn và nối tắt mạch kín chỉ còn $R$ và $L$.\n- Phương trình định luật Ohm–Faraday cho vòng kín:\n$$I R = \\mathcal{E}_{tc} = -L\\frac{\\mathrm{d}I}{\\mathrm{d}t} \\implies \\frac{\\mathrm{d}I}{I} = -\\frac{R}{L}\\mathrm{d}t.$$\n- Lấy tích phân hai vế từ $(t=0, I=I_0)$ đến $(t, I)$:\n$$\\int_{I_0}^I \\frac{\\mathrm{d}I}{I} = -\\frac{R}{L}\\int_0^t \\mathrm{d}t \\implies \\ln\\frac{I}{I_0} = -\\frac{R}{L}t \\implies I(t) = I_0 e^{-t/\\tau},\\quad \\text{với } \\tau = \\frac{L}{R}.$$\n\n**3. Giải thích bản chất hiệu ứng bề mặt – Skin effect (0,25 điểm):**\n- Khi dòng điện xoay chiều tần số cao chạy qua dây dẫn trụ đặc, các lớp dòng ở gần trục dây bị bao bọc bởi từ thông biến thiên mạnh hơn so với lớp ngoài, nên chịu suất điện động tự cảm cản trở lớn hơn nhiều.\n- Hệ quả là dòng điện tập trung chủ yếu ở lớp mỏng sát bề mặt ngoài của dây, làm giảm tiết diện dẫn hiệu dụng và tăng điện trở biểu kiến theo tần số.",
        "partB_prompt": "Một ống dây trụ thẳng dài lõi không khí chiều dài $\\ell = 40{,}0\\text{ cm}$, bán kính $r = 2{,}5\\text{ cm}$, gồm $N = 2\\,000$ vòng dây quấn đều và có điện trở thuần của dây quấn là $r_0 = 2{,}0\\ \\Omega$. Mắc ống dây nối tiếp với điện trở ngoài $R = 8{,}0\\ \\Omega$ vào nguồn một chiều lý tưởng $\\mathcal{E} = 20{,}0\\text{ V}$ qua khóa $K$ (đóng ở $t = 0$). Tính:\n(i) Độ tự cảm $L$ của ống dây và hằng số thời gian $\\tau$ của mạch.\n(ii) Tốc độ tăng dòng điện $\\dfrac{\\mathrm{d}I}{\\mathrm{d}t}$ ngay tại $t = 0^+$ và tại thời điểm dòng điện đạt $I_1 = 1{,}20\\text{ A}$.\n(iii) Khoảng thời gian $t_1$ tính từ lúc đóng khóa để dòng điện đạt $I_1 = 1{,}20\\text{ A}$.",
        "partB_figure": null,
        "partB_solution": "**(i) Độ tự cảm $L$ và hằng số thời gian $\\tau$ (0,35 điểm):**\n- Diện tích tiết diện ống: $S = \\pi r^2 = 3{,}14\\cdot (0{,}025)^2 = 1{,}9625\\cdot 10^{-3}\\text{ m}^2$.\n- Độ tự cảm của ống dây lõi không khí:\n$$L = \\mu_0\\frac{N^2 S}{\\ell} = 4\\cdot 3{,}14\\cdot 10^{-7}\\cdot \\frac{2000^2\\cdot 1{,}9625\\cdot 10^{-3}}{0{,}400} \\approx 24{,}65\\cdot 10^{-3}\\text{ H} \\approx 24{,}6\\text{ mH}$$\n(với $\\pi$ chính xác cho $L \\approx 24{,}67\\text{ mH}$).\n- Tổng điện trở toàn mạch: $R_{\\text{tổng}} = R + r_0 = 8{,}0 + 2{,}0 = 10{,}0\\ \\Omega$.\n- Hằng số thời gian của mạch:\n$$\\tau = \\frac{L}{R_{\\text{tổng}}} = \\frac{24{,}65\\cdot 10^{-3}}{10{,}0} \\approx 2{,}465\\text{ ms} \\approx 2{,}47\\text{ ms}.$$\n\n**(ii) Tốc độ tăng dòng $\\dfrac{\\mathrm{d}I}{\\mathrm{d}t}$ tại $t = 0^+$ và khi $I_1 = 1{,}20\\text{ A}$ (0,35 điểm):**\n- Từ phương trình mạch $\\mathcal{E} = I R_{\\text{tổng}} + L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} \\implies \\dfrac{\\mathrm{d}I}{\\mathrm{d}t} = \\dfrac{\\mathcal{E} - I R_{\\text{tổng}}}{L}$.\n- Tại $t = 0^+$ ($I = 0$):\n$$\\left(\\frac{\\mathrm{d}I}{\\mathrm{d}t}\\right)_{0^+} = \\frac{\\mathcal{E}}{L} = \\frac{20{,}0}{24{,}65\\cdot 10^{-3}} \\approx 811\\text{ A/s}.$$\n- Tại thời điểm dòng đạt $I_1 = 1{,}20\\text{ A}$:\n$$\\left(\\frac{\\mathrm{d}I}{\\mathrm{d}t}\\right)_{1} = \\frac{20{,}0 - 1{,}20\\cdot 10{,}0}{24{,}65\\cdot 10^{-3}} = \\frac{8{,}0}{24{,}65\\cdot 10^{-3}} \\approx 325\\text{ A/s}.$$\n\n**(iii) Thời gian $t_1$ để dòng đạt $I_1 = 1{,}20\\text{ A}$ (0,3 điểm):**\n- Cường độ dòng ổn định: $I_0 = \\dfrac{\\mathcal{E}}{R_{\\text{tổng}}} = \\dfrac{20{,}0}{10{,}0} = 2{,}00\\text{ A}$.\n- Áp dụng $I_1 = I_0(1 - e^{-t_1/\\tau})$:\n$$\\frac{I_1}{I_0} = \\frac{1{,}20}{2{,}00} = 0{,}60 \\implies e^{-t_1/\\tau} = 0{,}40 \\implies t_1 = \\tau\\ln(2{,}5) = 2{,}465\\cdot 0{,}9163 \\approx 2{,}26\\text{ ms}.$$"
      },
      {
        "num": 4,
        "title": "BÀI 4 (2,0 điểm – Câu 19 Đề cương PH1120 & Halliday §30-7 / P43)",
        "partA_prompt": "Thiết lập biểu thức năng lượng từ trường $W_m = \\dfrac{1}{2}LI^2$ tích trữ trong ống dây thẳng dài và suy ra biểu thức mật độ năng lượng từ trường $w_m = \\dfrac{B^2}{2\\mu\\mu_0}$ cho một từ trường bất kỳ.",
        "partA_solution": "**1. Thiết lập năng lượng từ trường $W_m = \\dfrac{1}{2}LI^2$ (0,5 điểm):**\n- Xét mạch gồm nguồn không đổi $\\mathcal{E}$, điện trở $R$ và ống dây tự cảm $L$. Khi đóng mạch, dòng điện $i$ tăng từ $0$ đến giá trị ổn định $I$. Từ phương trình mạch $\\mathcal{E} = iR + L\\dfrac{\\mathrm{d}i}{\\mathrm{d}t}$, nhân hai vế với $i\\,\\mathrm{d}t$:\n$$\\mathcal{E}i\\,\\mathrm{d}t = i^2 R\\,\\mathrm{d}t + Li\\,\\mathrm{d}i.$$\n- Trong đó: $\\mathcal{E}i\\,\\mathrm{d}t$ là công nguyên tố của nguồn, $i^2 R\\,\\mathrm{d}t$ là nhiệt lượng Joule tỏa ra trên $R$, còn phần công thắng lại suất điện động tự cảm $\\mathrm{d}W_m = -\\mathcal{E}_{tc}i\\,\\mathrm{d}t = Li\\,\\mathrm{d}i$ tích trữ dưới dạng năng lượng từ trường trong ống dây.\n- Lấy tích phân từ $0$ đến $I$:\n$$W_m = \\int_0^I Li\\,\\mathrm{d}i = \\frac{1}{2}LI^2.$$\n\n**2. Suy ra mật độ năng lượng từ trường $w_m$ (0,5 điểm):**\n- Xét ống dây trụ thẳng dài đồng nhất chiều dài $\\ell$, tiết diện $S$ (thể tích lõi $V = S\\ell$), mật độ vòng $n = N/\\ell$, lõi từ môi đồng chất độ từ thẩm $\\mu$:\n$$L = \\mu\\mu_0 n^2 V,\\quad B = \\mu\\mu_0 n I \\implies I = \\frac{B}{\\mu\\mu_0 n}.$$\n- Thay vào biểu thức $W_m$:\n$$W_m = \\frac{1}{2}\\left(\\mu\\mu_0 n^2 V\\right)\\left(\\frac{B}{\\mu\\mu_0 n}\\right)^2 = \\frac{B^2}{2\\mu\\mu_0}V.$$\n- Vì từ trường trong lòng ống dây thẳng dài là đều, năng lượng phân bố đồng đều trong thể tích $V$. Vậy mật độ năng lượng từ trường là:\n$$w_m = \\frac{\\mathrm{d}W_m}{\\mathrm{d}V} = \\frac{B^2}{2\\mu\\mu_0} = \\frac{1}{2}\\mu\\mu_0 H^2 = \\frac{1}{2}\\vec{B}\\cdot\\vec{H}.$$\nBiểu thức này đúng tổng quát cho mọi từ trường bất kỳ (kể cả không đều và biến thiên theo thời gian).",
        "partB_prompt": "Một đoạn cáp đồng trục thẳng dài $\\ell = 10{,}0\\text{ m}$ đặt trong không khí gồm lõi trụ đặc bán kính $R_1 = 2{,}0\\text{ mm}$ mang dòng điện $I = 15{,}0\\text{ A}$ dọc theo trục và vỏ trụ mỏng đồng trục bán kính $R_2 = 10{,}0\\text{ mm}$ dẫn dòng hồi tiếp $I$ ngược chiều (xem mặt cắt như hình vẽ; coi dòng điện chỉ phân bố trên bề mặt ngoài lõi trong nên bỏ qua từ thông bên trong lõi $r < R_1$).\n(i) Áp dụng định lý Ampère về dòng toàn phần tìm cảm ứng từ $B(r)$ tại khoảng không gian $R_1 < r < R_2$.\n(ii) Bằng cách tích phân mật độ năng lượng từ trường $w_m$, tính tổng năng lượng từ trường $W_m$ tích trữ trong cáp và suy ra độ tự cảm trên mỗi mét dài $L/\\ell$ của cáp.",
        "partB_figure": "assets/figs/ch6_p11_f14.png",
        "partB_solution": "**(i) Tìm cảm ứng từ $B(r)$ trong khoảng $R_1 < r < R_2$ (0,35 điểm):**\n- Do tính đối xứng trụ, các đường sức từ là các đường tròn đồng tâm nằm trong mặt phẳng vuông góc với trục cáp. Chọn đường cong Ampère $(C)$ là đường tròn đồng trục bán kính $r$ ($R_1 < r < R_2$), khi đó tổng dòng điện xuyên qua $(C)$ chỉ là dòng $I$ trên lõi trong.\n- Áp dụng định lý Ampère về dòng toàn phần:\n$$\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = \\mu_0 I \\implies B(r)\\cdot 2\\pi r = \\mu_0 I \\implies B(r) = \\frac{\\mu_0 I}{2\\pi r}.$$\nThay số: $B(r) = \\dfrac{2\\cdot 10^{-7}\\cdot 15{,}0}{r} = \\dfrac{3{,}00\\cdot 10^{-6}}{r}\\text{ (T)}$ (với $r$ tính bằng $\\text{m}$).\n(Ngoài vỏ $r > R_2$, tổng dòng xuyên qua đường tròn Ampère bằng $I - I = 0 \\Rightarrow B = 0$; trong lõi $r < R_1$, đề cho bỏ qua từ trường nên $B = 0$.)\n\n**(ii) Tích phân mật độ năng lượng $w_m$ tìm $W_m$ và $L/\\ell$ (0,65 điểm):**\n- Mật độ năng lượng từ trường trong không khí ($\\mu = 1$) tại khoảng cách $r$:\n$$w_m(r) = \\frac{B(r)^2}{2\\mu_0} = \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0 I}{2\\pi r}\\right)^2 = \\frac{\\mu_0 I^2}{8\\pi^2 r^2}.$$\n- Xét lớp vỏ trụ đồng trục mỏng bán kính $r$, bề dày $\\mathrm{d}r$, dài $\\ell$, có thể tích nguyên tố $\\mathrm{d}V = 2\\pi r\\ell\\,\\mathrm{d}r$. Năng lượng từ trường trong lớp vỏ đó là:\n$$\\mathrm{d}W_m = w_m(r)\\,\\mathrm{d}V = \\frac{\\mu_0 I^2}{8\\pi^2 r^2}\\cdot 2\\pi r\\ell\\,\\mathrm{d}r = \\frac{\\mu_0 I^2\\ell}{4\\pi}\\frac{\\mathrm{d}r}{r}.$$\n- Tích phân từ $R_1$ đến $R_2$:\n$$W_m = \\frac{\\mu_0 I^2\\ell}{4\\pi}\\int_{R_1}^{R_2} \\frac{\\mathrm{d}r}{r} = \\frac{\\mu_0 I^2\\ell}{4\\pi}\\ln\\frac{R_2}{R_1}.$$\nThay $\\dfrac{\\mu_0}{4\\pi} = 10^{-7}\\text{ H/m}$, $I = 15{,}0\\text{ A}$, $\\ell = 10{,}0\\text{ m}$, $\\dfrac{R_2}{R_1} = \\dfrac{10{,}0}{2{,}0} = 5$:\n$$W_m = 10^{-7}\\cdot 15{,}0^2\\cdot 10{,}0\\cdot \\ln 5 = 2{,}25\\cdot 10^{-4}\\cdot 1{,}6094 \\approx 3{,}62\\cdot 10^{-4}\\text{ J} = 0{,}362\\text{ mJ}.$$\n- Từ $W_m = \\dfrac{1}{2}LI^2$, suy ra độ tự cảm trên mỗi mét dài của cáp:\n$$\\frac{L}{\\ell} = \\frac{2W_m}{I^2\\ell} = \\frac{\\mu_0}{2\\pi}\\ln\\frac{R_2}{R_1} = 2\\cdot 10^{-7}\\cdot \\ln 5 \\approx 3{,}22\\cdot 10^{-7}\\text{ H/m} = 0{,}322\\ \\mu\\text{H/m}.$$"
      }
    ],
    "questions": [
      {
        "id": "ch6_p4_q1",
        "num": 1,
        "source": "Phần IV – Bài 1a (Lý thuyết Faraday–Lenz)",
        "level": "M1",
        "passageId": null,
        "question": "Từ định luật Faraday–Lenz cho một vòng dây kín có điện trở $R$, tổng điện lượng cảm ứng $q$ dịch chuyển qua tiết diện dây khi từ thông biến thiên đơn điệu từ $\\Phi_1$ đến $\\Phi_2$ phụ thuộc vào những đại lượng nào sau đây?",
        "figure": null,
        "options": [
          "Tỉ lệ nghịch với thời gian biến thiên $\\Delta t$ và điện trở $R$.",
          "Tỉ lệ thuận với tốc độ biến thiên từ thông $\\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|$ và điện trở $R$.",
          "Chỉ phụ thuộc độ biến thiên từ thông $|\\Phi_2 - \\Phi_1|$ và điện trở $R$, không phụ thuộc thời gian biến thiên $\\Delta t$.",
          "Tỉ lệ thuận với $\\Delta t$ và độ lớn $|\\Phi_2 - \\Phi_1|$."
        ],
        "answer": 2,
        "explanation": "Từ $i_c = -\\dfrac{1}{R}\\dfrac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} \\Rightarrow q = \\left|\\int i_c\\,\\mathrm{d}t\\right| = \\dfrac{|\\Phi_2 - \\Phi_1|}{R}$, tổng điện lượng cảm ứng $q$ **chỉ phụ thuộc** độ biến thiên từ thông đầu – cuối và điện trở $R$, hoàn toàn không phụ thuộc vào thời gian $\\Delta t$."
      },
      {
        "id": "ch6_p4_q2",
        "num": 2,
        "source": "Phần IV – Bài 1b [Halliday Ch. 30 P27]",
        "level": "M3",
        "passageId": null,
        "question": "Khung vuông cạnh $a = 10{,}0\\text{ cm}$, điện trở $R = 0{,}40\\ \\Omega$ đặt ở góc phần tư thứ nhất trên $Oxy$ (như hình vẽ) trong từ trường hướng ra ($\\odot$) có $B(y, t) = 40{,}0\\,t^2 y$ (SI). Tại thời điểm $t = 2{,}5\\text{ s}$, cường độ dòng cảm ứng $I_c$, chiều dòng cảm ứng và tổng điện lượng $q$ đã chạy qua dây từ $t = 0$ đến $t = 2{,}5\\text{ s}$ lần lượt là",
        "figure": "assets/figs/ch6_p10_f12.png",
        "options": [
          "$I_c = 250\\text{ mA}$ (cùng chiều kim đồng hồ); $q = 312{,}5\\text{ mC}$.",
          "$I_c = 250\\text{ mA}$ (ngược chiều kim đồng hồ); $q = 312{,}5\\text{ mC}$.",
          "$I_c = 500\\text{ mA}$ (cùng chiều kim đồng hồ); $q = 625\\text{ mC}$.",
          "$I_c = 125\\text{ mA}$ (cùng chiều kim đồng hồ); $q = 156\\text{ mC}$."
        ],
        "answer": 0,
        "explanation": "Lấy tích phân theo $y$ từ $0$ đến $a$: $\\Phi_B(t) = \\int_0^a (c t^2 y) a\\,\\mathrm{d}y = \\dfrac{1}{2}c a^3 t^2 = 0{,}0200\\,t^2\\text{ Wb}$.\n- Tại $t = 2{,}5\\text{ s}$: $\\Phi_B(2{,}5) = 0{,}125\\text{ Wb}$; $|\\mathcal{E}_c| = c a^3 t = 0{,}0400\\cdot 2{,}5 = 0{,}100\\text{ V} \\Rightarrow I_c = \\dfrac{0{,}100}{0{,}40} = 0{,}250\\text{ A} = 250\\text{ mA}$.\n- Từ thông hướng ra ($\\odot$) đang tăng $\\Rightarrow \\vec{B}_c$ hướng vào ($\\otimes$) $\\Rightarrow$ dòng chạy **cùng chiều kim đồng hồ**.\n- Điện lượng từ $t = 0$ đến $t = 2{,}5\\text{ s}$: $q = \\dfrac{\\Phi_B(2{,}5) - 0}{R} = \\dfrac{0{,}125}{0{,}40} = 0{,}3125\\text{ C} = 312{,}5\\text{ mC}$."
      },
      {
        "id": "ch6_p4_q3",
        "num": 3,
        "source": "Phần IV – Bài 2a (Luận điểm I Maxwell)",
        "level": "M1",
        "passageId": null,
        "question": "Phương trình Maxwell–Faraday dạng tích phân mô tả Luận điểm I của Maxwell về điện trường xoáy được viết chính xác là",
        "figure": null,
        "options": [
          "$\\displaystyle\\oint_{(S)} \\vec{E}_x\\cdot\\mathrm{d}\\vec{S} = -\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t}$.",
          "$\\displaystyle\\oint_{(C)} \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = 0$.",
          "$\\displaystyle\\oint_{(C)} \\vec{B}\\cdot\\mathrm{d}\\vec{\\ell} = -\\iint_{(S)} \\frac{\\partial\\vec{E}_x}{\\partial t}\\cdot\\mathrm{d}\\vec{S}$.",
          "$\\displaystyle\\oint_{(C)} \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\iint_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot\\mathrm{d}\\vec{S}$."
        ],
        "answer": 3,
        "explanation": "Luận điểm I Maxwell biểu diễn bằng phương trình Maxwell–Faraday dạng tích phân:\n$$\\oint_{(C)} \\vec{E}_x\\cdot\\mathrm{d}\\vec{\\ell} = -\\frac{\\mathrm{d}\\Phi_B}{\\mathrm{d}t} = -\\iint_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot\\mathrm{d}\\vec{S}.$$"
      },
      {
        "id": "ch6_p4_q4",
        "num": 4,
        "source": "Phần IV – Bài 2b [Halliday §30-3]",
        "level": "M3",
        "passageId": null,
        "question": "Ống dây trụ thẳng dài bán kính $R = 5{,}0\\text{ cm}$ chứa từ trường đều hướng vào trong ($\\otimes$) tăng đều $\\dfrac{\\mathrm{d}B}{\\mathrm{d}t} = 0{,}60\\text{ T/s}$. Đặt bên trong mặt cắt một thanh dẫn thẳng mảnh hở mạch $AB$ dài $L = 6{,}0\\text{ cm}$ cách tâm $O$ đoạn $d = 4{,}0\\text{ cm}$ ($A$ bên trái, $B$ bên phải như hình vẽ). Giá trị $E_{\\max}$, cường độ dòng $I_0$ trong vòng tròn đồng trục $r_0 = 8{,}0\\text{ cm}$ ($R_0 = 0{,}50\\ \\Omega$) và suất điện động cùng cực dương trên thanh $AB$ lần lượt là",
        "figure": "assets/figs/ch6_p10_f13.png",
        "options": [
          "$E_{\\max} = 15{,}0\\text{ mV/m}$; $I_0 = 9{,}42\\text{ mA}$; $|\\mathcal{E}_{AB}| = 0{,}720\\text{ mV}$ và đầu $A$ tích điện dương.",
          "$E_{\\max} = 15{,}0\\text{ mV/m}$; $I_0 = 9{,}42\\text{ mA}$; $|\\mathcal{E}_{AB}| = 0{,}720\\text{ mV}$ và đầu $B$ tích điện dương.",
          "$E_{\\max} = 15{,}0\\text{ mV/m}$; $I_0 = 24{,}1\\text{ mA}$; $|\\mathcal{E}_{AB}| = 1{,}44\\text{ mV}$ và đầu $B$ tích điện dương.",
          "$E_{\\max} = 30{,}0\\text{ mV/m}$; $I_0 = 9{,}42\\text{ mA}$; $|\\mathcal{E}_{AB}| = 0{,}720\\text{ mV}$ và đầu $A$ tích điện dương."
        ],
        "answer": 1,
        "explanation": "- $E_{\\max} = \\dfrac{R}{2}\\dfrac{\\mathrm{d}B}{\\mathrm{d}t} = \\dfrac{0{,}050}{2}\\cdot 0{,}60 = 15{,}0\\text{ mV/m}$.\n- Dòng cảm ứng trong vòng ngoài $r_0 > R$: $I_0 = \\dfrac{\\pi R^2}{R_0}\\dfrac{\\mathrm{d}B}{\\mathrm{d}t} = \\dfrac{3{,}14\\cdot 0{,}050^2\\cdot 0{,}60}{0{,}50} = 9{,}42\\text{ mA}$.\n- Thanh hở mạch $AB$: khép kín tam giác $OABO$ với $S_{\\triangle OAB} = \\dfrac{1}{2}Ld = 1{,}20\\cdot 10^{-3}\\text{ m}^2 \\Rightarrow |\\mathcal{E}_{AB}| = S_{\\triangle OAB}\\dfrac{\\mathrm{d}B}{\\mathrm{d}t} = 0{,}720\\text{ mV}$.\n- Do $\\vec{B}$ vào ($\\otimes$) tăng $\\Rightarrow \\vec{E}_x$ ngược chiều kim đồng hồ $\\Rightarrow$ dọc đoạn $AB$ ở nửa dưới, $\\vec{E}_x$ hướng từ $A$ sang $B$ $\\Rightarrow$ **đầu $B$ tích điện dương**."
      },
      {
        "id": "ch6_p4_q5",
        "num": 5,
        "source": "Phần IV – Bài 3a (Câu 18 Đề cương PH1120)",
        "level": "M1",
        "passageId": null,
        "question": "Khi ngắt nguồn và nối tắt một mạch $RL$ nối tiếp đang có dòng ổn định $I_0$ tại thời điểm $t = 0$, biểu thức dòng điện tức thời $I(t)$ suy ra từ phương trình $IR + L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} = 0$ là",
        "figure": null,
        "options": [
          "$I(t) = I_0\\left(1 - e^{-Rt/L}\\right)$.",
          "$I(t) = I_0 e^{-Rt/L}$.",
          "$I(t) = I_0 e^{-Lt/R}$.",
          "$I(t) = I_0\\left(1 - \\dfrac{R}{L}t\\right)$."
        ],
        "answer": 1,
        "explanation": "Từ $IR = -L\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} \\Rightarrow \\dfrac{\\mathrm{d}I}{I} = -\\dfrac{R}{L}\\mathrm{d}t$. Lấy tích phân từ $(0, I_0)$ đến $(t, I)$ thu được:\n$$I(t) = I_0 e^{-Rt/L} = I_0 e^{-t/\\tau}\\quad \\left(\\tau = \\frac{L}{R}\\right).$$"
      },
      {
        "id": "ch6_p4_q6",
        "num": 6,
        "source": "Phần IV – Bài 3b [Giancoli P50 / Halliday P78]",
        "level": "M3",
        "passageId": null,
        "question": "Ống dây lõi không khí dài $\\ell = 40{,}0\\text{ cm}$, bán kính $r = 2{,}5\\text{ cm}$, $N = 2\\,000$ vòng, điện trở trong $r_0 = 2{,}0\\ \\Omega$, mắc nối tiếp với $R = 8{,}0\\ \\Omega$ vào nguồn lý tưởng $\\mathcal{E} = 20{,}0\\text{ V}$ (đóng khóa ở $t = 0$). Giá trị hằng số thời gian $\\tau$, tốc độ tăng dòng $\\dfrac{\\mathrm{d}I}{\\mathrm{d}t}$ khi dòng đạt $I_1 = 1{,}20\\text{ A}$ và thời gian $t_1$ để dòng đạt $I_1 = 1{,}20\\text{ A}$ lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$\\tau \\approx 2{,}47\\text{ ms}$; $\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} \\approx 325\\text{ A/s}$; $t_1 \\approx 1{,}71\\text{ ms}$.",
          "$\\tau \\approx 3{,}08\\text{ ms}$; $\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} \\approx 422\\text{ A/s}$; $t_1 \\approx 2{,}82\\text{ ms}$.",
          "$\\tau \\approx 2{,}47\\text{ ms}$; $\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} \\approx 811\\text{ A/s}$; $t_1 \\approx 1{,}48\\text{ ms}$.",
          "$\\tau \\approx 2{,}47\\text{ ms}$; $\\dfrac{\\mathrm{d}I}{\\mathrm{d}t} \\approx 325\\text{ A/s}$; $t_1 \\approx 2{,}26\\text{ ms}$."
        ],
        "answer": 3,
        "explanation": "- $L = \\mu_0\\dfrac{N^2\\pi r^2}{\\ell} \\approx 24{,}65\\text{ mH}$; $R_{\\text{tổng}} = R + r_0 = 10{,}0\\ \\Omega \\Rightarrow \\tau = \\dfrac{L}{R_{\\text{tổng}}} \\approx 2{,}47\\text{ ms}$.\n- Dòng ổn định $I_0 = \\dfrac{20{,}0}{10{,}0} = 2{,}00\\text{ A}$. Tại $I_1 = 1{,}20\\text{ A}$:\n$$\\frac{\\mathrm{d}I}{\\mathrm{d}t} = \\frac{\\mathcal{E} - I_1 R_{\\text{tổng}}}{L} = \\frac{20{,}0 - 12{,}0}{24{,}65\\cdot 10^{-3}} \\approx 325\\text{ A/s}.$$\n- Thời gian $t_1$: $\\dfrac{I_1}{I_0} = 0{,}60 \\Rightarrow e^{-t_1/\\tau} = 0{,}40 \\Rightarrow t_1 = \\tau\\ln(2{,}5) \\approx 2{,}26\\text{ ms}$."
      },
      {
        "id": "ch6_p4_q7",
        "num": 7,
        "source": "Phần IV – Bài 4a (Câu 19 Đề cương PH1120)",
        "level": "M2",
        "passageId": null,
        "question": "Khi đã thiết lập được biểu thức mật độ năng lượng từ trường $w_m = \\dfrac{B^2}{2\\mu\\mu_0}$ cho một miền không gian bất kỳ, phương pháp năng lượng cho phép xác định độ tự cảm $L$ của một cấu trúc dây dẫn bất kỳ (như cáp đồng trục, hai dây song song) theo công thức nào?",
        "figure": null,
        "options": [
          "$L = \\dfrac{2W_m}{I^2} = \\dfrac{2}{I^2}\\displaystyle\\iiint_V w_m\\,\\mathrm{d}V$.",
          "$L = \\dfrac{W_m}{2I^2} = \\dfrac{1}{2I^2}\\displaystyle\\iiint_V w_m\\,\\mathrm{d}V$.",
          "$L = \\dfrac{2W_m}{I}$.",
          "$L = w_m I^2$."
        ],
        "answer": 0,
        "explanation": "Tổng năng lượng từ trường tích trữ trong toàn không gian là $W_m = \\iiint_V w_m\\,\\mathrm{d}V = \\dfrac{1}{2}LI^2$. Từ đó rút ra ngay công thức tính độ tự cảm theo phương pháp năng lượng:\n$$L = \\frac{2W_m}{I^2} = \\frac{2}{I^2}\\iiint_V w_m\\,\\mathrm{d}V.$$"
      },
      {
        "id": "ch6_p4_q8",
        "num": 8,
        "source": "Phần IV – Bài 4b [Halliday §30-7 / P43]",
        "level": "M3",
        "passageId": null,
        "question": "Một đoạn cáp đồng trục dài $\\ell = 10{,}0\\text{ m}$ trong không khí gồm lõi trụ bán kính $R_1 = 2{,}0\\text{ mm}$ mang dòng $I = 15{,}0\\text{ A}$ và vỏ trụ mỏng đồng trục bán kính $R_2 = 10{,}0\\text{ mm}$ dẫn dòng hồi tiếp $I$ ngược chiều (như hình vẽ, bỏ qua từ trường trong lõi $r < R_1$). Tổng năng lượng từ trường $W_m$ tích trữ trong đoạn cáp và độ tự cảm trên mỗi mét dài $L/\\ell$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch6_p11_f14.png",
        "options": [
          "$W_m \\approx 0{,}181\\text{ mJ}$; $L/\\ell \\approx 0{,}161\\ \\mu\\text{H/m}$.",
          "$W_m \\approx 0{,}724\\text{ mJ}$; $L/\\ell \\approx 0{,}644\\ \\mu\\text{H/m}$.",
          "$W_m \\approx 0{,}362\\text{ mJ}$; $L/\\ell \\approx 0{,}322\\ \\mu\\text{H/m}$.",
          "$W_m \\approx 0{,}362\\text{ mJ}$; $L/\\ell \\approx 3{,}22\\ \\mu\\text{H/m}$."
        ],
        "answer": 2,
        "explanation": "Trong khoảng $R_1 < r < R_2$: $B(r) = \\dfrac{\\mu_0 I}{2\\pi r}$ và $w_m(r) = \\dfrac{B^2}{2\\mu_0} = \\dfrac{\\mu_0 I^2}{8\\pi^2 r^2}$.\nTích phân với $\\mathrm{d}V = 2\\pi r\\ell\\,\\mathrm{d}r$:\n$$W_m = \\frac{\\mu_0 I^2\\ell}{4\\pi}\\ln\\frac{R_2}{R_1} = 10^{-7}\\cdot 15{,}0^2\\cdot 10{,}0\\cdot \\ln 5 \\approx 3{,}62\\cdot 10^{-4}\\text{ J} = 0{,}362\\text{ mJ}.$$\nĐộ tự cảm trên mỗi mét dài:\n$$\\frac{L}{\\ell} = \\frac{2W_m}{I^2\\ell} = \\frac{\\mu_0}{2\\pi}\\ln\\frac{R_2}{R_1} = 2\\cdot 10^{-7}\\cdot \\ln 5 \\approx 3{,}22\\cdot 10^{-7}\\text{ H/m} = 0{,}322\\ \\mu\\text{H/m}.$$"
      }
    ]
  }
});
