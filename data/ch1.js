window.VLDC2_CHAPTERS = window.VLDC2_CHAPTERS || [];
window.VLDC2_CHAPTERS.push({
  "id": "ch1",
  "order": 1,
  "chapterLabel": "Chương 1",
  "title": "Điện trường tĩnh",
  "subtitle": "Chương 1 Đề cương PH1120 | Halliday Ch. 21–24 & Giancoli Ch. 16–17",
  "sourceFile": "PH1120_CK_CD_DienTruongTinh_HS.pdf",
  "constants": "Cho biết: $\\pi = 3{,}14$; $g = 9{,}81\\text{ m/s}^2$; $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$; $\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ H/m}$; $e = 1{,}60 \\cdot 10^{-19}\\text{ C}$; $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9 \\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$; $m_e = 9{,}10 \\cdot 10^{-31}\\text{ kg}$; $m_p = 1{,}67 \\cdot 10^{-27}\\text{ kg}$.",
  "overview": "Điện trường tĩnh là nền tảng mở đầu của học phần PH1120, thiết lập hai công cụ mô tả trường cơ bản là vectơ cường độ điện trường $\\vec{E}$ và hàm điện thế vô hướng $V$, gắn kết định luật Coulomb, phương pháp tích phân phân bố liên tục, định lý Ostrogradsky–Gauss và động lực học hạt mang điện.",
  "part1": {
    "title": "Phần I. Hệ thống kiến thức trọng tâm & Lý thuyết chuẩn thi CK",
    "sec1_1": {
      "id": "p1_1",
      "title": "1.1. Sơ đồ hệ thống kiến thức & Bảng công thức cốt lõi",
      "mindmap": {
        "rootTitle": "ĐIỆN TRƯỜNG TĨNH (CHƯƠNG 1 PH1120)",
        "rootSub": "Điện tích đứng yên $\\longrightarrow$ Cường độ $\\vec{E}$ (vectơ) & Điện thế $V$ (vô hướng): $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$",
        "branches": [
          {
            "title": "1. Coulomb, $\\vec{E}$ & Lưỡng cực điện",
            "bullets": [
              "$F = k\\dfrac{|q_1 q_2|}{r^2}$; $\\vec{E} = \\sum \\vec{E}_i = \\int \\mathrm{d}\\vec{E}$",
              "Dây thẳng, cung tròn, vòng, đĩa tròn",
              "$\\vec{p} = q\\vec{\\ell}$; $\\vec{M} = \\vec{p} \\times \\vec{E}$; $W_t = -\\vec{p} \\cdot \\vec{E}$"
            ]
          },
          {
            "title": "2. Thông lượng & Định lý Gauss",
            "bullets": [
              "$\\Phi_e = \\oint_{(S)} \\vec{E} \\cdot \\mathrm{d}\\vec{S} = \\dfrac{1}{\\varepsilon_0}\\sum q_{\\text{trong}}$",
              "Mặt cầu, quả cầu đặc $\\rho(r)$",
              "Trụ dài vô hạn, mặt phẳng, lỗ khoét"
            ]
          },
          {
            "title": "3. Điện thế $V$ & Chuyển động hạt",
            "bullets": [
              "$\\oint_{(C)} \\vec{E} \\cdot \\mathrm{d}\\vec{\\ell} = 0$; $A_{MN} = q(V_M - V_N)$",
              "$\\vec{E} = -\\nabla V$; $\\vec{E} \\perp$ mặt đẳng thế",
              "Bảo toàn cơ năng, chùm hạt tụ phẳng"
            ]
          }
        ]
      },
      "formulaGroups": [
        {
          "groupTitle": "Bảng công thức nhóm A: Lực Coulomb, Điện trường phân bố liên tục & Lưỡng cực điện (1–5)",
          "rows": [
            {
              "num": 1,
              "name": "Định luật Coulomb",
              "formula": "$\\vec{F}_{12} = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0 \\varepsilon r^2}\\hat{r}_{12} = k\\dfrac{q_1 q_2}{\\varepsilon r^2}\\hat{r}_{12}$",
              "note": "Lực hút nếu $q_1 q_2 < 0$, đẩy nếu $q_1 q_2 > 0$; $\\varepsilon = 1$ trong chân không."
            },
            {
              "num": 2,
              "name": "Cường độ $\\vec{E}$ & chồng chất",
              "formula": "$\\vec{E} = \\dfrac{\\vec{F}}{q_0} = \\sum \\dfrac{k q_i}{r_i^2}\\hat{r}_i = \\int \\dfrac{k\\,\\mathrm{d}q}{r^2}\\hat{r}$",
              "note": "Điện tích phân bố theo mật độ dài $\\lambda$, mặt $\\sigma$, khối $\\rho$."
            },
            {
              "num": 3,
              "name": "$\\vec{E}$ của dây, cung, vòng, đĩa",
              "formula": "Dây vô hạn: $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r} = \\dfrac{2k\\lambda}{r}$\nCung góc $\\alpha$: $E_O = \\dfrac{2k\\lambda}{R}\\sin\\dfrac{\\alpha}{2}$\nVòng tròn: $E_x = \\dfrac{kQx}{(R^2 + x^2)^{3/2}}$\nĐĩa tròn: $E_x = \\dfrac{\\sigma}{2\\varepsilon_0}\\left(1 - \\dfrac{|x|}{\\sqrt{R^2 + x^2}}\\right)$",
              "note": "Với dây thẳng hữu hạn tại điểm $M$ cách dây đoạn $d$: $E_\\perp = \\dfrac{k\\lambda}{d}(\\sin\\theta_2 - \\sin\\theta_1)$, $E_\\parallel = \\dfrac{k\\lambda}{d}(\\cos\\theta_1 - \\cos\\theta_2)$.",
              "figures": [
                { "title": "Dây thẳng hữu hạn ($E_\\perp$, $E_\\parallel$, $\\theta_1$, $\\theta_2$)", "src": "assets/figs/ch1_f_day_huu_han.svg" },
                { "title": "Cung tròn góc $\\alpha$", "src": "assets/figs/ch1_f_cung_tron.svg" },
                { "title": "Vòng tròn tích điện ($Q, R$)", "src": "assets/figs/ch1_f_vong_tron.svg" },
                { "title": "Đĩa tròn tích điện ($\\sigma, R$)", "src": "assets/figs/ch1_f_dia_tron.svg" }
              ]
            },
            {
              "num": 4,
              "name": "Lưỡng cực điện $\\vec{p}$ trong $\\vec{E}$ đều",
              "formula": "$\\vec{p} = q\\vec{\\ell}$ (hướng từ $-q$ sang $+q$)\n$\\vec{M} = \\vec{p} \\times \\vec{E}$; $\\quad W_t = -\\vec{p} \\cdot \\vec{E}$",
              "note": "Cân bằng bền khi $\\theta = 0^\\circ$ ($W_t = -pE$); công xoay từ $\\theta_1 \\to \\theta_2$: $A_{\\text{ng}} = pE(\\cos\\theta_1 - \\cos\\theta_2)$."
            },
            {
              "num": 5,
              "name": "Điện trường của lưỡng cực ($r \\gg \\ell$)",
              "formula": "Trên trục: $\\vec{E}_{\\text{trục}} = \\dfrac{2k\\vec{p}}{r^3}$\nTrung trực: $\\vec{E}_\\perp = -\\dfrac{k\\vec{p}}{r^3}$",
              "note": "Cường độ giảm nhanh theo $1/r^3$; trên trục $\\vec{E} \\uparrow\\uparrow \\vec{p}$, trên trung trực $\\vec{E} \\uparrow\\downarrow \\vec{p}$.",
              "figures": [
                { "title": "Điện trường lưỡng cực: Trên trục & Trung trực", "src": "assets/figs/ch1_f_luong_cuc.svg" }
              ]
            }
          ]
        },
        {
          "groupTitle": "Bảng công thức nhóm B: Định lý Gauss, Điện thế $V$ & Chuyển động hạt mang điện (6–10)",
          "rows": [
            {
              "num": 6,
              "name": "Thông lượng & Định lý Gauss",
              "formula": "$\\Phi_e = \\oint_{(S)} \\vec{E} \\cdot \\mathrm{d}\\vec{S} = \\dfrac{1}{\\varepsilon_0}\\sum_{\\text{trong }(S)} q_i$",
              "note": "Pháp tuyến $\\mathrm{d}\\vec{S}$ mặt kín hướng ra ngoài; $\\Phi_e$ không phụ thuộc điện tích ngoài $(S)$."
            },
            {
              "num": 7,
              "name": "Ứng dụng Gauss kinh điển",
              "formula": "Mặt cầu: $E(r < R) = 0$; $E(r \\ge R) = \\dfrac{kQ}{r^2}$\nQuả cầu đều: $E(r \\le R) = \\dfrac{\\rho r}{3\\varepsilon_0} = \\dfrac{kQr}{R^3}$\nMặt phẳng vô hạn: $E = \\dfrac{|\\sigma|}{2\\varepsilon_0}$",
              "note": "Trụ dài bán kính $R$ tích điện khối $\\rho$ đều: $E(r \\le R) = \\dfrac{\\rho r}{2\\varepsilon_0}$; $E(r > R) = \\dfrac{\\rho R^2}{2\\varepsilon_0 r}$."
            },
            {
              "num": 8,
              "name": "Công tĩnh điện & Thế năng",
              "formula": "$A_{MN} = \\int_M^N q\\vec{E} \\cdot \\mathrm{d}\\vec{\\ell} = q(V_M - V_N)$",
              "note": "Không phụ thuộc hình dạng đường đi; $W_t = qV$; $W_{\\text{tương tác}} = \\dfrac{k q_1 q_2}{r_{12}}$."
            },
            {
              "num": 9,
              "name": "Điện thế $V$ ($V_\\infty = 0$)",
              "formula": "Điểm: $V = \\dfrac{kq}{r}$; Liên tục: $V = \\int \\dfrac{k\\,\\mathrm{d}q}{r}$\nVòng: $V_x = \\dfrac{kQ}{\\sqrt{R^2 + x^2}}$",
              "note": "Đĩa tròn: $V_x = \\dfrac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{R^2 + x^2} - |x|\\right)$;\nQuả cầu đặc đều: $V(r \\le R) = \\dfrac{kQ}{2R}\\left(3 - \\dfrac{r^2}{R^2}\\right)$."
            },
            {
              "num": 10,
              "name": "Liên hệ $\\vec{E}$–$V$ & Động lực học",
              "formula": "$\\vec{E} = -\\nabla V = -\\left(\\dfrac{\\partial V}{\\partial x}\\vec{i} + \\dfrac{\\partial V}{\\partial y}\\vec{j} + \\dfrac{\\partial V}{\\partial z}\\vec{k}\\right)$\n$\\Delta K = K_2 - K_1 = q(V_1 - V_2)$",
              "note": "$\\vec{E}$ luôn vuông góc mặt đẳng thế và hướng về phía $V$ giảm; tụ phẳng: $E = \\dfrac{U}{d}$, độ lệch $y = \\dfrac{qUx^2}{2mdv_0^2}$."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "ch1_p1_1_q01",
          "num": 1,
          "source": "Công thức #1 – Định luật Coulomb",
          "level": "M1",
          "passageId": null,
          "question": "Hai điện tích điểm $q_1, q_2$ đặt cách nhau khoảng $r$ trong chân không ($\\varepsilon = 1$) tương tác với nhau bằng lực Coulomb độ lớn $F$. Nếu giảm khoảng cách giữa hai điện tích đi $2$ lần đồng thời nhúng cả hệ vào chất lỏng điện môi đồng chất có hằng số điện môi $\\varepsilon = 2$ thì độ lớn lực tương tác giữa chúng sẽ",
          "figure": null,
          "options": [
            "không đổi (vẫn bằng $F$).",
            "tăng lên $2$ lần (bằng $2F$).",
            "giảm đi $2$ lần (bằng $F/2$).",
            "tăng lên $8$ lần (bằng $8F$)."
          ],
          "answer": 1,
          "explanation": "Theo Định luật Coulomb (Công thức #1): $F = k\\dfrac{|q_1 q_2|}{\\varepsilon r^2}$.\nKhi $r' = r/2$ và $\\varepsilon' = 2$: $F' = k\\dfrac{|q_1 q_2|}{2(r/2)^2} = \\dfrac{4}{2}\\cdot k\\dfrac{|q_1 q_2|}{r^2} = 2F$.\nVậy độ lớn lực tương tác tăng lên $2$ lần."
        },
        {
          "id": "ch1_p1_1_q02",
          "num": 2,
          "source": "Công thức #2 – Cường độ điện trường & Nguyên lý chồng chất",
          "level": "M1",
          "passageId": null,
          "question": "Biểu thức chuẩn nào sau đây mô tả đúng cường độ điện trường $\\vec{E}$ tại một điểm do vật mang điện tích phân bố liên tục gây ra theo nguyên lý chồng chất?",
          "figure": null,
          "options": [
            "$\\vec{E} = \\int \\dfrac{k\\,\\mathrm{d}q}{r}\\hat{r}$, với $\\mathrm{d}q = \\lambda\\,\\mathrm{d}\\ell$, $\\sigma\\,\\mathrm{d}S$ hoặc $\\rho\\,\\mathrm{d}V$.",
            "$\\vec{E} = \\dfrac{1}{4\\pi\\varepsilon_0}\\int \\dfrac{\\mathrm{d}q}{r^3}\\hat{r}$, với $\\hat{r}$ là vectơ đơn vị hướng vào phần tử $\\mathrm{d}q$.",
            "$E = \\int \\dfrac{k\\,\\mathrm{d}q}{r^2}$, cộng đại số trực tiếp không cần chiếu vectơ.",
            "$\\vec{E} = \\int \\dfrac{k\\,\\mathrm{d}q}{r^2}\\hat{r}$, với $\\mathrm{d}q = \\lambda\\,\\mathrm{d}\\ell$, $\\sigma\\,\\mathrm{d}S$ hoặc $\\rho\\,\\mathrm{d}V$."
          ],
          "answer": 3,
          "explanation": "Theo Công thức #2, phần tử điện tích $\\mathrm{d}q$ gây ra điện trường nguyên tố $\\mathrm{d}\\vec{E} = \\dfrac{k\\,\\mathrm{d}q}{r^2}\\hat{r}$, trong đó $\\hat{r}$ là vectơ đơn vị hướng từ $\\mathrm{d}q$ tới điểm khảo sát.\nTheo nguyên lý chồng chất: $\\vec{E} = \\int \\dfrac{k\\,\\mathrm{d}q}{r^2}\\hat{r}$ (tích phân vectơ, không được cộng đại số độ lớn; bậc của $r$ ở mẫu là $r^2$ khi dùng vectơ đơn vị $\\hat{r}$)."
        },
        {
          "id": "ch1_p1_1_q03",
          "num": 3,
          "source": "Công thức #3 – Điện trường vòng dây tròn tích điện đều",
          "level": "M2",
          "passageId": null,
          "question": "Một vòng dây mảnh hình tròn bán kính $R$ tích điện đều với tổng điện tích $Q > 0$. Cường độ điện trường tại điểm nằm trên trục đối xứng cách tâm vòng một đoạn $x$ là $E_x = \\dfrac{kQx}{(R^2 + x^2)^{3/2}}$. Độ lớn cường độ điện trường trên trục đạt cực đại tại vị trí",
          "figure": null,
          "options": [
            "$x = 0$ (tại tâm vòng dây).",
            "$x = \\pm R$.",
            "$x = \\pm \\dfrac{R}{\\sqrt{2}}$.",
            "$x = \\pm \\dfrac{R}{2}$."
          ],
          "answer": 2,
          "explanation": "Xét hàm $f(x) = \\dfrac{x}{(R^2 + x^2)^{3/2}}$ với $x > 0$. Lấy đạo hàm theo $x$:\n$$f'(x) = \\dfrac{(R^2 + x^2)^{3/2} - x \\cdot \\frac{3}{2}(R^2 + x^2)^{1/2}\\cdot 2x}{(R^2 + x^2)^3} = \\dfrac{R^2 - 2x^2}{(R^2 + x^2)^{5/2}}$$\nCho $f'(x) = 0 \\iff R^2 - 2x^2 = 0 \\iff x = \\pm \\dfrac{R}{\\sqrt{2}}$. Tại tâm $x = 0$, $E_x = 0$ do tính đối xứng."
        },
        {
          "id": "ch1_p1_1_q04",
          "num": 4,
          "source": "Công thức #4 – Lưỡng cực điện trong điện trường đều",
          "level": "M1",
          "passageId": null,
          "question": "Xét một lưỡng cực điện gồm hai điện tích $-q$ và $+q$ cách nhau đoạn $\\ell$, đặt trong điện trường đều $\\vec{E}$. Quy ước chiều vectơ mômen lưỡng cực $\\vec{p}$ và biểu thức công ngoại lực xoay chậm lưỡng cực từ góc $\\theta_1$ sang $\\theta_2$ là",
          "figure": null,
          "options": [
            "$\\vec{p}$ hướng từ $-q$ sang $+q$; $A_{\\text{ng}} = pE(\\cos\\theta_1 - \\cos\\theta_2)$.",
            "$\\vec{p}$ hướng từ $-q$ sang $+q$; $A_{\\text{ng}} = pE(\\cos\\theta_2 - \\cos\\theta_1)$.",
            "$\\vec{p}$ hướng từ $+q$ sang $-q$; $A_{\\text{ng}} = pE(\\cos\\theta_1 - \\cos\\theta_2)$.",
            "$\\vec{p}$ hướng từ $+q$ sang $-q$; $A_{\\text{ng}} = pE(\\sin\\theta_2 - \\sin\\theta_1)$."
          ],
          "answer": 0,
          "explanation": "Theo Công thức #4: vectơ mômen lưỡng cực $\\vec{p} = q\\vec{\\ell}$ luôn hướng từ điện tích âm ($-q$) sang điện tích dương ($+q$).\nThế năng lưỡng cực: $W_t = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$.\nCông ngoại lực xoay chậm từ $\\theta_1$ sang $\\theta_2$: $A_{\\text{ng}} = W_{t2} - W_{t1} = (-pE\\cos\\theta_2) - (-pE\\cos\\theta_1) = pE(\\cos\\theta_1 - \\cos\\theta_2)$."
        },
        {
          "id": "ch1_p1_1_q05",
          "num": 5,
          "source": "Công thức #5 – Điện trường của lưỡng cực ở xa (r >> l)",
          "level": "M2",
          "passageId": null,
          "question": "Xét điện trường do một lưỡng cực điện $\\vec{p}$ gây ra tại điểm $A$ nằm trên đường trục và điểm $B$ nằm trên đường trung trực của lưỡng cực, cùng cách tâm lưỡng cực một khoảng $r \\gg \\ell$. Kết luận nào sau đây **đúng**?",
          "figure": null,
          "options": [
            "$E_B = 2E_A$; $\\vec{E}_A \\uparrow\\downarrow \\vec{p}$ và $\\vec{E}_B \\uparrow\\uparrow \\vec{p}$; tỉ lệ nghịch với $r^3$.",
            "$E_A = 2E_B$; cả $\\vec{E}_A$ và $\\vec{E}_B$ đều cùng chiều $\\vec{p}$; tỉ lệ nghịch với $r^2$.",
            "$E_A = E_B$; $\\vec{E}_A \\uparrow\\uparrow \\vec{p}$ và $\\vec{E}_B \\perp \\vec{p}$; tỉ lệ nghịch với $r^3$.",
            "$E_A = 2E_B$; $\\vec{E}_A \\uparrow\\uparrow \\vec{p}$ và $\\vec{E}_B \\uparrow\\downarrow \\vec{p}$; cả hai đều tỉ lệ nghịch với $r^3$."
          ],
          "answer": 3,
          "explanation": "Theo Công thức #5 (với $r \\gg \\ell$):\n• Trên đường trục: $\\vec{E}_{\\text{trục}} = \\dfrac{2k\\vec{p}}{r^3}$ ($\\vec{E}_A \\uparrow\\uparrow \\vec{p}$).\n• Trên đường trung trực: $\\vec{E}_\\perp = -\\dfrac{k\\vec{p}}{r^3}$ ($\\vec{E}_B \\uparrow\\downarrow \\vec{p}$).\nDo đó $E_A = 2E_B$ và cường độ điện trường lưỡng cực giảm nhanh theo quy luật $1/r^3$."
        },
        {
          "id": "ch1_p1_1_q06",
          "num": 6,
          "source": "Công thức #6 – Thông lượng & Định lý Gauss",
          "level": "M2",
          "passageId": null,
          "question": "Một mặt kín $(S)$ trong chân không bao bọc bên trong hai điện tích điểm $q_1 = +3{,}544\\,\\mu\\text{C}$ và $q_2 = -1{,}772\\,\\mu\\text{C}$, trong khi bên ngoài mặt $(S)$ có một điện tích điểm lớn $q_3 = +10{,}0\\,\\mu\\text{C}$. Thông lượng điện $\\Phi_e$ gửi qua mặt kín $(S)$ (pháp tuyến hướng ra ngoài) bằng",
          "figure": null,
          "options": [
            "$+1{,}33 \\cdot 10^6\\text{ V}\\cdot\\text{m}$.",
            "$+6{,}00 \\cdot 10^5\\text{ V}\\cdot\\text{m}$.",
            "$+2{,}00 \\cdot 10^5\\text{ V}\\cdot\\text{m}$.",
            "$-2{,}00 \\cdot 10^5\\text{ V}\\cdot\\text{m}$."
          ],
          "answer": 2,
          "explanation": "Theo Định lý Ostrogradsky–Gauss (Công thức #6), thông lượng qua mặt kín $(S)$ chỉ phụ thuộc tổng đại số điện tích nằm **bên trong** $(S)$ (không phụ thuộc $q_3$ nằm ngoài):\n$$q_{\\text{trong}} = q_1 + q_2 = +3{,}544 - 1{,}772 = +1{,}772\\,\\mu\\text{C} = 1{,}772 \\cdot 10^{-6}\\text{ C}$$\n$$\\Phi_e = \\dfrac{q_{\\text{trong}}}{\\varepsilon_0} = \\dfrac{1{,}772 \\cdot 10^{-6}}{8{,}86 \\cdot 10^{-12}} = +2{,}00 \\cdot 10^5\\text{ V}\\cdot\\text{m}$$"
        },
        {
          "id": "ch1_p1_1_q07",
          "num": 7,
          "source": "Công thức #7 – Ứng dụng Gauss cho khối trụ đặc dài vô hạn",
          "level": "M2",
          "passageId": null,
          "question": "Một khối trụ đặc cách điện dài vô hạn, bán kính $R$, tích điện đều với mật độ điện khối $\\rho > 0$. Biểu thức độ lớn cường độ điện trường $E(r)$ tại điểm cách trục trụ khoảng $r$ ở bên trong ($r \\le R$) và bên ngoài ($r > R$) trụ lần lượt là",
          "figure": null,
          "options": [
            "$E(r \\le R) = \\dfrac{\\rho r}{3\\varepsilon_0}$; $\\;E(r > R) = \\dfrac{\\rho R^3}{3\\varepsilon_0 r^2}$.",
            "$E(r \\le R) = \\dfrac{\\rho r}{2\\varepsilon_0}$; $\\;E(r > R) = \\dfrac{\\rho R^2}{2\\varepsilon_0 r}$.",
            "$E(r \\le R) = 0$; $\\;E(r > R) = \\dfrac{\\rho R^2}{2\\varepsilon_0 r}$.",
            "$E(r \\le R) = \\dfrac{\\rho r}{2\\varepsilon_0}$; $\\;E(r > R) = \\dfrac{\\rho R^2}{2\\varepsilon_0 r^2}$."
          ],
          "answer": 1,
          "explanation": "Chọn mặt Gauss trụ đồng trục bán kính $r$, chiều dài $\\ell$ (Công thức #7): $E(r)\\cdot 2\\pi r\\ell = \\dfrac{q_{\\text{trong}}}{\\varepsilon_0}$.\n• Bên trong ($r \\le R$): $q_{\\text{trong}} = \\rho\\pi r^2\\ell \\implies E(r) = \\dfrac{\\rho r}{2\\varepsilon_0}$ (lưu ý mẫu $2\\varepsilon_0$ cho trụ, khác $3\\varepsilon_0$ của quả cầu!).\n• Bên ngoài ($r > R$): $q_{\\text{trong}} = \\rho\\pi R^2\\ell \\implies E(r) = \\dfrac{\\rho R^2}{2\\varepsilon_0 r}$."
        },
        {
          "id": "ch1_p1_1_q08",
          "num": 8,
          "source": "Công thức #8 – Công tĩnh điện & Thế năng",
          "level": "M1",
          "passageId": null,
          "question": "Công của lực tĩnh điện khi dịch chuyển một điện tích điểm $q = +2{,}0\\,\\mu\\text{C}$ từ điểm $M$ có điện thế $V_M = +150\\text{ V}$ tới điểm $N$ có điện thế $V_N = -50\\text{ V}$ dọc theo một đường cong bất kỳ bằng",
          "figure": null,
          "options": [
            "$+0{,}40\\text{ mJ}$.",
            "$-0{,}40\\text{ mJ}$.",
            "$+0{,}20\\text{ mJ}$.",
            "phụ thuộc vào độ dài đường cong nối $M$ và $N$."
          ],
          "answer": 0,
          "explanation": "Theo Công thức #8, công của lực tĩnh điện không phụ thuộc hình dạng đường đi mà chỉ phụ thuộc điểm đầu và điểm cuối:\n$$A_{MN} = q(V_M - V_N) = (+2{,}0 \\cdot 10^{-6})\\cdot [150 - (-50)] = 2{,}0 \\cdot 10^{-6} \\cdot 200 = +4{,}0 \\cdot 10^{-4}\\text{ J} = +0{,}40\\text{ mJ}$$"
        },
        {
          "id": "ch1_p1_1_q09",
          "num": 9,
          "source": "Công thức #9 – Điện thế quả cầu đặc tích điện đều",
          "level": "M2",
          "passageId": null,
          "question": "Một quả cầu đặc cách điện bán kính $R$ tích điện đều với tổng điện tích $Q > 0$ trong chân không (chọn gốc điện thế $V_\\infty = 0$). Tỉ số giữa điện thế tại tâm quả cầu $V(0)$ và điện thế tại bề mặt quả cầu $V(R)$ bằng",
          "figure": null,
          "options": [
            "$1{,}0$ (điện thế bên trong quả cầu không đổi).",
            "$2{,}0$ (tức $V(0) = 2V(R)$).",
            "$0$ (vì cường độ điện trường tại tâm bằng $0$).",
            "$1{,}5$ (tức $V(0) = \\dfrac{3}{2}V(R)$)."
          ],
          "answer": 3,
          "explanation": "Theo Công thức #9, điện thế bên trong quả cầu đặc tích điện đều ($r \\le R$) là:\n$$V(r) = \\dfrac{kQ}{2R}\\left(3 - \\dfrac{r^2}{R^2}\\right)$$\n• Tại bề mặt ($r = R$): $V(R) = \\dfrac{kQ}{R}$.\n• Tại tâm ($r = 0$): $V(0) = \\dfrac{3kQ}{2R} = 1{,}5\\,V(R)$."
        },
        {
          "id": "ch1_p1_1_q10",
          "num": 10,
          "source": "Công thức #10 – Quỹ đạo hạt trong tụ điện phẳng",
          "level": "M2",
          "passageId": null,
          "question": "Một hạt mang điện tích $q$, khối lượng $m$ bay vào khoảng không gian giữa hai bản tụ phẳng theo phương song song với các bản (dọc $Ox$) với tốc độ ban đầu $v_0$. Nếu giữ nguyên hiệu điện thế $U$, khoảng cách $d$ và chiều dài bản $L$, nhưng tăng tốc độ ban đầu $v_0$ lên $2$ lần thì độ lệch thẳng đứng $y$ của hạt tại mép ra của tụ sẽ",
          "figure": null,
          "options": [
            "giảm đi $2$ lần.",
            "giảm đi $4$ lần.",
            "tăng lên $2$ lần.",
            "không đổi vì gia tốc $a_y$ không đổi."
          ],
          "answer": 1,
          "explanation": "Theo Công thức #10, phương trình quỹ đạo của hạt trong tụ phẳng là $y(x) = \\dfrac{|q| U x^2}{2 m d v_0^2}$.\nTại mép ra $x = L$, độ lệch $y_1 = \\dfrac{|q| U L^2}{2 m d v_0^2}$ tỉ lệ nghịch với $v_0^2$ (vì thời gian bay $t = L/v_0$ giảm $2$ lần nên $y = \\frac{1}{2}a_y t^2$ giảm $4$ lần).\nDo đó khi tăng $v_0$ lên $2$ lần thì $y_1$ giảm đi $4$ lần."
        }
      ]
    },
    "sec1_2": {
      "id": "p1_2",
      "title": "1.2. Trọng tâm Lý thuyết Tự luận chuẩn Ngân hàng Câu hỏi PH1120 (ĐHBK Hà Nội)",
      "intro": "Trong cấu trúc đề thi Cuối kỳ PH1120, ý a) (1,0 điểm Lý thuyết) của câu tự luận Điện trường thường kiểm tra khả năng phát biểu chuẩn xác và chứng minh các định lý nền tảng: Định lý Ostrogradsky–Gauss, tính chất thế của trường tĩnh điện – liên hệ $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$, và lưỡng cực điện.",
      "topics": [
        {
          "label": "Chủ điểm A",
          "title": "Định lý Ostrogradsky–Gauss cho $\\vec{E}$ & Ứng dụng tính $\\vec{E}(r)$ đối xứng",
          "points": [
            {
              "heading": "1. Định nghĩa thông lượng điện & Phát biểu định lý",
              "content": "Thông lượng điện gửi qua mặt định hướng $(S)$ là $\\Phi_e = \\iint_{(S)} \\vec{E}\\cdot\\mathrm{d}\\vec{S}$. **Định lý Ostrogradsky–Gauss**: Thông lượng điện gửi qua một mặt kín $(S)$ bất kỳ trong chân không bằng tổng đại số các điện tích nằm bên trong mặt kín đó chia cho hằng số điện $\\varepsilon_0$:\n$$\\Phi_e = \\oint_{(S)} \\vec{E} \\cdot \\mathrm{d}\\vec{S} = \\dfrac{1}{\\varepsilon_0}\\sum_{\\text{trong }(S)} q_i = \\dfrac{1}{\\varepsilon_0}\\iiint_{(V)} \\rho\\,\\mathrm{d}V$$"
            },
            {
              "heading": "2. Cơ sở chứng minh (từ góc khối $\\mathrm{d}\\Omega$)",
              "content": "Xét một điện tích điểm $q$ và mặt kín $(S)$ bất kỳ. Qua phần tử $\\mathrm{d}\\vec{S}$ ở khoảng cách $r$, $\\mathrm{d}\\Phi_e = \\dfrac{q}{4\\pi\\varepsilon_0 r^2}(\\hat{r}\\cdot\\mathrm{d}\\vec{S}) = \\dfrac{q}{4\\pi\\varepsilon_0}\\,\\mathrm{d}\\Omega$ (với $\\mathrm{d}\\Omega = \\dfrac{\\mathrm{d}S\\cos\\alpha}{r^2}$ là góc khối nhìn $\\mathrm{d}S$ từ $q$).\n• Nếu $q$ nằm **bên trong** $(S)$: tích phân $\\oint \\mathrm{d}\\Omega = 4\\pi \\Rightarrow \\Phi_e = \\dfrac{q}{\\varepsilon_0}$.\n• Nếu $q$ nằm **bên ngoài** $(S)$: mọi tia kẻ từ $q$ xuyên vào mặt (góc khối $-\\mathrm{d}\\Omega$) rồi lại chui ra (góc khối $+\\mathrm{d}\\Omega$) một số chẵn lần $\\Rightarrow \\oint \\mathrm{d}\\Omega = 0 \\Rightarrow \\Phi_e = 0$. Kết hợp nguyên lý chồng chất suy ra công thức tổng quát."
            },
            {
              "heading": "3. Quy trình 4 bước giải bài toán Gauss & Trường hợp quả cầu đặc tích điện đều (Q, R)",
              "content": "Chọn mặt Gauss $(S)$ kín đồng tâm bán kính $r$ sao cho $\\vec{E}$ vuông góc $(S)$ và có độ lớn hằng số trên $(S) \\Rightarrow \\Phi_e = E(r)\\cdot 4\\pi r^2$.\n• Với $r \\le R$: điện tích lọt trong mặt cầu bán kính $r$ là $q_{\\text{trong}} = \\rho\\cdot\\dfrac{4}{3}\\pi r^3 = Q\\dfrac{r^3}{R^3} \\Longrightarrow E(r) = \\dfrac{\\rho r}{3\\varepsilon_0} = \\dfrac{kQr}{R^3}$ (tăng tuyến tính theo $r$).\n• Với $r > R$: toàn bộ $Q$ nằm trong $(S) \\Longrightarrow E(r) = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2} = \\dfrac{kQ}{r^2}$ (như điện tích điểm đặt tại tâm)."
            }
          ],
          "figure": "assets/figs/ch1_p03_f01.png"
        },
        {
          "label": "Chủ điểm B",
          "title": "Tính chất thế của trường tĩnh điện, Điện thế $V$ & Liên hệ $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$",
          "points": [
            {
              "heading": "1. Chứng minh trường tĩnh điện là trường thế",
              "content": "Công của lực tĩnh điện khi dịch chuyển điện tích thử $q_0$ từ $M$ đến $N$ trong trường của điện tích điểm $q$ là:\n$$A_{MN} = \\int_M^N \\dfrac{k q q_0}{r^2}\\,\\mathrm{d}r = k q q_0\\left(\\dfrac{1}{r_M} - \\dfrac{1}{r_N}\\right)$$\nBiểu thức chỉ phụ thuộc vị trí đầu $M$ và cuối $N$, không phụ thuộc đường đi. Theo nguyên lý chồng chất, trên mọi đường cong kín $(C)$ bất kỳ trong điện trường tĩnh của hệ điện tích đứng yên, lưu số của $\\vec{E}$ luôn triệt tiêu:\n$$\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0 \\qquad \\text{(tính chất thế)}$$"
            },
            {
              "heading": "2. Điện thế $V$ & Mặt đẳng thế",
              "content": "Điện thế tại điểm $M$ là đại lượng vô hướng $V(M) = \\dfrac{W_t(M)}{q_0} = \\int_M^\\infty \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell}$ (chọn $V_\\infty = 0$). Mặt tập hợp các điểm có cùng giá trị điện thế $V(x,y,z) = \\text{const}$ gọi là **mặt đẳng thế**. Trên mặt đẳng thế, $\\mathrm{d}V = 0 \\Rightarrow \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$, chứng tỏ vectơ $\\vec{E}$ luôn **vuông góc** với mặt đẳng thế tại mọi điểm."
            },
            {
              "heading": "3. Thiết lập liên hệ $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$",
              "content": "Xét hai điểm vô cùng gần nhau $\\vec{r}$ và $\\vec{r}+\\mathrm{d}\\vec{\\ell}$ có hiệu điện thế $\\mathrm{d}V = V(\\vec{r}+\\mathrm{d}\\vec{\\ell}) - V(\\vec{r})$. Công nguyên tố: $\\mathrm{d}A = q_0\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -q_0\\,\\mathrm{d}V \\Longrightarrow \\mathrm{d}V = -\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -(E_x\\,\\mathrm{d}x + E_y\\,\\mathrm{d}y + E_z\\,\\mathrm{d}z)$.\nMặt khác, vi phân toàn phần của $V(x,y,z)$ là $\\mathrm{d}V = \\dfrac{\\partial V}{\\partial x}\\mathrm{d}x + \\dfrac{\\partial V}{\\partial y}\\mathrm{d}y + \\dfrac{\\partial V}{\\partial z}\\mathrm{d}z$. Đồng nhất từng thành phần thu được:\n$$E_x = -\\dfrac{\\partial V}{\\partial x}, \\quad E_y = -\\dfrac{\\partial V}{\\partial y}, \\quad E_z = -\\dfrac{\\partial V}{\\partial z} \\Longrightarrow \\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V = -\\nabla V$$\nDấu trừ khẳng định các đường sức điện trường $\\vec{E}$ luôn hướng về phía **điện thế $V$ giảm**."
            }
          ],
          "figure": null
        },
        {
          "label": "Chủ điểm C",
          "title": "Lưỡng cực điện $\\vec{p}$ & Bảng tổng hợp các phân bố đối xứng $\\vec{E}(r), V(r)$",
          "points": [
            {
              "heading": "Cấu tạo & Mômen lưỡng cực",
              "content": "Xét lưỡng cực điện gồm hai điện tích $+q$ và $-q$ gắn cố định ở hai đầu thanh mảnh dài $\\ell$, đặt trong điện trường đều $\\vec{E}$ hợp góc $\\theta$ với vectơ mômen $\\vec{p} = q\\vec{\\ell}$ (hướng từ $-q$ sang $+q$)."
            },
            {
              "heading": "Ngẫu lực & Mômen lực",
              "content": "Hai lực $+q\\vec{E}$ và $-q\\vec{E}$ có hợp lực $\\sum \\vec{F} = \\vec{0}$ (không gây chuyển động tịnh tiến nếu $\\vec{E}$ đều), tạo thành ngẫu lực có cánh tay đòn $\\ell\\sin\\theta$ làm xoay $\\vec{p}$ về trùng hướng $\\vec{E}$: $\\vec{M} = \\vec{p} \\times \\vec{E}$ ($M = pE\\sin\\theta$)."
            },
            {
              "heading": "Thế năng lưỡng cực & Trường không đều",
              "content": "Chọn mốc thế năng $W_t(\\theta = 90^\\circ) = 0$: $W_t(\\theta) = \\int_{90^\\circ}^{\\theta} pE\\sin\\theta'\\,\\mathrm{d}\\theta' = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}$.\nTrong điện trường **không đều** biến thiên theo trục $Ox$, hợp lực khác $0$: $F_x = -\\dfrac{\\partial W_t}{\\partial x} = p_x\\dfrac{\\partial E_x}{\\partial x}$."
            }
          ],
          "figure": null
        }
      ],
      "summaryTable": {
        "caption": "Bảng tổng hợp cường độ điện trường $E(r)$ và điện thế $V(r)$ của 5 hệ điện tích đối xứng kinh điển",
        "headers": [
          "Hệ điện tích đối xứng",
          "Cường độ điện trường $E(r)$",
          "Điện thế $V(r)$ (chọn $V_\\infty = 0$ nếu hội tụ)"
        ],
        "rows": [
          [
            "1. Điện tích điểm $q$",
            "$E(r) = \\dfrac{k|q|}{r^2}$",
            "$V(r) = \\dfrac{kq}{r}$"
          ],
          [
            "2. Vỏ cầu bán kính $R, Q$",
            "$E = 0\\;(r < R)$; $\\;\\dfrac{k|Q|}{r^2}\\;(r > R)$",
            "$V = \\dfrac{kQ}{R}\\;(r \\le R)$; $\\;\\dfrac{kQ}{r}\\;(r \\ge R)$"
          ],
          [
            "3. Quả cầu đặc đều $(Q, R)$",
            "$E = \\dfrac{k|Q|r}{R^3}\\;(r \\le R)$; $\\;\\dfrac{k|Q|}{r^2}\\;(r > R)$",
            "$V = \\dfrac{kQ}{2R}\\left(3 - \\dfrac{r^2}{R^2}\\right)\\;(r \\le R)$; $\\;\\dfrac{kQ}{r}\\;(r \\ge R)$"
          ],
          [
            "4. Trụ dài vô hạn $\\lambda$ ($r > R$)",
            "$E(r) = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0 r} = \\dfrac{2k|\\lambda|}{r}$",
            "$V(r) - V(r_0) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\left(\\dfrac{r_0}{r}\\right)$ (không lấy $V_\\infty = 0$)"
          ],
          [
            "5. Mặt phẳng vô hạn $\\sigma$",
            "$E = \\dfrac{|\\sigma|}{2\\varepsilon_0}$ (đều, mọi khoảng cách)",
            "$V(x) = V_0 - \\dfrac{\\sigma}{2\\varepsilon_0}|x|$ (không lấy $V_\\infty = 0$)"
          ]
        ]
      },
      "questions": [
        {
          "id": "ch1_p1_2_q01",
          "num": 1,
          "source": "Chủ điểm A – Chứng minh Định lý Gauss bằng góc khối",
          "level": "M2",
          "passageId": null,
          "question": "Trong phép chứng minh Định lý Ostrogradsky–Gauss bằng khái niệm góc khối $\\mathrm{d}\\Omega = \\dfrac{\\mathrm{d}S\\cos\\alpha}{r^2}$, vì sao một điện tích điểm $q$ nằm **bên ngoài** mặt kín $(S)$ bất kỳ luôn đóng góp thông lượng điện bằng $0$?",
          "figure": null,
          "options": [
            "Vì điện trường của $q$ bị triệt tiêu hoàn toàn tại mọi điểm trên mặt kín $(S)$.",
            "Vì mọi tia kẻ từ $q$ cắt $(S)$ đều đi vào mặt (góc khối $-\\mathrm{d}\\Omega$) rồi chui ra (góc khối $+\\mathrm{d}\\Omega$) một số chẵn lần nên $\\oint \\mathrm{d}\\Omega = 0$.",
            "Vì $\\mathrm{d}\\vec{S}$ luôn vuông góc với $\\vec{E}$ tại mọi điểm trên mặt kín $(S)$.",
            "Vì góc khối nhìn toàn bộ mặt kín $(S)$ từ điểm ngoài bằng $2\\pi$ nên triệt tiêu theo tính đối xứng."
          ],
          "answer": 1,
          "explanation": "Từ biểu thức $\\mathrm{d}\\Phi_e = \\dfrac{q}{4\\pi\\varepsilon_0}\\,\\mathrm{d}\\Omega$, khi $q$ nằm ngoài mặt kín $(S)$, mỗi hình nón vi phân xuất phát từ $q$ cắt $(S)$ tại một số chẵn phần tử diện tích: cứ mỗi lần xuyên vào mặt ($\\hat{r}\\cdot\\mathrm{d}\\vec{S} < 0$, đóng góp $-\\mathrm{d}\\Omega$) thì có một lần chui ra khỏi mặt ($\\hat{r}\\cdot\\mathrm{d}\\vec{S} > 0$, đóng góp $+\\mathrm{d}\\Omega$).\nDo đó $\\oint_{(S)} \\mathrm{d}\\Omega = 0 \\implies \\Phi_e = 0$."
        },
        {
          "id": "ch1_p1_2_q02",
          "num": 2,
          "source": "Chủ điểm A & Hình 1.2 – So sánh đồ thị E(r)",
          "level": "M2",
          "passageId": null,
          "question": "Quan sát Hình 1.2(b) so sánh đồ thị độ lớn cường độ điện trường $E(r)$ theo khoảng cách $r$ từ tâm của một quả cầu đặc tích điện đều và một vỏ cầu rỗng mỏng có cùng bán kính $R$ và cùng tổng điện tích $Q$. Nhận xét nào sau đây là **đúng**?",
          "figure": "assets/figs/ch1_p03_f01.png",
          "options": [
            "Trong vùng $r < R$, cả hai đều có $E = 0$; ngoài vùng $r > R$, quả cầu đặc có $E$ lớn hơn vỏ cầu.",
            "Trong vùng $r < R$, vỏ cầu có $E$ bằng hằng số khác $0$, còn quả cầu đặc có $E$ tỉ lệ nghịch với $r$.",
            "Cả hai đồ thị đều liên tục tại $r = R$ và giảm theo quy luật $1/r$ khi $r > R$.",
            "Trong vùng $r < R$, quả cầu đặc có $E(r)$ tăng tuyến tính theo $r$ còn vỏ cầu có $E = 0$; trong vùng $r > R$, đồ thị $E(r)$ của cả hai trùng khít nhau theo quy luật $1/r^2$."
          ],
          "answer": 3,
          "explanation": "• Với $r < R$: Quả cầu đặc tích điện đều có $q_{\\text{trong}} = Q(r/R)^3 \\Rightarrow E(r) = \\dfrac{k|Q|r}{R^3}$ (tăng tuyến tính từ $0$ đến $E_R$); còn vỏ cầu rỗng có $q_{\\text{trong}} = 0 \\Rightarrow E(r) = 0$ (gián đoạn bước nhảy tại $r = R$).\n• Với $r > R$: Cả hai đều có $q_{\\text{trong}} = Q \\Rightarrow E(r) = \\dfrac{k|Q|}{r^2}$, đồ thị trùng khít nhau."
        },
        {
          "id": "ch1_p1_2_q03",
          "num": 3,
          "source": "Chủ điểm B – Tính chất thế của trường tĩnh điện",
          "level": "M1",
          "passageId": null,
          "question": "Phương trình lưu số của vectơ cường độ điện trường tĩnh dọc theo mọi đường cong kín $(C)$ bất kỳ là $\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$. Hệ quả vật lý trực tiếp nào sau đây được suy ra từ phương trình này?",
          "figure": null,
          "options": [
            "Đường sức điện trường tĩnh phải là những đường cong khép kín.",
            "Cường độ điện trường tĩnh tại mọi điểm trên một đường cong kín đều phải bằng $0$.",
            "Đường sức điện trường tĩnh là những đường cong hở (không khép kín) và công của lực tĩnh điện không phụ thuộc hình dạng đường đi.",
            "Thông lượng điện qua mọi mặt kín bất kỳ đều bằng $0$."
          ],
          "answer": 2,
          "explanation": "Giả sử tồn tại một đường sức điện trường tĩnh khép kín $(C)$: khi lấy tích phân dọc theo chính đường sức đó, $\\vec{E} \\uparrow\\uparrow \\mathrm{d}\\vec{\\ell}$ nên $\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = \\oint E\\,\\mathrm{d}\\ell > 0$, mâu thuẫn với $\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$.\nVậy đường sức điện trường tĩnh là những đường cong **hở** (xuất phát từ điện tích dương, kết thúc ở điện tích âm hoặc ra vô cực) và lực tĩnh điện là lực thế (công không phụ thuộc đường đi)."
        },
        {
          "id": "ch1_p1_2_q04",
          "num": 4,
          "source": "Chủ điểm B – Liên hệ E = -grad V & Mặt đẳng thế",
          "level": "M2",
          "passageId": null,
          "question": "Từ hệ thức vi phân $\\mathrm{d}V = -\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell}$ và $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$, hai tính chất hình học cơ bản của đường sức điện trường đối với họ mặt đẳng thế là",
          "figure": null,
          "options": [
            "$\\vec{E}$ luôn vuông góc với mặt đẳng thế tại mọi điểm và hướng về phía điện thế $V$ giảm.",
            "$\\vec{E}$ luôn tiếp tuyến với mặt đẳng thế và hướng về phía điện thế $V$ tăng.",
            "$\\vec{E}$ luôn vuông góc với mặt đẳng thế tại mọi điểm và hướng về phía điện thế $V$ tăng.",
            "$\\vec{E}$ chỉ vuông góc với mặt đẳng thế khi điện trường là điện trường đều."
          ],
          "answer": 0,
          "explanation": "• Khi dịch chuyển $\\mathrm{d}\\vec{\\ell}$ nằm trên mặt đẳng thế ($V = \\text{const}$): $\\mathrm{d}V = 0 \\implies \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0 \\implies \\vec{E} \\perp \\mathrm{d}\\vec{\\ell}$, tức $\\vec{E}$ luôn vuông góc với mặt đẳng thế tại mọi điểm.\n• Dọc theo chiều $\\vec{E}$ ($\\mathrm{d}\\vec{\\ell} \\uparrow\\uparrow \\vec{E}$): $\\mathrm{d}V = -E\\,\\mathrm{d}\\ell < 0$, chứng tỏ $\\vec{E}$ luôn hướng về phía điện thế $V$ giảm."
        },
        {
          "id": "ch1_p1_2_q05",
          "num": 5,
          "source": "Chủ điểm C – Lưỡng cực trong trường đều & không đều",
          "level": "M2",
          "passageId": null,
          "question": "So sánh tác dụng cơ học của điện trường lên một lưỡng cực điện $\\vec{p}$ khi đặt trong điện trường **đều** và trong điện trường **không đều** biến thiên dọc theo trục $Ox$:",
          "figure": null,
          "options": [
            "Trong cả hai trường hợp, hợp lực $\\sum\\vec{F}$ luôn bằng $\\vec{0}$, chỉ có mômen ngẫu lực $\\vec{M} = \\vec{p}\\times\\vec{E}$.",
            "Trong điện trường không đều: hợp lực $F_x = -p_x\\dfrac{\\partial E_x}{\\partial x}$, đẩy lưỡng cực hướng cùng chiều $\\vec{E}$ về phía trường yếu hơn.",
            "Trong điện trường đều: $\\sum\\vec{F} = q\\vec{E} \\neq \\vec{0}$; trong điện trường không đều: $\\vec{M} = \\vec{0}$.",
            "Trong điện trường đều: $\\sum\\vec{F} = \\vec{0}$ (chỉ quay do $\\vec{M} = \\vec{p}\\times\\vec{E}$); trong điện trường không đều dọc $Ox$: hợp lực khác $0$ với $F_x = p_x\\dfrac{\\partial E_x}{\\partial x}$."
          ],
          "answer": 3,
          "explanation": "• Trong điện trường **đều**: hai lực $+q\\vec{E}$ và $-q\\vec{E}$ trực đối nên $\\sum\\vec{F} = \\vec{0}$, chỉ tạo ngẫu lực quay $\\vec{M} = \\vec{p}\\times\\vec{E}$.\n• Trong điện trường **không đều** biến thiên dọc $Ox$: từ $W_t = -\\vec{p}\\cdot\\vec{E} = -p_x E_x$, lực tác dụng là $F_x = -\\dfrac{\\partial W_t}{\\partial x} = p_x\\dfrac{\\partial E_x}{\\partial x} \\neq 0$ (lưỡng cực song song cùng chiều $\\vec{E}$ bị hút về phía điện trường mạnh hơn)."
        },
        {
          "id": "ch1_p1_2_q06",
          "num": 6,
          "source": "Chủ điểm C – Mốc thế năng lưỡng cực điện",
          "level": "M1",
          "passageId": null,
          "question": "Khi thiết lập công thức thế năng lưỡng cực điện $W_t(\\theta) = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$ trong điện trường đều $\\vec{E}$, người ta đã chọn mốc thế năng $W_t = 0$ tại vị trí mà góc $\\theta$ giữa $\\vec{p}$ và $\\vec{E}$ bằng",
          "figure": null,
          "options": [
            "$\\theta = 0^\\circ$ ($\\vec{p} \\uparrow\\uparrow \\vec{E}$).",
            "$\\theta = 180^\\circ$ ($\\vec{p} \\uparrow\\downarrow \\vec{E}$).",
            "$\\theta = 90^\\circ$ ($\\vec{p} \\perp \\vec{E}$).",
            "$\\theta = 45^\\circ$."
          ],
          "answer": 2,
          "explanation": "Theo Chủ điểm C: chọn mốc $W_t(\\theta = 90^\\circ) = 0$, ta tính tích phân:\n$$W_t(\\theta) = \\int_{90^\\circ}^{\\theta} pE\\sin\\theta'\\,\\mathrm{d}\\theta' = [-pE\\cos\\theta']_{90^\\circ}^{\\theta} = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}$$"
        },
        {
          "id": "ch1_p1_2_q07",
          "num": 7,
          "source": "Bảng tổng hợp – Vỏ cầu tích điện đều",
          "level": "M2",
          "passageId": null,
          "question": "Xét một vỏ cầu mỏng bán kính $R$ tích điện đều với tổng điện tích $Q > 0$ (chọn $V_\\infty = 0$). Tại một điểm $M$ nằm **bên trong** vỏ cầu cách tâm một đoạn $r = R/2$, cường độ điện trường $E(M)$ và điện thế $V(M)$ lần lượt bằng",
          "figure": null,
          "options": [
            "$E(M) = 0$ và $V(M) = 0$.",
            "$E(M) = 0$ và $V(M) = \\dfrac{kQ}{R}$.",
            "$E(M) = 0$ và $V(M) = \\dfrac{2kQ}{R}$.",
            "$E(M) = \\dfrac{kQ}{2R^2}$ và $V(M) = \\dfrac{kQ}{R}$."
          ],
          "answer": 1,
          "explanation": "Theo Bảng tổng hợp (hệ #2 – Vỏ cầu bán kính $R, Q$):\n• Bên trong vỏ cầu ($r < R$): $E(r) = 0$, nên $\\mathrm{d}V = -\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0 \\implies V(r) = \\text{const} = V(R) = \\dfrac{kQ}{R}$ tại mọi điểm bên trong vỏ cầu (kể cả tâm và $r = R/2$)."
        },
        {
          "id": "ch1_p1_2_q08",
          "num": 8,
          "source": "Bảng tổng hợp – Trụ dài vô hạn & Mặt phẳng vô hạn",
          "level": "M2",
          "passageId": null,
          "question": "Theo Bảng tổng hợp các phân bố đối xứng, biểu thức điện thế của trụ dài vô hạn mật độ dài $\\lambda$ (tại $r > R$) và mặt phẳng vô hạn mật độ mặt $\\sigma$ (cách mặt phẳng khoảng $|x|$) lần lượt là",
          "figure": null,
          "options": [
            "$V(r) - V(r_0) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\left(\\dfrac{r_0}{r}\\right)$ và $V(x) = V_0 - \\dfrac{\\sigma}{2\\varepsilon_0}|x|$ (không chọn được $V_\\infty = 0$).",
            "$V(r) - V(r_0) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\left(\\dfrac{r}{r_0}\\right)$ và $V(x) = V_0 + \\dfrac{\\sigma}{2\\varepsilon_0}|x|$.",
            "$V(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$ và $V(x) = \\dfrac{\\sigma}{2\\varepsilon_0}|x|$ (chọn $V_\\infty = 0$).",
            "$V(r) - V(r_0) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\left(\\dfrac{1}{r} - \\dfrac{1}{r_0}\\right)$ và $V(x) = V_0 - \\dfrac{\\sigma}{\\varepsilon_0}|x|$."
          ],
          "answer": 0,
          "explanation": "• Trụ dài vô hạn ($r > R$): $V(r) - V(r_0) = -\\int_{r_0}^r \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r'}\\,\\mathrm{d}r' = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\left(\\dfrac{r_0}{r}\\right)$.\n• Mặt phẳng vô hạn: $E = \\dfrac{\\sigma}{2\\varepsilon_0}\\operatorname{sgn}(x) \\implies V(x) = V_0 - \\dfrac{\\sigma}{2\\varepsilon_0}|x|$.\nCả hai hệ đều có điện tích tổng cộng vô hạn nên tích phân thế ra vô cực phân kỳ, không thể chọn mốc $V_\\infty = 0$."
        }
      ]
    },
    "sec1_3": {
      "id": "p1_3",
      "title": "1.3. Cảnh báo 6 bẫy tư duy kinh điển từ đề thi & giáo trình quốc tế",
      "traps": [
        {
          "num": 1,
          "title": "Bẫy đồng nhất $\\vec{E} = \\vec{0}$ với $V = 0$",
          "source": "Giancoli §17-2 & Halliday §24-6",
          "detail": "Cường độ điện trường $\\vec{E}$ phụ thuộc đạo hàm không gian của $V$ chứ không phụ thuộc giá trị $V$. Tại tâm vỏ cầu tích điện $Q$ hay tại trung điểm hai điện tích bằng nhau cùng dấu, $\\vec{E} = \\vec{0}$ nhưng $V \\neq 0$; ngược lại tại trung điểm hai điện tích đối dấu $+q, -q$, $V = 0$ nhưng $\\vec{E} \\neq \\vec{0}$!"
        },
        {
          "num": 2,
          "title": "Bẫy chọn gốc $V_\\infty = 0$ cho vật dài vô hạn",
          "source": "Halliday Ch. 24 §24-5",
          "detail": "Đối với sợi dây thẳng vô hạn hay mặt phẳng rộng vô hạn tích điện đều, điện tích tổng cộng là vô hạn nên tích phân $\\int_r^\\infty E\\,\\mathrm{d}r$ phân kỳ. Phải chọn mốc $V(r_0) = 0$ tại một điểm hữu hạn $r_0$ và chỉ tính hiệu điện thế $\\Delta V$."
        },
        {
          "num": 3,
          "title": "Bẫy dấu đại số công lực điện với hạt mang điện âm",
          "source": "Giancoli §17-1 & Halliday §24-1",
          "detail": "Điện tử ($q = -e < 0$) tự tăng tốc khi chuyển động ngược chiều $\\vec{E}$, tức từ nơi điện thế **thấp** sang nơi điện thế **cao** ($V_2 > V_1 \\Rightarrow \\Delta V > 0$). Luôn viết rõ $A_{12} = q(V_1 - V_2)$ và $\\Delta K = -q\\Delta V$ kèm dấu của $q$."
        },
        {
          "num": 4,
          "title": "Bẫy lạm dụng Định lý Gauss khi thiếu đối xứng",
          "source": "Halliday Ch. 23 §23-2",
          "detail": "Định lý Gauss $\\oint \\vec{E}\\cdot\\mathrm{d}\\vec{S} = q_{\\text{trong}}/\\varepsilon_0$ luôn đúng cho mọi mặt kín, nhưng chỉ giúp tìm trực tiếp được độ lớn $E$ khi có đủ đối xứng cầu, trụ vô hạn hoặc phẳng vô hạn. Không thể dùng mặt Gauss để rút $E$ của đoạn dây hữu hạn hay đĩa tròn hữu hạn!"
        },
        {
          "num": 5,
          "title": "Bẫy nhầm góc giữa $\\vec{E}$ và mặt phẳng với góc pháp tuyến",
          "source": "Halliday §23-1 & Giancoli §16-12",
          "detail": "Trong thông lượng $\\Phi_e = ES\\cos\\alpha$, góc $\\alpha$ là góc hợp bởi $\\vec{E}$ và vectơ pháp tuyến $\\vec{n}$, không phải góc hợp bởi $\\vec{E}$ và mặt phẳng (phụ nhau: $\\alpha = 90^\\circ - \\varphi$)."
        },
        {
          "num": 6,
          "title": "Bẫy thế năng cực trị của lưỡng cực điện",
          "source": "Halliday Ch. 22 §22-7",
          "detail": "Ở trạng thái cân bằng bền ($\\vec{p} \\uparrow\\uparrow \\vec{E}$, $\\theta = 0^\\circ$), thế năng đạt cực tiểu âm $W_t = -pE$ (không phải bằng $0$!). Công tối thiểu để lật ngược lưỡng cực sang vị trí cân bằng không bền ($\\theta = 180^\\circ$, $W_t = +pE$) bằng $2pE$, chứ không phải $pE$."
        }
      ],
      "questions": [
        {
          "id": "ch1_p1_3_q01",
          "num": 1,
          "source": "Bẫy #1 – Giancoli §17-2 & Halliday §24-6",
          "level": "M2",
          "passageId": null,
          "question": "Hai điện tích điểm trái dấu $+q$ và $-q$ ($q > 0$) đặt cố định trong chân không cách nhau một khoảng $2a$ (chọn $V_\\infty = 0$). Tại trung điểm $M$ của đoạn thẳng nối hai điện tích, giá trị cường độ điện trường $E_M$ và điện thế $V_M$ là",
          "figure": null,
          "options": [
            "$E_M = 0$ và $V_M = 0$.",
            "$E_M = \\dfrac{2kq}{a^2}$ (hướng về $-q$) và $V_M = 0$.",
            "$E_M = 0$ và $V_M = \\dfrac{2kq}{a}$.",
            "$E_M = \\dfrac{kq}{a^2}$ và $V_M = \\dfrac{kq}{a}$."
          ],
          "answer": 1,
          "explanation": "**Phá Bẫy #1:** Đừng đồng nhất $V = 0$ với $\\vec{E} = \\vec{0}$!\n• Điện thế (cộng đại số): $V_M = \\dfrac{k(+q)}{a} + \\dfrac{k(-q)}{a} = 0$.\n• Cường độ điện trường (cộng vectơ): $\\vec{E}_+$ hướng ra xa $+q$ (về phía $-q$) và $\\vec{E}_-$ hướng về phía $-q$, tức cùng chiều nhau! Do đó $E_M = E_+ + E_- = \\dfrac{kq}{a^2} + \\dfrac{kq}{a^2} = \\dfrac{2kq}{a^2} \\neq 0$."
        },
        {
          "id": "ch1_p1_3_q02",
          "num": 2,
          "source": "Bẫy #2 – Halliday Ch. 24 §24-5",
          "level": "M2",
          "passageId": null,
          "question": "Khi khảo sát điện thế gây ra bởi một sợi dây thẳng dài vô hạn tích điện đều mật độ $\\lambda > 0$, vì sao ta **không thể** chọn gốc điện thế ở vô cực ($V_\\infty = 0$)?",
          "figure": null,
          "options": [
            "Vì cường độ điện trường của dây dài vô hạn luôn bằng $0$ ở mọi nơi.",
            "Vì điện trường của dây là trường xoáy, không có tính chất thế.",
            "Vì công thức $V = \\dfrac{kq}{r}$ chỉ áp dụng được cho điện tích âm.",
            "Vì tích phân $\\int_r^\\infty \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r'}\\,\\mathrm{d}r'$ phân kỳ ra vô cực; phải chọn mốc $V(r_0) = 0$ tại $r_0$ hữu hạn và chỉ tính hiệu điện thế $\\Delta V$."
          ],
          "answer": 3,
          "explanation": "**Phá Bẫy #2:** Với dây dài vô hạn, $E(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$.\nNếu cố đặt $V_\\infty = 0$ thì $V(r) = \\int_r^\\infty \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r'}\\,\\mathrm{d}r' = \\left.\\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln r'\\right|_r^\\infty = \\infty$ (phân kỳ logarit).\nDo đó bắt buộc chọn mốc $V(r_0) = 0$ tại khoảng cách hữu hạn $r_0$ và sử dụng hiệu điện thế $V(r) - V(r_0) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0}\\ln\\dfrac{r_0}{r}$."
        },
        {
          "id": "ch1_p1_3_q03",
          "num": 3,
          "source": "Bẫy #3 – Giancoli §17-1 & Halliday §24-1",
          "level": "M2",
          "passageId": null,
          "question": "Một electron ($q = -e < 0$) được thả không vận tốc ban đầu trong một vùng có điện trường tĩnh. Dưới tác dụng duy nhất của lực tĩnh điện, electron sẽ tự tăng tốc và chuyển động",
          "figure": null,
          "options": [
            "cùng chiều $\\vec{E}$, từ nơi có điện thế cao sang nơi có điện thế thấp.",
            "ngược chiều $\\vec{E}$, từ nơi có điện thế cao sang nơi có điện thế thấp.",
            "ngược chiều $\\vec{E}$, từ nơi có điện thế thấp sang nơi có điện thế cao.",
            "dọc theo một mặt đẳng thế để thế năng tĩnh điện không đổi."
          ],
          "answer": 2,
          "explanation": "**Phá Bẫy #3:** Vì $q = -e < 0$, lực tĩnh điện $\\vec{F} = q\\vec{E} = -e\\vec{E}$ ngược chiều $\\vec{E}$ nên electron tăng tốc **ngược chiều** $\\vec{E}$.\nMà $\\vec{E}$ luôn hướng về phía điện thế $V$ giảm, nên đi ngược chiều $\\vec{E}$ nghĩa là đi từ nơi điện thế **thấp** sang nơi điện thế **cao** ($V_2 > V_1$).\nKiểm tra bằng định lý động năng: $\\Delta K = A_{12} = q(V_1 - V_2) = (-e)(V_1 - V_2) = e(V_2 - V_1) > 0 \\iff V_2 > V_1$."
        },
        {
          "id": "ch1_p1_3_q04",
          "num": 4,
          "source": "Bẫy #4 – Halliday Ch. 23 §23-2",
          "level": "M2",
          "passageId": null,
          "question": "Xét một đĩa tròn phẳng hữu hạn bán kính $R$ tích điện đều với tổng điện tích $Q$ nằm bên trong một mặt cầu kín $(S)$ tâm $O$ bán kính $2R$. Phát biểu nào sau đây là **chính xác** khi nói về Định lý Gauss?",
          "figure": null,
          "options": [
            "Định lý Gauss vẫn đúng ($\\Phi_e = Q/\\varepsilon_0$), nhưng không thể rút trực tiếp $E$ ra khỏi tích phân $\\oint \\vec{E}\\cdot\\mathrm{d}\\vec{S}$ vì $E$ không đều và không vuông góc với mặt cầu $(S)$.",
            "Định lý Gauss không còn đúng cho đĩa tròn hữu hạn vì đĩa không có đối xứng cầu.",
            "Từ Định lý Gauss suy ngay ra $E = \\dfrac{Q}{4\\pi\\varepsilon_0(2R)^2}$ tại mọi điểm trên mặt cầu $(S)$.",
            "Thông lượng điện qua $(S)$ bằng $0$ vì đĩa tròn mỏng phẳng."
          ],
          "answer": 0,
          "explanation": "**Phá Bẫy #4:** Định lý Gauss $\\oint_{(S)} \\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\dfrac{q_{\\text{trong}}}{\\varepsilon_0}$ luôn **đúng tuyệt đối** cho mọi mặt kín và mọi phân bố điện tích (nên $\\Phi_e = Q/\\varepsilon_0$).\nTuy nhiên, để rút độ lớn $E$ trực tiếp ra khỏi dấu tích phân mặt cần đủ tính đối xứng (cầu, trụ vô hạn, phẳng vô hạn). Đĩa tròn hữu hạn thiếu đối xứng này nên phải tính $\\vec{E}$ bằng tích phân Coulomb (chia thành các vành đồng tâm)."
        },
        {
          "id": "ch1_p1_3_q05",
          "num": 5,
          "source": "Bẫy #5 – Halliday §23-1 & Giancoli §16-12",
          "level": "M2",
          "passageId": null,
          "question": "Một mặt phẳng hình tròn có diện tích $S = 0{,}050\\text{ m}^2$ đặt trong điện trường đều có độ lớn $E = 400\\text{ V/m}$ sao cho vectơ $\\vec{E}$ hợp với **mặt phẳng** chứa hình tròn một góc $\\varphi = 60^\\circ$. Độ lớn thông lượng điện $\\Phi_e$ gửi qua hình tròn bằng",
          "figure": null,
          "options": [
            "$10{,}0\\text{ V}\\cdot\\text{m}$.",
            "$20{,}0\\text{ V}\\cdot\\text{m}$.",
            "$14{,}1\\text{ V}\\cdot\\text{m}$.",
            "$17{,}3\\text{ V}\\cdot\\text{m}$."
          ],
          "answer": 3,
          "explanation": "**Phá Bẫy #5:** Đề bài cho góc hợp bởi $\\vec{E}$ và **mặt phẳng** là $\\varphi = 60^\\circ$, nên góc hợp bởi $\\vec{E}$ và **pháp tuyến** $\\vec{n}$ là $\\alpha = 90^\\circ - 60^\\circ = 30^\\circ$!\n$$\\Phi_e = E S \\cos\\alpha = 400 \\cdot 0{,}050 \\cdot \\cos 30^\\circ = 20{,}0 \\cdot \\dfrac{\\sqrt{3}}{2} = 10\\sqrt{3} \\approx 17{,}3\\text{ V}\\cdot\\text{m}$$\n(Nếu nhầm lấy $\\cos 60^\\circ$ sẽ rơi vào đáp án nhiễu $10{,}0\\text{ V}\\cdot\\text{m}$)."
        },
        {
          "id": "ch1_p1_3_q06",
          "num": 6,
          "source": "Bẫy #6 – Halliday Ch. 22 §22-7",
          "level": "M2",
          "passageId": null,
          "question": "Một lưỡng cực điện có mômen $p = 2{,}0 \\cdot 10^{-9}\\text{ C}\\cdot\\text{m}$ đặt trong điện trường đều độ lớn $E = 5{,}0 \\cdot 10^4\\text{ V/m}$. Thế năng ở vị trí cân bằng bền ($W_{t,\\min}$) và công tối thiểu để lật ngược lưỡng cực từ vị trí cân bằng bền sang vị trí cân bằng không bền ($A_{\\min}$) lần lượt là",
          "figure": null,
          "options": [
            "$W_{t,\\min} = 0\\text{ mJ}$ và $A_{\\min} = +0{,}10\\text{ mJ}$.",
            "$W_{t,\\min} = -0{,}10\\text{ mJ}$ và $A_{\\min} = +0{,}10\\text{ mJ}$.",
            "$W_{t,\\min} = -0{,}10\\text{ mJ}$ và $A_{\\min} = +0{,}20\\text{ mJ}$.",
            "$W_{t,\\min} = +0{,}10\\text{ mJ}$ và $A_{\\min} = -0{,}20\\text{ mJ}$."
          ],
          "answer": 2,
          "explanation": "**Phá Bẫy #6:** Tính $pE = (2{,}0 \\cdot 10^{-9})(5{,}0 \\cdot 10^4) = 1{,}0 \\cdot 10^{-4}\\text{ J} = 0{,}10\\text{ mJ}$.\n• Ở vị trí cân bằng bền ($\\theta = 0^\\circ$): $W_{t,\\min} = -pE\\cos 0^\\circ = -pE = -0{,}10\\text{ mJ}$ (khác $0$!).\n• Ở vị trí cân bằng không bền ($\\theta = 180^\\circ$): $W_{t,\\max} = -pE\\cos 180^\\circ = +pE = +0{,}10\\text{ mJ}$.\n• Công tối thiểu lật ngược lưỡng cực: $A_{\\min} = W_{t,\\max} - W_{t,\\min} = (+pE) - (-pE) = 2pE = +0{,}20\\text{ mJ}$."
        }
      ]
    }
  },
  "part2": {
    "title": "Phần II. Hệ thống các dạng bài tập trọng tâm & Ví dụ mẫu (6 Dạng)",
    "types": [
      {
        "num": 1,
        "id": "p2_d1",
        "title": "Dạng 1: Định luật Coulomb, Nguyên lý chồng chất $\\vec{E}$ & Cân bằng hệ điện tích điểm",
        "methods": [
          "**Bước 1 (Phân tích phương chiều từng vectơ):** Với mỗi điện tích điểm $q_i$, vectơ cường độ điện trường $\\vec{E}_i$ tại $M$ hướng ra xa $q_i$ nếu $q_i > 0$ và hướng về phía $q_i$ nếu $q_i < 0$, độ lớn $E_i = \\dfrac{k|q_i|}{\\varepsilon r_i^2}$.",
          "**Bước 2 (Cộng vectơ theo trục tọa độ):** Thiết lập hệ trục $Oxy$, chiếu từng thành phần $E_x = \\sum E_{ix}$, $E_y = \\sum E_{iy}$, suy ra $E = \\sqrt{E_x^2 + E_y^2}$. Tác dụng lên điện tích thử $q_0$: $\\vec{F} = q_0\\vec{E}$ (cùng chiều $\\vec{E}$ nếu $q_0 > 0$, ngược chiều $\\vec{E}$ nếu $q_0 < 0$).",
          "**Bước 3 (Điều kiện cân bằng vật tích điện):** Giải phương trình $\\sum \\vec{F} = \\vec{0}$ (thường gồm trọng lực $\\vec{P}$, lực căng dây $\\vec{T}$, lực đẩy Archimedes $\\vec{F}_A$ nếu nhúng chất lỏng điện môi $\\varepsilon$, và lực tĩnh điện $\\vec{F}_C$)."
        ],
        "questions": [
          {
            "id": "ch1_p2_d1_q01",
            "num": 1,
            "source": "Ví dụ 1(a) – Halliday Ch. 22 SP 22.01 & Ch. 21 P15",
            "level": "M2",
            "passageId": null,
            "question": "Trong chân không, đặt hai điện tích điểm $q_B = +2{,}70\\,\\mu\\text{C}$ tại đỉnh $B(0;\\, 30{,}0\\text{ cm})$ và $q_C = -6{,}40\\,\\mu\\text{C}$ tại đỉnh $C(40{,}0\\text{ cm};\\, 0)$ của hệ trục $Oxy$, điểm $A$ trùng với gốc tọa độ $O(0;\\, 0)$ (như hình vẽ). Độ lớn cường độ điện trường tổng hợp $E_A$ tại $A$ và góc $\\theta$ hợp bởi $\\vec{E}_A$ với chiều dương trục $Ox$ (phía dưới $+Ox$) lần lượt bằng",
            "figure": "assets/figs/ch1_custom_03.png",
            "options": [
              "$E_A = 6{,}30 \\cdot 10^5\\text{ V/m}$; $\\theta \\approx 36{,}9^\\circ$.",
              "$E_A = 4{,}50 \\cdot 10^5\\text{ V/m}$; $\\theta \\approx 36{,}9^\\circ$ (góc phần tư IV).",
              "$E_A = 4{,}50 \\cdot 10^5\\text{ V/m}$; $\\theta \\approx 53{,}1^\\circ$ (góc phần tư IV).",
              "$E_A = 9{,}00 \\cdot 10^4\\text{ V/m}$; $\\theta \\approx 45{,}0^\\circ$."
            ],
            "answer": 1,
            "explanation": "**Bước 1:** Tính từng điện trường thành phần tại $A(0; 0)$:\n• Do $q_B = +2{,}70\\,\\mu\\text{C} > 0$ tại $y_B = 0{,}30\\text{ m}$: $\\vec{E}_B$ hướng ra xa $B$, tức dọc chiều âm $-Oy$:\n$$E_B = \\dfrac{k|q_B|}{y_B^2} = \\dfrac{9\\cdot 10^9 \\cdot 2{,}70\\cdot 10^{-6}}{0{,}30^2} = 2{,}70 \\cdot 10^5\\text{ V/m}$$\n• Do $q_C = -6{,}40\\,\\mu\\text{C} < 0$ tại $x_C = 0{,}40\\text{ m}$: $\\vec{E}_C$ hướng về phía $C$, tức dọc chiều dương $+Ox$:\n$$E_C = \\dfrac{k|q_C|}{x_C^2} = \\dfrac{9\\cdot 10^9 \\cdot 6{,}40\\cdot 10^{-6}}{0{,}40^2} = 3{,}60 \\cdot 10^5\\text{ V/m}$$\n**Bước 2:** Vì $\\vec{E}_B \\perp \\vec{E}_C$ (bộ ba Pitago $3$–$4$–$5$):\n$$E_A = \\sqrt{E_B^2 + E_C^2} = \\sqrt{(2{,}70)^2 + (3{,}60)^2}\\cdot 10^5 = 4{,}50 \\cdot 10^5\\text{ V/m}$$\nGóc lệch dưới trục $+Ox$: $\\tan\\theta = \\dfrac{E_B}{E_C} = \\dfrac{2{,}70}{3{,}60} = 0{,}75 \\implies \\theta \\approx 36{,}9^\\circ$ (hay $-36{,}9^\\circ$ so với $+Ox$)."
          },
          {
            "id": "ch1_p2_d1_q02",
            "num": 2,
            "source": "Ví dụ 1(b) – Halliday Ch. 22 SP 22.01 & Ch. 21 P15",
            "level": "M2",
            "passageId": null,
            "question": "Với hệ điện tích ở Ví dụ 1 ($E_A = 4{,}50 \\cdot 10^5\\text{ V/m}$ tại $A$ như hình vẽ): nếu đặt tại $A$ một điện tích $q_A = +2{,}00\\,\\mu\\text{C}$ thì lực tĩnh điện tổng hợp $F_A$ tác dụng lên $q_A$, và nếu thay $q_A$ bằng một electron tự do thì độ lớn gia tốc tức thời ban đầu $a_e$ của electron lần lượt bằng",
            "figure": "assets/figs/ch1_custom_03.png",
            "options": [
              "$F_A = 0{,}450\\text{ N}$ (cùng chiều $\\vec{E}_A$); $a_e \\approx 3{,}96 \\cdot 10^{16}\\text{ m/s}^2$.",
              "$F_A = 0{,}900\\text{ N}$ (ngược chiều $\\vec{E}_A$); $a_e \\approx 4{,}31 \\cdot 10^{13}\\text{ m/s}^2$.",
              "$F_A = 1{,}80\\text{ N}$ (cùng chiều $\\vec{E}_A$); $a_e \\approx 7{,}91 \\cdot 10^{16}\\text{ m/s}^2$.",
              "$F_A = 0{,}900\\text{ N}$ (cùng chiều $\\vec{E}_A$); $a_e \\approx 7{,}91 \\cdot 10^{16}\\text{ m/s}^2$."
            ],
            "answer": 3,
            "explanation": "• Lực tĩnh điện tác dụng lên $q_A = +2{,}00\\,\\mu\\text{C} > 0$ ($\\vec{F}_A = q_A\\vec{E}_A$ cùng chiều $\\vec{E}_A$):\n$$F_A = |q_A| E_A = (2{,}00 \\cdot 10^{-6})(4{,}50 \\cdot 10^5) = 0{,}900\\text{ N}$$\n• Nếu đặt electron ($q = -e$, $m_e = 9{,}10 \\cdot 10^{-31}\\text{ kg}$), lực điện hướng ngược chiều $\\vec{E}_A$ và độ lớn gia tốc ban đầu là:\n$$a_e = \\dfrac{e E_A}{m_e} = \\dfrac{1{,}60 \\cdot 10^{-19} \\cdot 4{,}50 \\cdot 10^5}{9{,}10 \\cdot 10^{-31}} \\approx 7{,}91 \\cdot 10^{16}\\text{ m/s}^2$$"
          },
          {
            "id": "ch1_p2_d1_q03",
            "num": 3,
            "source": "Luyện tập 1 – Giancoli Ch. 16 P16 & P52 mở rộng",
            "level": "M3",
            "passageId": null,
            "question": "Hai quả cầu nhỏ giống hệt nhau, mỗi quả có khối lượng $m = 10{,}0\\text{ g}$, treo vào cùng điểm $O$ bằng hai dây mảnh dài $\\ell = 50{,}0\\text{ cm}$. Truyền điện tích $q$ như nhau cho mỗi quả cầu thì khi cân bằng trong không khí ($\\varepsilon \\approx 1$), hai dây hợp nhau góc $2\\alpha = 60^\\circ$ (hình vẽ). Lực căng dây $T$, độ lớn điện tích $|q|$, và tỉ số khối lượng riêng $\\rho/\\rho_0$ của quả cầu so với chất lỏng điện môi ($\\varepsilon = 4{,}0$) để khi nhúng ngập hệ góc giữa hai dây vẫn là $60^\\circ$ lần lượt bằng",
            "figure": "assets/figs/ch1_p05_f03.png",
            "options": [
              "$T \\approx 0{,}113\\text{ N}$; $|q| \\approx 1{,}25\\,\\mu\\text{C}$; $\\rho/\\rho_0 = 4/3 \\approx 1{,}33$.",
              "$T \\approx 0{,}0981\\text{ N}$; $|q| \\approx 2{,}51\\,\\mu\\text{C}$; $\\rho/\\rho_0 = 4/3$.",
              "$T \\approx 0{,}113\\text{ N}$; $|q| \\approx 1{,}25\\,\\mu\\text{C}$; $\\rho/\\rho_0 = 4{,}0$.",
              "$T \\approx 0{,}196\\text{ N}$; $|q| \\approx 0{,}887\\,\\mu\\text{C}$; $\\rho/\\rho_0 = 3/4$."
            ],
            "answer": 0,
            "explanation": "**Ý a) Cân bằng trong không khí ($\\alpha = 30^\\circ$):**\n• Khoảng cách giữa hai quả cầu: $r = 2\\ell\\sin 30^\\circ = 2 \\cdot 0{,}50 \\cdot 0{,}5 = 0{,}500\\text{ m}$.\n• Chiếu $\\vec{T} + \\vec{P} + \\vec{F}_C = \\vec{0}$ lên phương thẳng đứng và nằm ngang:\n$$T = \\dfrac{mg}{\\cos 30^\\circ} = \\dfrac{0{,}010 \\cdot 9{,}81}{\\sqrt{3}/2} \\approx 0{,}1133\\text{ N} \\approx 0{,}113\\text{ N}$$\n$$F_C = mg\\tan 30^\\circ = \\dfrac{k q^2}{r^2} \\implies |q| = r\\sqrt{\\dfrac{mg\\tan 30^\\circ}{k}} = 0{,}50\\sqrt{\\dfrac{0{,}0981 / \\sqrt{3}}{9\\cdot 10^9}} \\approx 1{,}254 \\cdot 10^{-6}\\text{ C} \\approx 1{,}25\\,\\mu\\text{C}$$\n**Ý b) Nhúng trong chất lỏng điện môi ($\\varepsilon = 4{,}0$):**\nLực đẩy Coulomb giảm $\\varepsilon$ lần: $F_C' = F_C/\\varepsilon$. Trọng lực biểu kiến: $P' = P - F_A = P\\left(1 - \\dfrac{\\rho_0}{\\rho}\\right)$.\nĐể góc $\\alpha$ không đổi thì $\\tan\\alpha = \\dfrac{F_C'}{P'} = \\dfrac{F_C}{P} \\iff \\varepsilon\\left(1 - \\dfrac{\\rho_0}{\\rho}\\right) = 1 \\implies 1 - \\dfrac{\\rho_0}{\\rho} = \\dfrac{1}{4} \\implies \\dfrac{\\rho}{\\rho_0} = \\dfrac{4}{3} \\approx 1{,}33$."
          }
        ]
      },
      {
        "num": 2,
        "id": "p2_d2",
        "title": "Dạng 2: Điện trường của vật mang điện phân bố liên tục (Dây thẳng, Cung tròn, Vòng tròn, Đĩa tròn)",
        "methods": [
          "**Bước 1 (Chia phần tử $\\mathrm{d}q$):** Biểu diễn $\\mathrm{d}q = \\lambda\\,\\mathrm{d}\\ell$ (dây, cung, vòng) hoặc $\\mathrm{d}q = \\sigma\\,\\mathrm{d}S$ (vành mỏng $\\mathrm{d}S = 2\\pi r\\,\\mathrm{d}r$ trên đĩa tròn).",
          "**Bước 2 (Tận dụng tính đối xứng trước khi lấy tích phân):** Nếu vật có trục đối xứng (như trung trực thanh thẳng, phân giác cung tròn, trục vòng/đĩa tròn), chỉ cần tính hình chiếu lên trục đối xứng vì các thành phần vuông góc tự triệt tiêu từng đôi một.",
          "**Bước 3 (Đổi biến góc $\\theta$ cho dây thẳng hữu hạn):** Với điểm cách dây đoạn $d$, đặt $x = d\\tan\\theta \\Rightarrow \\mathrm{d}x = \\dfrac{d}{\\cos^2\\theta}\\,\\mathrm{d}\\theta$ và $r = \\dfrac{d}{\\cos\\theta}$, giúp khử mẫu $r^2$ và đưa tích phân về dạng cơ bản $\\int \\cos\\theta\\,\\mathrm{d}\\theta$ và $\\int \\sin\\theta\\,\\mathrm{d}\\theta$."
        ],
        "questions": [
          {
            "id": "ch1_p2_d2_q01",
            "num": 1,
            "source": "Ví dụ 2 – Halliday Ch. 22 §22-4 & P31–P32",
            "level": "M3",
            "passageId": null,
            "question": "Một thanh mảnh thẳng chiều dài $L = 40{,}0\\text{ cm}$ tích điện đều với mật độ dài $\\lambda = +6{,}00 \\cdot 10^{-8}\\text{ C/m}$, đặt cố định dọc theo trục $Ox$ từ $x = 0$ đến $x = L$. Xét điểm $M$ nằm trên trục $Oy$ cách đầu $O$ một đoạn $d = 30{,}0\\text{ cm}$ (như hình bên). Các thành phần $E_x, E_y$ và độ lớn cường độ điện trường $E_M$ tại $M$ lần lượt bằng",
            "figure": "assets/figs/ch1_p05_f04.png",
            "options": [
              "$E_x = -1440\\text{ V/m}$; $E_y = +720\\text{ V/m}$; $E_M \\approx 1{,}61\\text{ kV/m}$.",
              "$E_x = +720\\text{ V/m}$; $E_y = +1440\\text{ V/m}$; $E_M \\approx 1{,}61\\text{ kV/m}$.",
              "$E_x = -720\\text{ V/m}$; $E_y = +1440\\text{ V/m}$; $E_M \\approx 1{,}61\\text{ kV/m}$.",
              "$E_x = -1080\\text{ V/m}$; $E_y = +1440\\text{ V/m}$; $E_M = 1{,}80\\text{ kV/m}$."
            ],
            "answer": 2,
            "explanation": "**Ý a) Thiết lập giải tích:** Xét phần tử $\\mathrm{d}q = \\lambda\\,\\mathrm{d}x$ tại $x = d\\tan\\theta$ ($\\theta \\in [0, \\theta_0]$ với $\\tan\\theta_0 = L/d$). Khi đó $\\mathrm{d}x = \\dfrac{d}{\\cos^2\\theta}\\,\\mathrm{d}\\theta$, $r = \\dfrac{d}{\\cos\\theta}$, nên $\\mathrm{d}E = \\dfrac{k\\lambda\\,\\mathrm{d}x}{r^2} = \\dfrac{k\\lambda}{d}\\,\\mathrm{d}\\theta$.\nChiếu lên $Ox$ (hướng sang trái) và $Oy$ (hướng lên trên):\n$$E_x = -\\int_0^{\\theta_0} \\dfrac{k\\lambda}{d}\\sin\\theta\\,\\mathrm{d}\\theta = -\\dfrac{k\\lambda}{d}(1 - \\cos\\theta_0), \\qquad E_y = +\\int_0^{\\theta_0} \\dfrac{k\\lambda}{d}\\cos\\theta\\,\\mathrm{d}\\theta = +\\dfrac{k\\lambda}{d}\\sin\\theta_0$$\n**Ý b) Thay số:** $\\dfrac{k\\lambda}{d} = \\dfrac{9\\cdot 10^9 \\cdot 6{,}00\\cdot 10^{-8}}{0{,}30} = 1800\\text{ V/m}$. Với $L = 40\\text{ cm}$, $d = 30\\text{ cm} \\Rightarrow \\sqrt{L^2+d^2} = 50\\text{ cm}$ nên $\\sin\\theta_0 = 0{,}8$ và $\\cos\\theta_0 = 0{,}6$.\n• $E_x = -1800(1 - 0{,}6) = -720\\text{ V/m}$; $\\;E_y = +1800 \\cdot 0{,}8 = +1440\\text{ V/m}$.\n• $E_M = \\sqrt{(-720)^2 + 1440^2} = 720\\sqrt{5} \\approx 1610\\text{ V/m} = 1{,}61\\text{ kV/m}$."
          },
          {
            "id": "ch1_p2_d2_q02",
            "num": 2,
            "source": "Ví dụ 3 – Halliday Ch. 22 P25 & P26",
            "level": "M3",
            "passageId": null,
            "question": "Một sợi dây mảnh uốn thành cung tròn bán kính $R = 12{,}0\\text{ cm}$ tâm $O$, góc ở tâm $\\alpha = 120^\\circ$, nằm đối xứng qua trục $Ox$ (hình vẽ). Nửa cung trên ($0 < \\theta < 60^\\circ$) tích điện dương đều $+\\lambda$, nửa cung dưới ($-60^\\circ < \\theta < 0$) tích điện âm đều $-\\lambda$, với $\\lambda = 4{,}00 \\cdot 10^{-8}\\text{ C/m}$. Phương chiều và độ lớn của $\\vec{E}_O$ tại tâm $O$ là",
            "figure": "assets/figs/ch1_p05_f05.png",
            "options": [
              "hướng dọc chiều âm trục $Ox$; $E_O = 5{,}20\\text{ kV/m}$.",
              "hướng dọc chiều âm trục $Oy$; $E_O = 3{,}00\\text{ kV/m}$.",
              "hướng dọc chiều âm trục $Oy$; $E_O = 6{,}00\\text{ kV/m}$.",
              "hướng dọc chiều dương trục $Oy$; $E_O = 3{,}00\\text{ kV/m}$."
            ],
            "answer": 1,
            "explanation": "**Ý a) Phân tích đối xứng:** Xét hai phần tử đối xứng qua trục $Ox$ ở góc $+\\theta$ (tích điện $+\\lambda\\,\\mathrm{d}\\ell$) và $-\\theta$ (tích điện $-\\lambda\\,\\mathrm{d}\\ell$):\n• $\\mathrm{d}\\vec{E}_+$ đẩy ra xa (góc phần tư III: thành phần $-x$ và $-y$); $\\mathrm{d}\\vec{E}_-$ hút về phía nửa dưới (góc phần tư IV: thành phần $+x$ và $-y$).\n• Thành phần $E_x$ triệt tiêu từng đôi một ($E_x = 0$), thành phần $E_y$ cộng dồn hướng dọc **chiều âm trục $Oy$**.\n**Ý b) Thiết lập và tính độ lớn:** Với $\\mathrm{d}\\ell = R\\,\\mathrm{d}\\theta$, độ lớn $|\\mathrm{d}E_+| = |\\mathrm{d}E_-| = \\dfrac{k\\lambda\\,\\mathrm{d}\\theta}{R}$. Chiếu lên $-Oy$:\n$$E_O = 2\\int_0^{60^\\circ} \\dfrac{k\\lambda}{R}\\sin\\theta\\,\\mathrm{d}\\theta = \\dfrac{2k\\lambda}{R}(1 - \\cos 60^\\circ) = \\dfrac{2k\\lambda}{R}\\cdot\\dfrac{1}{2} = \\dfrac{k\\lambda}{R}$$\nThay số: $E_O = \\dfrac{9\\cdot 10^9 \\cdot 4{,}00\\cdot 10^{-8}}{0{,}12} = 3000\\text{ V/m} = 3{,}00\\text{ kV/m}$."
          },
          {
            "id": "ch1_p2_d2_q03",
            "num": 3,
            "source": "Luyện tập 2 – Halliday Ch. 22 §22-5 & P34",
            "level": "M2",
            "passageId": null,
            "question": "Một đĩa tròn phẳng mỏng cách điện bán kính $R = 20{,}0\\text{ cm}$ tích điện đều với mật độ điện mặt $\\sigma = +5{,}00\\,\\mu\\text{C/m}^2$. Độ lớn cường độ điện trường $E$ tại điểm $M$ trên trục đĩa cách tâm $x = 15{,}0\\text{ cm}$, tỉ số $E/E(0^+)$ so với sát mặt đĩa, và giá trị $E$ tại điểm rất xa $x = 2{,}00\\text{ m}$ lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$E \\approx 282\\text{ kV/m}$; $E/E(0^+) = 1{,}00$; tại $x = 2{,}00\\text{ m}$: $E \\approx 1{,}41\\text{ kV/m}$.",
              "$E \\approx 169\\text{ kV/m}$; $E/E(0^+) = 0{,}60$; tại $x = 2{,}00\\text{ m}$: $E \\approx 1{,}40\\text{ kV/m}$.",
              "$E \\approx 226\\text{ kV/m}$; $E/E(0^+) = 0{,}80$; tại $x = 2{,}00\\text{ m}$: $E \\approx 2{,}82\\text{ kV/m}$.",
              "$E \\approx 113\\text{ kV/m}$; $E/E(0^+) = 0{,}40$; tại $x = 2{,}00\\text{ m}$: $E \\approx 1{,}40\\text{ kV/m}$ (gần khớp $E_{\\text{điểm}} \\approx 1{,}41\\text{ kV/m}$)."
            ],
            "answer": 3,
            "explanation": "**Ý a)** Áp dụng công thức điện trường trên trục đĩa tròn (Công thức #3):\n$$E(0^+) = \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{5{,}00\\cdot 10^{-6}}{2\\cdot 8{,}86\\cdot 10^{-12}} \\approx 282{,}2\\text{ kV/m}$$\nTại $x = 15{,}0\\text{ cm}$, $\\sqrt{R^2 + x^2} = \\sqrt{20^2 + 15^2} = 25{,}0\\text{ cm}$, nên:\n$$E(x) = \\dfrac{\\sigma}{2\\varepsilon_0}\\left(1 - \\dfrac{15{,}0}{25{,}0}\\right) = 0{,}40\\,E(0^+) \\approx 112{,}9\\text{ kV/m} \\approx 113\\text{ kV/m}$$\n**Ý b)** Tại điểm rất xa $x = 2{,}00\\text{ m} = 10R$:\n• Công thức đĩa chính xác: $E_{\\text{đĩa}} = 282{,}17\\cdot 10^3\\left(1 - \\dfrac{2{,}00}{\\sqrt{0{,}20^2 + 2{,}00^2}}\\right) \\approx 1400\\text{ V/m} = 1{,}40\\text{ kV/m}$.\n• Coi như điện tích điểm $Q = \\sigma\\pi R^2$: $E_{\\text{điểm}} = \\dfrac{kQ}{x^2} = \\dfrac{9\\cdot 10^9 \\cdot 5{,}00\\cdot 10^{-6}\\cdot 3{,}14 \\cdot 0{,}20^2}{2{,}00^2} \\approx 1413\\text{ V/m} \\approx 1{,}41\\text{ kV/m}$ (sai khác chỉ $\\approx 0{,}75\\%$, chứng tỏ khi $x \\gg R$ đĩa tương đương điện tích điểm)."
          }
        ]
      },
      {
        "num": 3,
        "id": "p2_d3",
        "title": "Dạng 3: Lưỡng cực điện: Mômen ngẫu lực $\\vec{M}$, Thế năng $W_t$ & Điện trường của lưỡng cực",
        "methods": [
          "**Mômen lưỡng cực điện:** $\\vec{p} = q\\vec{\\ell}$ hướng từ điện tích âm ($-q$) sang điện tích dương ($+q$), đơn vị $\\text{C}\\cdot\\text{m}$.",
          "**Trong điện trường đều $\\vec{E}$:** Mômen ngẫu lực $M = pE\\sin\\theta$ có xu hướng xoay $\\vec{p}$ về song song cùng chiều $\\vec{E}$. Thế năng $W_t = -pE\\cos\\theta$. Công của ngoại lực xoay chậm lưỡng cực từ góc $\\theta_1$ sang $\\theta_2$: $A_{\\text{ngoại}} = W_{t2} - W_{t1} = pE(\\cos\\theta_1 - \\cos\\theta_2)$.",
          "**Điện trường gây bởi lưỡng cực ở khoảng cách xa $r \\gg \\ell$:** Trên đường trục $\\vec{E}_{\\text{trục}} = \\dfrac{2k\\vec{p}}{r^3}$ (cùng chiều $\\vec{p}$); trên đường trung trực $\\vec{E}_\\perp = -\\dfrac{k\\vec{p}}{r^3}$ (ngược chiều $\\vec{p}$)."
        ],
        "questions": [
          {
            "id": "ch1_p2_d3_q01",
            "num": 1,
            "source": "Ví dụ 4 – Halliday Ch. 22 §22-7, SP 22.05 & P56",
            "level": "M2",
            "passageId": null,
            "question": "Một lưỡng cực điện gồm hai điện tích $+q$ và $-q$ có độ lớn $q = 2{,}50\\text{ nC}$ cách nhau $\\ell = 4{,}00\\text{ mm}$, nằm trong điện trường đều $E = 6{,}00 \\cdot 10^5\\text{ V/m}$ sao cho ban đầu $\\vec{p}$ hợp với $\\vec{E}$ góc $\\theta_1 = 60^\\circ$ (hình vẽ). Giá trị mômen lưỡng cực $p$, mômen ngẫu lực $M_1$, thế năng ban đầu $W_{t1}$ và công ngoại lực xoay chậm từ $\\theta_1 = 60^\\circ$ sang $\\theta_2 = 120^\\circ$ lần lượt bằng",
            "figure": "assets/figs/ch1_p06_f06.png",
            "options": [
              "$p = 1{,}00 \\cdot 10^{-11}\\text{ C}\\cdot\\text{m}$; $M_1 \\approx 5{,}20 \\cdot 10^{-6}\\text{ N}\\cdot\\text{m}$; $W_{t1} = -3{,}00 \\cdot 10^{-6}\\text{ J}$; $A_{\\text{ng}} = +6{,}00 \\cdot 10^{-6}\\text{ J}$.",
              "$p = 1{,}00 \\cdot 10^{-11}\\text{ C}\\cdot\\text{m}$; $M_1 = 3{,}00 \\cdot 10^{-6}\\text{ N}\\cdot\\text{m}$; $W_{t1} = -5{,}20 \\cdot 10^{-6}\\text{ J}$; $A_{\\text{ng}} = 0\\text{ J}$.",
              "$p = 1{,}00 \\cdot 10^{-11}\\text{ C}\\cdot\\text{m}$; $M_1 \\approx 5{,}20 \\cdot 10^{-6}\\text{ N}\\cdot\\text{m}$; $W_{t1} = +3{,}00 \\cdot 10^{-6}\\text{ J}$; $A_{\\text{ng}} = -6{,}00 \\cdot 10^{-6}\\text{ J}$.",
              "$p = 1{,}00 \\cdot 10^{-8}\\text{ C}\\cdot\\text{m}$; $M_1 \\approx 5{,}20 \\cdot 10^{-3}\\text{ N}\\cdot\\text{m}$; $W_{t1} = -3{,}00 \\cdot 10^{-3}\\text{ J}$; $A_{\\text{ng}} = +3{,}00 \\cdot 10^{-3}\\text{ J}$."
            ],
            "answer": 0,
            "explanation": "**Ý a)** Mômen lưỡng cực: $p = q\\ell = (2{,}50\\cdot 10^{-9})(4{,}00\\cdot 10^{-3}) = 1{,}00 \\cdot 10^{-11}\\text{ C}\\cdot\\text{m}$.\nTích $pE = (1{,}00\\cdot 10^{-11})(6{,}00\\cdot 10^5) = 6{,}00 \\cdot 10^{-6}\\text{ N}\\cdot\\text{m (hay J)}$.\n• Mômen ngẫu lực ban đầu: $M_1 = pE\\sin 60^\\circ = 6{,}00\\cdot 10^{-6}\\cdot\\dfrac{\\sqrt{3}}{2} \\approx 5{,}20 \\cdot 10^{-6}\\text{ N}\\cdot\\text{m}$.\n• Thế năng ban đầu: $W_{t1} = -pE\\cos 60^\\circ = -6{,}00\\cdot 10^{-6}\\cdot 0{,}5 = -3{,}00 \\cdot 10^{-6}\\text{ J}$.\n**Ý b)** Công ngoại lực xoay chậm từ $60^\\circ$ sang $120^\\circ$:\n$$A_{\\text{ng}} = pE(\\cos 60^\\circ - \\cos 120^\\circ) = 6{,}00\\cdot 10^{-6}\\cdot [0{,}5 - (-0{,}5)] = +6{,}00 \\cdot 10^{-6}\\text{ J}$$"
          },
          {
            "id": "ch1_p2_d3_q02",
            "num": 2,
            "source": "Luyện tập 3 – Halliday Ch. 22 §22-3 & P19, P45",
            "level": "M2",
            "passageId": null,
            "question": "Một phân tử phân cực có mômen lưỡng cực điện $p = 6{,}20 \\cdot 10^{-30}\\text{ C}\\cdot\\text{m}$ đặt tại gốc $O$ sao cho $\\vec{p}$ hướng dọc $+Ox$. Xét điểm $A$ trên trục $Ox$ và điểm $B$ trên trục $Oy$ (đường trung trực) cùng cách $O$ đoạn $r = 5{,}00\\text{ nm}$ ($r \\gg \\ell$). Điện trường $\\vec{E}_A, \\vec{E}_B$ và lực $F_A$ tác dụng lên ion $+e$ đặt tại $A$ là",
            "figure": null,
            "options": [
              "$E_A \\approx 4{,}46 \\cdot 10^5\\text{ V/m}$ (dọc $+Ox$); $E_B \\approx 8{,}93 \\cdot 10^5\\text{ V/m}$ (dọc $-Ox$); $F_A = \\frac{1}{2}F_B$.",
              "$E_A \\approx 8{,}93 \\cdot 10^5\\text{ V/m}$ (dọc $+Ox$); $E_B \\approx 4{,}46 \\cdot 10^5\\text{ V/m}$ (dọc $+Oy$); $F_A \\approx 1{,}43 \\cdot 10^{-13}\\text{ N} = 2F_B$.",
              "$E_A \\approx 8{,}93 \\cdot 10^5\\text{ V/m}$ (dọc $+Ox$); $E_B \\approx 4{,}46 \\cdot 10^5\\text{ V/m}$ (dọc $-Ox$); $F_A \\approx 1{,}43 \\cdot 10^{-13}\\text{ N} = 2F_B$.",
              "$E_A \\approx 8{,}93 \\cdot 10^5\\text{ V/m}$ (dọc $-Ox$); $E_B \\approx 4{,}46 \\cdot 10^5\\text{ V/m}$ (dọc $+Ox$); $F_A \\approx 7{,}14 \\cdot 10^{-14}\\text{ N}$."
            ],
            "answer": 2,
            "explanation": "**Ý a) Tại điểm $A$ trên đường trục $Ox$:** $\\vec{E}_A = \\dfrac{2k\\vec{p}}{r^3}$ cùng chiều $\\vec{p}$ (dọc $+Ox$):\n$$E_A = \\dfrac{2 \\cdot 9\\cdot 10^9 \\cdot 6{,}20\\cdot 10^{-30}}{(5{,}00\\cdot 10^{-9})^3} = \\dfrac{1{,}116 \\cdot 10^{-19}}{1{,}25 \\cdot 10^{-25}} \\approx 8{,}93 \\cdot 10^5\\text{ V/m}$$\n**Ý b) Tại điểm $B$ trên đường trung trực $Oy$:** $\\vec{E}_B = -\\dfrac{k\\vec{p}}{r^3}$ ngược chiều $\\vec{p}$ (dọc $-Ox$, không phải dọc $Oy$!):\n$$E_B = \\dfrac{1}{2}E_A \\approx 4{,}46 \\cdot 10^5\\text{ V/m}$$\nLực tĩnh điện lên ion $+e$ đặt tại $A$: $F_A = e E_A = (1{,}60\\cdot 10^{-19})(8{,}928\\cdot 10^5) \\approx 1{,}43 \\cdot 10^{-13}\\text{ N}$, lớn gấp đôi lực tại $B$ ($F_A = 2F_B$)."
          }
        ]
      },
      {
        "num": 4,
        "id": "p2_d4",
        "title": "Dạng 4: Định lý Ostrogradsky–Gauss cho $\\vec{E}$ & Phương pháp chồng chất lỗ khoét",
        "methods": [
          "**Vật có mật độ điện không đều $\\rho(r)$:** Điện tích bên trong mặt Gauss cầu bán kính $r$ tính bằng tích phân theo các lớp vỏ cầu đồng tâm $\\mathrm{d}V = 4\\pi r'^2\\,\\mathrm{d}r'$: $q_{\\text{trong}}(r) = \\int_0^r \\rho(r')\\,4\\pi r'^2\\,\\mathrm{d}r'$, sau đó $E(r) = \\dfrac{q_{\\text{trong}}(r)}{4\\pi\\varepsilon_0 r^2}$.",
          "**Hệ trụ đồng trục (hoặc dây dài):** Dùng mặt Gauss trụ đồng trục bán kính $r$, chiều dài $\\ell$: $E(r)\\cdot 2\\pi r\\ell = \\dfrac{q_{\\text{trong}}}{\\varepsilon_0}$, với $\\mathrm{d}V = 2\\pi r'\\ell\\,\\mathrm{d}r'$.",
          "**Phương pháp chồng chất lỗ khoét:** Khối mang điện tích đều $+\\rho$ bị khoét lỗ rỗng được coi là chồng chất của khối đặc nguyên vẹn mang mật độ $+\\rho$ và khối lấp đầy lỗ rỗng mang mật độ $-\\rho$: $\\vec{E} = \\vec{E}_+ + \\vec{E}_-$."
        ],
        "questions": [
          {
            "id": "ch1_p2_d4_q01",
            "num": 1,
            "source": "Ví dụ 5 – Halliday Ch. 23 P53",
            "level": "M3",
            "passageId": null,
            "question": "Một quả cầu đặc cách điện tâm $O$, bán kính $R = 10{,}0\\text{ cm}$, tích điện theo quy luật mật độ điện khối $\\rho(r) = \\rho_0\\dfrac{r}{R}$ với $0 \\le r \\le R$, trong đó $\\rho_0 = 8{,}86\\,\\mu\\text{C/m}^3$ (hình vẽ). Tổng điện tích $Q$ của quả cầu và độ lớn cường độ điện trường tại $r_1 = 5{,}0\\text{ cm}$ và $r_2 = 20{,}0\\text{ cm}$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch1_p06_f07.png",
            "options": [
              "$Q \\approx 13{,}9\\text{ nC}$; $E(r_1) = 6{,}25\\text{ kV/m}$; $E(r_2) = 12{,}5\\text{ kV/m}$.",
              "$Q \\approx 37{,}1\\text{ nC}$; $E(r_1) = 12{,}5\\text{ kV/m}$; $E(r_2) = 6{,}25\\text{ kV/m}$.",
              "$Q \\approx 27{,}8\\text{ nC}$; $E(r_1) = 12{,}5\\text{ kV/m}$; $E(r_2) = 3{,}13\\text{ kV/m}$.",
              "$Q \\approx 27{,}8\\text{ nC}$; $E(r_1) = 6{,}25\\text{ kV/m}$; $E(r_2) = 6{,}25\\text{ kV/m}$."
            ],
            "answer": 3,
            "explanation": "**Ý a) Tổng điện tích $Q$:** Điện tích nằm trong mặt cầu bán kính $r \\le R$ là:\n$$q_{\\text{trong}}(r) = \\int_0^r \\rho_0\\dfrac{r'}{R}\\cdot 4\\pi r'^2\\,\\mathrm{d}r' = \\dfrac{4\\pi\\rho_0}{R}\\cdot\\dfrac{r^4}{4} = \\dfrac{\\pi\\rho_0 r^4}{R}$$\nVới $r = R$: $Q = \\pi\\rho_0 R^3 = 3{,}14 \\cdot 8{,}86\\cdot 10^{-6} \\cdot (0{,}10)^3 \\approx 27{,}8\\text{ nC}$.\n**Ý b) Định lý Gauss ($E\\cdot 4\\pi r^2 = q_{\\text{trong}}/\\varepsilon_0$):**\n• Bên trong ($r \\le R$): $E(r) = \\dfrac{\\rho_0 r^2}{4\\varepsilon_0 R}$. Tại $r_1 = 0{,}05\\text{ m}$: $E(r_1) = \\dfrac{8{,}86\\cdot 10^{-6}\\cdot 0{,}05^2}{4\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}10} = 6{,}25 \\cdot 10^3\\text{ V/m} = 6{,}25\\text{ kV/m}$.\n• Bên ngoài ($r > R$): $E(r) = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2} = \\dfrac{\\rho_0 R^3}{4\\varepsilon_0 r^2}$. Tại $r_2 = 0{,}20\\text{ m}$: $E(r_2) = \\dfrac{8{,}86\\cdot 10^{-6}\\cdot 0{,}10^3}{4\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}20^2} = 6{,}25\\text{ kV/m}$."
          },
          {
            "id": "ch1_p2_d4_q02",
            "num": 2,
            "source": "Ví dụ 6 – Halliday Ch. 23 P73 mở rộng",
            "level": "M4",
            "passageId": null,
            "question": "Một quả cầu đặc cách điện tâm $O$, bán kính $R = 12{,}0\\text{ cm}$, tích điện đều mật độ $\\rho = +17{,}72\\,\\mu\\text{C/m}^3$, bị khoét bỏ một khoang rỗng hình cầu tâm $O_1$, bán kính $R_1 = 4{,}0\\text{ cm}$, với $OO_1 = a = 6{,}0\\text{ cm}$ (hình vẽ). Cường độ điện trường bên trong khoang rỗng và tại điểm $P$ ngoài quả cầu trên tia $OO_1$ cách $O$ đoạn $d = OP = 24{,}0\\text{ cm}$ lần lượt là",
            "figure": "assets/figs/ch1_custom_04.png",
            "options": [
              "trong khoang rỗng $E = 0$; tại $P$: $E_P = 20{,}0\\text{ kV/m}$.",
              "trong khoang rỗng $\\vec{E}$ đều, độ lớn $40{,}0\\text{ kV/m}$ dọc $\\overrightarrow{OO_1}$; tại $P$: $E_P \\approx 18{,}7\\text{ kV/m}$.",
              "trong khoang rỗng $\\vec{E}$ đều, độ lớn $40{,}0\\text{ kV/m}$ dọc $\\overrightarrow{O_1 O}$; tại $P$: $E_P \\approx 21{,}3\\text{ kV/m}$.",
              "trong khoang rỗng $\\vec{E}$ đều, độ lớn $26{,}7\\text{ kV/m}$ dọc $\\overrightarrow{OO_1}$; tại $P$: $E_P \\approx 18{,}7\\text{ kV/m}$."
            ],
            "answer": 1,
            "explanation": "**Ý a) Điện trường trong khoang rỗng (chồng chất $+\\rho$ cầu $O$ và $-\\rho$ cầu $O_1$):**\nTại điểm $M$ bất kỳ trong khoang, đặt $\\vec{r} = \\overrightarrow{OM}$ và $\\vec{r}_1 = \\overrightarrow{O_1 M}$:\n$$\\vec{E}_M = \\vec{E}_+ + \\vec{E}_- = \\dfrac{\\rho}{3\\varepsilon_0}\\vec{r} + \\dfrac{-\\rho}{3\\varepsilon_0}\\vec{r}_1 = \\dfrac{\\rho}{3\\varepsilon_0}(\\vec{r} - \\vec{r}_1) = \\dfrac{\\rho}{3\\varepsilon_0}\\overrightarrow{OO_1} = \\text{const}$$\nVậy điện trường trong khoang là **điện trường đều**, hướng dọc $\\overrightarrow{OO_1}$, độ lớn:\n$$E_{\\text{khoang}} = \\dfrac{\\rho a}{3\\varepsilon_0} = \\dfrac{17{,}72\\cdot 10^{-6}\\cdot 0{,}06}{3\\cdot 8{,}86\\cdot 10^{-12}} = 40{,}0 \\cdot 10^3\\text{ V/m} = 40{,}0\\text{ kV/m}$$\n**Ý b) Điện trường tại $P$ ($OP = d = 0{,}24\\text{ m}$, $O_1 P = d - a = 0{,}18\\text{ m}$):**\n• Cầu đặc $+\\rho$ gây ra $E_+ = \\dfrac{\\rho R^3}{3\\varepsilon_0 d^2} = \\dfrac{17{,}72\\cdot 10^{-6}\\cdot 0{,}12^3}{3\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}24^2} = 20{,}0\\text{ kV/m}$ (hướng dọc $\\overrightarrow{OO_1}$).\n• Cầu lấp lỗ $-\\rho$ gây ra $E_- = \\dfrac{\\rho R_1^3}{3\\varepsilon_0 (d-a)^2} = \\dfrac{17{,}72\\cdot 10^{-6}\\cdot 0{,}04^3}{3\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}18^2} \\approx 1{,}32\\text{ kV/m}$ (ngược chiều $\\overrightarrow{OO_1}$).\nSuy ra $E_P = E_+ - E_- = 20{,}0 - 1{,}32 \\approx 18{,}7\\text{ kV/m}$."
          },
          {
            "id": "ch1_p2_d4_q03",
            "num": 3,
            "source": "Luyện tập 4 – Halliday Ch. 23 SP 23.07 & P36",
            "level": "M2",
            "passageId": null,
            "question": "Hai mặt phẳng cách điện rộng vô hạn đặt song song cách nhau $d = 5{,}0\\text{ cm}$ trong chân không. Mặt phẳng 1 (bên trái) có $\\sigma_1 = +4{,}43\\,\\mu\\text{C/m}^2$, mặt phẳng 2 (bên phải) có $\\sigma_2 = -2{,}215\\,\\mu\\text{C/m}^2$. Độ lớn điện trường ở vùng trái – vùng giữa – vùng phải, hiệu điện thế $U_{12} = V_1 - V_2$ và lực tĩnh điện lên $q = 1{,}00\\,\\mu\\text{C}$ đặt giữa hai mặt lần lượt bằng",
            "figure": null,
            "options": [
              "$375\\text{ kV/m}$ (trái), $125\\text{ kV/m}$ (phải), $375\\text{ kV/m}$ (phải); $U_{12} = 6{,}25\\text{ kV}$; $F = 0{,}125\\text{ N}$.",
              "$0\\text{ kV/m}$, $375\\text{ kV/m}$ (phải), $0\\text{ kV/m}$; $U_{12} = 18{,}75\\text{ kV}$; $F = 0{,}375\\text{ N}$.",
              "$125\\text{ kV/m}$ (trái), $375\\text{ kV/m}$ (phải), $125\\text{ kV/m}$ (phải); $U_{12} = 18{,}75\\text{ kV}$; $F = 0{,}375\\text{ N}$.",
              "$125\\text{ kV/m}$ (phải), $375\\text{ kV/m}$ (trái), $125\\text{ kV/m}$ (trái); $U_{12} = -18{,}75\\text{ kV}$; $F = 0{,}375\\text{ N}$."
            ],
            "answer": 2,
            "explanation": "**Ý a)** Điện trường do mỗi mặt phẳng vô hạn gây ra là đều:\n• $E_1 = \\dfrac{|\\sigma_1|}{2\\varepsilon_0} = \\dfrac{4{,}43\\cdot 10^{-6}}{2\\cdot 8{,}86\\cdot 10^{-12}} = 250\\text{ kV/m}$ (hướng ra xa mặt 1).\n• $E_2 = \\dfrac{|\\sigma_2|}{2\\varepsilon_0} = \\dfrac{2{,}215\\cdot 10^{-6}}{2\\cdot 8{,}86\\cdot 10^{-12}} = 125\\text{ kV/m}$ (hướng về phía mặt 2).\nChồng chất ở 3 vùng: Vùng bên trái mặt 1: $E_{\\text{trái}} = E_1 - E_2 = 125\\text{ kV/m}$ (sang trái); Vùng giữa hai mặt: $E_{\\text{giữa}} = E_1 + E_2 = 375\\text{ kV/m}$ (sang phải); Vùng bên phải mặt 2: $E_{\\text{phải}} = E_1 - E_2 = 125\\text{ kV/m}$ (sang phải).\n**Ý b)** Hiệu điện thế $U_{12} = V_1 - V_2 = E_{\\text{giữa}}\\cdot d = (375\\cdot 10^3)(0{,}050) = 18{,}75\\text{ kV}$.\nLực tác dụng lên $q = 1{,}00\\,\\mu\\text{C}$ ở vùng giữa: $F = |q| E_{\\text{giữa}} = (1{,}00\\cdot 10^{-6})(375\\cdot 10^3) = 0{,}375\\text{ N}$."
          }
        ]
      },
      {
        "num": 5,
        "id": "p2_d5",
        "title": "Dạng 5: Công lực tĩnh điện, Điện thế $V$, Mặt đẳng thế & Liên hệ $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$",
        "methods": [
          "**Tính trực tiếp điện thế $V$:** Vì $V$ là đại lượng vô hướng, ta cộng đại số $V = \\sum \\dfrac{k q_i}{r_i}$ hoặc tích phân $V = \\int \\dfrac{k\\,\\mathrm{d}q}{r}$ mà không cần chiếu góc vectơ.",
          "**Suy ngược vectơ $\\vec{E}$ từ hàm thế $V(x,y,z)$:** Dùng $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V = -\\dfrac{\\partial V}{\\partial x}\\vec{i} - \\dfrac{\\partial V}{\\partial y}\\vec{j} - \\dfrac{\\partial V}{\\partial z}\\vec{k}$ (đạo hàm riêng từng biến, coi hai biến còn lại là hằng số).",
          "**Tính hiệu điện thế $V_M - V_N$ từ trường $\\vec{E}$:** Dùng tích phân đường $V_M - V_N = \\int_M^N \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell}$ dọc theo một đoạn thẳng nối thuận tiện (với điện trường cầu/trụ thì lấy dọc bán kính $\\mathrm{d}\\ell = \\mathrm{d}r$); công lực điện là $A_{MN} = q(V_M - V_N)$."
        ],
        "questions": [
          {
            "id": "ch1_p2_d5_q01",
            "num": 1,
            "source": "Ví dụ 7 – Halliday Ch. 24 §24-6 & P35, P37",
            "level": "M2",
            "passageId": null,
            "question": "Trong mặt phẳng $Oxy$, điện thế tĩnh điện phụ thuộc tọa độ theo biểu thức $V(x,y) = 3x^2 y - y^3$ ($V$ tính bằng V, $x, y$ tính bằng m). Độ lớn cường độ điện trường tại điểm $M(2{,}0\\text{ m};\\, 1{,}0\\text{ m})$ và công của lực tĩnh điện khi dịch chuyển hạt mang điện $q = -2{,}00\\,\\mu\\text{C}$ từ $M(2{,}0;\\, 1{,}0)$ tới $N(1{,}0;\\, 3{,}0)$ theo đường cong bất kỳ (hình bên) lần lượt bằng",
            "figure": "assets/figs/ch1_custom_05.png",
            "options": [
              "$E_M = 15{,}0\\text{ V/m}$; $A_{MN} = -58{,}0\\,\\mu\\text{J}$.",
              "$E_M = 15{,}0\\text{ V/m}$; $A_{MN} = +58{,}0\\,\\mu\\text{J}$.",
              "$E_M = 21{,}0\\text{ V/m}$; $A_{MN} = -14{,}0\\,\\mu\\text{J}$.",
              "$E_M = 19{,}2\\text{ V/m}$; $A_{MN} = -58{,}0\\,\\mu\\text{J}$."
            ],
            "answer": 0,
            "explanation": "**Ý a)** Áp dụng $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$:\n$$E_x = -\\dfrac{\\partial V}{\\partial x} = -6xy, \\qquad E_y = -\\dfrac{\\partial V}{\\partial y} = -(3x^2 - 3y^2) = 3y^2 - 3x^2$$\nTại $M(2{,}0;\\, 1{,}0)$: $E_x = -6(2)(1) = -12\\text{ V/m}$; $E_y = 3(1)^2 - 3(2)^2 = -9\\text{ V/m}$.\nĐộ lớn: $E_M = \\sqrt{(-12)^2 + (-9)^2} = 15{,}0\\text{ V/m}$.\n**Ý b)** Tính điện thế tại $M$ và $N$:\n• $V_M = 3(2)^2(1) - 1^3 = +11\\text{ V}$; $\\quad V_N = 3(1)^2(3) - 3^3 = 9 - 27 = -18\\text{ V}$.\n• Công lực tĩnh điện (không phụ thuộc đường cong): $A_{MN} = q(V_M - V_N) = (-2{,}00\\cdot 10^{-6})[11 - (-18)] = -58{,}0\\,\\mu\\text{J}$."
          },
          {
            "id": "ch1_p2_d5_q02",
            "num": 2,
            "source": "Luyện tập 5 – Halliday Ch. 24 §24-5 & P24",
            "level": "M2",
            "passageId": null,
            "question": "Một vòng dây mảnh hình tròn bán kính $R = 9{,}0\\text{ cm}$ tích điện đều $Q = +5{,}00\\,\\mu\\text{C}$ cố định trong chân không ($V_\\infty = 0$). Điện thế $V_O$ tại tâm vòng, điện thế $V_A$ tại điểm $A$ trên trục vòng cách tâm $x = 12{,}0\\text{ cm}$, và tốc độ cực đại $v_{\\max}$ của hạt nhỏ $m = 2{,}00\\text{ g}$, $q = +4{,}00\\,\\mu\\text{C}$ thả nhẹ từ $A$ bay ra rất xa vòng (bỏ qua trọng lực) lần lượt bằng",
            "figure": null,
            "options": [
              "$V_O = 500\\text{ kV}$; $V_A = 300\\text{ kV}$; $v_{\\max} \\approx 24{,}5\\text{ m/s}$.",
              "$V_O = 0\\text{ kV}$; $V_A = 300\\text{ kV}$; $v_{\\max} \\approx 34{,}6\\text{ m/s}$.",
              "$V_O = 500\\text{ kV}$; $V_A = 375\\text{ kV}$; $v_{\\max} \\approx 38{,}7\\text{ m/s}$.",
              "$V_O = 500\\text{ kV}$; $V_A = 300\\text{ kV}$; $v_{\\max} \\approx 34{,}6\\text{ m/s}$."
            ],
            "answer": 3,
            "explanation": "**Ý a)** Áp dụng công thức điện thế trên trục vòng tròn (Công thức #9):\n• Tại tâm $O$ ($x = 0$): $V_O = \\dfrac{kQ}{R} = \\dfrac{9\\cdot 10^9 \\cdot 5{,}00\\cdot 10^{-6}}{0{,}090} = 500\\text{ kV}$.\n• Tại $A$ ($x = 12{,}0\\text{ cm} \\Rightarrow \\sqrt{R^2 + x^2} = \\sqrt{9^2 + 12^2} = 15{,}0\\text{ cm} = 0{,}150\\text{ m}$):\n$$V_A = \\dfrac{kQ}{\\sqrt{R^2 + x^2}} = \\dfrac{9\\cdot 10^9 \\cdot 5{,}00\\cdot 10^{-6}}{0{,}150} = 300\\text{ kV}$$\n**Ý b)** Hạt $q > 0$ bị vòng $Q > 0$ đẩy ra vô cực ($V_\\infty = 0$). Bảo toàn cơ năng:\n$$\\dfrac{1}{2}m v_{\\max}^2 = q(V_A - V_\\infty) \\implies v_{\\max} = \\sqrt{\\dfrac{2 q V_A}{m}} = \\sqrt{\\dfrac{2 \\cdot 4{,}00\\cdot 10^{-6} \\cdot 300\\cdot 10^3}{2{,}00\\cdot 10^{-3}}} = \\sqrt{1200} = 20\\sqrt{3} \\approx 34{,}6\\text{ m/s}$$"
          }
        ]
      },
      {
        "num": 6,
        "id": "p2_d6",
        "title": "Dạng 6: Chuyển động & Cân bằng của hạt mang điện trong điện trường tĩnh",
        "methods": [
          "**Phương pháp năng lượng (Động năng – Điện thế):** Hạt khối lượng $m$, điện tích $q$ chuyển động chỉ dưới tác dụng lực tĩnh điện: $\\Delta K = \\dfrac{1}{2}mv_2^2 - \\dfrac{1}{2}mv_1^2 = q(V_1 - V_2)$. Nếu tăng tốc từ nghỉ qua hiệu điện thế tăng tốc $U$: $v = \\sqrt{\\dfrac{2|q|U}{m}}$.",
          "**Phương pháp động lực học (Quỹ đạo parabol trong tụ điện phẳng):** Khi hạt bay ngang ($v_0$ dọc $Ox$) vào giữa hai bản tụ phẳng dài $L$, khoảng cách $d$, hiệu điện thế $U$, hạt chịu gia tốc thẳng đứng không đổi $a_y = \\dfrac{|q|E}{m} = \\dfrac{|q|U}{md}$, suy ra quỹ đạo $y(x) = \\dfrac{|q|U}{2mdv_0^2}x^2$ và góc lệch ra khỏi tụ $\\tan\\alpha = \\dfrac{v_y}{v_0} = \\dfrac{|q|UL}{mdv_0^2}$.",
          "**Con lắc tích điện trong trường $\\vec{E}$ đều + trọng trường $\\vec{g}$:** Quy về trọng trường hiệu dụng $\\vec{g}' = \\vec{g} + \\dfrac{q\\vec{E}}{m}$."
        ],
        "questions": [
          {
            "id": "ch1_p2_d6_q01",
            "num": 1,
            "source": "Ví dụ 8 – Halliday Ch. 22 §22-6, SP 22.04 & P84",
            "level": "M3",
            "passageId": null,
            "question": "Một chùm electron bay vào chính giữa hai bản tụ điện phẳng nằm ngang với vận tốc ngang $v_0 = 2{,}00 \\cdot 10^7\\text{ m/s}$. Bản tụ dài $L = 8{,}0\\text{ cm}$, cách nhau $d = 2{,}0\\text{ cm}$, hiệu điện thế $U = 91{,}0\\text{ V}$ (bản trên $+$, bản dưới $-$; bỏ qua trọng lực, hình vẽ). Phương trình quỹ đạo $y(x)$ (đơn vị SI), độ lệch $y_1$ và góc lệch $\\alpha$ khi vừa rời khỏi tụ lần lượt bằng",
            "figure": "assets/figs/ch1_custom_01.png",
            "options": [
              "$y = 1{,}00\\,x^2\\text{ (m)}$; $y_1 = 0{,}64\\text{ cm}$; $\\alpha \\approx 4{,}57^\\circ$.",
              "$y = 2{,}00\\,x^2\\text{ (m)}$; $y_1 = 1{,}28\\text{ cm}$ (chạm bản trên); $\\alpha \\approx 17{,}7^\\circ$.",
              "$y = 1{,}00\\,x^2\\text{ (m)}$; $y_1 = 0{,}64\\text{ cm}$ (thoát ra ngoài vì $< 1{,}0\\text{ cm}$); $\\alpha \\approx 9{,}09^\\circ$.",
              "$y = 0{,}50\\,x^2\\text{ (m)}$; $y_1 = 0{,}32\\text{ cm}$; $\\alpha \\approx 4{,}57^\\circ$."
            ],
            "answer": 2,
            "explanation": "**Ý a) Phương trình quỹ đạo:** Vì bản trên dương, bản dưới âm nên $\\vec{E}$ hướng xuống; electron ($q = -e < 0$) chịu lực hướng lên trên ($+Oy$) với gia tốc:\n$$a_y = \\dfrac{e U}{m_e d} = \\dfrac{1{,}60\\cdot 10^{-19}\\cdot 91{,}0}{9{,}10\\cdot 10^{-31}\\cdot 0{,}020} = 8{,}00 \\cdot 10^{14}\\text{ m/s}^2$$\nVới $x = v_0 t \\implies t = x/v_0$, ta có:\n$$y(x) = \\dfrac{1}{2}a_y t^2 = \\dfrac{a_y}{2v_0^2}x^2 = \\dfrac{8{,}00\\cdot 10^{14}}{2(2{,}00\\cdot 10^7)^2}x^2 = 1{,}00\\,x^2 \\text{ (với } x, y \\text{ tính bằng m)}$$\n**Ý b) Tại mép ra $x = L = 0{,}080\\text{ m}$:**\n• Độ lệch: $y_1 = 1{,}00 \\cdot (0{,}080)^2 = 0{,}0064\\text{ m} = 0{,}64\\text{ cm}$. Vì $y_1 = 0{,}64\\text{ cm} < d/2 = 1{,}00\\text{ cm}$ nên electron thoát hoàn toàn ra khỏi tụ mà không chạm bản trên.\n• Góc lệch vectơ vận tốc: $\\tan\\alpha = \\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\Big|_{x=L} = \\dfrac{a_y L}{v_0^2} = 2{,}00 \\cdot 0{,}080 = 0{,}160 \\implies \\alpha \\approx 9{,}09^\\circ$."
          },
          {
            "id": "ch1_p2_d6_q02",
            "num": 2,
            "source": "Luyện tập 6 – Giancoli Ch. 16 P57 mở rộng",
            "level": "M3",
            "passageId": null,
            "question": "Một con lắc đơn gồm quả cầu nhỏ khối lượng $m = 10{,}0\\text{ g}$, điện tích $q = +1{,}00\\,\\mu\\text{C}$, dây dài $\\ell = 1{,}00\\text{ m}$, đặt trong điện trường đều nằm ngang $E = 9{,}81 \\cdot 10^4\\text{ V/m}$. Góc lệch cân bằng $\\alpha_0$, lực căng dây $T_0$ khi cân bằng, và tốc độ cực đại $v_{\\max}$ khi kéo quả cầu về vị trí thẳng đứng ($\\alpha = 0^\\circ$) rồi thả nhẹ lần lượt bằng",
            "figure": null,
            "options": [
              "$\\alpha_0 = 45^\\circ$; $T_0 \\approx 0{,}0981\\text{ N}$; $v_{\\max} \\approx 2{,}40\\text{ m/s}$.",
              "$\\alpha_0 = 45^\\circ$; $T_0 \\approx 0{,}139\\text{ N}$; $v_{\\max} \\approx 2{,}85\\text{ m/s}$.",
              "$\\alpha_0 = 30^\\circ$; $T_0 \\approx 0{,}113\\text{ N}$; $v_{\\max} \\approx 1{,}62\\text{ m/s}$.",
              "$\\alpha_0 = 45^\\circ$; $T_0 \\approx 0{,}139\\text{ N}$; $v_{\\max} \\approx 3{,}72\\text{ m/s}$."
            ],
            "answer": 1,
            "explanation": "**Ý a) Vị trí cân bằng:** $P = mg = 0{,}010 \\cdot 9{,}81 = 0{,}0981\\text{ N}$; $F_e = qE = (1{,}00\\cdot 10^{-6})(9{,}81\\cdot 10^4) = 0{,}0981\\text{ N}$.\n• $\\tan\\alpha_0 = \\dfrac{F_e}{P} = 1 \\implies \\alpha_0 = 45^\\circ$.\n• Lực căng dây cân bằng: $T_0 = \\sqrt{P^2 + F_e^2} = P\\sqrt{2} = 0{,}0981\\sqrt{2} \\approx 0{,}139\\text{ N}$.\n**Ý b) Tốc độ cực đại khi đi qua VTCB $\\alpha_0 = 45^\\circ$:**\nTrọng trường hiệu dụng $g' = \\sqrt{g^2 + (qE/m)^2} = g\\sqrt{2}$. Thả nhẹ từ $\\alpha = 0^\\circ$ (lệch góc $45^\\circ$ so với VTCB), áp dụng định lý động năng:\n$$\\dfrac{1}{2}m v_{\\max}^2 = qE\\ell\\sin 45^\\circ - mg\\ell(1 - \\cos 45^\\circ) = m g' \\ell(1 - \\cos 45^\\circ) = mg\\ell(\\sqrt{2} - 1)$$\n$$\\implies v_{\\max} = \\sqrt{2g\\ell(\\sqrt{2} - 1)} = \\sqrt{2 \\cdot 9{,}81 \\cdot 1{,}00 \\cdot 0{,}41421} \\approx 2{,}85\\text{ m/s}$$"
          }
        ]
      }
    ]
  },
  "part3": {
    "id": "p3",
    "title": "Phần III. Trắc nghiệm tổng hợp chuẩn form thi CK (16 Câu gốc)",
    "passages": {
      "g1": {
        "title": "Dữ kiện dùng chung cho Câu 13 và Câu 14 (Hệ hai vỏ cầu mỏng đồng tâm)",
        "text": "Hai vỏ cầu mỏng cách điện đồng tâm $O$ đặt trong chân không có bán kính lần lượt là $R_1 = 10{,}0\\text{ cm}$ và $R_2 = 20{,}0\\text{ cm}$. Vỏ cầu trong tích điện đều với tổng điện tích $q_1 = +4{,}00\\,\\mu\\text{C}$, vỏ cầu ngoài tích điện đều với tổng điện tích $q_2 = -6{,}00\\,\\mu\\text{C}$ (như hình vẽ). Chọn gốc điện thế ở vô cực ($V_\\infty = 0$).",
        "figure": "assets/figs/ch1_p10_f12.png"
      },
      "g2": {
        "title": "Dữ kiện dùng chung cho Câu 15 và Câu 16 (Chuyển động 2D của proton trong điện trường đều)",
        "text": "Trong một vùng chân không có điện trường đều $\\vec{E}$ hướng thẳng đứng xuống dưới với độ lớn $E = 2{,}50 \\cdot 10^4\\text{ V/m}$. Một hạt proton ($q = +e = 1{,}60 \\cdot 10^{-19}\\text{ C}$, $m_p = 1{,}67 \\cdot 10^{-27}\\text{ kg}$) được bắn ra từ gốc $O$ theo phương nằm ngang ($+Ox$) với tốc độ ban đầu $v_0 = 5{,}00 \\cdot 10^5\\text{ m/s}$ (như hình vẽ). Chọn trục $Oy$ hướng thẳng đứng xuống dưới cùng chiều $\\vec{E}$, bỏ qua tác dụng của trọng lực.",
        "figure": "assets/figs/ch1_p10_f13.png"
      }
    },
    "questions": [
      {
        "id": "ch1_p3_q01",
        "num": 1,
        "source": "Halliday Ch. 23 – §23-2",
        "level": "M1",
        "passageId": null,
        "question": "Một điện tích điểm $q > 0$ nằm bên trong một mặt cầu kín bán kính $R$, đặt lệch khỏi tâm mặt cầu một đoạn $R/2$. Nếu tăng bán kính mặt cầu đồng tâm lên $2R$ (vẫn giữ nguyên vị trí điện tích $q$) thì thông lượng điện $\\Phi_e$ gửi qua mặt cầu sẽ",
        "figure": null,
        "options": [
          "giảm đi $4$ lần vì độ lớn điện trường trên mặt cầu giảm đi $4$ lần.",
          "tăng lên $4$ lần vì diện tích mặt cầu tăng $4$ lần.",
          "không thay đổi và luôn bằng $\\dfrac{q}{\\varepsilon_0}$.",
          "phụ thuộc vào vị trí đặt lệch của $q$ so với tâm mặt cầu."
        ],
        "answer": 2,
        "explanation": "Theo Định lý Ostrogradsky–Gauss: $\\Phi_e = \\oint_{(S)} \\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\dfrac{q_{\\text{trong}}}{\\varepsilon_0}$.\nThông lượng điện chỉ phụ thuộc tổng điện tích nằm bên trong mặt kín $(S)$, hoàn toàn **không phụ thuộc** kích thước mặt cầu ($R$ hay $2R$) cũng như vị trí đặt lệch của $q$ bên trong mặt cầu.\nDo đó $\\Phi_e$ không đổi và luôn bằng $\\dfrac{q}{\\varepsilon_0}$. Chọn **C**."
      },
      {
        "id": "ch1_p3_q02",
        "num": 2,
        "source": "Halliday Ch. 21 – P13",
        "level": "M2",
        "passageId": null,
        "question": "Hai điện tích điểm $q_1 = +4{,}0\\,\\mu\\text{C}$ và $q_2 = -9{,}0\\,\\mu\\text{C}$ đặt cố định tại hai điểm $A, B$ trong chân không cách nhau một khoảng $AB = 20{,}0\\text{ cm}$. Điểm $M$ trên đường thẳng $AB$ có cường độ điện trường tổng hợp triệt tiêu ($\\vec{E}_M = \\vec{0}$) nằm",
        "figure": null,
        "options": [
          "ngoài đoạn $AB$, về phía $A$ và cách $A$ một khoảng $40{,}0\\text{ cm}$.",
          "trong đoạn $AB$, cách $A$ một khoảng $8{,}0\\text{ cm}$.",
          "ngoài đoạn $AB$, về phía $B$ và cách $B$ một khoảng $40{,}0\\text{ cm}$.",
          "ngoài đoạn $AB$, về phía $A$ và cách $A$ một khoảng $20{,}0\\text{ cm}$."
        ],
        "answer": 0,
        "explanation": "Vì $q_1$ và $q_2$ trái dấu và $|q_1| < |q_2|$, để $\\vec{E}_1 + \\vec{E}_2 = \\vec{0}$ thì $M$ phải nằm **ngoài** đoạn $AB$, gần điện tích có độ lớn nhỏ hơn (về phía $A$).\nĐặt $MA = x > 0 \\implies MB = x + 20{,}0\\text{ cm}$. Điều kiện $E_1 = E_2$:\n$$\\dfrac{|q_1|}{x^2} = \\dfrac{|q_2|}{(x + 20{,}0)^2} \\iff \\dfrac{4{,}0}{x^2} = \\dfrac{9{,}0}{(x + 20{,}0)^2} \\iff \\dfrac{2}{x} = \\dfrac{3}{x + 20{,}0} \\implies x = 40{,}0\\text{ cm}$$\nVậy $M$ nằm ngoài đoạn $AB$, về phía $A$ và cách $A$ khoảng $40{,}0\\text{ cm}$. Chọn **A**."
      },
      {
        "id": "ch1_p3_q03",
        "num": 3,
        "source": "Halliday Ch. 22 – SP 22.03 & P29",
        "level": "M2",
        "passageId": null,
        "question": "Một thanh mảnh cách điện uốn thành cung tròn một phần tư đường tròn (góc ở tâm $90^\\circ$) bán kính $R = 10{,}0\\text{ cm}$ nằm ở góc phần tư thứ nhất của mặt phẳng $Oxy$, tích điện đều với mật độ điện dài $\\lambda = +2{,}00 \\cdot 10^{-8}\\text{ C/m}$ (như hình vẽ). Độ lớn cường độ điện trường tổng hợp tại tâm $O$ xấp xỉ bằng",
        "figure": "assets/figs/ch1_custom_06.png",
        "options": [
          "$3{,}60\\text{ kV/m}$.",
          "$1{,}27\\text{ kV/m}$.",
          "$2{,}83\\text{ kV/m}$.",
          "$2{,}55\\text{ kV/m}$."
        ],
        "answer": 3,
        "explanation": "Áp dụng công thức điện trường tại tâm cung tròn góc ở tâm $\\alpha$ tích điện đều (Công thức #3):\n$$E_O = \\dfrac{2k|\\lambda|}{R}\\sin\\dfrac{\\alpha}{2}$$\nVới $\\alpha = 90^\\circ \\Rightarrow \\alpha/2 = 45^\\circ$, $R = 0{,}100\\text{ m}$, $\\lambda = 2{,}00 \\cdot 10^{-8}\\text{ C/m}$:\n$$E_O = \\dfrac{2 \\cdot 9\\cdot 10^9 \\cdot 2{,}00\\cdot 10^{-8}}{0{,}100}\\sin 45^\\circ = 3600 \\cdot \\dfrac{\\sqrt{2}}{2} \\approx 2546\\text{ V/m} \\approx 2{,}55\\text{ kV/m}$$\nChọn **D**."
      },
      {
        "id": "ch1_p3_q04",
        "num": 4,
        "source": "Halliday Ch. 23 – §23-1 & Q1",
        "level": "M2",
        "passageId": null,
        "question": "Một khung phẳng hình vuông cạnh $a = 20{,}0\\text{ cm}$ đặt trong một điện trường đều có độ lớn $E = 500\\text{ V/m}$. Biết vectơ cường độ điện trường $\\vec{E}$ hợp với **mặt phẳng** chứa hình vuông một góc $30^\\circ$. Độ lớn thông lượng điện $\\Phi_e$ gửi qua hình vuông bằng",
        "figure": null,
        "options": [
          "$17{,}3\\text{ V}\\cdot\\text{m}$.",
          "$10{,}0\\text{ V}\\cdot\\text{m}$.",
          "$20{,}0\\text{ V}\\cdot\\text{m}$.",
          "$5{,}00\\text{ V}\\cdot\\text{m}$."
        ],
        "answer": 1,
        "explanation": "Diện tích hình vuông: $S = a^2 = (0{,}200)^2 = 0{,}0400\\text{ m}^2$.\nGóc hợp bởi $\\vec{E}$ và **mặt phẳng** khung là $\\varphi = 30^\\circ \\implies$ góc hợp bởi $\\vec{E}$ và **pháp tuyến** $\\vec{n}$ là $\\alpha = 90^\\circ - 30^\\circ = 60^\\circ$ (cẩn thận Bẫy #5!).\n$$\\Phi_e = E S \\cos\\alpha = 500 \\cdot 0{,}0400 \\cdot \\cos 60^\\circ = 20{,}0 \\cdot 0{,}5 = 10{,}0\\text{ V}\\cdot\\text{m}$$\nChọn **B**."
      },
      {
        "id": "ch1_p3_q05",
        "num": 5,
        "source": "Halliday Ch. 23 – P25",
        "level": "M2",
        "passageId": null,
        "question": "Một sợi dây thẳng rất dài tích điện đều với mật độ điện dài $\\lambda$. Tại điểm $M$ cách dây một khoảng $r_1 = 4{,}0\\text{ cm}$, cường độ điện trường đo được có độ lớn $E_1 = 9{,}00\\text{ kV/m}$. Độ lớn cường độ điện trường tại điểm $N$ cách dây $r_2 = 12{,}0\\text{ cm}$ và độ lớn mật độ điện dài $|\\lambda|$ lần lượt bằng",
        "figure": null,
        "options": [
          "$E_2 = 3{,}00\\text{ kV/m}$; $|\\lambda| = 20{,}0\\text{ nC/m}$.",
          "$E_2 = 1{,}00\\text{ kV/m}$; $|\\lambda| = 20{,}0\\text{ nC/m}$.",
          "$E_2 = 3{,}00\\text{ kV/m}$; $|\\lambda| = 40{,}0\\text{ nC/m}$.",
          "$E_2 = 27{,}0\\text{ kV/m}$; $|\\lambda| = 10{,}0\\text{ nC/m}$."
        ],
        "answer": 0,
        "explanation": "Điện trường của sợi dây thẳng dài vô hạn tích điện đều: $E(r) = \\dfrac{2k|\\lambda|}{r}$ (tỉ lệ nghịch với $r$, không phải $r^2$!).\n• Tại $r_2 = 12{,}0\\text{ cm} = 3r_1$: $E_2 = E_1\\dfrac{r_1}{r_2} = 9{,}00 \\cdot \\dfrac{4{,}0}{12{,}0} = 3{,}00\\text{ kV/m}$.\n• Mật độ điện dài: $|\\lambda| = \\dfrac{E_1 r_1}{2k} = \\dfrac{9{,}00\\cdot 10^3 \\cdot 0{,}040}{2 \\cdot 9\\cdot 10^9} = 2{,}00 \\cdot 10^{-8}\\text{ C/m} = 20{,}0\\text{ nC/m}$.\nChọn **A**."
      },
      {
        "id": "ch1_p3_q06",
        "num": 6,
        "source": "Halliday Ch. 24 – §24-2 & Q2",
        "level": "M1",
        "passageId": null,
        "question": "Phát biểu nào sau đây là **sai** khi nói về điện thế $V$ và mặt đẳng thế trong điện trường tĩnh?",
        "figure": null,
        "options": [
          "Vectơ cường độ điện trường $\\vec{E}$ tại mỗi điểm luôn vuông góc với mặt đẳng thế đi qua điểm đó.",
          "Khi di chuyển một điện tích điểm dọc theo một mặt đẳng thế thì công của lực tĩnh điện bằng $0$.",
          "Tại mọi điểm mà cường độ điện trường bằng $0$ thì điện thế tại điểm đó bắt buộc phải bằng $0$.",
          "Vectơ $\\vec{E}$ luôn hướng về phía điện thế $V$ giảm."
        ],
        "answer": 2,
        "explanation": "Các phát biểu A, B, D đều là tính chất chuẩn của điện thế và mặt đẳng thế.\nPhát biểu **C sai** (Bẫy #1): Vì $\\vec{E} = -\\nabla V$, điều kiện $\\vec{E} = \\vec{0}$ chỉ kéo theo đạo hàm không gian của $V$ bằng $0$ (tức $V = \\text{const}$ cục bộ hoặc đạt cực trị), hoàn toàn không bắt buộc $V = 0$ (ví dụ: bên trong vỏ cầu tích điện đều, $E = 0$ nhưng $V = kQ/R \\neq 0$). Chọn **C**."
      },
      {
        "id": "ch1_p3_q07",
        "num": 7,
        "source": "Halliday Ch. 22 – §22-7 & P58",
        "level": "M2",
        "passageId": null,
        "question": "Một lưỡng cực điện có mômen lưỡng cực $p = 4{,}00 \\cdot 10^{-9}\\text{ C}\\cdot\\text{m}$ đang nằm ở vị trí cân bằng bền trong một điện trường đều độ lớn $E = 2{,}50 \\cdot 10^4\\text{ V/m}$. Công tối thiểu của ngoại lực cần thực hiện để xoay lưỡng cực ngược lại vị trí cân bằng không bền ($\\vec{p}$ ngược chiều $\\vec{E}$) bằng",
        "figure": null,
        "options": [
          "$0{,}100\\text{ mJ}$.",
          "$0{,}200\\text{ mJ}$.",
          "$0{,}400\\text{ mJ}$.",
          "$0\\text{ mJ}$."
        ],
        "answer": 1,
        "explanation": "Công ngoại lực xoay lưỡng cực từ cân bằng bền ($\\theta_1 = 0^\\circ$) sang cân bằng không bền ($\\theta_2 = 180^\\circ$):\n$$A_{\\text{ng}} = pE(\\cos 0^\\circ - \\cos 180^\\circ) = 2pE = 2 \\cdot (4{,}00 \\cdot 10^{-9})(2{,}50 \\cdot 10^4) = 2{,}00 \\cdot 10^{-4}\\text{ J} = 0{,}200\\text{ mJ}$$\n(Tránh Bẫy #6 quên hệ số $2$). Chọn **B**."
      },
      {
        "id": "ch1_p3_q08",
        "num": 8,
        "source": "Halliday Ch. 24 – §24-1 & Giancoli §17-4",
        "level": "M2",
        "passageId": null,
        "question": "Một hạt proton ($q = +e = 1{,}60 \\cdot 10^{-19}\\text{ C}$, $m_p = 1{,}67 \\cdot 10^{-27}\\text{ kg}$) được tăng tốc từ trạng thái nghỉ khi đi từ điểm $M$ tới điểm $N$ có hiệu điện thế $U_{MN} = V_M - V_N = 1\\,000\\text{ V}$. Tốc độ của proton khi tới điểm $N$ xấp xỉ bằng",
        "figure": null,
        "options": [
          "$3{,}10 \\cdot 10^5\\text{ m/s}$.",
          "$1{,}87 \\cdot 10^7\\text{ m/s}$.",
          "$8{,}75 \\cdot 10^5\\text{ m/s}$.",
          "$4{,}38 \\cdot 10^5\\text{ m/s}$."
        ],
        "answer": 3,
        "explanation": "Áp dụng định lý động năng ($\\Delta K = q U_{MN}$ với $v_M = 0$):\n$$\\dfrac{1}{2}m_p v^2 = e U_{MN} \\implies v = \\sqrt{\\dfrac{2 e U_{MN}}{m_p}} = \\sqrt{\\dfrac{2 \\cdot 1{,}60\\cdot 10^{-19} \\cdot 1000}{1{,}67\\cdot 10^{-27}}} \\approx 4{,}38 \\cdot 10^5\\text{ m/s}$$\nChọn **D**."
      },
      {
        "id": "ch1_p3_q09",
        "num": 9,
        "source": "Halliday Ch. 23 – §23-6",
        "level": "M3",
        "passageId": null,
        "question": "Đồ thị phụ thuộc của độ lớn cường độ điện trường $E$ theo khoảng cách $r$ tính từ tâm $O$ của một quả cầu đặc cách điện tích điện đều bán kính $R$ được cho như hình vẽ, với giá trị cực đại $E_{\\max} = 40{,}0\\text{ kV/m}$ tại bề mặt $r = R = 6{,}0\\text{ cm}$. Mật độ điện khối $\\rho$ của quả cầu và cường độ điện trường tại $r = 12{,}0\\text{ cm}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch1_p09_f11.png",
        "options": [
          "$\\rho \\approx 17{,}7\\,\\mu\\text{C/m}^3$ và $E = 10{,}0\\text{ kV/m}$.",
          "$\\rho \\approx 17{,}7\\,\\mu\\text{C/m}^3$ và $E = 20{,}0\\text{ kV/m}$.",
          "$\\rho \\approx 5{,}91\\,\\mu\\text{C/m}^3$ và $E = 10{,}0\\text{ kV/m}$.",
          "$\\rho \\approx 26{,}6\\,\\mu\\text{C/m}^3$ và $E = 5{,}00\\text{ kV/m}$."
        ],
        "answer": 0,
        "explanation": "• Tại bề mặt quả cầu đặc tích điện đều ($r = R = 0{,}060\\text{ m}$): $E_{\\max} = \\dfrac{\\rho R}{3\\varepsilon_0}$.\n$$\\implies \\rho = \\dfrac{3\\varepsilon_0 E_{\\max}}{R} = \\dfrac{3 \\cdot 8{,}86\\cdot 10^{-12} \\cdot 40{,}0\\cdot 10^3}{0{,}060} = 17{,}72 \\cdot 10^{-6}\\text{ C/m}^3 \\approx 17{,}7\\,\\mu\\text{C/m}^3$$\n• Bên ngoài quả cầu ($r > R$), $E(r) \\propto \\dfrac{1}{r^2}$. Tại $r = 12{,}0\\text{ cm} = 2R$:\n$$E(2R) = E_{\\max}\\left(\\dfrac{R}{2R}\\right)^2 = \\dfrac{40{,}0}{4} = 10{,}0\\text{ kV/m}$$\nChọn **A**."
      },
      {
        "id": "ch1_p3_q10",
        "num": 10,
        "source": "Halliday Ch. 24 – P77 & §22-6 (Millikan)",
        "level": "M2",
        "passageId": null,
        "question": "Một giọt dầu nhỏ khối lượng $m = 1{,}60 \\cdot 10^{-15}\\text{ kg}$ nằm lơ lửng đứng yên giữa hai bản tụ điện phẳng đặt nằm ngang cách nhau $d = 2{,}0\\text{ cm}$ dưới hiệu điện thế $U = 981\\text{ V}$ (bản trên mang điện dương, bản dưới mang điện âm). Điện tích của giọt dầu bằng",
        "figure": null,
        "options": [
          "$+3{,}20 \\cdot 10^{-19}\\text{ C}$.",
          "$-1{,}60 \\cdot 10^{-19}\\text{ C}$.",
          "$+6{,}40 \\cdot 10^{-19}\\text{ C}$.",
          "$-3{,}20 \\cdot 10^{-19}\\text{ C}$."
        ],
        "answer": 3,
        "explanation": "• Bản trên mang điện dương, bản dưới mang điện âm nên vectơ $\\vec{E}$ hướng thẳng đứng **xuống dưới**.\n• Để giọt dầu nằm lơ lửng cân bằng với trọng lực $\\vec{P}$ (hướng xuống), lực tĩnh điện $\\vec{F} = q\\vec{E}$ phải hướng **lên trên** (ngược chiều $\\vec{E}$), suy ra giọt dầu mang điện **âm** ($q < 0$).\n• Độ lớn: $|q|\\dfrac{U}{d} = mg \\implies |q| = \\dfrac{m g d}{U} = \\dfrac{1{,}60\\cdot 10^{-15} \\cdot 9{,}81 \\cdot 0{,}020}{981} = 3{,}20 \\cdot 10^{-19}\\text{ C}$.\nVậy $q = -3{,}20 \\cdot 10^{-19}\\text{ C}$ (gồm $2$ electron thừa). Chọn **D**."
      },
      {
        "id": "ch1_p3_q11",
        "num": 11,
        "source": "Halliday Ch. 24 – P35 & P37",
        "level": "M2",
        "passageId": null,
        "question": "Trong chân không, điện thế tại một vùng không gian phụ thuộc vào tọa độ $(x, y, z)$ theo hàm số $V(x, y, z) = 3x^2 - 4xy + 2z^2$ (V, với $x, y, z$ tính bằng m). Độ lớn cường độ điện trường tại điểm $P(1{,}0;\\, 1{,}0;\\, 1{,}0)\\text{ m}$ bằng",
        "figure": null,
        "options": [
          "$10{,}0\\text{ V/m}$.",
          "$2{,}0\\text{ V/m}$.",
          "$6{,}0\\text{ V/m}$.",
          "$8{,}0\\text{ V/m}$."
        ],
        "answer": 2,
        "explanation": "Áp dụng $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$:\n• $E_x = -\\dfrac{\\partial V}{\\partial x} = -(6x - 4y) = -6x + 4y$. Tại $P(1; 1; 1)$: $E_x = -2{,}0\\text{ V/m}$.\n• $E_y = -\\dfrac{\\partial V}{\\partial y} = -(-4x) = +4x$. Tại $P(1; 1; 1)$: $E_y = +4{,}0\\text{ V/m}$.\n• $E_z = -\\dfrac{\\partial V}{\\partial z} = -4z$. Tại $P(1; 1; 1)$: $E_z = -4{,}0\\text{ V/m}$.\nĐộ lớn cường độ điện trường tại $P$: $E = \\sqrt{(-2)^2 + 4^2 + (-4)^2} = \\sqrt{4 + 16 + 16} = \\sqrt{36} = 6{,}0\\text{ V/m}$. Chọn **C**."
      },
      {
        "id": "ch1_p3_q12",
        "num": 12,
        "source": "Halliday Ch. 24 – P49",
        "level": "M3",
        "passageId": null,
        "question": "Hai hạt nhỏ giống hệt nhau có cùng khối lượng $m = 1{,}00\\text{ g}$ và cùng điện tích $q = +2{,}00\\,\\mu\\text{C}$. Giữ một hạt đứng yên cố định tại gốc $O$; hạt còn lại được bắn thẳng từ rất xa (vô cực) về phía $O$ với tốc độ ban đầu $v_0 = 6{,}00\\text{ m/s}$. Khoảng cách ngắn nhất $r_{\\min}$ mà hạt chuyển động tiến tới được gần gốc $O$ bằng",
        "figure": null,
        "options": [
          "$1{,}00\\text{ m}$.",
          "$2{,}00\\text{ m}$.",
          "$4{,}00\\text{ m}$.",
          "$0{,}50\\text{ m}$."
        ],
        "answer": 1,
        "explanation": "Tại khoảng cách gần nhất $r_{\\min}$, hạt chuyển động dừng lại tức thời ($v = 0$). Áp dụng định luật bảo toàn cơ năng giữa vô cực ($W_{t\\infty} = 0$) và vị trí $r_{\\min}$:\n$$\\dfrac{1}{2}m v_0^2 + 0 = 0 + \\dfrac{k q^2}{r_{\\min}} \\implies r_{\\min} = \\dfrac{2 k q^2}{m v_0^2}$$\nThay số ($m = 1{,}00 \\cdot 10^{-3}\\text{ kg}$, $q = 2{,}00 \\cdot 10^{-6}\\text{ C}$, $v_0 = 6{,}00\\text{ m/s}$):\n$$r_{\\min} = \\dfrac{2 \\cdot 9\\cdot 10^9 \\cdot (2{,}00\\cdot 10^{-6})^2}{1{,}00\\cdot 10^{-3} \\cdot 6{,}00^2} = \\dfrac{0{,}072}{0{,}036} = 2{,}00\\text{ m}$$\nChọn **B**."
      },
      {
        "id": "ch1_p3_q13",
        "num": 13,
        "source": "Chùm ngữ cảnh 1 – Hệ hai vỏ cầu mỏng đồng tâm",
        "level": "M2",
        "passageId": "g1",
        "question": "Độ lớn cường độ điện trường tại điểm $M$ cách tâm $O$ khoảng $r_M = 15{,}0\\text{ cm}$ và tại điểm $N$ cách tâm $O$ khoảng $r_N = 30{,}0\\text{ cm}$ lần lượt bằng",
        "figure": null,
        "options": [
          "$E_M = 0{,}800\\text{ MV/m}$; $E_N = 0{,}200\\text{ MV/m}$.",
          "$E_M = 1{,}60\\text{ MV/m}$; $E_N = 1{,}00\\text{ MV/m}$.",
          "$E_M = 0\\text{ MV/m}$; $E_N = 0{,}200\\text{ MV/m}$.",
          "$E_M = 1{,}60\\text{ MV/m}$; $E_N = 0{,}200\\text{ MV/m}$."
        ],
        "answer": 3,
        "explanation": "Áp dụng Định lý Gauss cho mặt cầu đồng tâm bán kính $r$:\n• Tại $M$ ($R_1 < r_M = 0{,}150\\text{ m} < R_2$): chỉ có $q_1 = +4{,}00\\,\\mu\\text{C}$ nằm trong mặt Gauss:\n$$E_M = \\dfrac{k|q_1|}{r_M^2} = \\dfrac{9\\cdot 10^9 \\cdot 4{,}00\\cdot 10^{-6}}{0{,}150^2} = 1{,}60 \\cdot 10^6\\text{ V/m} = 1{,}60\\text{ MV/m}$$\n• Tại $N$ ($r_N = 0{,}300\\text{ m} > R_2$): điện tích lọt trong là $q_1 + q_2 = +4{,}00 - 6{,}00 = -2{,}00\\,\\mu\\text{C}$:\n$$E_N = \\dfrac{k|q_1 + q_2|}{r_N^2} = \\dfrac{9\\cdot 10^9 \\cdot 2{,}00\\cdot 10^{-6}}{0{,}300^2} = 0{,}200 \\cdot 10^6\\text{ V/m} = 0{,}200\\text{ MV/m}$$\nChọn **D**."
      },
      {
        "id": "ch1_p3_q14",
        "num": 14,
        "source": "Chùm ngữ cảnh 1 – Hệ hai vỏ cầu mỏng đồng tâm",
        "level": "M3",
        "passageId": "g1",
        "question": "Điện thế $V_O$ tại tâm $O$ và hiệu điện thế $U_{12} = V(R_1) - V(R_2)$ giữa hai vỏ cầu lần lượt bằng",
        "figure": null,
        "options": [
          "$V_O = +90{,}0\\text{ kV}$; $U_{12} = +90{,}0\\text{ kV}$.",
          "$V_O = +90{,}0\\text{ kV}$; $U_{12} = +180\\text{ kV}$.",
          "$V_O = -90{,}0\\text{ kV}$; $U_{12} = +180\\text{ kV}$.",
          "$V_O = 0\\text{ kV}$; $U_{12} = -180\\text{ kV}$."
        ],
        "answer": 1,
        "explanation": "Áp dụng nguyên lý chồng chất điện thế của hai vỏ cầu mỏng ($V_\\infty = 0$):\n• Tại tâm $O$ (và trên toàn bộ vỏ cầu trong $r \\le R_1$, vì $O$ nằm trong cả hai vỏ cầu):\n$$V_O = V(R_1) = \\dfrac{kq_1}{R_1} + \\dfrac{kq_2}{R_2} = 9\\cdot 10^9\\left(\\dfrac{4{,}00\\cdot 10^{-6}}{0{,}100} + \\dfrac{-6{,}00\\cdot 10^{-6}}{0{,}200}\\right) = 360\\text{ kV} - 270\\text{ kV} = +90{,}0\\text{ kV}$$\n• Tại vỏ cầu ngoài ($r = R_2$):\n$$V(R_2) = \\dfrac{k(q_1 + q_2)}{R_2} = \\dfrac{9\\cdot 10^9 \\cdot (-2{,}00\\cdot 10^{-6})}{0{,}200} = -90{,}0\\text{ kV}$$\n• Hiệu điện thế giữa hai vỏ cầu: $U_{12} = V(R_1) - V(R_2) = (+90{,}0) - (-90{,}0) = +180\\text{ kV}$ (chú ý $U_{12} = kq_1\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$ chỉ phụ thuộc $q_1$!). Chọn **B**."
      },
      {
        "id": "ch1_p3_q15",
        "num": 15,
        "source": "Chùm ngữ cảnh 2 – Chuyển động 2D của proton",
        "level": "M2",
        "passageId": "g2",
        "question": "Độ lớn gia tốc $a$ của hạt proton và độ lệch thẳng đứng $y$ khi proton đi được quãng đường ngang $x = 0{,}200\\text{ m}$ xấp xỉ bằng",
        "figure": null,
        "options": [
          "$a \\approx 2{,}40 \\cdot 10^{12}\\text{ m/s}^2$ và $y \\approx 19{,}2\\text{ cm}$.",
          "$a \\approx 2{,}40 \\cdot 10^{12}\\text{ m/s}^2$ và $y \\approx 38{,}3\\text{ cm}$.",
          "$a \\approx 4{,}79 \\cdot 10^{12}\\text{ m/s}^2$ và $y \\approx 19{,}2\\text{ cm}$.",
          "$a \\approx 1{,}20 \\cdot 10^{12}\\text{ m/s}^2$ và $y \\approx 9{,}58\\text{ cm}$."
        ],
        "answer": 0,
        "explanation": "• Độ lớn gia tốc của proton dọc chiều $+Oy$ (cùng chiều $\\vec{E}$):\n$$a = \\dfrac{e E}{m_p} = \\dfrac{1{,}60\\cdot 10^{-19} \\cdot 2{,}50\\cdot 10^4}{1{,}67\\cdot 10^{-27}} \\approx 2{,}395 \\cdot 10^{12}\\text{ m/s}^2 \\approx 2{,}40 \\cdot 10^{12}\\text{ m/s}^2$$\n• Thời gian để đi hết quãng đường ngang $x = 0{,}200\\text{ m}$: $t = \\dfrac{x}{v_0} = \\dfrac{0{,}200}{5{,}00\\cdot 10^5} = 4{,}00 \\cdot 10^{-7}\\text{ s}$.\n• Độ lệch thẳng đứng: $y = \\dfrac{1}{2}a t^2 = \\dfrac{1}{2}(2{,}395\\cdot 10^{12})(4{,}00\\cdot 10^{-7})^2 \\approx 0{,}1916\\text{ m} \\approx 19{,}2\\text{ cm}$. Chọn **A**."
      },
      {
        "id": "ch1_p3_q16",
        "num": 16,
        "source": "Chùm ngữ cảnh 2 – Chuyển động 2D của proton",
        "level": "M3",
        "passageId": "g2",
        "question": "Tốc độ $v$ của proton tại vị trí $x = 0{,}200\\text{ m}$ và công $A$ của lực điện trường thực hiện trên đoạn đường từ $O$ tới vị trí đó lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$v \\approx 1{,}46 \\cdot 10^6\\text{ m/s}$ và $A \\approx 7{,}67 \\cdot 10^{-16}\\text{ J}$.",
          "$v \\approx 1{,}08 \\cdot 10^6\\text{ m/s}$ và $A \\approx 3{,}83 \\cdot 10^{-16}\\text{ J}$.",
          "$v \\approx 1{,}08 \\cdot 10^6\\text{ m/s}$ và $A \\approx 7{,}67 \\cdot 10^{-16}\\text{ J}$.",
          "$v \\approx 9{,}58 \\cdot 10^5\\text{ m/s}$ và $A \\approx 1{,}53 \\cdot 10^{-15}\\text{ J}$."
        ],
        "answer": 2,
        "explanation": "• Thành phần vận tốc tại $x = 0{,}200\\text{ m}$ ($t = 4{,}00 \\cdot 10^{-7}\\text{ s}$):\n$v_x = v_0 = 5{,}00 \\cdot 10^5\\text{ m/s}$; $\\;v_y = a t = (2{,}395\\cdot 10^{12})(4{,}00\\cdot 10^{-7}) \\approx 9{,}581 \\cdot 10^5\\text{ m/s}$.\n$$v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{(5{,}00)^2 + (9{,}581)^2}\\cdot 10^5 \\approx 1{,}081 \\cdot 10^6\\text{ m/s} \\approx 1{,}08 \\cdot 10^6\\text{ m/s}$$\n• Công của lực điện trường thực hiện từ $O$ đến $M$:\n$$A = q E y = (1{,}60\\cdot 10^{-19})(2{,}50\\cdot 10^4)(0{,}1916) \\approx 7{,}665 \\cdot 10^{-16}\\text{ J} \\approx 7{,}67 \\cdot 10^{-16}\\text{ J}$$\n(Kiểm tra bằng độ biến thiên động năng: $\\Delta K = \\frac{1}{2}m_p v_y^2 \\approx 7{,}67\\cdot 10^{-16}\\text{ J}$, khớp tuyệt đối!). Chọn **C**."
      }
    ]
  },
  "part4": {
    "id": "p4",
    "title": "Phần IV. Bài tập Tự luận chuẩn form thi CK PH1120 (04 Bài)",
    "essays": [
      {
        "num": 1,
        "title": "BÀI 1 (2,0 điểm – Đề cương PH1120 & Halliday §22-4–§22-5)",
        "partA_prompt": "Phát biểu và viết biểu thức định luật Coulomb. Định nghĩa vectơ cường độ điện trường $\\vec{E}$ và phát biểu nguyên lý chồng chất điện trường (viết biểu thức cho hệ điện tích điểm và vật tích điện phân bố liên tục).",
        "partA_solution": "**1. Định luật Coulomb (0,35 điểm):**\n• *Phát biểu:* Lực tương tác tĩnh điện giữa hai điện tích điểm đứng yên trong môi trường đồng chất, đẳng hướng có phương nằm trên đường thẳng nối hai điện tích, có độ lớn tỉ lệ thuận với tích độ lớn hai điện tích và tỉ lệ nghịch với bình phương khoảng cách giữa chúng; đẩy nhau nếu cùng dấu ($q_1 q_2 > 0$) và hút nhau nếu trái dấu ($q_1 q_2 < 0$).\n• *Biểu thức vectơ:* $\\vec{F}_{12} = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0\\varepsilon r^2}\\hat{r}_{12} = k\\dfrac{q_1 q_2}{\\varepsilon r^2}\\hat{r}_{12}$, với $\\hat{r}_{12}$ là vectơ đơn vị hướng từ $q_1$ sang $q_2$, $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$ ($\\varepsilon = 1$ trong chân không).\n**2. Định nghĩa vectơ cường độ điện trường $\\vec{E}$ (0,30 điểm):**\n• Vectơ cường độ điện trường $\\vec{E}$ tại một điểm là đại lượng vật lý đặc trưng cho điện trường về mặt tác dụng lực, được định nghĩa bằng thương số giữa lực tĩnh điện $\\vec{F}$ tác dụng lên điện tích thử dương $q_0$ đủ nhỏ đặt tại điểm đó và giá trị $q_0$: $\\vec{E} = \\dfrac{\\vec{F}}{q_0}$ (đơn vị SI: $\\text{V/m}$ hoặc $\\text{N/C}$).\n**3. Nguyên lý chồng chất điện trường (0,35 điểm):**\n• *Phát biểu:* Vectơ cường độ điện trường tổng hợp do một hệ điện tích gây ra tại một điểm bằng tổng vectơ các cường độ điện trường do từng điện tích riêng lẻ gây ra tại điểm đó (khi coi các điện tích khác không tồn tại).\n• *Hệ điện tích điểm:* $\\vec{E} = \\sum_{i=1}^{n} \\vec{E}_i = \\sum_{i=1}^{n} \\dfrac{k q_i}{\\varepsilon r_i^2}\\hat{r}_i$.\n• *Vật tích điện phân bố liên tục:* $\\vec{E} = \\int \\mathrm{d}\\vec{E} = \\int \\dfrac{k\\,\\mathrm{d}q}{\\varepsilon r^2}\\hat{r}$ (với $\\mathrm{d}q = \\lambda\\,\\mathrm{d}\\ell$, $\\sigma\\,\\mathrm{d}S$ hoặc $\\rho\\,\\mathrm{d}V$).",
        "partB_prompt": "Một thanh mảnh thẳng chiều dài $2L = 40{,}0\\text{ cm}$ đặt dọc theo trục $Ox$ đối xứng qua gốc $O$ (từ $x = -L$ đến $x = +L$), tích điện đều với mật độ điện dài $\\lambda = +8{,}00 \\cdot 10^{-8}\\text{ C/m}$. Xét điểm $M$ nằm trên đường trung trực của thanh (trục $Oy$) cách tâm $O$ một đoạn $d = 15{,}0\\text{ cm}$ (như hình bên).\n(i) Thiết lập biểu thức độ lớn cường độ điện trường $E_M$ tại $M$ theo $\\lambda, L, d$; suy ra dạng giới hạn khi dây dài vô hạn ($L \\gg d$).\n(ii) Tính giá trị $E_M$ và lực tĩnh điện tác dụng lên điện tích $q_0 = -2{,}50\\,\\mu\\text{C}$ đặt tại $M$.",
        "partB_figure": "assets/figs/ch1_custom_07.png",
        "partB_solution": "**(i) Thiết lập biểu thức $E_M$ và dạng giới hạn (0,60 điểm):**\n• Xét hai phần tử đối xứng $\\mathrm{d}q = \\lambda\\,\\mathrm{d}x$ tại $+x$ và $-x$ gây ra $\\mathrm{d}\\vec{E}_1$ và $\\mathrm{d}\\vec{E}_2$ tại $M$. Do tính đối xứng qua $Oy$, thành phần theo $Ox$ triệt tiêu ($E_x = 0$), điện trường tổng hợp $\\vec{E}_M$ hướng dọc chiều dương $+Oy$ (vì $\\lambda > 0$).\n• Đặt góc hợp bởi tia nối phần tử $\\mathrm{d}x$ đến $M$ với trục $Oy$ là $\\theta$ ($\\theta \\in [-\\theta_0, +\\theta_0]$ với $\\sin\\theta_0 = \\dfrac{L}{\\sqrt{L^2+d^2}}$). Ta có $x = d\\tan\\theta \\Rightarrow \\mathrm{d}x = \\dfrac{d}{\\cos^2\\theta}\\,\\mathrm{d}\\theta$ và $r = \\dfrac{d}{\\cos\\theta}$, nên:\n$$\\mathrm{d}E_y = \\mathrm{d}E\\cos\\theta = \\dfrac{k\\lambda\\,\\mathrm{d}x}{r^2}\\cos\\theta = \\dfrac{k\\lambda}{d}\\cos\\theta\\,\\mathrm{d}\\theta$$\n• Lấy tích phân toàn thanh từ $-\\theta_0$ đến $+\\theta_0$:\n$$E_M = \\int_{-\\theta_0}^{+\\theta_0} \\dfrac{k\\lambda}{d}\\cos\\theta\\,\\mathrm{d}\\theta = \\dfrac{2k\\lambda}{d}\\sin\\theta_0 = \\dfrac{2k\\lambda L}{d\\sqrt{L^2 + d^2}} = \\dfrac{\\lambda L}{2\\pi\\varepsilon_0 d\\sqrt{L^2 + d^2}}$$\n• *Giới hạn dây dài vô hạn ($L \\gg d$):* Khi $L \\to \\infty$, $\\dfrac{L}{\\sqrt{L^2 + d^2}} \\to 1$, thu được $E_M = \\dfrac{2k\\lambda}{d} = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 d}$.\n**(ii) Tính bằng số (0,40 điểm):**\nVới $L = 20{,}0\\text{ cm} = 0{,}200\\text{ m}$, $d = 15{,}0\\text{ cm} = 0{,}150\\text{ m} \\Rightarrow \\sqrt{L^2+d^2} = 0{,}250\\text{ m}$ ($\\sin\\theta_0 = 0{,}8$):\n$$E_M = \\dfrac{2 \\cdot 9\\cdot 10^9 \\cdot 8{,}00\\cdot 10^{-8} \\cdot 0{,}200}{0{,}150 \\cdot 0{,}250} = 7680\\text{ V/m} = 7{,}68\\text{ kV/m} \\quad (\\text{hướng dọc } +Oy)$$\n• Lực tĩnh điện tác dụng lên $q_0 = -2{,}50\\,\\mu\\text{C} < 0$ ($\\vec{F} = q_0\\vec{E}_M$ hướng dọc chiều âm **$-Oy$**):\n$$F = |q_0| E_M = (2{,}50 \\cdot 10^{-6})(7680) = 0{,}0192\\text{ N} = 19{,}2\\text{ mN}$$"
      },
      {
        "num": 2,
        "title": "BÀI 2 (2,0 điểm – Đề cương PH1120 & Halliday Ch. 23)",
        "partA_prompt": "Định nghĩa thông lượng điện $\\Phi_e$, phát biểu và viết biểu thức Định lý Ostrogradsky–Gauss cho điện trường tĩnh $\\vec{E}$ trong chân không. Áp dụng định lý này để thiết lập biểu thức cường độ điện trường $E(r)$ tại điểm cách một sợi dây thẳng dài vô hạn tích điện đều (mật độ $\\lambda$) một đoạn $r$.",
        "partA_solution": "**1. Định nghĩa thông lượng điện $\\Phi_e$ (0,25 điểm):**\n• Thông lượng điện gửi qua một mặt định hướng $(S)$ là tích phân mặt của vectơ cường độ điện trường $\\vec{E}$ qua mặt đó: $\\Phi_e = \\iint_{(S)} \\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\iint_{(S)} E\\cos\\alpha\\,\\mathrm{d}S$ (với $\\mathrm{d}\\vec{S} = \\vec{n}\\,\\mathrm{d}S$, đối với mặt kín pháp tuyến $\\vec{n}$ hướng ra ngoài; đơn vị $\\text{V}\\cdot\\text{m}$).\n**2. Phát biểu & Biểu thức Định lý Ostrogradsky–Gauss (0,35 điểm):**\n• *Phát biểu:* Thông lượng điện gửi qua một mặt kín $(S)$ bất kỳ trong chân không bằng tổng đại số các điện tích nằm bên trong mặt kín đó chia cho hằng số điện $\\varepsilon_0$.\n• *Biểu thức:* $\\Phi_e = \\oint_{(S)} \\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\dfrac{1}{\\varepsilon_0}\\sum_{\\text{trong }(S)} q_i = \\dfrac{1}{\\varepsilon_0}\\iiint_{(V)} \\rho\\,\\mathrm{d}V$.\n**3. Áp dụng thiết lập $E(r)$ của sợi dây thẳng dài vô hạn mật độ $\\lambda$ (0,40 điểm):**\n• *Phân tích đối xứng:* Do dây thẳng dài vô hạn và tích điện đều, đường sức $\\vec{E}$ nằm trong mặt phẳng vuông góc với dây, hướng xuyên tâm (ra xa dây nếu $\\lambda > 0$, vào dây nếu $\\lambda < 0$) và độ lớn $E(r)$ chỉ phụ thuộc khoảng cách $r$ tới dây.\n• *Chọn mặt Gauss $(S)$:* Là mặt trụ kín đồng trục với dây, bán kính $r$, chiều dài $\\ell$ (gồm hai đáy phẳng và mặt xung quanh).\n• *Tính thông lượng:* Trên hai đáy, $\\vec{E} \\perp \\mathrm{d}\\vec{S} \\Rightarrow \\Phi_{\\text{đáy}} = 0$. Trên mặt xung quanh ($S_{\\text{xq}} = 2\\pi r\\ell$), $\\vec{E} \\parallel \\mathrm{d}\\vec{S}$ và $E(r) = \\text{const} \\Rightarrow \\Phi_e = E(r)\\cdot 2\\pi r\\ell$ (với $\\lambda > 0$; tổng quát $|\\Phi_e| = E(r)\\cdot 2\\pi r\\ell$).\n• *Áp dụng Định lý Gauss:* Điện tích chứa trong mặt trụ là $q_{\\text{trong}} = \\lambda\\ell$. Do đó:\n$$E(r)\\cdot 2\\pi r\\ell = \\dfrac{|\\lambda|\\ell}{\\varepsilon_0} \\implies E(r) = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0 r} = \\dfrac{2k|\\lambda|}{r}$$",
        "partB_prompt": "Một quả cầu đặc cách điện tâm $O$, bán kính $R = 12{,}0\\text{ cm}$ tích điện khối phụ thuộc theo khoảng cách tới tâm theo quy luật $\\rho(r) = \\rho_0\\left(1 - \\dfrac{r}{R}\\right)$ với $0 \\le r \\le R$, trong đó $\\rho_0 = 17{,}72\\,\\mu\\text{C/m}^3$ (như hình bên).\n(i) Tính tổng điện tích $Q$ chứa trong quả cầu.\n(ii) Thiết lập biểu thức độ lớn cường độ điện trường $E(r)$ bên trong ($r \\le R$) và bên ngoài ($r > R$) quả cầu; tính $E$ tại $r_1 = 6{,}0\\text{ cm}$ và $r_2 = 24{,}0\\text{ cm}$.",
        "partB_figure": "assets/figs/ch1_p11_f15.png",
        "partB_solution": "**(i) Tính tổng điện tích $Q$ (0,35 điểm):**\nChia quả cầu thành các lớp vỏ cầu mỏng đồng tâm bán kính $r'$, bề dày $\\mathrm{d}r'$, thể tích $\\mathrm{d}V = 4\\pi r'^2\\,\\mathrm{d}r'$. Điện tích chứa trong mặt cầu bán kính $r \\le R$ là:\n$$q_{\\text{trong}}(r) = \\int_0^r \\rho_0\\left(1 - \\dfrac{r'}{R}\\right) 4\\pi r'^2\\,\\mathrm{d}r' = 4\\pi\\rho_0\\left(\\dfrac{r^3}{3} - \\dfrac{r^4}{4R}\\right)$$\nThay $r = R$, tổng điện tích của quả cầu là:\n$$Q = 4\\pi\\rho_0 R^3\\left(\\dfrac{1}{3} - \\dfrac{1}{4}\\right) = \\dfrac{\\pi\\rho_0 R^3}{3}$$\nThay số ($\\pi = 3{,}14$, $\\rho_0 = 17{,}72\\cdot 10^{-6}\\text{ C/m}^3$, $R = 0{,}120\\text{ m}$): $Q = \\dfrac{3{,}14 \\cdot 17{,}72\\cdot 10^{-6} \\cdot 0{,}120^3}{3} \\approx 32{,}05\\text{ nC} \\approx 32{,}0\\text{ nC}$.\n**(ii) Thiết lập $E(r)$ và tính giá trị tại $r_1, r_2$ (0,65 điểm):**\nChọn mặt Gauss hình cầu đồng tâm bán kính $r$. Do đối xứng cầu, $\\Phi_e = E(r)\\cdot 4\\pi r^2 = \\dfrac{q_{\\text{trong}}(r)}{\\varepsilon_0}$.\n• *Bên trong quả cầu ($r \\le R$):*\n$$E(r) = \\dfrac{4\\pi\\rho_0\\left(\\dfrac{r^3}{3} - \\dfrac{r^4}{4R}\\right)}{4\\pi\\varepsilon_0 r^2} = \\dfrac{\\rho_0}{\\varepsilon_0}\\left(\\dfrac{r}{3} - \\dfrac{r^2}{4R}\\right)$$\n• *Bên ngoài quả cầu ($r > R$):* Toàn bộ $Q$ nằm trong mặt Gauss:\n$$E(r) = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2} = \\dfrac{\\rho_0 R^3}{12\\varepsilon_0 r^2}$$\n• *Thay số:* Nhận xét $\\dfrac{\\rho_0}{\\varepsilon_0} = \\dfrac{17{,}72\\cdot 10^{-6}}{8{,}86\\cdot 10^{-12}} = 2{,}00 \\cdot 10^6\\text{ V/m}^2$.\n– Tại $r_1 = 6{,}0\\text{ cm} = 0{,}060\\text{ m} = R/2$: $E(r_1) = 2{,}00\\cdot 10^6\\left(\\dfrac{0{,}060}{3} - \\dfrac{0{,}060^2}{4\\cdot 0{,}120}\\right) = 2{,}00\\cdot 10^6(0{,}0200 - 0{,}0075) = 25{,}0\\text{ kV/m}$.\n– Tại $r_2 = 24{,}0\\text{ cm} = 0{,}240\\text{ m} = 2R$: $E(r_2) = 2{,}00\\cdot 10^6 \\cdot \\dfrac{0{,}120^3}{12 \\cdot 0{,}240^2} = 5{,}00\\text{ kV/m}$."
      },
      {
        "num": 3,
        "title": "BÀI 3 (2,0 điểm – Đề cương PH1120 & Halliday Ch. 24)",
        "partA_prompt": "Chứng minh điện trường tĩnh là trường thế ($\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$). Định nghĩa điện thế $V$, mặt đẳng thế và thiết lập công thức liên hệ $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$.",
        "partA_solution": "**1. Chứng minh điện trường tĩnh là trường thế (0,40 điểm):**\n• Xét điện tích thử $q_0$ dịch chuyển từ $M$ đến $N$ trong điện trường của điện tích điểm $q$. Vì $\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = E\\,\\mathrm{d}r = \\dfrac{kq}{r^2}\\,\\mathrm{d}r$:\n$$A_{MN} = \\int_M^N q_0\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = \\int_{r_M}^{r_N} \\dfrac{k q q_0}{r^2}\\,\\mathrm{d}r = k q q_0\\left(\\dfrac{1}{r_M} - \\dfrac{1}{r_N}\\right)$$\n• Công $A_{MN}$ chỉ phụ thuộc vị trí đầu $M$ và cuối $N$, không phụ thuộc hình dạng đường đi. Theo nguyên lý chồng chất, tính chất này đúng cho mọi hệ điện tích đứng yên. Trên đường cong kín $(C)$ ($M \\equiv N$), $A = 0 \\implies \\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$ (trường thế).\n**2. Định nghĩa điện thế $V$ và mặt đẳng thế (0,25 điểm):**\n• Điện thế tại điểm $M$ là đại lượng vô hướng đặc trưng cho điện trường về phương diện năng lượng: $V(M) = \\dfrac{W_t(M)}{q_0} = \\int_M^\\infty \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell}$ (chọn gốc $V_\\infty = 0$; đơn vị V).\n• Mặt đẳng thế là quỹ tích tất cả các điểm trong điện trường có cùng giá trị điện thế $V(x,y,z) = \\text{const}$ (luôn vuông góc với $\\vec{E}$).\n**3. Thiết lập liên hệ $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$ (0,35 điểm):**\n• Với hai điểm vô cùng gần nhau cách nhau $\\mathrm{d}\\vec{\\ell} = (\\mathrm{d}x,\\mathrm{d}y,\\mathrm{d}z)$, công nguyên tố: $\\mathrm{d}A = q_0\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -q_0\\,\\mathrm{d}V \\implies \\mathrm{d}V = -\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -(E_x\\,\\mathrm{d}x + E_y\\,\\mathrm{d}y + E_z\\,\\mathrm{d}z)$.\n• Mặt khác, vi phân toàn phần: $\\mathrm{d}V = \\dfrac{\\partial V}{\\partial x}\\mathrm{d}x + \\dfrac{\\partial V}{\\partial y}\\mathrm{d}y + \\dfrac{\\partial V}{\\partial z}\\mathrm{d}z$.\n• Đồng nhất hệ số từng vi phân thu được: $E_x = -\\dfrac{\\partial V}{\\partial x}$, $E_y = -\\dfrac{\\partial V}{\\partial y}$, $E_z = -\\dfrac{\\partial V}{\\partial z} \\implies \\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V = -\\nabla V$.",
        "partB_prompt": "Một đĩa tròn phẳng mỏng cách điện bán kính $R = 15{,}0\\text{ cm}$ tích điện đều với mật độ điện mặt $\\sigma = +8{,}86\\,\\mu\\text{C/m}^2$ (như hình vẽ, chọn gốc điện thế $V_\\infty = 0$).\n(i) Thiết lập biểu thức điện thế $V(x)$ tại điểm $M$ nằm trên trục đối xứng $Ox$ của đĩa ($x > 0$) và từ đó suy ra biểu thức $E_x(x) = -\\dfrac{\\mathrm{d}V}{\\mathrm{d}x}$.\n(ii) Tính $V(O)$ tại tâm đĩa và $V(A)$ tại $x = 20{,}0\\text{ cm}$. Thả không vận tốc ban đầu một hạt proton tại $O$; tính tốc độ của proton khi đi qua điểm $A$.",
        "partB_figure": "assets/figs/ch1_p11_f16.png",
        "partB_solution": "**(i) Thiết lập $V(x)$ và suy ra $E_x(x)$ (0,55 điểm):**\n• Chia đĩa thành các vành tròn mỏng đồng tâm bán kính $r$, bề rộng $\\mathrm{d}r$, mang điện tích $\\mathrm{d}q = \\sigma\\cdot 2\\pi r\\,\\mathrm{d}r$. Mọi điểm trên vành đều cách $M$ khoảng $\\sqrt{r^2 + x^2}$, nên gây ra điện thế nguyên tố:\n$$\\mathrm{d}V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{\\sigma\\cdot 2\\pi r\\,\\mathrm{d}r}{\\sqrt{r^2 + x^2}} = \\dfrac{\\sigma}{2\\varepsilon_0}\\dfrac{r\\,\\mathrm{d}r}{\\sqrt{r^2 + x^2}}$$\n• Lấy tích phân từ $r = 0$ đến $r = R$ (với $x > 0$):\n$$V(x) = \\dfrac{\\sigma}{2\\varepsilon_0}\\left[\\sqrt{r^2 + x^2}\\right]_0^R = \\dfrac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{R^2 + x^2} - x\\right)$$\n• Suy ra cường độ điện trường dọc trục $Ox$ ($x > 0$):\n$$E_x(x) = -\\dfrac{\\mathrm{d}V}{\\mathrm{d}x} = -\\dfrac{\\sigma}{2\\varepsilon_0}\\left(\\dfrac{x}{\\sqrt{R^2 + x^2}} - 1\\right) = \\dfrac{\\sigma}{2\\varepsilon_0}\\left(1 - \\dfrac{x}{\\sqrt{R^2 + x^2}}\\right)$$\n**(ii) Tính $V(O)$, $V(A)$ và tốc độ proton tại $A$ (0,45 điểm):**\nTa có $\\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{8{,}86\\cdot 10^{-6}}{2\\cdot 8{,}86\\cdot 10^{-12}} = 5{,}00 \\cdot 10^5\\text{ V/m}$.\n• Tại tâm $O$ ($x = 0$): $V(O) = \\dfrac{\\sigma R}{2\\varepsilon_0} = 5{,}00\\cdot 10^5 \\cdot 0{,}150 = 75{,}0\\text{ kV}$.\n• Tại $A$ ($x = 0{,}200\\text{ m} \\Rightarrow \\sqrt{R^2+x^2} = \\sqrt{0{,}15^2 + 0{,}20^2} = 0{,}250\\text{ m}$):\n$$V(A) = 5{,}00\\cdot 10^5 \\cdot (0{,}250 - 0{,}200) = 25{,}0\\text{ kV}$$\n• Proton ($q = +e$, $m_p = 1{,}67\\cdot 10^{-27}\\text{ kg}$) thả không vận tốc đầu từ $O$ sang $A$ (hiệu điện thế $U_{OA} = 75{,}0 - 25{,}0 = 50{,}0\\text{ kV}$):\n$$v_A = \\sqrt{\\dfrac{2 e [V(O) - V(A)]}{m_p}} = \\sqrt{\\dfrac{2 \\cdot 1{,}60\\cdot 10^{-19} \\cdot 50{,}0\\cdot 10^3}{1{,}67\\cdot 10^{-27}}} \\approx 3{,}10 \\cdot 10^6\\text{ m/s}$$"
      },
      {
        "num": 4,
        "title": "BÀI 4 (2,0 điểm – Đề cương PH1120 & Halliday §22-6–§22-7)",
        "partA_prompt": "Định nghĩa lưỡng cực điện và vectơ mômen lưỡng cực điện $\\vec{p}$. Thiết lập biểu thức mômen ngẫu lực $\\vec{M} = \\vec{p} \\times \\vec{E}$ và thế năng $W_t = -\\vec{p} \\cdot \\vec{E}$ của lưỡng cực điện đặt trong điện trường đều $\\vec{E}$.",
        "partA_solution": "**1. Định nghĩa lưỡng cực điện & mômen lưỡng cực $\\vec{p}$ (0,30 điểm):**\n• Lưỡng cực điện là hệ gồm hai điện tích điểm có cùng độ lớn, trái dấu ($+q$ và $-q$) liên kết cố định cách nhau một khoảng $\\ell$ rất nhỏ so với khoảng cách tới các điểm khảo sát.\n• Vectơ mômen lưỡng cực điện: $\\vec{p} = q\\vec{\\ell}$, trong đó $\\vec{\\ell}$ hướng từ điện tích âm ($-q$) sang điện tích dương ($+q$), độ lớn $p = q\\ell$ (đơn vị $\\text{C}\\cdot\\text{m}$).\n**2. Thiết lập mômen ngẫu lực $\\vec{M} = \\vec{p} \\times \\vec{E}$ (0,35 điểm):**\n• Đặt lưỡng cực trong điện trường đều $\\vec{E}$ hợp góc $\\theta$ với $\\vec{p}$. Lực tác dụng lên $+q$ là $\\vec{F}_+ = +q\\vec{E}$, lên $-q$ là $\\vec{F}_- = -q\\vec{E}$. Hợp lực $\\sum\\vec{F} = \\vec{0}$ (không gây tịnh tiến).\n• Hai lực tạo thành ngẫu lực có cánh tay đòn $h = \\ell\\sin\\theta$, có xu hướng xoay $\\vec{p}$ về trùng chiều $\\vec{E}$ với độ lớn mômen lực $M = F_+ h = qE\\ell\\sin\\theta = pE\\sin\\theta$. Theo quy tắc vặn nút chai: $\\vec{M} = \\vec{p} \\times \\vec{E}$.\n**3. Thiết lập thế năng $W_t = -\\vec{p} \\cdot \\vec{E}$ (0,35 điểm):**\n• Công nguyên tố của lực điện khi lưỡng cực quay một góc $\\mathrm{d}\\theta$ là $\\mathrm{d}A = -M\\,\\mathrm{d}\\theta = -pE\\sin\\theta\\,\\mathrm{d}\\theta$ (dấu trừ vì mômen điện hướng về phía $\\theta$ giảm). Độ biến thiên thế năng: $\\mathrm{d}W_t = -\\mathrm{d}A = pE\\sin\\theta\\,\\mathrm{d}\\theta$.\n• Chọn mốc thế năng $W_t(\\theta = 90^\\circ) = 0$ và lấy tích phân:\n$$W_t(\\theta) = \\int_{90^\\circ}^{\\theta} pE\\sin\\theta'\\,\\mathrm{d}\\theta' = [-pE\\cos\\theta']_{90^\\circ}^{\\theta} = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}$$",
        "partB_prompt": "Trong ống tia âm cực (CRT), một electron được tăng tốc từ trạng thái nghỉ qua hiệu điện thế $U_0 = 2\\,500\\text{ V}$, sau đó bay theo phương ngang vào chính giữa hai bản tụ điện phẳng dài $L = 6{,}0\\text{ cm}$, khoảng cách hai bản $d = 1{,}50\\text{ cm}$, hiệu điện thế lái tia $U = 125\\text{ V}$ (bản trên dương, bản dưới âm). Phía sau mép ra của tụ một khoảng $D = 24{,}0\\text{ cm}$ là màn huỳnh quang đặt thẳng đứng (như hình vẽ). Bỏ qua trọng lực.\n(i) Tính tốc độ ban đầu $v_0$ của electron khi đi vào tụ và độ lệch $y_1$ tại mép ra của tụ.\n(ii) Tính độ lệch tổng cộng $Y$ của vết sáng trên màn huỳnh quang so với tâm màn.",
        "partB_figure": "assets/figs/ch1_custom_02.png",
        "partB_solution": "**(i) Tính $v_0$ và độ lệch $y_1$ tại mép ra của tụ (0,55 điểm):**\n• Tăng tốc từ nghỉ qua hiệu điện thế $U_0 = 2\\,500\\text{ V}$ ($\\frac{1}{2}m_e v_0^2 = e U_0$):\n$$v_0 = \\sqrt{\\dfrac{2 e U_0}{m_e}} = \\sqrt{\\dfrac{2 \\cdot 1{,}60\\cdot 10^{-19} \\cdot 2500}{9{,}10\\cdot 10^{-31}}} \\approx 2{,}965 \\cdot 10^7\\text{ m/s} \\approx 2{,}97 \\cdot 10^7\\text{ m/s}$$\n• Trong tụ phẳng, electron chịu gia tốc hướng lên $a_y = \\dfrac{e U}{m_e d}$, bay hết tụ trong thời gian $t_1 = \\dfrac{L}{v_0}$. Độ lệch $y_1$ tại mép ra (lưu ý thay $m_e v_0^2 = 2 e U_0$ sẽ triệt tiêu $e/m_e$ rất gọn):\n$$y_1 = \\dfrac{1}{2}a_y t_1^2 = \\dfrac{e U L^2}{2 m_e d v_0^2} = \\dfrac{U L^2}{4 d U_0} = \\dfrac{125 \\cdot (0{,}060)^2}{4 \\cdot 0{,}0150 \\cdot 2500} = 0{,}00300\\text{ m} = 0{,}300\\text{ cm} = 3{,}00\\text{ mm}$$\n(Kiểm tra: $y_1 = 3{,}00\\text{ mm} < d/2 = 7{,}50\\text{ mm}$, nên electron thoát ra khỏi tụ).\n**(ii) Độ lệch tổng cộng $Y$ trên màn huỳnh quang (0,45 điểm):**\n• Góc lệch của tia electron khi ra khỏi tụ:\n$$\\tan\\alpha = \\dfrac{v_y}{v_0} = \\dfrac{a_y t_1}{v_0} = \\dfrac{e U L}{m_e d v_0^2} = \\dfrac{U L}{2 d U_0} = \\dfrac{125 \\cdot 0{,}060}{2 \\cdot 0{,}0150 \\cdot 2500} = 0{,}100$$\n• Sau khi ra khỏi tụ, electron bay thẳng đều tới màn cách mép ra đoạn $D = 24{,}0\\text{ cm}$, độ lệch tổng cộng trên màn là:\n$$Y = y_1 + D\\tan\\alpha = 0{,}300\\text{ cm} + 24{,}0\\text{ cm} \\cdot 0{,}100 = 2{,}70\\text{ cm}$$\n(Cách nhớ nhanh: tiếp tuyến tại mép ra cắt trục đối xứng tại trung điểm bản tụ, nên $Y = y_1\\left(1 + \\dfrac{2D}{L}\\right) = 0{,}300\\left(1 + \\dfrac{48}{6}\\right) = 2{,}70\\text{ cm}$)."
      }
    ],
    "questions": [
      {
        "id": "ch1_p4_q01",
        "num": 1,
        "source": "Tự luận Bài 1(a) – Lý thuyết Coulomb & Chồng chất",
        "level": "M1",
        "passageId": null,
        "question": "[Kiểm tra Bài 1a] Trong biểu thức vectơ của Định luật Coulomb $\\vec{F}_{12} = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0\\varepsilon r^2}\\hat{r}_{12}$ và định nghĩa $\\vec{E} = \\dfrac{\\vec{F}}{q_0}$, khẳng định nào sau đây là **đúng**?",
        "figure": null,
        "options": [
          "$\\vec{E}$ phụ thuộc tỉ lệ nghịch với độ lớn điện tích thử $q_0$.",
          "$\\vec{E}$ là đặc trưng nội tại của điện trường, không phụ thuộc $q_0$ (với $q_0$ đủ nhỏ không làm nhiễu trường), còn lực $\\vec{F}_{12}$ ngược chiều $\\hat{r}_{12}$ khi $q_1 q_2 < 0$.",
          "Hằng số điện môi $\\varepsilon$ làm tăng lực tương tác tĩnh điện lên $\\varepsilon$ lần so với chân không.",
          "Nguyên lý chồng chất chỉ đúng cho hệ điện tích điểm, không áp dụng cho vật tích điện liên tục."
        ],
        "answer": 1,
        "explanation": "• Vì $\\vec{F} \\propto q_0$ nên tỉ số $\\vec{E} = \\vec{F}/q_0$ hoàn toàn không phụ thuộc $q_0$ (điều kiện $q_0$ đủ nhỏ để không gây hưởng ứng làm biến dạng phân bố điện tích nguồn).\n• Khi $q_1 q_2 < 0$ (trái dấu), dấu đại số của $q_1 q_2$ âm nên $\\vec{F}_{12}$ hướng ngược chiều $\\hat{r}_{12}$ (tức lực hút)."
      },
      {
        "id": "ch1_p4_q02",
        "num": 2,
        "source": "Tự luận Bài 1(b) – Thanh thẳng hữu hạn 2L",
        "level": "M3",
        "passageId": null,
        "question": "[Kiểm tra Bài 1b] Thanh thẳng dài $2L = 40{,}0\\text{ cm}$ đối xứng qua $O$ tích điện đều $\\lambda = +8{,}00 \\cdot 10^{-8}\\text{ C/m}$, xét điểm $M$ trên đường trung trực cách $O$ đoạn $d = 15{,}0\\text{ cm}$ (hình vẽ). Giá trị cường độ điện trường $E_M$ và lực tĩnh điện $\\vec{F}$ tác dụng lên $q_0 = -2{,}50\\,\\mu\\text{C}$ đặt tại $M$ là",
        "figure": "assets/figs/ch1_custom_07.png",
        "options": [
          "$E_M = 5{,}76\\text{ kV/m}$ (dọc $+Oy$); $F = 14{,}4\\text{ mN}$ (dọc $-Oy$).",
          "$E_M = 9{,}60\\text{ kV/m}$ (dọc $+Oy$); $F = 24{,}0\\text{ mN}$ (dọc $-Oy$).",
          "$E_M = 7{,}68\\text{ kV/m}$ (dọc $+Oy$); $F = 19{,}2\\text{ mN}$ (dọc $+Oy$).",
          "$E_M = 7{,}68\\text{ kV/m}$ (dọc $+Oy$); $F = 19{,}2\\text{ mN}$ (dọc $-Oy$)."
        ],
        "answer": 3,
        "explanation": "Áp dụng công thức đã thiết lập ở Bài 1b: $E_M = \\dfrac{2k\\lambda L}{d\\sqrt{L^2+d^2}}$.\nVới $L = 0{,}200\\text{ m}$, $d = 0{,}150\\text{ m} \\Rightarrow \\sqrt{L^2+d^2} = 0{,}250\\text{ m}$:\n$$E_M = \\dfrac{2 \\cdot 9\\cdot 10^9 \\cdot 8{,}00\\cdot 10^{-8} \\cdot 0{,}200}{0{,}150 \\cdot 0{,}250} = 7{,}68\\text{ kV/m} \\text{ (hướng } +Oy\\text{)}$$\nVì $q_0 = -2{,}50\\,\\mu\\text{C} < 0$, lực $\\vec{F} = q_0\\vec{E}_M$ hướng dọc **$-Oy$** với $F = |q_0|E_M = 19{,}2\\text{ mN}$."
      },
      {
        "id": "ch1_p4_q03",
        "num": 3,
        "source": "Tự luận Bài 2(a) – Định lý Gauss cho dây thẳng vô hạn",
        "level": "M2",
        "passageId": null,
        "question": "[Kiểm tra Bài 2a] Khi áp dụng Định lý Ostrogradsky–Gauss để thiết lập $E(r) = \\dfrac{|\\lambda|}{2\\pi\\varepsilon_0 r}$ cho sợi dây thẳng dài vô hạn tích điện đều, vì sao thông lượng điện gửi qua hai mặt đáy phẳng của mặt Gauss hình trụ đồng trục lại bằng $0$?",
        "figure": null,
        "options": [
          "Vì cường độ điện trường trên hai mặt đáy bằng $0$.",
          "Vì diện tích hai mặt đáy quá nhỏ so với diện tích xung quanh.",
          "Vì trên hai mặt đáy, vectơ $\\vec{E}$ hướng xuyên tâm vuông góc với dây nên vuông góc với pháp tuyến $\\mathrm{d}\\vec{S}$ của hai đáy ($\\vec{E}\\cdot\\mathrm{d}\\vec{S} = 0$).",
          "Vì thông lượng đi vào đáy trên và đi ra đáy dưới có độ lớn bằng nhau nhưng ngược dấu."
        ],
        "answer": 2,
        "explanation": "Do tính đối xứng tịnh tiến dọc theo sợi dây dài vô hạn, vectơ $\\vec{E}$ tại mọi điểm đều nằm trong mặt phẳng vuông góc với dây (hướng xuyên tâm), còn vectơ pháp tuyến $\\mathrm{d}\\vec{S}$ của hai mặt đáy lại song song với dây.\nDo đó $\\vec{E} \\perp \\mathrm{d}\\vec{S} \\implies \\vec{E}\\cdot\\mathrm{d}\\vec{S} = 0$ tại mọi điểm trên hai mặt đáy."
      },
      {
        "id": "ch1_p4_q04",
        "num": 4,
        "source": "Tự luận Bài 2(b) – Quả cầu đặc mật độ ρ(r) = ρ0(1 - r/R)",
        "level": "M3",
        "passageId": null,
        "question": "[Kiểm tra Bài 2b] Quả cầu đặc cách điện bán kính $R = 12{,}0\\text{ cm}$ có mật độ điện khối $\\rho(r) = \\rho_0\\left(1 - \\dfrac{r}{R}\\right)$ với $\\rho_0 = 17{,}72\\,\\mu\\text{C/m}^3$ (hình vẽ). Tổng điện tích $Q$ và cường độ điện trường tại $r_1 = 6{,}0\\text{ cm}$, $r_2 = 24{,}0\\text{ cm}$ lần lượt bằng",
        "figure": "assets/figs/ch1_p11_f15.png",
        "options": [
          "$Q \\approx 32{,}0\\text{ nC}$; $E(r_1) = 25{,}0\\text{ kV/m}$; $E(r_2) = 5{,}00\\text{ kV/m}$.",
          "$Q \\approx 32{,}0\\text{ nC}$; $E(r_1) = 40{,}0\\text{ kV/m}$; $E(r_2) = 10{,}0\\text{ kV/m}$.",
          "$Q \\approx 96{,}1\\text{ nC}$; $E(r_1) = 25{,}0\\text{ kV/m}$; $E(r_2) = 15{,}0\\text{ kV/m}$.",
          "$Q \\approx 32{,}0\\text{ nC}$; $E(r_1) = 15{,}0\\text{ kV/m}$; $E(r_2) = 5{,}00\\text{ kV/m}$."
        ],
        "answer": 0,
        "explanation": "• $Q = \\int_0^R \\rho_0(1 - r/R)4\\pi r^2\\,\\mathrm{d}r = \\dfrac{\\pi\\rho_0 R^3}{3} \\approx 32{,}05\\text{ nC} \\approx 32{,}0\\text{ nC}$.\n• Với $\\dfrac{\\rho_0}{\\varepsilon_0} = 2{,}00\\cdot 10^6\\text{ V/m}^2$:\n– Bên trong ($r_1 = 0{,}06\\text{ m}$): $E(r_1) = \\dfrac{\\rho_0}{\\varepsilon_0}\\left(\\dfrac{r_1}{3} - \\dfrac{r_1^2}{4R}\\right) = 2{,}00\\cdot 10^6(0{,}0200 - 0{,}0075) = 25{,}0\\text{ kV/m}$.\n– Bên ngoài ($r_2 = 0{,}24\\text{ m}$): $E(r_2) = \\dfrac{\\rho_0 R^3}{12\\varepsilon_0 r_2^2} = 2{,}00\\cdot 10^6\\cdot\\dfrac{0{,}12^3}{12\\cdot 0{,}24^2} = 5{,}00\\text{ kV/m}$."
      },
      {
        "id": "ch1_p4_q05",
        "num": 5,
        "source": "Tự luận Bài 3(a) – Trường thế & Liên hệ E = -grad V",
        "level": "M1",
        "passageId": null,
        "question": "[Kiểm tra Bài 3a] Trong bước thiết lập liên hệ $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$, hệ thức vi phân đúng nối giữa độ biến thiên điện thế $\\mathrm{d}V$ và độ dịch chuyển nguyên tố $\\mathrm{d}\\vec{\\ell}$ là",
        "figure": null,
        "options": [
          "$\\mathrm{d}V = +\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell}$.",
          "$\\mathrm{d}V = -q_0\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell}$.",
          "$\\mathrm{d}V = -\\vec{E}\\times\\mathrm{d}\\vec{\\ell}$.",
          "$\\mathrm{d}V = -\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell}$."
        ],
        "answer": 3,
        "explanation": "Công nguyên tố của lực tĩnh điện bằng độ giảm thế năng: $\\mathrm{d}A = q_0\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -\\mathrm{d}W_t = -q_0\\,\\mathrm{d}V$.\nRút gọn $q_0$ hai vế thu được $\\mathrm{d}V = -\\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = -(E_x\\,\\mathrm{d}x + E_y\\,\\mathrm{d}y + E_z\\,\\mathrm{d}z)$, từ đó đồng nhất với vi phân toàn phần để suy ra $\\vec{E} = -\\overrightarrow{\\mathrm{grad}}\\,V$."
      },
      {
        "id": "ch1_p4_q06",
        "num": 6,
        "source": "Tự luận Bài 3(b) – Điện thế đĩa tròn & Proton",
        "level": "M3",
        "passageId": null,
        "question": "[Kiểm tra Bài 3b] Đĩa tròn phẳng bán kính $R = 15{,}0\\text{ cm}$ tích điện đều $\\sigma = +8{,}86\\,\\mu\\text{C/m}^2$ ($V_\\infty = 0$, hình vẽ). Điện thế $V(O)$ tại tâm đĩa, điện thế $V(A)$ tại $x = 20{,}0\\text{ cm}$, và tốc độ của proton thả không vận tốc ban đầu từ $O$ khi đi qua $A$ lần lượt bằng",
        "figure": "assets/figs/ch1_p11_f16.png",
        "options": [
          "$V(O) = 75{,}0\\text{ kV}$; $V(A) = 25{,}0\\text{ kV}$; $v_A \\approx 3{,}10 \\cdot 10^6\\text{ m/s}$.",
          "$V(O) = 75{,}0\\text{ kV}$; $V(A) = 50{,}0\\text{ kV}$; $v_A \\approx 2{,}19 \\cdot 10^6\\text{ m/s}$.",
          "$V(O) = 150\\text{ kV}$; $V(A) = 50{,}0\\text{ kV}$; $v_A \\approx 4{,}38 \\cdot 10^6\\text{ m/s}$.",
          "$V(O) = 75{,}0\\text{ kV}$; $V(A) = 25{,}0\\text{ kV}$; $v_A \\approx 3{,}79 \\cdot 10^6\\text{ m/s}$."
        ],
        "answer": 0,
        "explanation": "Với $\\dfrac{\\sigma}{2\\varepsilon_0} = 5{,}00\\cdot 10^5\\text{ V/m}$ và $V(x) = \\dfrac{\\sigma}{2\\varepsilon_0}(\\sqrt{R^2 + x^2} - x)$:\n• $V(O) = 5{,}00\\cdot 10^5 \\cdot 0{,}150 = 75{,}0\\text{ kV}$; $\\;V(A) = 5{,}00\\cdot 10^5 \\cdot (0{,}250 - 0{,}200) = 25{,}0\\text{ kV}$.\n• Hiệu điện thế tăng tốc proton: $U_{OA} = 75{,}0 - 25{,}0 = 50{,}0\\text{ kV}$.\n$$v_A = \\sqrt{\\dfrac{2 e U_{OA}}{m_p}} = \\sqrt{\\dfrac{2 \\cdot 1{,}60\\cdot 10^{-19} \\cdot 50{,}0\\cdot 10^3}{1{,}67\\cdot 10^{-27}}} \\approx 3{,}10 \\cdot 10^6\\text{ m/s}$$"
      },
      {
        "id": "ch1_p4_q07",
        "num": 7,
        "source": "Tự luận Bài 4(a) – Lý thuyết Lưỡng cực điện",
        "level": "M1",
        "passageId": null,
        "question": "[Kiểm tra Bài 4a] Một lưỡng cực điện $\\vec{p}$ đặt trong điện trường đều $\\vec{E}$ hợp góc $\\theta$. Biểu thức đúng của vectơ mômen ngẫu lực $\\vec{M}$ và thế năng $W_t$ là",
        "figure": null,
        "options": [
          "$\\vec{M} = \\vec{E}\\times\\vec{p}$; $W_t = +\\vec{p}\\cdot\\vec{E}$.",
          "$\\vec{M} = \\vec{p}\\times\\vec{E}$; $W_t = +\\vec{p}\\cdot\\vec{E}$.",
          "$\\vec{M} = \\vec{p}\\times\\vec{E}$; $W_t = -\\vec{p}\\cdot\\vec{E}$.",
          "$\\vec{M} = -\\vec{p}\\cdot\\vec{E}$; $W_t = \\vec{p}\\times\\vec{E}$."
        ],
        "answer": 2,
        "explanation": "Ngẫu lực điện có xu hướng xoay $\\vec{p}$ về trùng chiều $\\vec{E}$, theo quy tắc tích có hướng $\\vec{M} = \\vec{p}\\times\\vec{E}$ ($M = pE\\sin\\theta$).\nThế năng (với mốc $W_t(90^\\circ) = 0$) là đại lượng vô hướng $W_t = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$."
      },
      {
        "id": "ch1_p4_q08",
        "num": 8,
        "source": "Tự luận Bài 4(b) – Ống tia âm cực (CRT)",
        "level": "M3",
        "passageId": null,
        "question": "[Kiểm tra Bài 4b] Trong ống tia âm cực (CRT), electron tăng tốc từ nghỉ qua $U_0 = 2\\,500\\text{ V}$ rồi bay ngang vào tụ phẳng $L = 6{,}0\\text{ cm}$, $d = 1{,}50\\text{ cm}$, $U = 125\\text{ V}$, màn huỳnh quang cách mép ra của tụ đoạn $D = 24{,}0\\text{ cm}$ (hình vẽ). Tốc độ $v_0$, độ lệch $y_1$ tại mép ra tụ và độ lệch tổng cộng $Y$ trên màn huỳnh quang lần lượt bằng",
        "figure": "assets/figs/ch1_custom_02.png",
        "options": [
          "$v_0 \\approx 2{,}97 \\cdot 10^7\\text{ m/s}$; $y_1 = 0{,}600\\text{ cm}$; $Y = 2{,}70\\text{ cm}$.",
          "$v_0 \\approx 2{,}97 \\cdot 10^7\\text{ m/s}$; $y_1 = 0{,}300\\text{ cm}$; $Y = 2{,}70\\text{ cm}$.",
          "$v_0 \\approx 2{,}97 \\cdot 10^7\\text{ m/s}$; $y_1 = 0{,}300\\text{ cm}$; $Y = 2{,}40\\text{ cm}$.",
          "$v_0 \\approx 2{,}10 \\cdot 10^7\\text{ m/s}$; $y_1 = 0{,}300\\text{ cm}$; $Y = 1{,}50\\text{ cm}$."
        ],
        "answer": 1,
        "explanation": "• $v_0 = \\sqrt{\\dfrac{2 e U_0}{m_e}} = \\sqrt{\\dfrac{2\\cdot 1{,}60\\cdot 10^{-19}\\cdot 2500}{9{,}10\\cdot 10^{-31}}} \\approx 2{,}97 \\cdot 10^7\\text{ m/s}$.\n• $y_1 = \\dfrac{U L^2}{4 d U_0} = \\dfrac{125 \\cdot (0{,}060)^2}{4 \\cdot 0{,}0150 \\cdot 2500} = 0{,}00300\\text{ m} = 0{,}300\\text{ cm}$.\n• $\\tan\\alpha = \\dfrac{U L}{2 d U_0} = \\dfrac{125 \\cdot 0{,}060}{2 \\cdot 0{,}0150 \\cdot 2500} = 0{,}100 \\implies Y = y_1 + D\\tan\\alpha = 0{,}300 + 24{,}0 \\cdot 0{,}100 = 2{,}70\\text{ cm}$."
      }
    ]
  }
});
