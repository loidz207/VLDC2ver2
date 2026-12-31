window.VLDC2_CHAPTERS = window.VLDC2_CHAPTERS || [];
window.VLDC2_CHAPTERS.push({
  "id": "ch3",
  "order": 3,
  "chapterLabel": "Chương 3",
  "title": "Điện môi trong điện trường",
  "subtitle": "Chương 3 Đề cương PH1120 | Tham khảo: Halliday (11th Ed., Ch. 25), Giancoli (Ch. 17), Griffiths (4th Ed., Ch. 4) & Irodov",
  "sourceFile": "PH1120_CK_CD_DienMoi_HS.pdf",
  "constants": "Cho biết: $\\pi = 3{,}14$; $g = 9{,}81\\text{ m/s}^2$; $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$; $\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ H/m}$; $e = 1{,}60 \\cdot 10^{-19}\\text{ C}$; $k = \\frac{1}{4\\pi\\varepsilon_0} \\approx 9 \\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$.",
  "overview": "Chuyên đề **Điện môi trong điện trường** (Chương 3 học phần PH1120) mở rộng lý thuyết trường tĩnh điện từ chân không sang môi trường vật chất cách điện. Trọng tâm ôn tập bao gồm: cơ chế phân cực và vectơ phân cực $\\vec{P}$, điện tích liên kết mặt/khối, vectơ điện cảm $\\vec{D}$ cùng Định lý Ostrogradsky–Gauss cho điện môi, điều kiện biên – khúc xạ đường sức, tụ điện nhiều lớp, năng lượng – lực tĩnh điện tác dụng lên điện môi và các loại điện môi đặc biệt.",
  "part1": {
    "title": "PHẦN I. HỆ THỐNG KIẾN THỨC TRỌNG TÂM & LÝ THUYẾT CHUẨN THI CK (Chương 3 – Điện môi)",
    "sec1_1": {
      "id": "p1_1",
      "title": "1.1. Sơ đồ hệ thống kiến thức & Bảng công thức cốt lõi",
      "mindmap": {
        "rootTitle": "ĐIỆN MÔI TRONG ĐIỆN TRƯỜNG (CHƯƠNG 3 PH1120)",
        "rootSub": "Điện trường ngoài $\\vec{E}_0 \\longrightarrow$ Phân cực $\\vec{P}$ & Điện tích liên kết $\\sigma', \\rho' \\longrightarrow$ Điện cảm $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$",
        "branches": [
          {
            "title": "1. Phân cực & Điện tích liên kết",
            "bullets": [
              "Cơ chế: điện tử, định hướng, ion",
              "$\\vec{P} = \\chi_e\\varepsilon_0\\vec{E}$; $\\varepsilon = 1 + \\chi_e$",
              "$\\sigma' = P_n = \\vec{P} \\cdot \\vec{n}$; $\\rho' = -\\nabla \\cdot \\vec{P}$"
            ]
          },
          {
            "title": "2. Vectơ $\\vec{D}$ & Điều kiện biên",
            "bullets": [
              "$\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E}$; $\\oint_{(S)} \\vec{D} \\cdot \\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$",
              "Mặt phân cách: $D_{1n} = D_{2n}$; $E_{1t} = E_{2t}$",
              "Khúc xạ: $\\varepsilon_1\\cot\\alpha_1 = \\varepsilon_2\\cot\\alpha_2$"
            ]
          },
          {
            "title": "3. Tụ điện, Lực & Điện môi đặc biệt",
            "bullets": [
              "Tụ nhiều lớp, điều kiện đánh thủng",
              "$w_e = \\frac{1}{2}\\vec{E}\\cdot\\vec{D}$; $F_U = \\frac{1}{2}U^2\\frac{\\mathrm{d}C}{\\mathrm{d}x}$",
              "Sắt điện (điện trễ), áp điện, nhiệt điện"
            ]
          }
        ]
      },
      "formulaGroups": [
        {
          "groupTitle": "Bảng công thức nhóm A: Vectơ phân cực $\\vec{P}$, Điện tích liên kết & Định lý Gauss cho $\\vec{D}$ (1–5)",
          "rows": [
            {
              "num": "1",
              "name": "Vectơ phân cực điện môi",
              "formula": "$\\vec{P} = \\dfrac{1}{\\Delta V}\\sum \\vec{p}_i = \\chi_e\\varepsilon_0\\vec{E}$",
              "note": "Hệ đẳng hướng, tuyến tính; $\\chi_e > 0$ là độ cảm điện (không thứ nguyên)."
            },
            {
              "num": "2",
              "name": "Hằng số điện môi $\\varepsilon$",
              "formula": "$\\varepsilon = 1 + \\chi_e$; $E = \\dfrac{E_0}{\\varepsilon}$ (tấm phẳng)",
              "note": "$E = E_0/\\varepsilon$ chỉ đúng khi điện môi lấp đầy tụ cô lập hoặc song song với mặt đẳng thế."
            },
            {
              "num": "3",
              "name": "Điện tích liên kết mặt & khối",
              "formula": "$\\sigma' = P_n = \\vec{P} \\cdot \\vec{n}$; $\\rho' = -\\nabla \\cdot \\vec{P}$",
              "note": "$\\vec{n}$ là pháp tuyến hướng **ra ngoài** khối điện môi; khối đồng chất không $q_{\\text{td}}$ có $\\rho' = 0$."
            },
            {
              "num": "4",
              "name": "Vectơ điện cảm $\\vec{D}$",
              "formula": "$\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P} = \\varepsilon\\varepsilon_0\\vec{E}$",
              "note": "Đơn vị $\\text{C/m}^2$; tỷ lệ thuận với phân bố điện tích tự do trong hệ đối xứng cao."
            },
            {
              "num": "5",
              "name": "Định lý Ostrogradsky–Gauss",
              "formula": "$\\displaystyle\\oint_{(S)} \\vec{D} \\cdot \\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$",
              "note": "Vế phải **chỉ lấy điện tích tự do** bên trong $(S)$, không lấy điện tích liên kết $q'$."
            }
          ]
        },
        {
          "groupTitle": "Bảng công thức nhóm B: Điều kiện biên, Tụ nhiều lớp, Năng lượng & Lực tĩnh điện (6–10)",
          "rows": [
            {
              "num": "6",
              "name": "Điều kiện biên ($\\sigma_{\\text{td}} = 0$)",
              "formula": "$D_{1n} = D_{2n}$; $E_{1t} = E_{2t}$",
              "note": "$\\varepsilon_1 E_{1n} = \\varepsilon_2 E_{2n}$; mật độ liên kết tại biên: $\\sigma'_{12} = P_{1n} - P_{2n}$ ($\\vec{n}: 1 \\to 2$)."
            },
            {
              "num": "7",
              "name": "Định luật khúc xạ đường sức",
              "formula": "$\\varepsilon_1\\cot\\alpha_1 = \\varepsilon_2\\cot\\alpha_2 \\iff \\dfrac{\\tan\\alpha_1}{\\tan\\alpha_2} = \\dfrac{\\varepsilon_1}{\\varepsilon_2}$",
              "note": "$\\alpha_1, \\alpha_2$ là góc hợp bởi $\\vec{E}_1, \\vec{E}_2$ với **pháp tuyến** mặt phân cách."
            },
            {
              "num": "8",
              "name": "Tụ điện chứa điện môi",
              "formula": "$C_{\\text{ph}} = \\dfrac{\\varepsilon\\varepsilon_0 S}{d}$; $C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon\\varepsilon_0\\ell}{\\ln(R_2/R_1)}$",
              "note": "Tụ cầu: $C_{\\text{cầu}} = \\dfrac{4\\pi\\varepsilon\\varepsilon_0 R_1 R_2}{R_2 - R_1}$; ghép nối tiếp/song song theo hình học lớp."
            },
            {
              "num": "9",
              "name": "Năng lượng & Mật độ $w_e$",
              "formula": "$W_e = \\dfrac{1}{2}CU^2 = \\dfrac{Q^2}{2C}$; $w_e = \\dfrac{1}{2}\\vec{E}\\cdot\\vec{D} = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2$",
              "note": "Khi so sánh hai miền nối tiếp ($D$ chung), dùng $w_e = \\dfrac{D^2}{2\\varepsilon\\varepsilon_0}$ để tránh sai dấu biến thiên."
            },
            {
              "num": "10",
              "name": "Lực kéo tấm điện môi",
              "formula": "$F_U = \\dfrac{1}{2}U^2\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$; $F_Q = \\dfrac{Q^2}{2C^2}\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$",
              "note": "Luôn hướng theo chiều **tăng điện dung** $C$ (hút tấm có $\\varepsilon > 1$ vào trong khe tụ)."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "ch3_p1_1_q1",
          "num": 1,
          "source": "Công thức 1 – Vectơ phân cực P",
          "level": "M1",
          "passageId": null,
          "question": "Trong chất điện môi đồng chất, đẳng hướng và tuyến tính, biểu thức chuẩn (SI) và đơn vị của vectơ phân cực điện môi $\\vec{P}$ là",
          "figure": null,
          "options": [
            "$\\vec{P} = \\chi_e\\varepsilon_0\\vec{E}$, đơn vị $\\text{C/m}^2$ (với $\\chi_e > 0$ không thứ nguyên).",
            "$\\vec{P} = \\varepsilon\\varepsilon_0\\vec{E}$, đơn vị $\\text{C/m}^3$ (với $\\varepsilon > 1$ không thứ nguyên).",
            "$\\vec{P} = \\dfrac{\\chi_e}{\\varepsilon_0}\\vec{E}$, đơn vị $\\text{V/m}$.",
            "$\\vec{P} = \\varepsilon_0\\vec{E}$, đơn vị $\\text{C}\\cdot\\text{m}$."
          ],
          "answer": 0,
          "explanation": "Theo định nghĩa, vectơ phân cực điện môi bằng tổng mômen lưỡng cực điện trong một đơn vị thể tích: $\\vec{P} = \\frac{1}{\\Delta V}\\sum \\vec{p}_i$ nên có đơn vị là $\\frac{\\text{C}\\cdot\\text{m}}{\\text{m}^3} = \\text{C/m}^2$.\nTrong môi trường tuyến tính, đẳng hướng: $\\vec{P} = \\chi_e\\varepsilon_0\\vec{E}$ với độ cảm điện $\\chi_e > 0$ không thứ nguyên."
        },
        {
          "id": "ch3_p1_1_q2",
          "num": 2,
          "source": "Công thức 2 – Hằng số điện môi",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng không khí được tích điện rồi **ngắt khỏi nguồn**, cường độ điện trường trong khe tụ là $E_0 = 60\\text{ kV/m}$. Khi lấp đầy khe tụ bằng một tấm điện môi đồng chất, cường độ điện trường giảm còn $E = 15\\text{ kV/m}$. Hằng số điện môi $\\varepsilon$ và độ cảm điện $\\chi_e$ của tấm điện môi lần lượt bằng",
          "figure": null,
          "options": [
            "$\\varepsilon = 4{,}0$; $\\chi_e = 5{,}0$.",
            "$\\varepsilon = 4{,}0$; $\\chi_e = 3{,}0$.",
            "$\\varepsilon = 3{,}0$; $\\chi_e = 2{,}0$.",
            "$\\varepsilon = 0{,}25$; $\\chi_e = 0{,}75$."
          ],
          "answer": 1,
          "explanation": "Vì tụ đã **ngắt khỏi nguồn** ($Q = \\text{const}$) và điện môi lấp đầy khe tụ (song song với mặt đẳng thế), ta áp dụng được công thức:\n$$E = \\frac{E_0}{\\varepsilon} \\implies \\varepsilon = \\frac{E_0}{E} = \\frac{60}{15} = 4{,}0$$\nSuy ra độ cảm điện: $\\chi_e = \\varepsilon - 1 = 4{,}0 - 1 = 3{,}0$."
        },
        {
          "id": "ch3_p1_1_q3",
          "num": 3,
          "source": "Công thức 3 – Điện tích liên kết",
          "level": "M2",
          "passageId": null,
          "question": "Xét công thức tính mật độ điện tích liên kết mặt $\\sigma' = \\vec{P}\\cdot\\vec{n}$ và mật độ điện tích liên kết khối $\\rho' = -\\nabla\\cdot\\vec{P}$. Phát biểu nào sau đây là **đúng**?",
          "figure": null,
          "options": [
            "$\\vec{n}$ là vectơ pháp tuyến đơn vị hướng vào trong khối điện môi; khối đồng chất luôn có $\\rho' > 0$.",
            "$\\vec{n}$ là vectơ pháp tuyến đơn vị hướng ra ngoài khối điện môi; khối đồng chất tuyến tính không chứa điện tích tự do có $\\rho' = 0$.",
            "$\\sigma'$ luôn mang dấu dương trên mọi bề mặt điện môi bất kể chiều của $\\vec{P}$.",
            "Mật độ liên kết khối luôn thỏa mãn $\\rho' = +\\nabla\\cdot\\vec{P}$."
          ],
          "answer": 1,
          "explanation": "Theo Công thức 3: $\\sigma' = P_n = \\vec{P}\\cdot\\vec{n}$, trong đó $\\vec{n}$ là pháp tuyến đơn vị hướng **ra ngoài** khối điện môi (do đó mặt mà $\\vec{P}$ đi ra mang $\\sigma' > 0$, mặt mà $\\vec{P}$ đi vào mang $\\sigma' < 0$).\nVới khối điện môi đồng chất tuyến tính không chứa điện tích tự do ($\\rho_{\\text{td}} = 0$): $\\rho' = -\\nabla\\cdot\\vec{P} = -\\frac{\\chi_e}{\\varepsilon}\\nabla\\cdot\\vec{D} = -\\frac{\\chi_e}{\\varepsilon}\\rho_{\\text{td}} = 0$."
        },
        {
          "id": "ch3_p1_1_q4",
          "num": 4,
          "source": "Công thức 4 – Vectơ điện cảm D",
          "level": "M2",
          "passageId": null,
          "question": "Trong một môi trường điện môi đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon = 5{,}0$, cường độ điện trường tại một điểm có độ lớn $E = 2{,}0 \\cdot 10^5\\text{ V/m}$. Độ lớn vectơ điện cảm $D$ và vectơ phân cực $P$ tại điểm đó xấp xỉ bằng",
          "figure": null,
          "options": [
            "$D = 8{,}86\\ \\mu\\text{C/m}^2$; $P = 1{,}77\\ \\mu\\text{C/m}^2$.",
            "$D = 1{,}77\\ \\mu\\text{C/m}^2$; $P = 7{,}09\\ \\mu\\text{C/m}^2$.",
            "$D = 8{,}86\\ \\mu\\text{C/m}^2$; $P = 7{,}09\\ \\mu\\text{C/m}^2$.",
            "$D = 7{,}09\\ \\mu\\text{C/m}^2$; $P = 8{,}86\\ \\mu\\text{C/m}^2$."
          ],
          "answer": 2,
          "explanation": "Áp dụng Công thức 4 với $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$:\n- Độ lớn vectơ điện cảm: $D = \\varepsilon\\varepsilon_0 E = 5{,}0 \\cdot 8{,}86 \\cdot 10^{-12} \\cdot 2{,}0 \\cdot 10^5 = 8{,}86 \\cdot 10^{-6}\\text{ C/m}^2 = 8{,}86\\ \\mu\\text{C/m}^2$.\n- Độ lớn vectơ phân cực: $P = (\\varepsilon - 1)\\varepsilon_0 E = 4{,}0 \\cdot 8{,}86 \\cdot 10^{-12} \\cdot 2{,}0 \\cdot 10^5 = 7{,}088 \\cdot 10^{-6}\\text{ C/m}^2 \\approx 7{,}09\\ \\mu\\text{C/m}^2$.\nKiểm tra: $\\varepsilon_0 E + P = 1{,}772 + 7{,}088 = 8{,}860\\ \\mu\\text{C/m}^2 = D$."
        },
        {
          "id": "ch3_p1_1_q5",
          "num": 5,
          "source": "Công thức 5 – Định lý Gauss cho D",
          "level": "M1",
          "passageId": null,
          "question": "Trong Định lý Ostrogradsky–Gauss cho vectơ điện cảm $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_i$, đại lượng $\\sum q_i$ ở vế phải biểu diễn",
          "figure": null,
          "options": [
            "Tổng đại số của cả điện tích tự do và điện tích liên kết nằm bên trong mặt kín $(S)$.",
            "Chỉ tổng đại số các điện tích liên kết nằm bên trong mặt kín $(S)$.",
            "Tổng đại số các điện tích tự do nằm trên và bên ngoài mặt kín $(S)$.",
            "Chỉ tổng đại số các điện tích tự do nằm bên trong mặt kín $(S)$ (không tính điện tích liên kết $q'$)."
          ],
          "answer": 3,
          "explanation": "Ưu điểm lớn nhất của vectơ điện cảm $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$ là đã hấp thụ hoàn toàn ảnh hưởng của điện tích liên kết ($q' = -\\oint \\vec{P}\\cdot\\mathrm{d}\\vec{S}$). Do đó vế phải của $\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$ **chỉ tính các điện tích tự do** nằm bên trong mặt kín $(S)$."
        },
        {
          "id": "ch3_p1_1_q6",
          "num": 6,
          "source": "Công thức 6 – Điều kiện biên",
          "level": "M2",
          "passageId": null,
          "question": "Tại mặt phân cách giữa hai môi trường điện môi đồng chất $\\varepsilon_1, \\varepsilon_2$ **không có điện tích tự do** ($\\sigma_{\\text{td}} = 0$), với pháp tuyến $\\vec{n}$ hướng từ $(1)$ sang $(2)$, hệ điều kiện biên và mật độ điện tích liên kết tổng hợp $\\sigma'_{12}$ đúng là",
          "figure": null,
          "options": [
            "$D_{1n} = D_{2n}$; $E_{1t} = E_{2t}$; $\\sigma'_{12} = P_{1n} - P_{2n}$.",
            "$E_{1n} = E_{2n}$; $D_{1t} = D_{2t}$; $\\sigma'_{12} = P_{1n} + P_{2n}$.",
            "$D_{1n} = D_{2n}$; $D_{1t} = D_{2t}$; $\\sigma'_{12} = 0$.",
            "$\\varepsilon_2 E_{1n} = \\varepsilon_1 E_{2n}$; $E_{1t} = E_{2t}$; $\\sigma'_{12} = P_{2n} - P_{1n}$."
          ],
          "answer": 0,
          "explanation": "Khi $\\sigma_{\\text{td}} = 0$: thành phần pháp tuyến của $\\vec{D}$ liên tục ($D_{1n} = D_{2n} \\iff \\varepsilon_1 E_{1n} = \\varepsilon_2 E_{2n}$) và thành phần tiếp tuyến của $\\vec{E}$ liên tục ($E_{1t} = E_{2t}$).\nVới $\\vec{n}$ hướng từ $(1) \\to (2)$, pháp tuyến ngoài của miền $(1)$ là $+\\vec{n}$ còn của miền $(2)$ là $-\\vec{n}$, nên mật độ điện tích liên kết tổng hợp tại mặt phân cách là $\\sigma'_{12} = \\vec{P}_1\\cdot\\vec{n} + \\vec{P}_2\\cdot(-\\vec{n}) = P_{1n} - P_{2n}$."
        },
        {
          "id": "ch3_p1_1_q7",
          "num": 7,
          "source": "Công thức 7 – Khúc xạ đường sức",
          "level": "M2",
          "passageId": null,
          "question": "Đường sức điện trường đi qua mặt phân cách không mang điện tích tự do từ môi trường $(1)$ có $\\varepsilon_1 = 4{,}0$ sang môi trường $(2)$ có $\\varepsilon_2 = 12{,}0$. Nếu $\\vec{E}_1$ hợp với pháp tuyến mặt phân cách góc $\\alpha_1 = 30^\\circ$ thì góc $\\alpha_2$ hợp bởi $\\vec{E}_2$ với pháp tuyến bằng",
          "figure": null,
          "options": [
            "$10^\\circ$.",
            "$30^\\circ$.",
            "$45^\\circ$.",
            "$60^\\circ$."
          ],
          "answer": 3,
          "explanation": "Áp dụng định luật khúc xạ đường sức (Công thức 7):\n$$\\frac{\\tan\\alpha_1}{\\tan\\alpha_2} = \\frac{\\varepsilon_1}{\\varepsilon_2} \\implies \\tan\\alpha_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\alpha_1 = \\frac{12{,}0}{4{,}0}\\cdot\\tan 30^\\circ = 3\\cdot\\frac{1}{\\sqrt{3}} = \\sqrt{3}$$\nSuy ra $\\alpha_2 = 60^\\circ$ (đi vào môi trường có $\\varepsilon$ lớn hơn nên đường sức lệch ra xa pháp tuyến)."
        },
        {
          "id": "ch3_p1_1_q8",
          "num": 8,
          "source": "Công thức 8 – Tụ điện chứa điện môi",
          "level": "M1",
          "passageId": null,
          "question": "Cặp công thức nào sau đây viết **đúng** điện dung của tụ điện trụ đồng trục (dài $\\ell$, bán kính $R_1 < R_2$) và tụ điện cầu đồng tâm (bán kính $R_1 < R_2$) lấp đầy điện môi đồng chất $\\varepsilon$?",
          "figure": null,
          "options": [
            "$C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon\\varepsilon_0\\ell}{\\ln(R_2/R_1)}$ và $C_{\\text{cầu}} = \\dfrac{4\\pi\\varepsilon\\varepsilon_0 R_1 R_2}{R_2 - R_1}$.",
            "$C_{\\text{trụ}} = \\dfrac{4\\pi\\varepsilon\\varepsilon_0\\ell}{\\ln(R_2/R_1)}$ và $C_{\\text{cầu}} = \\dfrac{2\\pi\\varepsilon\\varepsilon_0 R_1 R_2}{R_2 - R_1}$.",
            "$C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon\\varepsilon_0\\ell}{R_2 - R_1}$ và $C_{\\text{cầu}} = \\dfrac{4\\pi\\varepsilon\\varepsilon_0 R_1 R_2}{\\ln(R_2/R_1)}$.",
            "$C_{\\text{trụ}} = \\dfrac{\\varepsilon\\varepsilon_0\\ell}{2\\pi\\ln(R_2/R_1)}$ và $C_{\\text{cầu}} = \\dfrac{\\varepsilon\\varepsilon_0(R_2 - R_1)}{4\\pi R_1 R_2}$."
          ],
          "answer": 0,
          "explanation": "Theo Công thức 8, khi lấp đầy điện môi đồng chất có hằng số điện môi $\\varepsilon$, điện dung tụ tăng $\\varepsilon$ lần so với trong chân không:\n- Tụ trụ đồng trục: $C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon\\varepsilon_0\\ell}{\\ln(R_2/R_1)}$.\n- Tụ cầu đồng tâm: $C_{\\text{cầu}} = \\dfrac{4\\pi\\varepsilon\\varepsilon_0 R_1 R_2}{R_2 - R_1}$."
        },
        {
          "id": "ch3_p1_1_q9",
          "num": 9,
          "source": "Công thức 9 – Mật độ năng lượng we",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng chứa hai lớp điện môi đồng chất song song với hai bản (ghép nối tiếp) có $\\varepsilon_1 = 2{,}0$ và $\\varepsilon_2 = 6{,}0$. Tỉ số mật độ năng lượng điện trường $w_{e1}/w_{e2}$ giữa hai lớp bằng",
          "figure": null,
          "options": [
            "$\\dfrac{1}{3}$.",
            "$1$.",
            "$3$.",
            "$9$."
          ],
          "answer": 2,
          "explanation": "Vì hai lớp ghép nối tiếp nên vectơ điện cảm $D$ trong hai lớp bằng nhau ($D_1 = D_2 = D$). Dùng công thức $w_e = \\dfrac{D^2}{2\\varepsilon\\varepsilon_0}$ (lưu ý Công thức 9):\n$$\\frac{w_{e1}}{w_{e2}} = \\frac{\\varepsilon_2}{\\varepsilon_1} = \\frac{6{,}0}{2{,}0} = 3$$\nLớp có hằng số điện môi nhỏ hơn chịu cường độ điện trường lớn hơn nên có mật độ năng lượng lớn hơn."
        },
        {
          "id": "ch3_p1_1_q10",
          "num": 10,
          "source": "Công thức 10 – Lực kéo tấm điện môi",
          "level": "M2",
          "passageId": null,
          "question": "Biểu thức độ lớn lực tĩnh điện tác dụng lên một tấm điện môi ($\\varepsilon > 1$) khi dịch chuyển dọc theo trục $Ox$ vào khe tụ điện trong hai trường hợp giữ hiệu điện thế không đổi ($F_U$) và giữ điện tích không đổi ($F_Q$) là",
          "figure": null,
          "options": [
            "$F_U = -\\dfrac{1}{2}U^2\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$ (đẩy ra) và $F_Q = +\\dfrac{Q^2}{2C^2}\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$ (hút vào).",
            "$F_U = U^2\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$ và $F_Q = \\dfrac{Q^2}{C^2}\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$; cả hai đều đẩy tấm ra ngoài.",
            "$F_U = \\dfrac{1}{2}U^2\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$ và $F_Q = \\dfrac{Q^2}{2C}\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$; lực chỉ xuất hiện khi tụ nối nguồn.",
            "$F_U = \\dfrac{1}{2}U^2\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$ và $F_Q = \\dfrac{Q^2}{2C^2}\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$; cả hai đều có chiều **hút** tấm điện môi vào trong khe tụ (chiều tăng $C$)."
          ],
          "answer": 3,
          "explanation": "Theo Công thức 10: $F_U = +\\frac{1}{2}U^2\\frac{\\mathrm{d}C}{\\mathrm{d}x}$ và $F_Q = +\\frac{Q^2}{2C^2}\\frac{\\mathrm{d}C}{\\mathrm{d}x}$.\nChú ý tại cùng một trạng thái tức thời $(Q = CU)$, hai biểu thức có giá trị trùng nhau và luôn cùng dấu với $\\frac{\\mathrm{d}C}{\\mathrm{d}x}$, tức là luôn hướng theo chiều làm **tăng điện dung** $C$ (hút tấm điện môi $\\varepsilon > 1$ vào trong khe tụ)."
        }
      ]
    },
    "sec1_2": {
      "id": "p1_2",
      "title": "1.2. Trọng tâm Lý thuyết Tự luận chuẩn Ngân hàng Câu hỏi PH1120 (ĐHBK Hà Nội)",
      "intro": "Trong đề thi Cuối kỳ PH1120, câu hỏi lý thuyết Chương 3 (**ý a) 1,0 điểm** trong phần Tự luận) thường xoay quanh ba trụ cột: cơ chế phân cực và điện tích liên kết, định lý Ostrogradsky–Gauss cho $\\vec{D}$ cùng khúc xạ đường sức, và năng lượng – điện môi đặc biệt. Sinh viên cần nắm chắc các phép thiết lập dưới đây.",
      "topics": [
        {
          "label": "Chủ điểm A",
          "title": "Cơ chế phân cực điện môi, vectơ $\\vec{P}$ và điện tích liên kết $\\sigma', \\rho'$",
          "figure": null,
          "points": [
            {
              "heading": "1. Ba cơ chế phân cực điện môi cơ bản",
              "content": "Khi đặt điện môi vào điện trường ngoài $\\vec{E}$, trọng tâm các điện tích dương và âm trong mỗi phần tử bị lệch nhau, làm xuất hiện mômen lưỡng cực điện $\\vec{p}_i$ hướng theo $\\vec{E}$. Ba cơ chế chính gồm: **phân cực điện tử**, **phân cực định hướng** và **phân cực ion** (xem Bảng tổng hợp ngay bên dưới)."
            },
            {
              "heading": "2. Vectơ phân cực điện môi $\\vec{P}$",
              "content": "Đặc trưng vĩ mô cho mức độ phân cực tại mỗi điểm bằng tổng mômen lưỡng cực trong một đơn vị thể tích vô cùng nhỏ:\n$$\\vec{P} = \\frac{1}{\\Delta V}\\sum_{i \\in \\Delta V} \\vec{p}_i \\quad (\\text{đơn vị C/m}^2)$$\nVới điện môi tuyến tính, đẳng hướng: $\\vec{P} = \\chi_e\\varepsilon_0\\vec{E}$."
            },
            {
              "heading": "3. Chứng minh liên hệ $\\sigma' = P_n$ và $\\rho' = -\\nabla\\cdot\\vec{P}$",
              "content": "Xét một diện tích vi phân $\\mathrm{d}S$ trên bề mặt điện môi có pháp tuyến đơn vị $\\vec{n}$ hướng ra ngoài. Khi bị phân cực theo hướng $\\vec{P}$, mỗi lưỡng cực gồm $\\pm q$ dịch chuyển khoảng $\\vec{\\ell}$ sao cho $\\vec{p} = q\\vec{\\ell}$. Số phân tử đi qua mặt $\\mathrm{d}S$ nằm trong hình trụ xiên đáy $\\mathrm{d}S$, chiều cao $\\ell\\cos\\theta = \\vec{\\ell}\\cdot\\vec{n}$ có thể tích $\\mathrm{d}V = (\\vec{\\ell}\\cdot\\vec{n})\\,\\mathrm{d}S$. Tổng điện tích liên kết thoát ra mặt ngoài là $\\mathrm{d}q' = n_0 q(\\vec{\\ell}\\cdot\\vec{n})\\,\\mathrm{d}S = (\\vec{P}\\cdot\\vec{n})\\,\\mathrm{d}S$, suy ra mật độ điện tích liên kết mặt $\\sigma' = \\dfrac{\\mathrm{d}q'}{\\mathrm{d}S} = \\vec{P}\\cdot\\vec{n} = P_n$.\nĐối với thể tích $V$ bao bởi mặt kín $(S)$ nằm bên trong điện môi, điện tích liên kết còn lại trong $V$ bằng âm của lượng điện tích đã thoát ra qua $(S)$:\n$$q'_{\\text{trong }V} = \\iiint_V \\rho'\\,\\mathrm{d}V = -\\oint_{(S)} \\vec{P}\\cdot\\mathrm{d}\\vec{S} = -\\iiint_V (\\nabla\\cdot\\vec{P})\\,\\mathrm{d}V \\implies \\rho' = -\\nabla\\cdot\\vec{P} = -\\mathrm{div}\\,\\vec{P}.$$"
            }
          ]
        },
        {
          "label": "Chủ điểm B",
          "title": "Vectơ điện cảm $\\vec{D}$, Định lý Gauss cho $\\vec{D}$ & Khúc xạ đường sức",
          "figure": "assets/figs/ch3_custom_01.png",
          "points": [
            {
              "heading": "1. Thiết lập vectơ điện cảm $\\vec{D}$",
              "content": "Theo định lý Ostrogradsky–Gauss tổng quát cho điện trường $\\vec{E}$ tổng hợp (gồm cả điện tích tự do và điện tích liên kết):\n$$\\oint_{(S)} \\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}} + \\sum q' = \\sum q_{\\text{tự do}} - \\oint_{(S)} \\vec{P}\\cdot\\mathrm{d}\\vec{S} \\implies \\oint_{(S)} \\left(\\varepsilon_0\\vec{E} + \\vec{P}\\right)\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}.$$\nĐặt vectơ điện cảm $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$. Với điện môi đồng chất đẳng hướng, $\\vec{P} = \\chi_e\\varepsilon_0\\vec{E}$, ta được $\\vec{D} = (1 + \\chi_e)\\varepsilon_0\\vec{E} = \\varepsilon\\varepsilon_0\\vec{E}$ và Định lý Ostrogradsky–Gauss cho điện môi:\n$$\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}.$$"
            },
            {
              "heading": "2. Điều kiện biên & Định luật khúc xạ đường sức ($\\sigma_{\\text{td}} = 0$)",
              "content": "Xét mặt phân cách giữa hai điện môi $\\varepsilon_1$ và $\\varepsilon_2$:\n- Áp dụng Định lý Gauss cho hộp trụ dẹt đáy $\\Delta S$ chắn ngang mặt phân cách (bề dày $h \\to 0$): $(D_{2n} - D_{1n})\\Delta S = 0 \\implies D_{1n} = D_{2n}$ (hay $\\varepsilon_1 E_{1n} = \\varepsilon_2 E_{2n}$).\n- Áp dụng tính chất trường thế $\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$ cho khung chữ nhật dẹt chiều dài $\\Delta\\ell$ ôm sát mặt phân cách: $(E_{1t} - E_{2t})\\Delta\\ell = 0 \\implies E_{1t} = E_{2t}$ (hay $\\dfrac{D_{1t}}{\\varepsilon_1} = \\dfrac{D_{2t}}{\\varepsilon_2}$).\n- Gọi $\\alpha_1, \\alpha_2$ là góc hợp bởi đường sức $\\vec{E}_1, \\vec{E}_2$ với **pháp tuyến** mặt phân cách ($E_{it} = E_i\\sin\\alpha_i$, $E_{in} = E_i\\cos\\alpha_i$). Chia $E_{1t} = E_{2t}$ cho $\\varepsilon_1 E_{1n} = \\varepsilon_2 E_{2n}$ ta rút ra **định luật khúc xạ đường sức**:\n$$\\frac{\\tan\\alpha_1}{\\varepsilon_1} = \\frac{\\tan\\alpha_2}{\\varepsilon_2} \\iff \\varepsilon_1\\cot\\alpha_1 = \\varepsilon_2\\cot\\alpha_2 \\iff \\frac{\\tan\\alpha_1}{\\tan\\alpha_2} = \\frac{\\varepsilon_1}{\\varepsilon_2}.$$\nKhi đi từ môi trường có $\\varepsilon$ nhỏ sang môi trường có $\\varepsilon$ lớn ($\\varepsilon_2 > \\varepsilon_1$), ta có $\\alpha_2 > \\alpha_1$: đường sức bị bẻ **lệch ra xa pháp tuyến** (áp sát mặt phân cách hơn)."
            }
          ]
        },
        {
          "label": "Chủ điểm C",
          "title": "Năng lượng, Lực tĩnh điện trên điện môi & Các loại điện môi đặc biệt",
          "figure": "assets/figs/ch3_custom_02.png",
          "points": [
            {
              "heading": "1. Năng lượng và mật độ năng lượng trường tĩnh điện",
              "content": "Tích điện cho tụ điện từ $0$ đến $Q$ tốn công $\\mathrm{d}A = u\\,\\mathrm{d}q = \\frac{q}{C}\\,\\mathrm{d}q \\implies W_e = \\frac{Q^2}{2C} = \\frac{1}{2}CU^2 = \\frac{1}{2}QU$. Xét tụ phẳng chứa điện môi $\\varepsilon$ ($C = \\frac{\\varepsilon\\varepsilon_0 S}{d}$, $U = Ed$, thể tích $V = Sd$):\n$$W_e = \\frac{1}{2}\\left(\\frac{\\varepsilon\\varepsilon_0 S}{d}\\right)(Ed)^2 = \\frac{1}{2}\\varepsilon\\varepsilon_0 E^2(Sd) \\implies w_e = \\frac{W_e}{V} = \\frac{1}{2}\\varepsilon\\varepsilon_0 E^2 = \\frac{1}{2}\\vec{E}\\cdot\\vec{D} = \\frac{D^2}{2\\varepsilon\\varepsilon_0}.$$"
            },
            {
              "heading": "2. Lực tĩnh điện kéo tấm điện môi vào tụ",
              "content": "Khi tấm điện môi dịch chuyển $\\mathrm{d}x$:\n- **Tụ cô lập ($Q = \\text{const}$):** Không trao đổi năng lượng với nguồn nên $F_Q\\,\\mathrm{d}x = -\\mathrm{d}W_e \\implies F_Q = -\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\left(\\dfrac{Q^2}{2C}\\right) = +\\dfrac{Q^2}{2C^2}\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$.\n- **Tụ nối nguồn ($U = \\text{const}$):** Công của nguồn $\\delta A_{\\text{ng}} = U\\,\\mathrm{d}Q = U^2\\,\\mathrm{d}C$ chia đôi cho tăng năng lượng tụ ($\\mathrm{d}W_e = \\frac{1}{2}U^2\\,\\mathrm{d}C$) và công lực tĩnh điện ($\\delta A_F = F_U\\,\\mathrm{d}x = \\frac{1}{2}U^2\\,\\mathrm{d}C$) $\\implies F_U = +\\dfrac{1}{2}U^2\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$. Trong cả hai trường hợp, tụ luôn **hút điện môi** ($\\varepsilon > 1$) về phía làm tăng $C$."
            },
            {
              "heading": "3. Ba loại điện môi đặc biệt",
              "content": "- **Chất sắt điện (Ferroelectrics, vd: $\\text{BaTiO}_3$, muối Seignette):** Có các miền phân cực tự phát (đômen) ngay cả khi $E = 0$, hằng số điện môi $\\varepsilon$ rất lớn ($10^3\\text{–}10^4$) phụ thuộc phi tuyến vào $E$, có **chu trình điện trễ** $P(E)$ (độ phân cực dư $P_r$, điện trường khử cực $E_c$) và mất tính sắt điện trên **nhiệt độ Curie** $T_C$.\n- **Chất áp điện (Piezoelectrics, vd: thạch anh $\\text{SiO}_2$, gốm PZT):** Tinh thể không có tâm đối xứng; *hiệu ứng thuận*: biến dạng cơ học sinh ra điện tích bề mặt phân cực; *hiệu ứng nghịch*: đặt vào điện trường ngoài gây ra biến dạng cơ học tỉ lệ bậc nhất với $E$ (dùng trong đầu dò siêu âm, thạch anh đồng hồ, đánh lửa).\n- **Chất nhiệt điện (Pyroelectrics):** Tinh thể phân cực tự phát biến thiên theo sự thay đổi nhiệt độ ($\\Delta P = p\\,\\Delta T$), dùng trong cảm biến hồng ngoại và báo cháy."
            }
          ]
        }
      ],
      "summaryTable": {
        "caption": "Bảng tổng hợp 3 cơ chế phân cực điện môi cơ bản (Chủ điểm A)",
        "headers": [
          "Cơ chế phân cực",
          "Đối tượng vật chất",
          "Bản chất vi mô",
          "Ảnh hưởng của nhiệt độ $T$"
        ],
        "rows": [
          [
            "**Phân cực điện tử**",
            "Mọi điện môi (đặc biệt phân tử không phân cực: $\\text{N}_2, \\text{CH}_4$, khí hiếm).",
            "Đám mây electron bị dịch chuyển lệch khỏi hạt nhân nguyên tử.",
            "Hầu như **không phụ thuộc nhiệt độ $T$** (tồn tại rất nhanh)."
          ],
          [
            "**Phân cực định hướng**",
            "Điện môi có phân tử phân cực sẵn (lưỡng cực vĩnh cửu: $\\text{H}_2\\text{O}, \\text{HCl}$).",
            "Các lưỡng cực có sẵn xoay định hướng theo chiều $\\vec{E}$ chống lại chuyển động nhiệt.",
            "Phụ thuộc mạnh: giảm khi $T$ tăng ($\\chi_e \\propto 1/T$, quy luật Langevin–Debye)."
          ],
          [
            "**Phân cực ion**",
            "Tinh thể ion (như $\\text{NaCl}, \\text{KCl}$, gốm điện môi).",
            "Mạng ion dương và mạng ion âm dịch chuyển tương đối ngược chiều nhau.",
            "Ít phụ thuộc $T$ (tăng nhẹ do dãn nở mạng tinh thể)."
          ]
        ]
      },
      "questions": [
        {
          "id": "ch3_p1_2_q1",
          "num": 1,
          "source": "Chủ điểm A – Bảng cơ chế phân cực",
          "level": "M1",
          "passageId": null,
          "question": "Đối với các chất điện môi có phân tử phân cực sẵn (lưỡng cực vĩnh cửu như $\\text{H}_2\\text{O}$, $\\text{HCl}$), cơ chế phân cực chủ đạo và quy luật phụ thuộc vào nhiệt độ tuyệt đối $T$ là",
          "figure": null,
          "options": [
            "Phân cực điện tử; độ cảm điện $\\chi_e$ tăng tuyến tính theo $T$.",
            "Phân cực định hướng; độ cảm điện giảm khi $T$ tăng ($\\chi_e \\propto 1/T$, quy luật Langevin–Debye).",
            "Phân cực định hướng; hầu như không phụ thuộc nhiệt độ $T$.",
            "Phân cực ion; độ cảm điện giảm về $0$ ngay tại $0^\\circ\\text{C}$."
          ],
          "answer": 1,
          "explanation": "Trong chất điện môi phân cực sẵn ($\\text{H}_2\\text{O}, \\text{HCl}$), các lưỡng cực vĩnh cửu xoay định hướng theo chiều $\\vec{E}$ nhưng bị cản trở bởi chuyển động hỗn loạn nhiệt. Do đó khi $T$ tăng, độ phân cực giảm mạnh theo quy luật Langevin–Debye ($\\chi_e \\propto 1/T$)."
        },
        {
          "id": "ch3_p1_2_q2",
          "num": 2,
          "source": "Chủ điểm A – Phân cực ion",
          "level": "M1",
          "passageId": null,
          "question": "Bản chất vi mô của cơ chế **phân cực ion** trong các tinh thể ion (như $\\text{NaCl}, \\text{KCl}$, gốm điện môi) là gì?",
          "figure": null,
          "options": [
            "Các lưỡng cực phân tử có sẵn xoay tự do theo chiều điện trường ngoài.",
            "Các miền đômen phân cực tự phát mở rộng thể tích theo chiều $\\vec{E}$.",
            "Mạng ion dương và mạng ion âm dịch chuyển tương đối ngược chiều nhau dưới tác dụng của $\\vec{E}$; ít phụ thuộc nhiệt độ $T$.",
            "Các electron tự do chạy ra bề mặt vật liệu để triệt tiêu điện trường bên trong."
          ],
          "answer": 2,
          "explanation": "Trong tinh thể ion ($\\text{NaCl}, \\text{KCl}$, gốm điện môi), điện trường ngoài kéo mạng ion dương theo chiều $\\vec{E}$ và mạng ion âm ngược chiều $\\vec{E}$. Cơ chế này ít phụ thuộc nhiệt độ $T$ (chỉ tăng nhẹ do dãn nở mạng tinh thể)."
        },
        {
          "id": "ch3_p1_2_q3",
          "num": 3,
          "source": "Chủ điểm A – Chứng minh sigma' và rho'",
          "level": "M2",
          "passageId": null,
          "question": "Khi chứng minh mật độ điện tích liên kết khối $\\rho' = -\\nabla\\cdot\\vec{P}$ bằng cách xét một mặt kín $(S)$ bao quanh thể tích $V$ bên trong khối điện môi, bước lập luận then chốt nào sau đây là **đúng**?",
          "figure": null,
          "options": [
            "Tổng điện tích liên kết còn lại trong $V$ bằng dương thông lượng của $\\vec{P}$ qua $(S)$: $\\iiint_V \\rho'\\,\\mathrm{d}V = +\\oint_{(S)} \\vec{P}\\cdot\\mathrm{d}\\vec{S}$.",
            "Điện tích liên kết sinh ra từ hư không tỉ lệ với thông lượng của $\\vec{D}$ qua mặt kín $(S)$.",
            "Chỉ áp dụng được cho khối điện môi đồng chất có $\\vec{P} = \\text{const}$.",
            "Tổng điện tích liên kết còn lại trong $V$ bằng âm lượng điện tích liên kết đã thoát ra ngoài qua mặt kín $(S)$: $\\iiint_V \\rho'\\,\\mathrm{d}V = -\\oint_{(S)} \\vec{P}\\cdot\\mathrm{d}\\vec{S}$."
          ],
          "answer": 3,
          "explanation": "Vì khối điện môi ban đầu trung hòa điện, nên khi một lượng điện tích liên kết $q'_{\\text{thoát}} = \\oint_{(S)} \\vec{P}\\cdot\\mathrm{d}\\vec{S}$ dịch chuyển ra ngoài mặt kín $(S)$, phần điện tích liên kết còn lại bên trong thể tích $V$ phải đúng bằng $-q'_{\\text{thoát}}$:\n$$\\iiint_V \\rho'\\,\\mathrm{d}V = -\\oint_{(S)} \\vec{P}\\cdot\\mathrm{d}\\vec{S} = -\\iiint_V (\\nabla\\cdot\\vec{P})\\,\\mathrm{d}V \\implies \\rho' = -\\nabla\\cdot\\vec{P}.$$"
        },
        {
          "id": "ch3_p1_2_q4",
          "num": 4,
          "source": "Chủ điểm B – Thiết lập vectơ D",
          "level": "M2",
          "passageId": null,
          "question": "Trong phép thiết lập vectơ điện cảm $\\vec{D}$ từ Định lý Ostrogradsky–Gauss tổng quát cho điện trường tổng hợp $\\vec{E}$, phép biến đổi nào sau đây là **đúng**?",
          "figure": null,
          "options": [
            "$\\oint_{(S)}\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}} + \\oint_{(S)}\\vec{P}\\cdot\\mathrm{d}\\vec{S} \\implies \\vec{D} = \\varepsilon_0\\vec{E} - \\vec{P}$.",
            "$\\oint_{(S)}\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}} - \\oint_{(S)}\\vec{P}\\cdot\\mathrm{d}\\vec{S} \\implies \\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$.",
            "$\\oint_{(S)}\\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}} - \\oint_{(S)}\\vec{P}\\cdot\\mathrm{d}\\vec{S} \\implies \\vec{D} = \\vec{E} + \\vec{P}$.",
            "$\\oint_{(S)}\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\sum q' = -\\oint_{(S)}\\vec{P}\\cdot\\mathrm{d}\\vec{S} \\implies \\vec{D} = \\vec{0}$."
          ],
          "answer": 1,
          "explanation": "Theo Chủ điểm B: $\\oint_{(S)}\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}} + \\sum q'$. Thay $\\sum q' = -\\oint_{(S)}\\vec{P}\\cdot\\mathrm{d}\\vec{S}$ và chuyển sang vế trái ta thu được:\n$$\\oint_{(S)}\\left(\\varepsilon_0\\vec{E} + \\vec{P}\\right)\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}} \\implies \\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}.$$"
        },
        {
          "id": "ch3_p1_2_q5",
          "num": 5,
          "source": "Chủ điểm B – Điều kiện biên & Khúc xạ",
          "level": "M2",
          "passageId": null,
          "question": "Hai điều kiện biên $D_{1n} = D_{2n}$ và $E_{1t} = E_{2t}$ tại mặt phân cách không có điện tích tự do giữa hai điện môi lần lượt được rút ra từ hai định luật cơ bản nào?",
          "figure": "assets/figs/ch3_custom_01.png",
          "options": [
            "$D_{1n} = D_{2n}$ từ tính chất trường thế $\\oint \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$; $E_{1t} = E_{2t}$ từ Định lý Gauss cho $\\vec{D}$.",
            "Cả hai điều kiện đều được rút ra từ Định lý Gauss cho hộp trụ dẹt.",
            "$D_{1n} = D_{2n}$ từ Định lý Gauss cho hộp trụ dẹt chắn ngang mặt phân cách ($h \\to 0$); $E_{1t} = E_{2t}$ từ tính chất trường thế $\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$ cho khung chữ nhật dẹt ôm sát mặt phân cách.",
            "$D_{1n} = D_{2n}$ từ bảo toàn năng lượng; $E_{1t} = E_{2t}$ từ bảo toàn điện tích liên kết."
          ],
          "answer": 2,
          "explanation": "Theo Chủ điểm B:\n- Áp dụng $\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = 0$ cho hộp trụ dẹt chiều cao $h \\to 0$ chắn ngang mặt phân cách cho $(D_{2n} - D_{1n})\\Delta S = 0 \\implies D_{1n} = D_{2n}$.\n- Áp dụng tính chất trường thế $\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0$ cho khung chữ nhật dẹt ôm sát hai phía mặt phân cách cho $(E_{1t} - E_{2t})\\Delta\\ell = 0 \\implies E_{1t} = E_{2t}$."
        },
        {
          "id": "ch3_p1_2_q6",
          "num": 6,
          "source": "Chủ điểm C – Phân bố năng lượng khi nối nguồn",
          "level": "M2",
          "passageId": null,
          "question": "Khi một tấm điện môi ($\\varepsilon > 1$) bị hút chậm vào khe tụ điện phẳng đang **nối thường trực với nguồn $U = \\text{const}$**, làm điện dung tăng thêm $\\mathrm{d}C > 0$, mối quan hệ giữa công của nguồn $\\delta A_{\\text{ng}}$, độ tăng năng lượng tụ $\\mathrm{d}W_e$ và công của lực tĩnh điện $\\delta A_F$ là",
          "figure": null,
          "options": [
            "$\\delta A_{\\text{ng}} = U^2\\,\\mathrm{d}C$, chia đều một nửa làm tăng năng lượng tụ ($\\mathrm{d}W_e = \\frac{1}{2}U^2\\,\\mathrm{d}C$) và một nửa thành công lực tĩnh điện ($\\delta A_F = \\frac{1}{2}U^2\\,\\mathrm{d}C$).",
            "$\\delta A_{\\text{ng}} = \\frac{1}{2}U^2\\,\\mathrm{d}C$, chuyển hóa hoàn toàn thành năng lượng tụ nên $\\delta A_F = 0$.",
            "$\\delta A_{\\text{ng}} = 0$ vì hiệu điện thế không đổi, nên $\\delta A_F = -\\mathrm{d}W_e < 0$.",
            "$\\delta A_{\\text{ng}} = U^2\\,\\mathrm{d}C$ và toàn bộ chuyển thành nhiệt Joule."
          ],
          "answer": 0,
          "explanation": "Khi $U = \\text{const}$, điện tích trên tụ tăng $\\mathrm{d}Q = U\\,\\mathrm{d}C$, nên nguồn thực hiện công dương $\\delta A_{\\text{ng}} = U\\,\\mathrm{d}Q = U^2\\,\\mathrm{d}C$.\nTrong khi đó năng lượng tụ tăng $\\mathrm{d}W_e = \\frac{1}{2}U^2\\,\\mathrm{d}C$. Theo bảo toàn năng lượng: $\\delta A_{\\text{ng}} = \\mathrm{d}W_e + \\delta A_F \\implies \\delta A_F = F_U\\,\\mathrm{d}x = \\frac{1}{2}U^2\\,\\mathrm{d}C > 0$."
        },
        {
          "id": "ch3_p1_2_q7",
          "num": 7,
          "source": "Chủ điểm C – Chu trình điện trễ P(E)",
          "level": "M2",
          "passageId": null,
          "question": "Quan sát chu trình điện trễ $P(E)$ của chất sắt điện như hình bên. Các đại lượng $P_r$ và $E_c$ lần lượt biểu thị",
          "figure": "assets/figs/ch3_custom_02.png",
          "options": [
            "$P_r$ là độ phân cực bão hòa; $E_c$ là điện trường đánh thủng của mẫu.",
            "$P_r$ là độ phân cực dư (còn giữ lại khi $E = 0$); $E_c$ là điện trường khử cực (cần đặt ngược chiều để đưa $P$ về $0$).",
            "$P_r$ là mật độ điện tích tự do; $E_c$ là điện trường tại nhiệt độ Curie $T_C$.",
            "$P_r$ là điện trường khử cực; $E_c$ là độ phân cực dư."
          ],
          "answer": 1,
          "explanation": "Trên chu trình điện trễ $P(E)$ của chất sắt điện (như $\\text{BaTiO}_3$, muối Seignette):\n- $P_s$: độ phân cực bão hòa khi mọi đômen đã định hướng hoàn toàn.\n- $P_r$: độ phân cực dư (giá trị của $P$ còn giữ lại khi giảm điện trường ngoài về $E = 0$).\n- $E_c$: điện trường khử cực (điện trường ngược chiều cần áp vào để triệt tiêu độ phân cực dư, đưa $P$ về $0$)."
        },
        {
          "id": "ch3_p1_2_q8",
          "num": 8,
          "source": "Chủ điểm C – Áp điện & Nhiệt điện",
          "level": "M1",
          "passageId": null,
          "question": "Phát biểu nào sau đây phân biệt **đúng** giữa chất áp điện (Piezoelectrics) và chất nhiệt điện (Pyroelectrics)?",
          "figure": null,
          "options": [
            "Chất áp điện sinh ra điện tích khi thay đổi nhiệt độ ($\\Delta P = p\\,\\Delta T$); chất nhiệt điện chỉ sinh điện khi chịu áp suất cơ học.",
            "Cả chất áp điện và chất nhiệt điện đều là vật liệu vô định hình có tâm đối xứng.",
            "Chất áp điện mất tác dụng dưới nhiệt độ phòng, còn chất nhiệt điện chỉ hoạt động trong từ trường mạnh.",
            "Chất áp điện là tinh thể không có tâm đối xứng có thể biến đổi qua lại giữa biến dạng cơ học và phân cực điện (đầu dò siêu âm, thạch anh đồng hồ); chất nhiệt điện có phân cực tự phát thay đổi theo nhiệt độ $\\Delta P = p\\,\\Delta T$ (cảm biến hồng ngoại, báo cháy)."
          ],
          "answer": 3,
          "explanation": "Theo Chủ điểm C:\n- **Chất áp điện** (thạch anh $\\text{SiO}_2$, gốm PZT): tinh thể không có tâm đối xứng; hiệu ứng thuận (nén/kéo $\\to$ điện tích mặt) và hiệu ứng nghịch (điện trường $\\to$ biến dạng cơ học tỉ lệ bậc nhất với $E$).\n- **Chất nhiệt điện**: tinh thể phân cực tự phát biến thiên theo sự thay đổi nhiệt độ ($\\Delta P = p\\,\\Delta T$), ứng dụng trong cảm biến hồng ngoại và báo cháy."
        }
      ]
    },
    "sec1_3": {
      "id": "p1_3",
      "title": "1.3. Cảnh báo 6 bẫy tư duy kinh điển từ đề thi & giáo trình quốc tế",
      "traps": [
        {
          "num": 1,
          "title": "Bẫy định lý Gauss cho $\\vec{D}$ vs cho $\\vec{E}$",
          "source": "Đề cương PH1120, Halliday Ch. 25 & Giancoli Ch. 17",
          "detail": "Vế phải của $\\displaystyle\\oint \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$ chỉ tính **điện tích tự do**, tuyệt đối không cộng thêm điện tích liên kết $q'$; ngược lại, $\\displaystyle\\oint \\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S}$ lại phụ thuộc vào **tổng cả điện tích tự do lẫn điện tích liên kết**. Không được viết $D = \\varepsilon\\varepsilon_0 E$ để áp dụng khi điện môi không đồng chất nếu chưa kiểm tra đối xứng!"
        },
        {
          "num": 2,
          "title": "Bẫy nhầm góc $\\alpha$ trong khúc xạ đường sức",
          "source": "Đề cương PH1120 & Irodov 3.78",
          "detail": "Trong công thức $\\varepsilon_1\\cot\\alpha_1 = \\varepsilon_2\\cot\\alpha_2 \\iff \\dfrac{\\tan\\alpha_1}{\\tan\\alpha_2} = \\dfrac{\\varepsilon_1}{\\varepsilon_2}$, góc $\\alpha$ là góc hợp với **pháp tuyến** của mặt phân cách. Nếu đề bài cho góc $\\beta = 90^\\circ - \\alpha$ hợp với *mặt phân cách* thì phải đổi sang $\\alpha$ (hoặc dùng $\\varepsilon_1\\tan\\beta_1 = \\varepsilon_2\\tan\\beta_2$). Đường sức luôn lệch **ra xa pháp tuyến** khi đi vào môi trường có $\\varepsilon$ lớn hơn."
        },
        {
          "num": 3,
          "title": "Bẫy ghép tụ nhiều lớp (nối tiếp vs song song)",
          "source": "Đề cương PH1120 & Halliday Ch. 25",
          "detail": "Mặt phân cách hai lớp điện môi **song song** với hai bản tụ $\\Rightarrow$ ghép **nối tiếp** ($D$ bằng nhau, $\\varepsilon_1 E_1 = \\varepsilon_2 E_2$, cộng hiệu điện thế); mặt phân cách **vuông góc** với hai bản tụ $\\Rightarrow$ ghép **song song** ($E$ bằng nhau $= U/d$, cộng điện tích)."
        },
        {
          "num": 4,
          "title": "Bẫy điều kiện đánh thủng nhiều lớp nối tiếp",
          "source": "Halliday Ch. 25 & Ngân hàng câu hỏi PH1120",
          "detail": "Khi hai lớp điện môi nối tiếp nhau, lớp có $\\varepsilon$ nhỏ hơn phải chịu cường độ điện trường **lớn hơn** ($E_1/E_2 = \\varepsilon_2/\\varepsilon_1$). Do đó hiệu điện thế đánh thủng của tụ kép $U_{\\max}$ **luôn nhỏ hơn tổng** $E_{\\text{gh},1}d_1 + E_{\\text{gh},2}d_2$ (trừ trường hợp ngẫu nhiên $\\varepsilon_1 E_{\\text{gh},1} = \\varepsilon_2 E_{\\text{gh},2}$)."
        },
        {
          "num": 5,
          "title": "Bẫy lực hút tấm điện môi ($U = \\text{const}$ vs $Q = \\text{const}$)",
          "source": "Griffiths Ch. 4 & Halliday Ch. 25",
          "detail": "Khi giữ $U = \\text{const}$ và kéo tấm điện môi vào tụ, năng lượng tụ **tăng** ($\\Delta W_e > 0$) nhưng tụ **vẫn hút** tấm điện môi vào trong! Lý do là nguồn điện đã cấp thêm công $\\Delta A_{\\text{ng}} = 2\\Delta W_e$, một nửa vào tụ và một nửa chuyển thành công dương của lực tĩnh điện kéo tấm điện môi."
        },
        {
          "num": 6,
          "title": "Bẫy điện tích liên kết khối $\\rho' = -\\nabla\\cdot\\vec{P}$",
          "source": "Griffiths Ch. 4 & Đề cương PH1120",
          "detail": "Trong điện môi đồng chất tuyến tính không chứa điện tích tự do thì $\\rho' = 0$ (mọi điện tích liên kết chỉ tập trung trên bề mặt $\\sigma'$). Tuy nhiên, nếu vectơ phân cực $\\vec{P}$ phụ thuộc tọa độ không đều (ví dụ $\\vec{P} = \\alpha z\\vec{k}$ hoặc điện môi có $\\varepsilon(r)$ biến thiên) thì bên trong khối điện môi **vẫn xuất hiện** $\\rho' \\neq 0$, và tổng đại số $q'_{\\text{khối}} + q'_{\\text{mặt}}$ luôn bằng $0$!"
        }
      ],
      "questions": [
        {
          "id": "ch3_p1_3_q1",
          "num": 1,
          "source": "Phá Bẫy #1 – Gauss cho D vs E",
          "level": "M2",
          "passageId": null,
          "question": "Đặt một điện tích điểm tự do $+q$ tại tâm một quả cầu điện môi đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon$. Xét một mặt cầu kín $(S)$ đồng tâm nằm hoàn toàn bên trong quả cầu điện môi. Thông lượng của $\\vec{D}$ và của $\\varepsilon_0\\vec{E}$ qua mặt kín $(S)$ lần lượt bằng",
          "figure": null,
          "options": [
            "$\\oint_{(S)}\\vec{D}\\cdot\\mathrm{d}\\vec{S} = q/\\varepsilon$ và $\\oint_{(S)}\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = q$.",
            "$\\oint_{(S)}\\vec{D}\\cdot\\mathrm{d}\\vec{S} = q$ và $\\oint_{(S)}\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = q/\\varepsilon$.",
            "$\\oint_{(S)}\\vec{D}\\cdot\\mathrm{d}\\vec{S} = q$ và $\\oint_{(S)}\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = q$.",
            "$\\oint_{(S)}\\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\varepsilon q$ và $\\oint_{(S)}\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = q/\\varepsilon$."
          ],
          "answer": 1,
          "explanation": "**Bẫy #1:** Thông lượng của $\\vec{D}$ chỉ lấy điện tích tự do trong $(S)$ nên $\\oint_{(S)}\\vec{D}\\cdot\\mathrm{d}\\vec{S} = q$.\nTrong khi đó, thông lượng của $\\varepsilon_0\\vec{E}$ bằng tổng cả điện tích tự do $q$ lẫn điện tích liên kết $q' = -\\frac{\\varepsilon - 1}{\\varepsilon}q$ bao quanh điện tích điểm: $\\oint_{(S)}\\varepsilon_0\\vec{E}\\cdot\\mathrm{d}\\vec{S} = q + q' = \\frac{q}{\\varepsilon}$."
        },
        {
          "id": "ch3_p1_3_q2",
          "num": 2,
          "source": "Phá Bẫy #2 – Nhầm góc pháp tuyến & mặt phân cách",
          "level": "M2",
          "passageId": null,
          "question": "Một đường sức điện trường đi từ môi trường điện môi $(1)$ có $\\varepsilon_1 = 2{,}0$ sang môi trường $(2)$ có $\\varepsilon_2 = 6{,}0$ qua mặt phẳng phân cách không chứa điện tích tự do. Biết trong môi trường $(1)$, đường sức hợp với **mặt phân cách** một góc $\\beta_1 = 60^\\circ$. Góc $\\beta_2$ hợp bởi đường sức với **mặt phân cách** trong môi trường $(2)$ bằng",
          "figure": null,
          "options": [
            "$30^\\circ$.",
            "$60^\\circ$.",
            "$45^\\circ$.",
            "$79^\\circ$."
          ],
          "answer": 0,
          "explanation": "**Bẫy #2:** Đề cho góc $\\beta_1 = 60^\\circ$ hợp với **mặt phân cách**, không phải pháp tuyến!\n- Đổi sang góc hợp với pháp tuyến: $\\alpha_1 = 90^\\circ - \\beta_1 = 30^\\circ$.\n- Áp dụng định luật khúc xạ: $\\tan\\alpha_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\alpha_1 = \\frac{6{,}0}{2{,}0}\\cdot\\frac{1}{\\sqrt{3}} = \\sqrt{3} \\implies \\alpha_2 = 60^\\circ$.\n- Suy ra góc hợp với mặt phân cách trong môi trường $(2)$ là $\\beta_2 = 90^\\circ - \\alpha_2 = 30^\\circ$ (hoặc dùng trực tiếp $\\varepsilon_1\\tan\\beta_1 = \\varepsilon_2\\tan\\beta_2$)."
        },
        {
          "id": "ch3_p1_3_q3",
          "num": 3,
          "source": "Phá Bẫy #3 – Ghép tụ nối tiếp vs song song",
          "level": "M2",
          "passageId": null,
          "question": "Hai tụ điện phẳng giống hệt nhau đều lấp đầy bởi hai nửa điện môi có thể tích bằng nhau với $\\varepsilon_1 = 2{,}0$ và $\\varepsilon_2 = 6{,}0$: ở Tụ (I) mặt phân cách hai điện môi **song song** với hai bản tụ; ở Tụ (II) mặt phân cách hai điện môi **vuông góc** với hai bản tụ. Tỉ số điện dung $C_{\\text{II}}/C_{\\text{I}}$ bằng",
          "figure": null,
          "options": [
            "$1$.",
            "$\\dfrac{3}{4}$.",
            "$\\dfrac{4}{3}$.",
            "$\\dfrac{3}{2}$."
          ],
          "answer": 2,
          "explanation": "**Bẫy #3:**\n- Tụ (I) có mặt phân cách song song hai bản $\\Rightarrow$ hai lớp dày $d/2$ ghép **nối tiếp**: $\\varepsilon_{\\text{I}} = \\dfrac{2\\varepsilon_1\\varepsilon_2}{\\varepsilon_1 + \\varepsilon_2} = \\dfrac{2\\cdot 2\\cdot 6}{2 + 6} = 3{,}0 \\implies C_{\\text{I}} = 3{,}0\\,C_0$.\n- Tụ (II) có mặt phân cách vuông góc hai bản $\\Rightarrow$ hai nửa diện tích $S/2$ ghép **song song**: $\\varepsilon_{\\text{II}} = \\dfrac{\\varepsilon_1 + \\varepsilon_2}{2} = \\dfrac{2 + 6}{2} = 4{,}0 \\implies C_{\\text{II}} = 4{,}0\\,C_0$.\nSuy ra $\\dfrac{C_{\\text{II}}}{C_{\\text{I}}} = \\dfrac{4}{3}$."
        },
        {
          "id": "ch3_p1_3_q4",
          "num": 4,
          "source": "Phá Bẫy #4 – Đánh thủng 2 lớp nối tiếp",
          "level": "M3",
          "passageId": null,
          "question": "Một tụ điện phẳng gồm hai lớp điện môi song song với hai bản (ghép nối tiếp) cùng bề dày $d_1 = d_2 = 1{,}0\\text{ mm}$: lớp $(1)$ là không khí ($\\varepsilon_1 = 1{,}0$; $E_{\\text{gh},1} = 3{,}0\\text{ MV/m}$), lớp $(2)$ là điện môi đặc ($\\varepsilon_2 = 5{,}0$; $E_{\\text{gh},2} = 15{,}0\\text{ MV/m}$). Hiệu điện thế tối đa $U_{\\max}$ trước khi có lớp bị đánh thủng bằng",
          "figure": null,
          "options": [
            "$18{,}0\\text{ kV}$ (tổng $E_{\\text{gh},1}d_1 + E_{\\text{gh},2}d_2$).",
            "$9{,}0\\text{ kV}$.",
            "$3{,}0\\text{ kV}$.",
            "$3{,}6\\text{ kV}$."
          ],
          "answer": 3,
          "explanation": "**Bẫy #4:** Tuyệt đối không cộng $E_{\\text{gh},1}d_1 + E_{\\text{gh},2}d_2 = 18{,}0\\text{ kV}$!\nVì hai lớp nối tiếp nên $D$ chung: $\\varepsilon_1 E_1 = \\varepsilon_2 E_2$. So sánh $\\varepsilon_1 E_{\\text{gh},1} = 1{,}0\\cdot 3{,}0 = 3{,}0\\text{ MV/m} < \\varepsilon_2 E_{\\text{gh},2} = 5{,}0\\cdot 15{,}0 = 75{,}0\\text{ MV/m}$.\nDo đó lớp $(1)$ đạt ngưỡng đánh thủng trước khi $E_1 = 3{,}0\\text{ MV/m}$; lúc đó $E_2 = \\frac{\\varepsilon_1}{\\varepsilon_2}E_1 = \\frac{1}{5}\\cdot 3{,}0 = 0{,}60\\text{ MV/m}$.\nSuy ra $U_{\\max} = E_1 d_1 + E_2 d_2 = 3{,}0\\cdot 1{,}0 + 0{,}60\\cdot 1{,}0 = 3{,}6\\text{ kV}$."
        },
        {
          "id": "ch3_p1_3_q5",
          "num": 5,
          "source": "Phá Bẫy #5 – Lực hút khi U = const",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng được nối thường trực với nguồn một chiều có hiệu điện thế không đổi $U$. Khi đưa dần một tấm điện môi ($\\varepsilon > 1$) vào khe tụ, năng lượng điện trường của tụ tăng thêm $\\Delta W_e > 0$. Nhận định nào sau đây giải thích **đúng** chiều của lực tĩnh điện tác dụng lên tấm điện môi?",
          "figure": null,
          "options": [
            "Vì năng lượng tụ tăng ($\\Delta W_e > 0$), tụ sẽ đẩy tấm điện môi ra ngoài để giảm năng lượng.",
            "Tụ vẫn **hút** tấm điện môi vào trong khe tụ vì nguồn điện đã cung cấp công $\\Delta A_{\\text{ng}} = 2\\Delta W_e$: một nửa làm tăng năng lượng tụ và một nửa chuyển thành công dương $\\Delta A_F = +\\Delta W_e$ của lực tĩnh điện kéo tấm vào.",
            "Lực tĩnh điện bằng $0$ vì hiệu điện thế giữa hai bản không đổi.",
            "Tụ hút tấm vào chỉ khi tụ ngắt khỏi nguồn, còn khi nối nguồn thì tụ đẩy tấm ra."
          ],
          "answer": 1,
          "explanation": "**Bẫy #5:** Công thức $F = -\\frac{\\mathrm{d}W_e}{\\mathrm{d}x}$ chỉ áp dụng cho hệ **cô lập** ($Q = \\text{const}$), không trao đổi năng lượng với nguồn!\nKhi giữ $U = \\text{const}$, nguồn cung cấp công $\\Delta A_{\\text{ng}} = U\\Delta Q = U^2\\Delta C = 2\\Delta W_e > 0$. Một nửa công của nguồn đi vào tăng $W_e$, nửa còn lại thực hiện công dương $\\Delta A_F = +\\Delta W_e > 0$ kéo (hút) tấm điện môi vào sâu trong tụ."
        },
        {
          "id": "ch3_p1_3_q6",
          "num": 6,
          "source": "Phá Bẫy #6 – Điện tích liên kết khối rho'",
          "level": "M3",
          "passageId": null,
          "question": "Một bản điện môi phẳng rất rộng dày $L$ (từ $z = 0$ đến $z = L$) không chứa điện tích tự do nhưng bị phân cực không đều theo quy luật $\\vec{P} = (P_0 + az)\\vec{k}$ (với $P_0 > 0, a > 0$ là các hằng số). Mật độ điện tích liên kết khối $\\rho'$ bên trong bản và tổng điện tích liên kết trên một đơn vị diện tích mặt bản lần lượt bằng",
          "figure": null,
          "options": [
            "$\\rho' = 0$ (vì không có điện tích tự do); tổng điện tích liên kết bằng $aL$.",
            "$\\rho' = +a$; tổng điện tích liên kết trên đơn vị diện tích bằng $+2aL$.",
            "$\\rho' = -a$; tổng điện tích liên kết (cả khối lẫn hai mặt $z=0$ và $z=L$) trên đơn vị diện tích bằng $0$.",
            "$\\rho' = -P_0$; tổng điện tích liên kết trên đơn vị diện tích bằng $-P_0 L$."
          ],
          "answer": 2,
          "explanation": "**Bẫy #6:** Vì phân cực $\\vec{P}$ không đều nên dù không có điện tích tự do, bên trong bản vẫn tồn tại mật độ điện tích liên kết khối:\n$$\\rho' = -\\nabla\\cdot\\vec{P} = -\\frac{\\partial P_z}{\\partial z} = -a \\neq 0$$\nTrên hai mặt phẳng giới hạn:\n- Tại $z = L$ ($\\vec{n} = +\\vec{k}$): $\\sigma'(L) = +(P_0 + aL)$.\n- Tại $z = 0$ ($\\vec{n} = -\\vec{k}$): $\\sigma'(0) = -P_0$.\nTổng điện tích liên kết trên mỗi đơn vị diện tích: $\\sigma'(L) + \\sigma'(0) + \\rho' L = (P_0 + aL) - P_0 + (-a)L = 0$ (luôn bảo toàn trung hòa điện!)."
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
        "title": "Phân cực điện môi, vectơ $\\vec{P}$ & Điện tích liên kết mặt $\\sigma'$, khối $\\rho'$",
        "methods": [
          "**Trong tụ điện phẳng có điện môi đồng chất ($\\varepsilon$):** Phân biệt hai trạng thái kinh điển: *ngắt nguồn* ($Q = \\text{const} \\Rightarrow \\sigma = \\text{const}, D = \\sigma, E = E_0/\\varepsilon, U = U_0/\\varepsilon$) và *giữ nguồn* ($U = \\text{const} \\Rightarrow E = U/d = E_0, D = \\varepsilon\\varepsilon_0 E, Q = \\varepsilon Q_0$).",
          "**Mật độ điện tích liên kết mặt:** $\\sigma' = \\vec{P}\\cdot\\vec{n}$ với $P = \\varepsilon_0(\\varepsilon - 1)E = \\dfrac{\\varepsilon - 1}{\\varepsilon}D$. Trên bề mặt tiếp xúc bản kim loại có mật độ tự do $\\sigma$, lớp điện môi xuất hiện $\\sigma' = -\\dfrac{\\varepsilon - 1}{\\varepsilon}\\sigma$ (ngược dấu với bản kim loại kế cận).",
          "**Điện môi phân cực không đều:** Dùng toán tử phân kì $\\rho' = -\\nabla\\cdot\\vec{P} = -\\left(\\dfrac{\\partial P_x}{\\partial x} + \\dfrac{\\partial P_y}{\\partial y} + \\dfrac{\\partial P_z}{\\partial z}\\right)$ trong hệ tọa độ Descartes (hoặc $\\rho' = -\\dfrac{1}{r^2}\\dfrac{\\mathrm{d}(r^2 P_r)}{\\mathrm{d}r}$ trong đối xứng cầu)."
        ],
        "questions": [
          {
            "id": "ch3_p2_d1_q1",
            "num": 1,
            "source": "Ví dụ 1 [Halliday Ch. 25 – SP 25.05, P51, P53 & Giancoli P49]",
            "level": "M2",
            "passageId": null,
            "question": "Một tụ điện phẳng gồm hai bản kim loại song song diện tích $S = 200\\text{ cm}^2$ đặt trong không khí, cách nhau $d = 4{,}0\\text{ mm}$, được tích điện đến hiệu điện thế $U_0 = 400\\text{ V}$ rồi **ngắt khỏi nguồn**. Sau đó, người ta lấp đầy khoảng không gian giữa hai bản bằng một bản điện môi đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon = 5{,}0$ (như hình vẽ). Điện tích tự do $Q_0$ trên bản dương, cường độ điện trường $E$ sau khi lấp điện môi và độ lớn mật độ điện tích liên kết mặt $\\sigma'$ trên hai mặt bản điện môi lần lượt bằng",
            "figure": "assets/figs/ch3_p05_f03.png",
            "options": [
              "$Q_0 = 17{,}7\\text{ nC}$; $E = 20{,}0\\text{ kV/m}$; $\\sigma' = 0{,}709\\ \\mu\\text{C/m}^2$.",
              "$Q_0 = 17{,}7\\text{ nC}$; $E = 100\\text{ kV/m}$; $\\sigma' = 3{,}54\\ \\mu\\text{C/m}^2$.",
              "$Q_0 = 88{,}6\\text{ nC}$; $E = 20{,}0\\text{ kV/m}$; $\\sigma' = 0{,}886\\ \\mu\\text{C/m}^2$.",
              "$Q_0 = 17{,}7\\text{ nC}$; $E = 20{,}0\\text{ kV/m}$; $\\sigma' = 0{,}177\\ \\mu\\text{C/m}^2$."
            ],
            "answer": 0,
            "explanation": "**Ý a) Trạng thái ban đầu (chưa có điện môi):**\n- Điện dung ban đầu: $C_0 = \\frac{\\varepsilon_0 S}{d} = \\frac{8{,}86\\cdot 10^{-12}\\cdot 200\\cdot 10^{-4}}{4{,}0\\cdot 10^{-3}} = 44{,}3\\text{ pF}$.\n- Điện tích tự do: $Q_0 = C_0 U_0 = 44{,}3\\cdot 10^{-12}\\cdot 400 = 17{,}72\\text{ nC} \\approx 17{,}7\\text{ nC}$.\n- Mật độ điện tích mặt tự do: $\\sigma_0 = \\frac{Q_0}{S} = \\frac{17{,}72\\cdot 10^{-9}}{200\\cdot 10^{-4}} = 0{,}886\\ \\mu\\text{C/m}^2$.\n- Cường độ điện trường ban đầu: $E_0 = \\frac{U_0}{d} = \\frac{400}{4{,}0\\cdot 10^{-3}} = 100\\text{ kV/m}$.\n\n**Ý b) Sau khi lấp đầy bản điện môi ($Q = Q_0 = \\text{const}$):**\n- Cường độ điện trường giảm $\\varepsilon$ lần: $E = \\frac{E_0}{\\varepsilon} = \\frac{100}{5{,}0} = 20{,}0\\text{ kV/m}$.\n- Độ lớn vectơ phân cực điện môi và mật độ điện tích liên kết mặt:\n$$\\sigma' = P = (\\varepsilon - 1)\\varepsilon_0 E = \\frac{\\varepsilon - 1}{\\varepsilon}\\sigma_0 = \\frac{4}{5}\\cdot 0{,}886 = 0{,}7088\\ \\mu\\text{C/m}^2 \\approx 0{,}709\\ \\mu\\text{C/m}^2.$$"
          },
          {
            "id": "ch3_p2_d1_q2",
            "num": 2,
            "source": "Ví dụ 2 [Griffiths Ch. 4 – §4.2 & P4.10 mở rộng]",
            "level": "M3",
            "passageId": null,
            "question": "Một quả cầu điện môi đặc bán kính $R = 6{,}0\\text{ cm}$ (tâm $O$) được phân cực vĩnh cửu không đều với vectơ phân cực hướng dọc trục $Oz$ và phụ thuộc tọa độ $z$ theo biểu thức $\\vec{P} = \\alpha z\\vec{k}$, trong đó $\\alpha = 4{,}0\\cdot 10^{-6}\\text{ C/m}^3$ và $z$ tính bằng $\\text{m}$. Mật độ điện tích liên kết khối $\\rho'$ bên trong quả cầu và mật độ điện tích liên kết mặt $\\sigma'$ tại cực Bắc ($z = +R$) cùng cực Nam ($z = -R$) lần lượt bằng",
            "figure": null,
            "options": [
              "$\\rho' = -4{,}0\\ \\mu\\text{C/m}^3$; $\\sigma'_{\\text{Bắc}} = +0{,}24\\ \\mu\\text{C/m}^2$; $\\sigma'_{\\text{Nam}} = -0{,}24\\ \\mu\\text{C/m}^2$.",
              "$\\rho' = -4{,}0\\ \\mu\\text{C/m}^3$; $\\sigma'_{\\text{Bắc}} = +0{,}24\\ \\mu\\text{C/m}^2$; $\\sigma'_{\\text{Nam}} = +0{,}24\\ \\mu\\text{C/m}^2$.",
              "$\\rho' = +4{,}0\\ \\mu\\text{C/m}^3$; $\\sigma'_{\\text{Bắc}} = -0{,}24\\ \\mu\\text{C/m}^2$; $\\sigma'_{\\text{Nam}} = -0{,}24\\ \\mu\\text{C/m}^2$.",
              "$\\rho' = 0$; $\\sigma'_{\\text{Bắc}} = +0{,}24\\ \\mu\\text{C/m}^2$; $\\sigma'_{\\text{Nam}} = -0{,}24\\ \\mu\\text{C/m}^2$."
            ],
            "answer": 1,
            "explanation": "**Ý a) Mật độ điện tích liên kết khối:**\n$$\\rho' = -\\nabla\\cdot\\vec{P} = -\\frac{\\partial(\\alpha z)}{\\partial z} = -\\alpha = -4{,}0\\ \\mu\\text{C/m}^3$$\n\n**Ý b) Mật độ điện tích liên kết mặt tại điểm có góc cực $\\theta$:**\nTrên mặt cầu $z = R\\cos\\theta$ và pháp tuyến ngoài $\\vec{n} = \\vec{e}_r$ có $\\vec{k}\\cdot\\vec{n} = \\cos\\theta$, suy ra:\n$$\\sigma'(\\theta) = \\vec{P}\\cdot\\vec{n} = (\\alpha R\\cos\\theta)(\\cos\\theta) = \\alpha R\\cos^2\\theta \\ge 0$$\n- Tại cực Bắc ($\\theta = 0, z = +R$): $\\sigma'_{\\text{Bắc}} = +\\alpha R = +4{,}0\\cdot 10^{-6}\\cdot 0{,}06 = +0{,}24\\ \\mu\\text{C/m}^2$.\n- Tại cực Nam ($\\theta = \\pi, z = -R$): $\\vec{P} = -\\alpha R\\vec{k}$ cùng hướng với pháp tuyến ngoài $\\vec{n} = -\\vec{k}$, nên $\\sigma'_{\\text{Nam}} = +\\alpha R = +0{,}24\\ \\mu\\text{C/m}^2$ (**cả hai cực đều dương!**).\n\n**Ý c) Kiểm chứng tổng điện tích liên kết bằng 0:**\n$q'_{\\text{khối}} = -\\alpha\\cdot\\frac{4}{3}\\pi R^3$; $q'_{\\text{mặt}} = \\int_0^\\pi (\\alpha R\\cos^2\\theta)\\cdot 2\\pi R^2\\sin\\theta\\,\\mathrm{d}\\theta = 2\\pi\\alpha R^3\\cdot\\frac{2}{3} = +\\frac{4}{3}\\pi R^3\\alpha \\implies q'_{\\text{khối}} + q'_{\\text{mặt}} = 0$."
          },
          {
            "id": "ch3_p2_d1_q3",
            "num": 3,
            "source": "Luyện tập 1 [Halliday Ch. 25 – P52 & Giancoli Ch. 17 – §17-8]",
            "level": "M2",
            "passageId": null,
            "question": "Một tụ điện phẳng bản song song đặt trong không khí được **nối thường trực** với nguồn một chiều có hiệu điện thế không đổi $U = 500\\text{ V}$, khoảng cách giữa hai bản là $d = 2{,}5\\text{ mm}$. Người ta đưa một tấm thủy tinh có hằng số điện môi $\\varepsilon = 6{,}0$ vào lấp kín hoàn toàn khe tụ (vẫn nối nguồn). Độ lớn vectơ điện cảm $D$, vectơ phân cực $P$ bên trong thủy tinh và tỉ số độ lớn $\\sigma'/\\sigma$ lần lượt bằng",
            "figure": null,
            "options": [
              "$D = 1{,}77\\ \\mu\\text{C/m}^2$; $P = 1{,}48\\ \\mu\\text{C/m}^2$; $\\sigma'/\\sigma = 5/6$.",
              "$D = 10{,}6\\ \\mu\\text{C/m}^2$; $P = 8{,}86\\ \\mu\\text{C/m}^2$; $\\sigma'/\\sigma = 1/6$.",
              "$D = 10{,}6\\ \\mu\\text{C/m}^2$; $P = 8{,}86\\ \\mu\\text{C/m}^2$; $\\sigma'/\\sigma = 5/6$.",
              "$D = 8{,}86\\ \\mu\\text{C/m}^2$; $P = 10{,}6\\ \\mu\\text{C/m}^2$; $\\sigma'/\\sigma = 6/5$."
            ],
            "answer": 2,
            "explanation": "**Ý a) Tính $E, D, P$ (vì nối nguồn nên $U = \\text{const}$):**\n- Cường độ điện trường không đổi: $E = \\frac{U}{d} = \\frac{500}{2{,}5\\cdot 10^{-3}} = 200\\text{ kV/m} = 2{,}0\\cdot 10^5\\text{ V/m}$.\n- Vectơ điện cảm: $D = \\varepsilon\\varepsilon_0 E = 6{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 2{,}0\\cdot 10^5 = 10{,}632\\ \\mu\\text{C/m}^2 \\approx 10{,}6\\ \\mu\\text{C/m}^2$.\n- Vectơ phân cực: $P = (\\varepsilon - 1)\\varepsilon_0 E = 5{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 2{,}0\\cdot 10^5 = 8{,}86\\ \\mu\\text{C/m}^2$.\n\n**Ý b) Tính $\\sigma, \\sigma'$ và tỉ số $\\sigma'/\\sigma$:**\n- Mật độ điện tích mặt tự do trên bản kim loại: $\\sigma = D \\approx 10{,}6\\ \\mu\\text{C/m}^2$.\n- Độ lớn mật độ điện tích liên kết mặt trên tấm thủy tinh: $\\sigma' = P = 8{,}86\\ \\mu\\text{C/m}^2$.\n- Tỉ số độ lớn: $\\dfrac{\\sigma'}{\\sigma} = \\dfrac{\\varepsilon - 1}{\\varepsilon} = \\dfrac{5}{6} \\approx 0{,}833$ (xét dấu tại bề mặt tiếp xúc bản kim loại thì $\\sigma' = -\\frac{5}{6}\\sigma$)."
          }
        ]
      },
      {
        "id": "p2_d2",
        "num": 2,
        "title": "Định lý Ostrogradsky–Gauss cho vectơ $\\vec{D}$ (hệ đối xứng cầu & trụ)",
        "methods": [
          "**Bước 1 (Chọn mặt kín Gauss $(S)$ đồng dạng đối xứng):** Với hệ đối xứng cầu chọn mặt cầu đồng tâm bán kính $r$; với hệ dây/trụ thẳng rất dài chọn mặt trụ đồng trục bán kính $r$, chiều dài $\\ell$.",
          "**Bước 2 (Tính $D(r)$ theo điện tích tự do):** Áp dụng $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$ để tìm trực tiếp $D(r) = \\dfrac{q_{\\text{td}}(r)}{4\\pi r^2}$ (cầu) hoặc $D(r) = \\dfrac{\\lambda_{\\text{td}}(r)}{2\\pi r}$ (trụ) — hoàn toàn độc lập với $\\varepsilon(r)$ nếu $\\varepsilon$ chỉ phụ thuộc $r$!",
          "**Bước 3 (Suy ra $E(r), P(r), \\sigma'$ và $V$):** Từ $E(r) = \\dfrac{D(r)}{\\varepsilon(r)\\varepsilon_0}$ và $P(r) = \\dfrac{\\varepsilon(r) - 1}{\\varepsilon(r)}D(r)$, tính mật độ liên kết $\\sigma' = \\vec{P}\\cdot\\vec{n}$ tại các mặt biên và tích phân $V = \\int E(r)\\,\\mathrm{d}r$ từng miền."
        ],
        "questions": [
          {
            "id": "ch3_p2_d2_q1",
            "num": 1,
            "source": "Ví dụ 3 (ý a, b) [Griffiths Ch. 4 – Ex. 4.5 & Irodov 3.74–3.76]",
            "level": "M3",
            "passageId": null,
            "question": "Một quả cầu kim loại đặc bán kính $R_1 = 3{,}0\\text{ cm}$ mang điện tích tự do $q = +24{,}0\\text{ nC}$, được bọc đồng tâm bởi một lớp vỏ cầu điện môi đồng chất có bán kính trong $R_1 = 3{,}0\\text{ cm}$, bán kính ngoài $R_2 = 6{,}0\\text{ cm}$ và hằng số điện môi $\\varepsilon = 4{,}0$; bên ngoài ($r > R_2$) là chân không (như hình vẽ). Cường độ điện trường $E_M$ tại điểm $M$ trong điện môi ($r_1 = 4{,}0\\text{ cm}$) và mật độ điện tích liên kết mặt $\\sigma'_1$ (tại $r = R_1$), $\\sigma'_2$ (tại $r = R_2$) lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch3_p06_f04.png",
            "options": [
              "$E_M \\approx 135\\text{ kV/m}$; $\\sigma'_1 \\approx -1{,}59\\ \\mu\\text{C/m}^2$; $\\sigma'_2 \\approx +0{,}398\\ \\mu\\text{C/m}^2$.",
              "$E_M \\approx 33{,}8\\text{ kV/m}$; $\\sigma'_1 \\approx -1{,}59\\ \\mu\\text{C/m}^2$; $\\sigma'_2 \\approx +0{,}398\\ \\mu\\text{C/m}^2$.",
              "$E_M \\approx 33{,}8\\text{ kV/m}$; $\\sigma'_1 \\approx +1{,}59\\ \\mu\\text{C/m}^2$; $\\sigma'_2 \\approx -0{,}398\\ \\mu\\text{C/m}^2$.",
              "$E_M \\approx 21{,}6\\text{ kV/m}$; $\\sigma'_1 \\approx -0{,}531\\ \\mu\\text{C/m}^2$; $\\sigma'_2 \\approx +0{,}133\\ \\mu\\text{C/m}^2$."
            ],
            "answer": 1,
            "explanation": "**Ý a) Định lý Gauss cho $\\vec{D}$:** Do đối xứng cầu, $D(r) = \\dfrac{q}{4\\pi r^2}$ ở mọi $r > R_1$.\n- Tại $M$ ($r_1 = 4{,}0\\text{ cm}$, trong điện môi $\\varepsilon = 4{,}0$):\n  $D_M = \\frac{24{,}0\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot 0{,}04^2} \\approx 1{,}19\\ \\mu\\text{C/m}^2$;\n  $E_M = \\frac{D_M}{\\varepsilon\\varepsilon_0} = \\frac{kq}{\\varepsilon r_1^2} = \\frac{9\\cdot 10^9\\cdot 24{,}0\\cdot 10^{-9}}{4{,}0\\cdot 0{,}04^2} = 33{,}75\\text{ kV/m} \\approx 33{,}8\\text{ kV/m}$ (dùng $\\varepsilon_0, \\pi = 3{,}14$ cho $33{,}7\\text{ kV/m}$).\n- Tại $N$ ($r_2 = 10{,}0\\text{ cm}$, ngoài chân không): $D_N = \\frac{24{,}0\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot 0{,}10^2} \\approx 0{,}191\\ \\mu\\text{C/m}^2$; $E_N = \\frac{kq}{r_2^2} = 21{,}6\\text{ kV/m}$.\n\n**Ý b) Mật độ điện tích liên kết mặt:** Trong lớp điện môi, $\\vec{P}(r) = \\frac{\\varepsilon - 1}{\\varepsilon}D(r)\\vec{e}_r = \\frac{3}{4}\\frac{q}{4\\pi r^2}\\vec{e}_r$.\n- Tại mặt trong $r = R_1 = 3{,}0\\text{ cm}$ (pháp tuyến hướng ra ngoài vỏ điện môi là $-\\vec{e}_r$):\n  $$\\sigma'_1 = -P(R_1) = -\\frac{3}{4}\\cdot\\frac{24{,}0\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot 0{,}03^2} \\approx -1{,}59\\ \\mu\\text{C/m}^2$$\n- Tại mặt ngoài $r = R_2 = 6{,}0\\text{ cm}$ (pháp tuyến ngoài là $+\\vec{e}_r$):\n  $$\\sigma'_2 = +P(R_2) = +\\frac{3}{4}\\cdot\\frac{24{,}0\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot 0{,}06^2} \\approx +0{,}398\\ \\mu\\text{C/m}^2.$$"
          },
          {
            "id": "ch3_p2_d2_q2",
            "num": 2,
            "source": "Ví dụ 3 (ý c) [Griffiths Ch. 4 – Ex. 4.5 & Irodov 3.74–3.76]",
            "level": "M3",
            "passageId": null,
            "question": "Tiếp tục xét hệ quả cầu kim loại đặc bán kính $R_1 = 3{,}0\\text{ cm}$ mang điện tích tự do $q = +24{,}0\\text{ nC}$ được bọc đồng tâm bởi lớp vỏ cầu điện môi $\\varepsilon = 4{,}0$ bán kính ngoài $R_2 = 6{,}0\\text{ cm}$ đặt trong chân không (hình vẽ). Chọn gốc điện thế ở vô cực (lấy $k = 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$), điện thế $V_1$ của quả cầu kim loại bằng",
            "figure": "assets/figs/ch3_p06_f04.png",
            "options": [
              "$7{,}20\\text{ kV}$.",
              "$1{,}80\\text{ kV}$.",
              "$3{,}60\\text{ kV}$.",
              "$4{,}50\\text{ kV}$."
            ],
            "answer": 3,
            "explanation": "Tính điện thế $V_1$ của quả cầu kim loại bằng cách tích phân $E(r)$ từ $R_1$ ra vô cực qua hai miền:\n$$V_1 = \\int_{R_1}^{R_2} \\frac{kq}{\\varepsilon r^2}\\,\\mathrm{d}r + \\int_{R_2}^{\\infty} \\frac{kq}{r^2}\\,\\mathrm{d}r = kq\\left[\\frac{1}{\\varepsilon}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) + \\frac{1}{R_2}\\right]$$\nThay số ($kq = 9\\cdot 10^9\\cdot 24{,}0\\cdot 10^{-9} = 216\\text{ V}\\cdot\\text{m}$):\n$$V_1 = 216\\left[\\frac{1}{4{,}0}\\left(\\frac{1}{0{,}03} - \\frac{1}{0{,}06}\\right) + \\frac{1}{0{,}06}\\right] = 216\\left(\\frac{1}{0{,}24} + \\frac{1}{0{,}06}\\right) = 900 + 3600 = 4500\\text{ V} = 4{,}50\\text{ kV}.$$"
          },
          {
            "id": "ch3_p2_d2_q3",
            "num": 3,
            "source": "Luyện tập 2 [Griffiths Ch. 4 – §4.3 & Irodov 3.75–3.76]",
            "level": "M3",
            "passageId": null,
            "question": "Một dây dẫn thẳng dài vô hạn bán kính $r_0 = 2{,}0\\text{ mm}$ mang điện tích tự do phân bố đều với mật độ dài $\\lambda = +6{,}0\\text{ nC/m}$, được bọc đồng trục bởi một lớp vỏ cách điện hình trụ bán kính ngoài $R = 8{,}0\\text{ mm}$ có hằng số điện môi $\\varepsilon = 3{,}0$ (bên ngoài $r > R$ là không khí, xem mặt cắt ngang như hình vẽ). Độ lớn cường độ điện trường $E_A$ tại điểm $A$ trong lớp vỏ ($r_A = 5{,}0\\text{ mm}$) và mật độ điện tích liên kết mặt trên mặt trụ trong ($r = r_0$) và mặt trụ ngoài ($r = R$) lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch3_p06_f05.png",
            "options": [
              "$E_A \\approx 7{,}19\\text{ kV/m}$; $\\sigma'_{\\text{trong}} \\approx -0{,}318\\ \\mu\\text{C/m}^2$; $\\sigma'_{\\text{ngoài}} \\approx +0{,}0796\\ \\mu\\text{C/m}^2$.",
              "$E_A \\approx 21{,}6\\text{ kV/m}$; $\\sigma'_{\\text{trong}} \\approx -0{,}318\\ \\mu\\text{C/m}^2$; $\\sigma'_{\\text{ngoài}} \\approx +0{,}0796\\ \\mu\\text{C/m}^2$.",
              "$E_A \\approx 7{,}19\\text{ kV/m}$; $\\sigma'_{\\text{trong}} \\approx -0{,}478\\ \\mu\\text{C/m}^2$; $\\sigma'_{\\text{ngoài}} \\approx +0{,}119\\ \\mu\\text{C/m}^2$.",
              "$E_A \\approx 8{,}99\\text{ kV/m}$; $\\sigma'_{\\text{trong}} \\approx +0{,}318\\ \\mu\\text{C/m}^2$; $\\sigma'_{\\text{ngoài}} \\approx -0{,}0796\\ \\mu\\text{C/m}^2$."
            ],
            "answer": 0,
            "explanation": "**Ý a) Áp dụng Định lý Gauss cho $\\vec{D}$ trên mặt trụ đồng trục bán kính $r$, chiều dài $\\ell$:**\n$$D(r)\\cdot 2\\pi r\\ell = \\lambda\\ell \\implies D(r) = \\frac{\\lambda}{2\\pi r}$$\n- Tại $A$ ($r_A = 5{,}0\\text{ mm}$, trong lớp vỏ $\\varepsilon = 3{,}0$):\n  $D_A = \\frac{6{,}0\\cdot 10^{-9}}{2\\cdot 3{,}14\\cdot 5{,}0\\cdot 10^{-3}} \\approx 0{,}191\\ \\mu\\text{C/m}^2$;\n  $E_A = \\frac{D_A}{\\varepsilon\\varepsilon_0} = \\frac{0{,}1911\\cdot 10^{-6}}{3{,}0\\cdot 8{,}86\\cdot 10^{-12}} \\approx 7{,}19\\text{ kV/m}$;\n  $P_A = \\frac{\\varepsilon - 1}{\\varepsilon}D_A = \\frac{2}{3}\\cdot 0{,}1911 \\approx 0{,}127\\ \\mu\\text{C/m}^2$.\n- Tại $B$ ($r_B = 12{,}0\\text{ mm}$, ngoài không khí): $D_B \\approx 0{,}0796\\ \\mu\\text{C/m}^2$; $E_B = D_B/\\varepsilon_0 \\approx 8{,}99\\text{ kV/m}$; $P_B = 0$.\n\n**Ý b) Mật độ điện tích liên kết mặt:**\n- Mặt trụ trong ($r = r_0 = 2{,}0\\text{ mm}$, $\\vec{n} = -\\vec{e}_r$): $\\sigma'_{\\text{trong}} = -\\frac{2}{3}\\frac{\\lambda}{2\\pi r_0} = -\\frac{2}{3}\\frac{6{,}0\\cdot 10^{-9}}{2\\cdot 3{,}14\\cdot 2{,}0\\cdot 10^{-3}} \\approx -0{,}318\\ \\mu\\text{C/m}^2$.\n- Mặt trụ ngoài ($r = R = 8{,}0\\text{ mm}$, $\\vec{n} = +\\vec{e}_r$): $\\sigma'_{\\text{ngoài}} = +\\frac{2}{3}\\frac{\\lambda}{2\\pi R} \\approx +0{,}0796\\ \\mu\\text{C/m}^2$."
          }
        ]
      },
      {
        "id": "p2_d3",
        "num": 3,
        "title": "Điều kiện biên & Khúc xạ đường sức qua mặt phân cách hai điện môi",
        "methods": [
          "**Bước 1 (Áp dụng hai điều kiện biên):** Khi không có điện tích tự do trên mặt phân cách: thành phần tiếp tuyến $E_{1t} = E_{2t}$ và thành phần pháp tuyến $D_{1n} = D_{2n} \\iff \\varepsilon_1 E_{1n} = \\varepsilon_2 E_{2n}$.",
          "**Bước 2 (Công thức khúc xạ đường sức):** Gọi $\\alpha_1, \\alpha_2$ là góc hợp bởi đường sức với pháp tuyến mặt phân cách: $\\dfrac{\\tan\\alpha_1}{\\tan\\alpha_2} = \\dfrac{\\varepsilon_1}{\\varepsilon_2}$ (hay $\\varepsilon_1\\cot\\alpha_1 = \\varepsilon_2\\cot\\alpha_2$).",
          "**Bước 3 (Tính điện tích liên kết mặt tổng hợp tại biên):** Chọn chiều pháp tuyến chung $\\vec{n}$ hướng từ $(1)$ sang $(2)$: $\\sigma'_{12} = P_{1n} - P_{2n} = \\left(\\dfrac{\\varepsilon_1 - 1}{\\varepsilon_1} - \\dfrac{\\varepsilon_2 - 1}{\\varepsilon_2}\\right)D_n$."
        ],
        "questions": [
          {
            "id": "ch3_p2_d3_q1",
            "num": 1,
            "source": "Ví dụ 4 [Griffiths Ch. 4 – §4.4.2 & Irodov 3.78]",
            "level": "M3",
            "passageId": null,
            "question": "Hai môi trường điện môi đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon_1 = 2{,}0$ và $\\varepsilon_2 = 6{,}0$ tiếp xúc nhau qua một mặt phẳng phân cách không chứa điện tích tự do. Trong môi trường $(1)$, vectơ cường độ điện trường $\\vec{E}_1$ gần mặt phân cách có độ lớn $E_1 = 50{,}0\\text{ V/m}$ và hợp với pháp tuyến $\\vec{n}$ (hướng từ $1$ sang $2$) một góc $\\alpha_1 = 30^\\circ$ (như hình vẽ). Góc khúc xạ $\\alpha_2$, độ lớn $E_2$ trong môi trường $(2)$ và mật độ điện tích liên kết mặt tổng hợp $\\sigma'_{12}$ trên mặt phân cách lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch3_p06_f06.png",
            "options": [
              "$\\alpha_2 = 60^\\circ$; $E_2 \\approx 28{,}9\\text{ V/m}$; $\\sigma'_{12} \\approx +0{,}256\\text{ nC/m}^2$.",
              "$\\alpha_2 = 10{,}9^\\circ$; $E_2 \\approx 50{,}0\\text{ V/m}$; $\\sigma'_{12} \\approx -0{,}256\\text{ nC/m}^2$.",
              "$\\alpha_2 = 60^\\circ$; $E_2 \\approx 16{,}7\\text{ V/m}$; $\\sigma'_{12} \\approx -0{,}767\\text{ nC/m}^2$.",
              "$\\alpha_2 = 60^\\circ$; $E_2 \\approx 28{,}9\\text{ V/m}$; $\\sigma'_{12} \\approx -0{,}256\\text{ nC/m}^2$."
            ],
            "answer": 3,
            "explanation": "**Ý a) Góc khúc xạ $\\alpha_2$:**\n$$\\tan\\alpha_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\alpha_1 = \\frac{6{,}0}{2{,}0}\\cdot\\frac{1}{\\sqrt{3}} = \\sqrt{3} \\implies \\alpha_2 = 60^\\circ$$\n\n**Ý b) Độ lớn $E_2$ và $D_2$:**\n- Thành phần tiếp tuyến: $E_{2t} = E_{1t} = E_1\\sin 30^\\circ = 25{,}0\\text{ V/m}$.\n- Thành phần pháp tuyến: $E_{2n} = \\frac{\\varepsilon_1}{\\varepsilon_2}E_{1n} = \\frac{1}{3}\\cdot 50{,}0\\cos 30^\\circ = \\frac{25\\sqrt{3}}{3}\\text{ V/m} \\approx 14{,}43\\text{ V/m}$.\n- Suy ra $E_2 = \\sqrt{E_{2t}^2 + E_{2n}^2} = \\frac{50}{\\sqrt{3}} \\approx 28{,}9\\text{ V/m}$ và $D_2 = \\varepsilon_2\\varepsilon_0 E_2 \\approx 1{,}53\\text{ nC/m}^2$.\n\n**Ý c) Mật độ điện tích liên kết mặt tổng hợp $\\sigma'_{12}$:**\nVới $D_n = \\varepsilon_1\\varepsilon_0 E_{1n} = 2{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 25\\sqrt{3} \\approx 0{,}7673\\text{ nC/m}^2$:\n$$\\sigma'_{12} = \\left(\\frac{\\varepsilon_1 - 1}{\\varepsilon_1} - \\frac{\\varepsilon_2 - 1}{\\varepsilon_2}\\right)D_n = \\left(\\frac{1}{2} - \\frac{5}{6}\\right)\\cdot 0{,}7673 = -\\frac{1}{3}\\cdot 0{,}7673 \\approx -0{,}256\\text{ nC/m}^2.$$"
          },
          {
            "id": "ch3_p2_d3_q2",
            "num": 2,
            "source": "Luyện tập 3 [Irodov 3.78 & Griffiths Ch. 4 – §4.4.2]",
            "level": "M2",
            "passageId": null,
            "question": "Đường sức của trường tĩnh điện truyền từ môi trường điện môi $(1)$ có $\\varepsilon_1 = 2{,}5$ sang môi trường điện môi $(2)$ có $\\varepsilon_2 = 5{,}0$ qua mặt phẳng phân cách không có điện tích tự do. Biết vectơ điện cảm $\\vec{D}_1$ trong môi trường $(1)$ có độ lớn $D_1 = 4{,}0\\cdot 10^{-8}\\text{ C/m}^2$ và hợp với pháp tuyến mặt phân cách góc $\\alpha_1$ với $\\tan\\alpha_1 = 0{,}500$ ($\\alpha_1 \\approx 26{,}6^\\circ$, như hình vẽ). Góc khúc xạ $\\alpha_2$, độ lớn $D_2$ và $E_2$ trong môi trường $(2)$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch3_p06_f07.png",
            "options": [
              "$\\alpha_2 = 45^\\circ$; $D_2 \\approx 40{,}0\\text{ nC/m}^2$; $E_2 \\approx 0{,}903\\text{ kV/m}$.",
              "$\\alpha_2 = 45^\\circ$; $D_2 \\approx 50{,}6\\text{ nC/m}^2$; $E_2 \\approx 1{,}14\\text{ kV/m}$.",
              "$\\alpha_2 = 14{,}0^\\circ$; $D_2 \\approx 50{,}6\\text{ nC/m}^2$; $E_2 \\approx 1{,}14\\text{ kV/m}$.",
              "$\\alpha_2 = 45^\\circ$; $D_2 \\approx 80{,}0\\text{ nC/m}^2$; $E_2 \\approx 1{,}81\\text{ kV/m}$."
            ],
            "answer": 1,
            "explanation": "**Ý a) Góc khúc xạ $\\alpha_2$:** Vì $\\vec{D}_i \\parallel \\vec{E}_i$ trong điện môi đẳng hướng:\n$$\\tan\\alpha_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\alpha_1 = \\frac{5{,}0}{2{,}5}\\cdot 0{,}500 = 1{,}00 \\implies \\alpha_2 = 45^\\circ$$\n\n**Ý b) Độ lớn $D_2$ và $E_2$:**\nTừ $\\tan\\alpha_1 = 0{,}5 \\implies \\cos\\alpha_1 = \\frac{2}{\\sqrt{5}}$ và $\\sin\\alpha_1 = \\frac{1}{\\sqrt{5}}$.\nĐiều kiện biên cho $D_{2n} = D_{1n} = D_1\\cos\\alpha_1$ và $D_{2t} = \\frac{\\varepsilon_2}{\\varepsilon_1}D_{1t} = 2D_1\\sin\\alpha_1$.\nHoặc nhanh hơn: $D_2\\cos\\alpha_2 = D_1\\cos\\alpha_1 \\implies D_2 = D_1\\frac{\\cos\\alpha_1}{\\cos 45^\\circ} = 40{,}0\\cdot\\frac{2/\\sqrt{5}}{1/\\sqrt{2}} = 40{,}0\\sqrt{\\frac{8}{5}} \\approx 50{,}6\\text{ nC/m}^2$.\nSuy ra $E_2 = \\dfrac{D_2}{\\varepsilon_2\\varepsilon_0} = \\dfrac{50{,}6\\cdot 10^{-9}}{5{,}0\\cdot 8{,}86\\cdot 10^{-12}} \\approx 1142\\text{ V/m} \\approx 1{,}14\\text{ kV/m}$."
          }
        ]
      },
      {
        "id": "p2_d4",
        "num": 4,
        "title": "Tụ điện nhiều lớp điện môi (nối tiếp, song song, hỗn hợp) & Tụ trụ/cầu",
        "methods": [
          "**Phân tích cấu trúc ghép tụ phẳng:** Chia khe tụ thành các tụ thành phần theo *mặt đẳng thế* (song song hai bản $\\Rightarrow$ ghép **nối tiếp**) và theo *đường sức* (vuông góc hai bản $\\Rightarrow$ ghép **song song**).",
          "**Công thức nhanh hai lớp nối tiếp vs hai nửa song song:** $C_{\\text{nt}} = \\dfrac{\\varepsilon_0 S}{\\dfrac{d_1}{\\varepsilon_1} + \\dfrac{d_2}{\\varepsilon_2}}$; $C_{\\text{ss}} = \\dfrac{\\varepsilon_0}{d}(\\varepsilon_1 S_1 + \\varepsilon_2 S_2)$.",
          "**Tụ trụ/cầu nhiều lớp đồng tâm:** Luôn tương đương ghép **nối tiếp** các tụ vỏ đồng tâm tại mặt phân cách (vì mặt phân cách trùng với mặt đẳng thế)."
        ],
        "questions": [
          {
            "id": "ch3_p2_d4_q1",
            "num": 1,
            "source": "Ví dụ 5 (ý a) [Halliday Ch. 25 – P50]",
            "level": "M2",
            "passageId": null,
            "question": "Một tụ điện phẳng có diện tích mỗi bản $S = 300\\text{ cm}^2$, khoảng cách giữa hai bản $d = 6{,}0\\text{ mm}$. Khoảng không gian giữa hai bản được lấp đầy bởi ba khối điện môi đồng chất như hình bên: nửa bên trái (diện tích $S/2$, bề dày $d$) có $\\varepsilon_1 = 2{,}0$; nửa bên phải (diện tích $S/2$) gồm hai lớp song song với hai bản, lớp trên dày $d_2 = 2{,}0\\text{ mm}$ có $\\varepsilon_2 = 4{,}0$ và lớp dưới dày $d_3 = 4{,}0\\text{ mm}$ có $\\varepsilon_3 = 6{,}0$. Điện dung tương đương $C$ của tụ điện hỗn hợp này xấp xỉ bằng",
            "figure": "assets/figs/ch3_p07_f08.png",
            "options": [
              "$158\\text{ pF}$.",
              "$114\\text{ pF}$.",
              "$222\\text{ pF}$.",
              "$44{,}3\\text{ pF}$."
            ],
            "answer": 0,
            "explanation": "Cấu trúc mạch tương đương là $C_1 \\parallel (C_2 \\text{ nt } C_3)$ với diện tích mỗi nửa là $S/2 = 150\\text{ cm}^2 = 1{,}5\\cdot 10^{-2}\\text{ m}^2$:\n- Nửa trái: $C_1 = \\frac{\\varepsilon_1\\varepsilon_0(S/2)}{d} = \\frac{2{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 1{,}5\\cdot 10^{-2}}{6{,}0\\cdot 10^{-3}} = 44{,}3\\text{ pF}$.\n- Nửa phải (hai lớp nối tiếp):\n  $C_2 = \\frac{\\varepsilon_2\\varepsilon_0(S/2)}{d_2} = 265{,}8\\text{ pF}$; $C_3 = \\frac{\\varepsilon_3\\varepsilon_0(S/2)}{d_3} = 199{,}35\\text{ pF}$.\n  $C_{23} = \\frac{C_2 C_3}{C_2 + C_3} = \\frac{\\varepsilon_0(S/2)}{\\frac{d_2}{\\varepsilon_2} + \\frac{d_3}{\\varepsilon_3}} = \\frac{8{,}86\\cdot 10^{-12}\\cdot 1{,}5\\cdot 10^{-2}}{\\frac{2}{4}\\cdot 10^{-3} + \\frac{4}{6}\\cdot 10^{-3}} \\approx 113{,}9\\text{ pF}$.\n- Điện dung tương đương: $C = C_1 + C_{23} = 44{,}3 + 113{,}9 = 158{,}2\\text{ pF} \\approx 158\\text{ pF}$."
          },
          {
            "id": "ch3_p2_d4_q2",
            "num": 2,
            "source": "Ví dụ 5 (ý b) [Halliday Ch. 25 – P50]",
            "level": "M3",
            "passageId": null,
            "question": "Đặt hiệu điện thế $U = 120\\text{ V}$ vào hai bản tụ điện hỗn hợp ở Ví dụ 5 (như hình bên: $d = 6{,}0\\text{ mm}, \\varepsilon_1 = 2{,}0$; $d_2 = 2{,}0\\text{ mm}, \\varepsilon_2 = 4{,}0$; $d_3 = 4{,}0\\text{ mm}, \\varepsilon_3 = 6{,}0$). Cường độ điện trường $E_1, E_2, E_3$ trong ba miền điện môi và điện tích tự do $Q_{\\text{trái}}, Q_{\\text{phải}}$ trên mỗi nửa bản dương xấp xỉ bằng",
            "figure": "assets/figs/ch3_p07_f08.png",
            "options": [
              "$E_1 = 20{,}0\\text{ kV/m}$; $E_2 = E_3 = 20{,}0\\text{ kV/m}$; $Q_{\\text{trái}} = 5{,}32\\text{ nC}$; $Q_{\\text{phải}} = 13{,}7\\text{ nC}$.",
              "$E_1 = 20{,}0\\text{ kV/m}$; $E_2 \\approx 25{,}7\\text{ kV/m}$; $E_3 \\approx 17{,}1\\text{ kV/m}$; $Q_{\\text{trái}} = 5{,}32\\text{ nC}$; $Q_{\\text{phải}} = 13{,}7\\text{ nC}$.",
              "$E_1 = 20{,}0\\text{ kV/m}$; $E_2 \\approx 17{,}1\\text{ kV/m}$; $E_3 \\approx 25{,}7\\text{ kV/m}$; $Q_{\\text{trái}} = 13{,}7\\text{ nC}$; $Q_{\\text{phải}} = 5{,}32\\text{ nC}$.",
              "$E_1 = 10{,}0\\text{ kV/m}$; $E_2 = 30{,}0\\text{ kV/m}$; $E_3 = 15{,}0\\text{ kV/m}$; $Q_{\\text{trái}} = 5{,}32\\text{ nC}$; $Q_{\\text{phải}} = 13{,}7\\text{ nC}$."
            ],
            "answer": 1,
            "explanation": "- Nửa trái: $E_1 = \\dfrac{U}{d} = \\dfrac{120}{6{,}0\\cdot 10^{-3}} = 20{,}0\\text{ kV/m}$; điện tích tự do $Q_{\\text{trái}} = C_1 U = 44{,}3\\text{ pF}\\cdot 120\\text{ V} = 5{,}316\\text{ nC} \\approx 5{,}32\\text{ nC}$.\n- Nửa phải ($C_2$ nối tiếp $C_3$): $\\varepsilon_2 E_2 = \\varepsilon_3 E_3 \\implies 4 E_2 = 6 E_3 \\implies E_3 = \\frac{2}{3}E_2$.\n  Từ $E_2 d_2 + E_3 d_3 = U \\implies E_2\\cdot 2{,}0 + \\frac{2}{3}E_2\\cdot 4{,}0 = \\frac{14}{3}E_2\\cdot 10^{-3} = 120 \\implies E_2 = \\frac{180}{7}\\text{ kV/m} \\approx 25{,}7\\text{ kV/m}$ và $E_3 = \\frac{120}{7}\\text{ kV/m} \\approx 17{,}1\\text{ kV/m}$.\n- Điện tích tự do trên nửa phải bản dương: $Q_{\\text{phải}} = C_{23} U = 113{,}91\\text{ pF}\\cdot 120\\text{ V} \\approx 13{,}7\\text{ nC}$."
          },
          {
            "id": "ch3_p2_d4_q3",
            "num": 3,
            "source": "Luyện tập 4 [Halliday Ch. 25 – §25-5 & Irodov 3.84–3.86]",
            "level": "M3",
            "passageId": null,
            "question": "Một tụ điện trụ dài $\\ell = 50{,}0\\text{ cm}$ gồm hai bản trụ kim loại đồng trục bán kính $R_1 = 1{,}00\\text{ cm}$ và $R_2 = 4{,}00\\text{ cm}$. Khoảng không gian giữa hai bản được lấp bằng hai lớp vỏ trụ điện môi đồng trục tiếp xúc nhau tại bán kính trung gian $R_0 = 2{,}00\\text{ cm}$: lớp trong ($R_1 < r < R_0$) có $\\varepsilon_1 = 4{,}0$, lớp ngoài ($R_0 < r < R_2$) có $\\varepsilon_2 = 2{,}0$ (lấy $\\ln 2 \\approx 0{,}693$). Điện dung $C$ của tụ và cường độ điện trường cực đại trong mỗi lớp ($E_{1,\\max}, E_{2,\\max}$) khi đặt $U = 600\\text{ V}$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch3_p07_f09.png",
            "options": [
              "$C \\approx 53{,}5\\text{ pF}$; $E_{1,\\max} \\approx 28{,}9\\text{ kV/m}$; $E_{2,\\max} \\approx 14{,}4\\text{ kV/m}$.",
              "$C \\approx 241\\text{ pF}$; $E_{1,\\max} \\approx 28{,}9\\text{ kV/m}$; $E_{2,\\max} \\approx 28{,}9\\text{ kV/m}$.",
              "$C \\approx 53{,}5\\text{ pF}$; $E_{1,\\max} \\approx 28{,}9\\text{ kV/m}$; $E_{2,\\max} \\approx 28{,}9\\text{ kV/m}$.",
              "$C \\approx 80{,}3\\text{ pF}$; $E_{1,\\max} \\approx 43{,}3\\text{ kV/m}$; $E_{2,\\max} \\approx 21{,}6\\text{ kV/m}$."
            ],
            "answer": 2,
            "explanation": "**Ý a) Điện dung $C$ (hai vỏ trụ đồng trục ghép nối tiếp):**\nVì $R_0/R_1 = 2$ và $R_2/R_0 = 2$ nên $\\ln(R_0/R_1) = \\ln(R_2/R_0) = \\ln 2 \\approx 0{,}693$:\n- $C_1 = \\frac{2\\pi\\varepsilon_1\\varepsilon_0\\ell}{\\ln 2} = \\frac{2\\cdot 3{,}14\\cdot 4{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}50}{0{,}693} \\approx 160{,}6\\text{ pF}$.\n- $C_2 = \\frac{2\\pi\\varepsilon_2\\varepsilon_0\\ell}{\\ln 2} = \\frac{C_1}{2} \\approx 80{,}3\\text{ pF}$.\n- $C = \\frac{C_1 C_2}{C_1 + C_2} = \\frac{C_1}{3} \\approx 53{,}5\\text{ pF}$.\n\n**Ý b) Cường độ điện trường cực đại trong mỗi lớp ($U = 600\\text{ V}$):**\nVì $C_1 = 2C_2$ ghép nối tiếp nên $U_1/U_2 = C_2/C_1 = 1/2 \\implies U_1 = 200\\text{ V}$ và $U_2 = 400\\text{ V}$.\nTrong mỗi lớp $E(r) \\propto 1/r$ nên đạt cực đại ở bán kính trong cùng của lớp đó:\n- Lớp $(1)$ tại $r = R_1$: $E_{1,\\max} = \\dfrac{U_1}{R_1\\ln(R_0/R_1)} = \\dfrac{200}{0{,}01\\cdot 0{,}693} \\approx 28{,}9\\text{ kV/m}$.\n- Lớp $(2)$ tại $r = R_0$: $E_{2,\\max} = \\dfrac{U_2}{R_0\\ln(R_2/R_0)} = \\dfrac{400}{0{,}02\\cdot 0{,}693} \\approx 28{,}9\\text{ kV/m}$.\n*(Kết quả tuyệt đẹp: thiết kế $\\varepsilon_1 R_1 = \\varepsilon_2 R_0$ giúp đồng đều hóa điện trường cực đại ở cả hai lớp cách điện cáp cao áp!)*"
          }
        ]
      },
      {
        "id": "p2_d5",
        "num": 5,
        "title": "Điều kiện đánh thủng điện môi nhiều lớp & Biến đổi trạng thái tụ điện",
        "methods": [
          "**Cách tìm $U_{\\max}$ của tụ $n$ lớp nối tiếp:** Biểu diễn điện trường các lớp theo $D$ chung ($E_i = \\dfrac{D}{\\varepsilon_i\\varepsilon_0} \\le E_{\\text{gh},i}$): suy ra giá trị giới hạn $D_{\\max} = \\min_i(\\varepsilon_i\\varepsilon_0 E_{\\text{gh},i})$. Lớp nào đạt $\\varepsilon_i E_{\\text{gh},i}$ **nhỏ nhất** sẽ bị **đánh thủng trước** và ấn định $U_{\\max} = \\sum_i \\left(\\dfrac{D_{\\max}}{\\varepsilon_i\\varepsilon_0}\\right) d_i$.",
          "**Hệ quả khi một lớp bị đánh thủng:** Lớp bị đánh thủng bị ion hóa trở thành môi trường dẫn điện (nối tắt lớp đó), làm toàn bộ hiệu điện thế nguồn $U$ (nếu giữ nguồn) dồn hết lên lớp còn lại!"
        ],
        "questions": [
          {
            "id": "ch3_p2_d5_q1",
            "num": 1,
            "source": "Ví dụ 6 (ý a) [Halliday Ch. 25 – P45, P47 & P65 mở rộng]",
            "level": "M3",
            "passageId": null,
            "question": "Một tụ điện phẳng gồm hai bản kim loại đặt song song cách nhau tổng cộng $d = 5{,}0\\text{ mm}$, bên trong chứa hai lớp điện môi song song với hai bản: lớp $(1)$ là không khí dày $d_1 = 2{,}0\\text{ mm}$ có $\\varepsilon_1 = 1{,}0$ và $E_{\\text{gh},1} = 3{,}0\\text{ MV/m}$; lớp $(2)$ là thủy tinh dày $d_2 = 3{,}0\\text{ mm}$ có $\\varepsilon_2 = 6{,}0$ và $E_{\\text{gh},2} = 10{,}0\\text{ MV/m}$ (như hình vẽ). Tăng dần hiệu điện thế $U$ từ $0$, lớp nào bị đánh thủng trước và hiệu điện thế tối đa $U_{\\max}$ khi chưa có lớp nào bị đánh thủng bằng bao nhiêu?",
            "figure": "assets/figs/ch3_p07_f10.png",
            "options": [
              "Lớp không khí (1) đánh thủng trước; $U_{\\max} = 7{,}50\\text{ kV}$.",
              "Lớp không khí (1) đánh thủng trước; $U_{\\max} = 36{,}0\\text{ kV}$.",
              "Lớp thủy tinh (2) đánh thủng trước; $U_{\\max} = 30{,}0\\text{ kV}$.",
              "Lớp không khí (1) đánh thủng trước; $U_{\\max} = 6{,}00\\text{ kV}$."
            ],
            "answer": 0,
            "explanation": "Vì hai lớp nối tiếp nên $D$ chung ($\\varepsilon_1 E_1 = \\varepsilon_2 E_2$). Xét tích $\\varepsilon_i E_{\\text{gh},i}$ của từng lớp:\n- Lớp $(1)$ (không khí): $\\varepsilon_1 E_{\\text{gh},1} = 1{,}0\\cdot 3{,}0 = 3{,}0\\text{ MV/m}$.\n- Lớp $(2)$ (thủy tinh): $\\varepsilon_2 E_{\\text{gh},2} = 6{,}0\\cdot 10{,}0 = 60{,}0\\text{ MV/m}$.\nVì $3{,}0 < 60{,}0$ nên **lớp không khí (1) bị đánh thủng trước** khi $E_1 = 3{,}0\\text{ MV/m}$.\nLúc đó $E_2 = \\frac{\\varepsilon_1}{\\varepsilon_2}E_1 = \\frac{1{,}0}{6{,}0}\\cdot 3{,}0 = 0{,}50\\text{ MV/m}$.\nSuy ra $U_{\\max} = E_1 d_1 + E_2 d_2 = 3{,}0\\cdot 10^6\\cdot 2{,}0\\cdot 10^{-3} + 0{,}50\\cdot 10^6\\cdot 3{,}0\\cdot 10^{-3} = 6{,}0 + 1{,}5 = 7{,}50\\text{ kV}$."
          },
          {
            "id": "ch3_p2_d5_q2",
            "num": 2,
            "source": "Ví dụ 6 (ý b) [Halliday Ch. 25 – P45, P47 & P65 mở rộng]",
            "level": "M3",
            "passageId": null,
            "question": "Trong tụ điện hai lớp không khí ($d_1 = 2{,}0\\text{ mm}, \\varepsilon_1 = 1{,}0, E_{\\text{gh},1} = 3{,}0\\text{ MV/m}$) và thủy tinh ($d_2 = 3{,}0\\text{ mm}, \\varepsilon_2 = 6{,}0, E_{\\text{gh},2} = 10{,}0\\text{ MV/m}$) ở Ví dụ 6, nếu giữ nguyên hiệu điện thế nguồn ở giá trị $U_0 = 9{,}0\\text{ kV}$, điều gì xảy ra với lớp thủy tinh $(2)$ sau khi lớp không khí $(1)$ bị phóng điện?",
            "figure": "assets/figs/ch3_p07_f10.png",
            "options": [
              "Lớp thủy tinh bị đánh thủng ngay lập tức vì $U_0 > U_{\\max} = 7{,}50\\text{ kV}$.",
              "Toàn bộ hiệu điện thế $9{,}0\\text{ kV}$ dồn lên lớp thủy tinh tạo ra $E_2 = 3{,}0\\text{ MV/m} < E_{\\text{gh},2} = 10{,}0\\text{ MV/m}$, nên lớp thủy tinh **không bị đánh thủng**.",
              "Cường độ điện trường trong lớp thủy tinh giảm về $0$ vì lớp không khí đã ngắt mạch.",
              "Cường độ điện trường trong lớp thủy tinh bằng $18{,}0\\text{ MV/m} > 10{,}0\\text{ MV/m}$ nên lớp thủy tinh bị đánh thủng."
            ],
            "answer": 1,
            "explanation": "Vì $U_0 = 9{,}0\\text{ kV} > U_{\\max} = 7{,}50\\text{ kV}$, lớp không khí $(1)$ bị ion hóa và trở thành môi trường dẫn điện (nối tắt lớp 1).\nKhi đó toàn bộ hiệu điện thế nguồn $U_0 = 9{,}0\\text{ kV}$ đặt trực tiếp lên lớp thủy tinh dày $d_2 = 3{,}0\\text{ mm}$:\n$$E_2 = \\frac{U_0}{d_2} = \\frac{9{,}0\\cdot 10^3}{3{,}0\\cdot 10^{-3}} = 3{,}0\\text{ MV/m} < E_{\\text{gh},2} = 10{,}0\\text{ MV/m}$$\nDo đó lớp thủy tinh **không bị đánh thủng**!"
          },
          {
            "id": "ch3_p2_d5_q3",
            "num": 3,
            "source": "Luyện tập 5 [Halliday Ch. 25 – P45 & P47]",
            "level": "M3",
            "passageId": null,
            "question": "Một tụ điện phẳng có diện tích bản $S = 250\\text{ cm}^2$, khoảng cách hai bản $d = 3{,}0\\text{ mm}$, lấp đầy bằng tấm điện môi gốm có $\\varepsilon = 6{,}0$ và điện trường đánh thủng $E_{\\text{gh}} = 8{,}0\\text{ MV/m}$. Tích điện cho tụ đến hiệu điện thế $U_1 = 6{,}0\\text{ kV}$ rồi **ngắt khỏi nguồn**, sau đó rút hoàn toàn tấm gốm ra khỏi khe tụ (chỉ còn không khí có $\\varepsilon_{\\text{kk}} = 1{,}0$ và $E_{\\text{gh,kk}} = 3{,}0\\text{ MV/m}$). Điện dung ban đầu $C$, hiệu điện thế tối đa ban đầu $U_{\\max}$ và kết luận về không khí trong khe tụ sau khi rút tấm gốm là",
            "figure": null,
            "options": [
              "$C = 443\\text{ pF}$; $U_{\\max} = 24{,}0\\text{ kV}$; không khí **không bị đánh thủng** vì $E_{\\text{kk}} = 2{,}0\\text{ MV/m}$.",
              "$C = 73{,}8\\text{ pF}$; $U_{\\max} = 24{,}0\\text{ kV}$; không khí bị đánh thủng vì $E_{\\text{kk}} = 12{,}0\\text{ MV/m}$.",
              "$C = 443\\text{ pF}$; $U_{\\max} = 4{,}0\\text{ kV}$; không khí bị đánh thủng.",
              "$C = 443\\text{ pF}$; $U_{\\max} = 24{,}0\\text{ kV}$; không khí **bị đánh thủng** vì $E_{\\text{kk}} = 12{,}0\\text{ MV/m} > 3{,}0\\text{ MV/m}$."
            ],
            "answer": 3,
            "explanation": "**Ý a) Khi còn tấm gốm:**\n- Điện dung: $C = \\frac{\\varepsilon\\varepsilon_0 S}{d} = \\frac{6{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 250\\cdot 10^{-4}}{3{,}0\\cdot 10^{-3}} = 443\\text{ pF}$.\n- Hiệu điện thế tối đa: $U_{\\max} = E_{\\text{gh}}d = 8{,}0\\cdot 10^6\\cdot 3{,}0\\cdot 10^{-3} = 24{,}0\\text{ kV}$.\n\n**Ý b) Rút tấm gốm khi tụ cô lập ($Q = \\text{const}$):**\n- Điện trường lúc còn gốm: $E_1 = \\frac{U_1}{d} = \\frac{6{,}0\\cdot 10^3}{3{,}0\\cdot 10^{-3}} = 2{,}0\\text{ MV/m}$.\n- Vì tụ đã ngắt khỏi nguồn ($Q = \\text{const} \\implies D = \\text{const}$), khi rút hoàn toàn tấm gốm, điện dung giảm $6$ lần nên hiệu điện thế và cường độ điện trường tăng $6$ lần:\n  $$E_{\\text{kk}} = \\varepsilon E_1 = 6{,}0\\cdot 2{,}0 = 12{,}0\\text{ MV/m} > E_{\\text{gh,kk}} = 3{,}0\\text{ MV/m}$$\nDo đó không khí trong khe tụ **bị đánh thủng** (xảy ra phóng điện tia lửa điện ngay trước khi rút hết tấm gốm)."
          }
        ]
      },
      {
        "id": "p2_d6",
        "num": 6,
        "title": "Năng lượng điện trường trong điện môi & Lực tĩnh điện kéo tấm điện môi",
        "methods": [
          "**Thiết lập hàm điện dung theo độ sâu $x$:** Với bản tụ chữ nhật bề rộng $a$, chiều dài $b$ chứa tấm điện môi bề dày $d$ đưa vào sâu một đoạn $x$ ($0 < x < b$): $C(x) = \\dfrac{\\varepsilon\\varepsilon_0 a x}{d} + \\dfrac{\\varepsilon_0 a(b - x)}{d} = C_0 + \\dfrac{(\\varepsilon - 1)\\varepsilon_0 a}{d}x \\implies \\dfrac{\\mathrm{d}C}{\\mathrm{d}x} = \\dfrac{(\\varepsilon - 1)\\varepsilon_0 a}{d}$.",
          "**Công thức tính lực tĩnh điện kéo tấm điện môi:** $F_U = +\\dfrac{1}{2}U^2\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$ (giữ $U = \\text{const}$); $F_Q = +\\dfrac{Q^2}{2C(x)^2}\\dfrac{\\mathrm{d}C}{\\mathrm{d}x}$ (cô lập $Q = \\text{const}$)."
        ],
        "questions": [
          {
            "id": "ch3_p2_d6_q1",
            "num": 1,
            "source": "Ví dụ 7 (ý a, b) [Griffiths Ch. 4 – §4.4.4 & Halliday Ch. 25 – §25-5]",
            "level": "M3",
            "passageId": null,
            "question": "Một tụ điện phẳng gồm hai bản hình vuông cạnh $a = 20{,}0\\text{ cm}$ đặt cách nhau $d = 2{,}0\\text{ mm}$ trong không khí. Đưa một tấm điện môi hình vuông cùng kích thước cạnh $a$, bề dày $d$, hằng số điện môi $\\varepsilon = 5{,}0$ vào sâu một đoạn $x$ ($0 < x < a$) vào giữa hai bản tụ (như hình vẽ). Duy trì hiệu điện thế không đổi $U = 1{,}00\\text{ kV}$ giữa hai bản tụ. Độ lớn lực tĩnh điện $F_U$ tác dụng lên tấm điện môi và công của nguồn điện $A_{\\text{ng}}$ khi tấm bị hút từ $x = 0$ vào lấp đầy tụ ($x = a$) lần lượt bằng",
            "figure": "assets/figs/ch3_p08_f11.png",
            "options": [
              "$F_U = 1{,}77\\text{ mN}$; $A_{\\text{ng}} = 0{,}354\\text{ mJ}$.",
              "$F_U = 1{,}77\\text{ mN}$; $A_{\\text{ng}} = 0{,}709\\text{ mJ}$.",
              "$F_U = 3{,}54\\text{ mN}$; $A_{\\text{ng}} = 0{,}709\\text{ mJ}$.",
              "$F_U = 0{,}886\\text{ mN}$; $A_{\\text{ng}} = 0{,}177\\text{ mJ}$."
            ],
            "answer": 1,
            "explanation": "**Ý a) Biểu thức điện dung $C(x)$:** Hai phần khe tụ ghép song song:\n$$C(x) = \\frac{\\varepsilon_0 a}{d}\\left[a + (\\varepsilon - 1)x\\right] = C_0 + \\frac{(\\varepsilon - 1)\\varepsilon_0 a}{d}x$$\nvới $C_0 = \\frac{\\varepsilon_0 a^2}{d} = 177{,}2\\text{ pF}$ và $\\dfrac{\\mathrm{d}C}{\\mathrm{d}x} = \\dfrac{(\\varepsilon - 1)\\varepsilon_0 a}{d} = \\dfrac{4{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}20}{2{,}0\\cdot 10^{-3}} = 3{,}544\\text{ nF/m}$.\n\n**Ý b) Lực $F_U$ và công nguồn $A_{\\text{ng}}$ ($U = 1000\\text{ V} = \\text{const}$):**\n- Độ lớn lực hút (không đổi theo $x$): $F_U = \\frac{1}{2}U^2\\frac{\\mathrm{d}C}{\\mathrm{d}x} = \\frac{1}{2}\\cdot 10^6\\cdot 3{,}544\\cdot 10^{-9} = 1{,}772\\text{ mN} \\approx 1{,}77\\text{ mN}$.\n- Công của nguồn khi $x: 0 \\to a$ ($\\Delta C = (\\varepsilon - 1)C_0 = 4C_0$):\n  $$A_{\\text{ng}} = U\\Delta Q = U^2\\Delta C = 10^6\\cdot 4\\cdot 177{,}2\\cdot 10^{-12} = 0{,}7088\\text{ mJ} \\approx 0{,}709\\text{ mJ}$$\n  (đúng bằng $2\\Delta W_e = 2 F_U a$)."
          },
          {
            "id": "ch3_p2_d6_q2",
            "num": 2,
            "source": "Ví dụ 7 (ý c) [Griffiths Ch. 4 – §4.4.4 & Halliday Ch. 25 – §25-5]",
            "level": "M3",
            "passageId": null,
            "question": "Cũng với tụ phẳng vuông cạnh $a = 20{,}0\\text{ cm}$, $d = 2{,}0\\text{ mm}$ và tấm điện môi $\\varepsilon = 5{,}0$ ở Ví dụ 7 (hình vẽ): nếu ban đầu tụ trống ($x = 0$) được tích điện đến $U_0 = 1{,}00\\text{ kV}$ rồi **ngắt khỏi nguồn** ($Q = \\text{const}$), độ lớn lực tĩnh điện $F_Q$ tại vị trí tấm đã vào được một nửa tụ ($x = a/2$) xấp xỉ bằng",
            "figure": "assets/figs/ch3_p08_f11.png",
            "options": [
              "$1{,}77\\text{ mN}$.",
              "$0{,}591\\text{ mN}$.",
              "$0{,}197\\text{ mN}$.",
              "$0{,}0709\\text{ mN}$."
            ],
            "answer": 2,
            "explanation": "Khi tụ trống ($x = 0$) được tích điện đến $U_0 = 1{,}00\\text{ kV}$ rồi ngắt nguồn thì $Q = C_0 U_0 = \\text{const}$.\nTại vị trí $x = a/2$, điện dung của tụ là:\n$$C(a/2) = C_0\\left(1 + \\frac{\\varepsilon - 1}{2}\\right) = \\frac{\\varepsilon + 1}{2}C_0 = 3C_0$$\nÁp dụng công thức lực khi $Q = \\text{const}$:\n$$F_Q(a/2) = \\frac{Q^2}{2C(a/2)^2}\\frac{\\mathrm{d}C}{\\mathrm{d}x} = \\left(\\frac{C_0}{C(a/2)}\\right)^2\\cdot\\frac{1}{2}U_0^2\\frac{\\mathrm{d}C}{\\mathrm{d}x} = \\frac{F_U}{3^2} = \\frac{1{,}772\\text{ mN}}{9} \\approx 0{,}197\\text{ mN}\\ (\\approx 197\\ \\mu\\text{N}).$$"
          },
          {
            "id": "ch3_p2_d6_q3",
            "num": 3,
            "source": "Luyện tập 6 [Griffiths Ch. 4 – §4.4.4 & Halliday Ch. 25 – P53]",
            "level": "M2",
            "passageId": null,
            "question": "Một tụ điện phẳng không khí có hai bản hình chữ nhật kích thước $a \\times b = 10{,}0\\text{ cm} \\times 15{,}0\\text{ cm}$, khoảng cách hai bản $d = 3{,}0\\text{ mm}$. Tụ được tích điện đến hiệu điện thế $U_0 = 600\\text{ V}$ rồi **ngắt khỏi nguồn**. Sau đó, người ta đẩy từ từ (không gia tốc) một tấm điện môi mica ($\\varepsilon = 6{,}0$, bề dày $d$) lấp đầy hoàn toàn khe tụ (như hình vẽ). Độ biến thiên năng lượng $\\Delta W_e$ của tụ và công $A_{\\text{ngoại}}$ của ngoại lực giữ tấm mica lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch3_p08_f12.png",
            "options": [
              "$\\Delta W_e \\approx +6{,}65\\ \\mu\\text{J}$; $A_{\\text{ngoại}} \\approx +6{,}65\\ \\mu\\text{J}$ (lực tĩnh điện đẩy tấm mica ra).",
              "$\\Delta W_e \\approx -6{,}65\\ \\mu\\text{J}$; $A_{\\text{ngoại}} \\approx +6{,}65\\ \\mu\\text{J}$ (lực tĩnh điện đẩy tấm mica ra).",
              "$\\Delta W_e \\approx -7{,}97\\ \\mu\\text{J}$; $A_{\\text{ngoại}} = 0$.",
              "$\\Delta W_e \\approx -6{,}65\\ \\mu\\text{J}$; $A_{\\text{ngoại}} \\approx -6{,}65\\ \\mu\\text{J}$ (ngoại lực sinh công âm $\\Rightarrow$ lực tĩnh điện hút tấm mica vào)."
            ],
            "answer": 3,
            "explanation": "**Ý a) Năng lượng tụ trước và sau khi đưa tấm mica ($Q = \\text{const}$):**\n- Điện dung ban đầu: $C_0 = \\frac{\\varepsilon_0 a b}{d} = \\frac{8{,}86\\cdot 10^{-12}\\cdot 0{,}10\\cdot 0{,}15}{3{,}0\\cdot 10^{-3}} = 44{,}3\\text{ pF}$.\n- Năng lượng ban đầu: $W_{e1} = \\frac{1}{2}C_0 U_0^2 = \\frac{1}{2}\\cdot 44{,}3\\cdot 10^{-12}\\cdot 600^2 = 7{,}974\\ \\mu\\text{J}$.\n- Sau khi lấp đầy mica ($C_2 = \\varepsilon C_0$): $W_{e2} = \\frac{Q^2}{2C_2} = \\frac{W_{e1}}{\\varepsilon} = \\frac{7{,}974}{6{,}0} = 1{,}329\\ \\mu\\text{J}$.\n- Độ biến thiên năng lượng: $\\Delta W_e = W_{e2} - W_{e1} = -6{,}645\\ \\mu\\text{J} \\approx -6{,}65\\ \\mu\\text{J}$.\n\n**Ý b) Công của ngoại lực và chiều lực tĩnh điện:**\nVì tụ cô lập và tấm đi vào rất chậm ($\\Delta W_đ = 0$), công ngoại lực bằng đúng độ biến thiên năng lượng hệ: $A_{\\text{ngoại}} = \\Delta W_e \\approx -6{,}65\\ \\mu\\text{J} < 0$. Ngoại lực phải hãm ngược chiều dịch chuyển $\\Rightarrow$ lực tĩnh điện tác dụng lên tấm mica hướng **vào trong khe tụ** (lực hút)."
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
        "title": "Dữ kiện dùng chung cho Câu 13 và Câu 14 (Tụ điện phẳng ghép hỗn hợp ba miền điện môi)",
        "text": "Một tụ điện phẳng có diện tích mỗi bản $S = 200\\text{ cm}^2$, khoảng cách hai bản $d = 4{,}0\\text{ mm}$. Nửa trên (diện tích $S/2$, bề dày $d$) lấp đầy bằng lớp điện môi $\\varepsilon_1 = 3{,}0$; nửa dưới (diện tích $S/2$) chia làm hai lớp song song bản tụ có độ dày bằng nhau $d/2 = 2{,}0\\text{ mm}$ với $\\varepsilon_2 = 2{,}0$ và $\\varepsilon_3 = 6{,}0$ (như hình vẽ). Tụ được mắc vào nguồn không đổi có hiệu điện thế $U = 100\\text{ V}$.",
        "figure": "assets/figs/ch3_p10_f15.png"
      },
      "g2": {
        "title": "Dữ kiện dùng chung cho Câu 15 và Câu 16 (Tụ điện cầu chứa điện môi đồng chất)",
        "text": "Một tụ điện cầu gồm hai vỏ cầu kim loại đồng tâm có bán kính $R_1 = 4{,}0\\text{ cm}$ và $R_2 = 8{,}0\\text{ cm}$. Toàn bộ khoảng không gian $R_1 < r < R_2$ giữa hai bản được lấp đầy bằng điện môi đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon = 4{,}0$. Bản trong mang điện tích tự do $+Q$, bản ngoài nối đất và hiệu điện thế giữa hai bản là $U = 1{,}80\\text{ kV}$ (lấy $k = \\dfrac{1}{4\\pi\\varepsilon_0} = 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$).",
        "figure": "assets/figs/ch3_p10_f16.png"
      }
    },
    "questions": [
      {
        "id": "ch3_p3_q1",
        "num": 1,
        "source": "Câu 1 – Phần III",
        "level": "M1",
        "passageId": null,
        "question": "Trong chất điện môi có phân tử không phân cực (như $\\text{N}_2, \\text{H}_2, \\text{CH}_4$), sự phân cực xảy ra chủ yếu theo cơ chế nào và phụ thuộc ra sao vào nhiệt độ tuyệt đối $T$?",
        "figure": null,
        "options": [
          "Phân cực định hướng; tăng mạnh khi nhiệt độ giảm.",
          "Phân cực điện tử (dịch chuyển đám mây electron so với hạt nhân); hầu như không phụ thuộc nhiệt độ.",
          "Phân cực ion; tỉ lệ nghịch với nhiệt độ tuyệt đối $T$.",
          "Phân cực tự phát tạo các miền đômen; biến mất trên nhiệt độ Curie."
        ],
        "answer": 1,
        "explanation": "Các phân tử không phân cực ($\\text{N}_2, \\text{H}_2, \\text{CH}_4$, khí hiếm) không có mômen lưỡng cực vĩnh cửu; khi đặt trong điện trường ngoài, đám mây electron dịch chuyển lệch khỏi hạt nhân gây ra **phân cực điện tử**. Cơ chế này hầu như không phụ thuộc vào nhiệt độ tuyệt đối $T$."
      },
      {
        "id": "ch3_p3_q2",
        "num": 2,
        "source": "Câu 2 – Phần III",
        "level": "M1",
        "passageId": null,
        "question": "Phát biểu nào sau đây là **đúng** về Định lý Ostrogradsky–Gauss đối với vectơ điện cảm $\\vec{D}$ trong môi trường điện môi?",
        "figure": null,
        "options": [
          "Thông lượng $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S}$ bằng tổng đại số của cả điện tích tự do và điện tích liên kết bên trong mặt kín $(S)$.",
          "Thông lượng $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S}$ luôn bằng $0$ vì điện tích liên kết triệt tiêu hoàn toàn điện tích tự do.",
          "Thông lượng $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S}$ luôn bằng $\\dfrac{1}{\\varepsilon\\varepsilon_0}\\sum q_{\\text{tự do}}$ ngay cả khi điện môi không đồng chất.",
          "Thông lượng $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S}$ bằng tổng đại số các điện tích tự do $\\sum q_{\\text{tự do}}$ nằm bên trong mặt kín $(S)$."
        ],
        "answer": 3,
        "explanation": "Định lý Ostrogradsky–Gauss cho vectơ điện cảm $\\vec{D}$ phát biểu: $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$, vế phải **chỉ tính tổng đại số các điện tích tự do** nằm bên trong mặt kín $(S)$, không chứa điện tích liên kết $q'$ và không có thừa số $\\frac{1}{\\varepsilon\\varepsilon_0}$."
      },
      {
        "id": "ch3_p3_q3",
        "num": 3,
        "source": "Câu 3 – Phần III",
        "level": "M2",
        "passageId": null,
        "question": "Trong một khối điện môi đặc không chứa điện tích tự do, vectơ phân cực điện môi biến thiên theo tọa độ với biểu thức $\\vec{P} = \\alpha x^2\\vec{i}\\ (\\text{C/m}^2)$, trong đó $\\alpha > 0$ là hằng số. Mật độ điện tích liên kết khối $\\rho'$ tại mặt phẳng $x = x_0$ ($x_0 > 0$) bằng",
        "figure": null,
        "options": [
          "$-2\\alpha x_0$.",
          "$+2\\alpha x_0$.",
          "$-\\alpha x_0^2$.",
          "$0$."
        ],
        "answer": 0,
        "explanation": "Áp dụng công thức mật độ điện tích liên kết khối:\n$$\\rho' = -\\nabla\\cdot\\vec{P} = -\\frac{\\partial P_x}{\\partial x} = -\\frac{\\mathrm{d}(\\alpha x^2)}{\\mathrm{d}x} = -2\\alpha x$$\nTại mặt phẳng $x = x_0$, ta có $\\rho' = -2\\alpha x_0$."
      },
      {
        "id": "ch3_p3_q4",
        "num": 4,
        "source": "Câu 4 – Phần III",
        "level": "M2",
        "passageId": null,
        "question": "Một đường sức của trường tĩnh điện đi từ môi trường điện môi $(1)$ có hằng số điện môi $\\varepsilon_1 = 2{,}0$ sang môi trường điện môi $(2)$ có $\\varepsilon_2 = 2\\sqrt{3}$ qua mặt phẳng phân cách không mang điện tích tự do. Biết đường sức $\\vec{E}_1$ hợp với pháp tuyến mặt phân cách góc $\\alpha_1 = 30^\\circ$. Góc $\\alpha_2$ hợp bởi $\\vec{E}_2$ và pháp tuyến trong môi trường $(2)$ bằng",
        "figure": null,
        "options": [
          "$15^\\circ$.",
          "$30^\\circ$.",
          "$45^\\circ$.",
          "$60^\\circ$."
        ],
        "answer": 2,
        "explanation": "Áp dụng định luật khúc xạ đường sức:\n$$\\frac{\\tan\\alpha_1}{\\tan\\alpha_2} = \\frac{\\varepsilon_1}{\\varepsilon_2} \\implies \\tan\\alpha_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\alpha_1 = \\frac{2\\sqrt{3}}{2{,}0}\\cdot\\tan 30^\\circ = \\sqrt{3}\\cdot\\frac{1}{\\sqrt{3}} = 1$$\nSuy ra $\\alpha_2 = 45^\\circ$."
      },
      {
        "id": "ch3_p3_q5",
        "num": 5,
        "source": "Câu 5 – Phần III [Halliday Ch. 25 – Q10]",
        "level": "M2",
        "passageId": null,
        "question": "Một tụ điện phẳng không khí được tích điện đến hiệu điện thế $U_0 = 300\\text{ V}$ rồi **ngắt khỏi nguồn**. Sau đó, nhúng chìm hoàn toàn tụ vào trong dầu cách điện có hằng số điện môi $\\varepsilon = 2{,}5$. Hiệu điện thế $U$ và năng lượng điện trường $W$ của tụ sau khi nhúng dầu thay đổi như thế nào so với lúc đầu?",
        "figure": null,
        "options": [
          "$U = 120\\text{ V}$ và $W$ giảm $2{,}5$ lần.",
          "$U = 300\\text{ V}$ và $W$ tăng $2{,}5$ lần.",
          "$U = 750\\text{ V}$ và $W$ tăng $2{,}5$ lần.",
          "$U = 120\\text{ V}$ và $W$ giảm $6{,}25$ lần."
        ],
        "answer": 0,
        "explanation": "Vì tụ đã **ngắt khỏi nguồn** nên điện tích không đổi ($Q = Q_0 = \\text{const}$). Khi nhúng chìm vào dầu có $\\varepsilon = 2{,}5$, điện dung tăng $C = \\varepsilon C_0 = 2{,}5 C_0$:\n- Hiệu điện thế: $U = \\dfrac{Q}{C} = \\dfrac{U_0}{\\varepsilon} = \\dfrac{300}{2{,}5} = 120\\text{ V}$.\n- Năng lượng điện trường: $W = \\dfrac{Q^2}{2C} = \\dfrac{W_0}{\\varepsilon} = \\dfrac{W_0}{2{,}5}$ (giảm $2{,}5$ lần)."
      },
      {
        "id": "ch3_p3_q6",
        "num": 6,
        "source": "Câu 6 – Phần III",
        "level": "M2",
        "passageId": null,
        "question": "Đặt một tấm điện môi đồng chất có hằng số điện môi $\\varepsilon = 4{,}0$ lấp đầy khoảng không gian giữa hai bản tụ điện phẳng có mật độ điện tích mặt tự do trên mỗi bản là $\\pm\\sigma = \\pm 2{,}0\\ \\mu\\text{C/m}^2$. Độ lớn mật độ điện tích liên kết mặt $\\sigma'$ trên bề mặt tấm điện môi tiếp xúc với bản tụ bằng",
        "figure": null,
        "options": [
          "$2{,}0\\ \\mu\\text{C/m}^2$.",
          "$0{,}50\\ \\mu\\text{C/m}^2$.",
          "$1{,}0\\ \\mu\\text{C/m}^2$.",
          "$1{,}5\\ \\mu\\text{C/m}^2$."
        ],
        "answer": 3,
        "explanation": "Trong tụ phẳng chứa điện môi đồng chất lấp đầy, $D = \\sigma$ và $P = \\dfrac{\\varepsilon - 1}{\\varepsilon}D$.\nSuy ra độ lớn mật độ điện tích liên kết mặt trên bề mặt tấm điện môi:\n$$\\sigma' = P = \\frac{\\varepsilon - 1}{\\varepsilon}\\sigma = \\frac{4{,}0 - 1}{4{,}0}\\cdot 2{,}0 = 1{,}5\\ \\mu\\text{C/m}^2.$$"
      },
      {
        "id": "ch3_p3_q7",
        "num": 7,
        "source": "Câu 7 – Phần III",
        "level": "M2",
        "passageId": null,
        "question": "Tại một điểm $M$ bên trong một khối điện môi đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon = 4{,}0$, người ta đo được độ lớn vectơ phân cực điện môi là $P = 2{,}658\\cdot 10^{-7}\\text{ C/m}^2$. Mật độ năng lượng điện trường $w_e$ tại điểm $M$ xấp xỉ bằng",
        "figure": null,
        "options": [
          "$0{,}443\\text{ mJ/m}^3$.",
          "$1{,}77\\text{ mJ/m}^3$.",
          "$3{,}54\\text{ mJ/m}^3$.",
          "$1{,}33\\text{ mJ/m}^3$."
        ],
        "answer": 1,
        "explanation": "Từ $P = (\\varepsilon - 1)\\varepsilon_0 E$, ta suy ra cường độ điện trường tại $M$:\n$$E = \\frac{P}{(\\varepsilon - 1)\\varepsilon_0} = \\frac{2{,}658\\cdot 10^{-7}}{(4{,}0 - 1)\\cdot 8{,}86\\cdot 10^{-12}} = \\frac{2{,}658\\cdot 10^{-7}}{2{,}658\\cdot 10^{-11}} = 1{,}00\\cdot 10^4\\text{ V/m}$$\nMật độ năng lượng điện trường tại $M$:\n$$w_e = \\frac{1}{2}\\varepsilon\\varepsilon_0 E^2 = \\frac{1}{2}\\cdot 4{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot (10^4)^2 = 1{,}772\\cdot 10^{-3}\\text{ J/m}^3 \\approx 1{,}77\\text{ mJ/m}^3.$$"
      },
      {
        "id": "ch3_p3_q8",
        "num": 8,
        "source": "Câu 8 – Phần III",
        "level": "M2",
        "passageId": null,
        "question": "Nhận định nào sau đây là **sai** khi nói về các chất điện môi đặc biệt (sắt điện, áp điện, nhiệt điện)?",
        "figure": null,
        "options": [
          "Chất sắt điện có các miền phân cực tự phát (đômen) và xuất hiện chu trình điện trễ $P(E)$.",
          "Trên nhiệt độ Curie $T_C$, tính chất sắt điện biến mất và chất trở thành điện môi thuận điện thông thường.",
          "Mọi chất điện môi đẳng hướng vô định hình (như thủy tinh thông thường) đều có hiệu ứng áp điện thuận và nghịch mạnh.",
          "Hiệu ứng áp điện nghịch làm tinh thể biến dạng cơ học khi đặt vào một điện trường ngoài."
        ],
        "answer": 2,
        "explanation": "Hiệu ứng áp điện chỉ xuất hiện ở **tinh thể dị hướng không có tâm đối xứng** (như thạch anh $\\text{SiO}_2$, gốm PZT đã phân cực). Chất điện môi đẳng hướng vô định hình như thủy tinh thông thường có tính đối xứng tâm thống kê nên **không có** hiệu ứng áp điện. Do đó nhận định C là **sai**."
      },
      {
        "id": "ch3_p3_q9",
        "num": 9,
        "source": "Câu 9 – Phần III",
        "level": "M3",
        "passageId": null,
        "question": "Một điện tích điểm tự do $q = +4{,}0\\ \\mu\\text{C}$ đặt tại tâm $O$ của một quả cầu điện môi đồng chất, đẳng hướng có bán kính $R = 10{,}0\\text{ cm}$ và hằng số điện môi $\\varepsilon = 5{,}0$ (xem hình bên). Độ lớn vectơ điện cảm $D$ và cường độ điện trường $E$ tại điểm $M$ bên trong quả cầu cách tâm $O$ một khoảng $r = 5{,}0\\text{ cm}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch3_p09_f13.png",
        "options": [
          "$D \\approx 25{,}5\\ \\mu\\text{C/m}^2$; $E \\approx 2{,}88\\text{ MV/m}$.",
          "$D \\approx 127\\ \\mu\\text{C/m}^2$; $E \\approx 14{,}4\\text{ MV/m}$.",
          "$D \\approx 637\\ \\mu\\text{C/m}^2$; $E \\approx 2{,}88\\text{ MV/m}$.",
          "$D \\approx 127\\ \\mu\\text{C/m}^2$; $E \\approx 2{,}88\\text{ MV/m}$."
        ],
        "answer": 3,
        "explanation": "Chọn mặt cầu Gauss đồng tâm bán kính $r = 5{,}0\\text{ cm} = 0{,}05\\text{ m}$ (nằm trong quả cầu điện môi):\n- Áp dụng Định lý Gauss cho $\\vec{D}$ (chỉ lấy điện tích tự do $q$):\n  $$D = \\frac{q}{4\\pi r^2} = \\frac{4{,}0\\cdot 10^{-6}}{4\\cdot 3{,}14\\cdot (0{,}05)^2} \\approx 127{,}4\\ \\mu\\text{C/m}^2 \\approx 127\\ \\mu\\text{C/m}^2$$\n- Cường độ điện trường trong điện môi:\n  $$E = \\frac{D}{\\varepsilon\\varepsilon_0} = \\frac{kq}{\\varepsilon r^2} = \\frac{9\\cdot 10^9\\cdot 4{,}0\\cdot 10^{-6}}{5{,}0\\cdot (0{,}05)^2} = 2{,}88\\text{ MV/m}.$$"
      },
      {
        "id": "ch3_p3_q10",
        "num": 10,
        "source": "Câu 10 – Phần III",
        "level": "M3",
        "passageId": null,
        "question": "Đồ thị hình bên biểu diễn sự phụ thuộc của độ lớn vectơ phân cực điện môi $P$ theo cường độ điện trường $E$ của một mẫu điện môi tuyến tính, đồng chất. Độ cảm điện $\\chi_e$ và hằng số điện môi $\\varepsilon$ của chất điện môi này lần lượt bằng",
        "figure": "assets/figs/ch3_p09_f14.png",
        "options": [
          "$\\chi_e = 5{,}0$ và $\\varepsilon = 6{,}0$.",
          "$\\chi_e = 6{,}0$ và $\\varepsilon = 7{,}0$.",
          "$\\chi_e = 5{,}0$ và $\\varepsilon = 5{,}0$.",
          "$\\chi_e = 4{,}0$ và $\\varepsilon = 5{,}0$."
        ],
        "answer": 0,
        "explanation": "Từ đồ thị tuyến tính $P = \\chi_e\\varepsilon_0 E$, đọc tọa độ điểm đánh dấu trên đường thẳng: $E = 1{,}0\\cdot 10^5\\text{ V/m}$ ứng với $P = 4{,}43\\ \\mu\\text{C/m}^2 = 4{,}43\\cdot 10^{-6}\\text{ C/m}^2$ (và $E = 2{,}0\\cdot 10^5\\text{ V/m}$ ứng với $P = 8{,}86\\ \\mu\\text{C/m}^2$).\nSuy ra:\n$$\\chi_e = \\frac{P}{\\varepsilon_0 E} = \\frac{4{,}43\\cdot 10^{-6}}{8{,}86\\cdot 10^{-12}\\cdot 1{,}0\\cdot 10^5} = 5{,}0$$\n$$\\varepsilon = 1 + \\chi_e = 1 + 5{,}0 = 6{,}0.$$"
      },
      {
        "id": "ch3_p3_q11",
        "num": 11,
        "source": "Câu 11 – Phần III",
        "level": "M3",
        "passageId": null,
        "question": "Một tụ điện phẳng có khoảng cách hai bản $d = 4{,}0\\text{ mm}$ chứa hai lớp điện môi song song với hai bản: lớp $(1)$ dày $d_1 = 2{,}0\\text{ mm}$ có $\\varepsilon_1 = 2{,}0$ và điện trường đánh thủng $E_{\\text{gh},1} = 4{,}0\\text{ MV/m}$; lớp $(2)$ dày $d_2 = 2{,}0\\text{ mm}$ có $\\varepsilon_2 = 6{,}0$ và điện trường đánh thủng $E_{\\text{gh},2} = 3{,}0\\text{ MV/m}$. Hiệu điện thế tối đa $U_{\\max}$ có thể đặt vào tụ để cả hai lớp đều không bị đánh thủng xấp xỉ bằng",
        "figure": null,
        "options": [
          "$14{,}0\\text{ kV}$.",
          "$24{,}0\\text{ kV}$.",
          "$10{,}7\\text{ kV}$.",
          "$8{,}00\\text{ kV}$."
        ],
        "answer": 2,
        "explanation": "Hai lớp nối tiếp nên $D$ chung ($\\varepsilon_1 E_1 = \\varepsilon_2 E_2$). So sánh giới hạn $\\varepsilon_i E_{\\text{gh},i}$:\n- Lớp $(1)$: $\\varepsilon_1 E_{\\text{gh},1} = 2{,}0\\cdot 4{,}0 = 8{,}0\\text{ MV/m}$.\n- Lớp $(2)$: $\\varepsilon_2 E_{\\text{gh},2} = 6{,}0\\cdot 3{,}0 = 18{,}0\\text{ MV/m}$.\nVì $8{,}0 < 18{,}0$ nên lớp $(1)$ đạt ngưỡng đánh thủng trước khi $E_1 = 4{,}0\\text{ MV/m}$.\nKhi đó $E_2 = \\dfrac{\\varepsilon_1}{\\varepsilon_2}E_1 = \\dfrac{2{,}0}{6{,}0}\\cdot 4{,}0 = \\dfrac{4}{3}\\text{ MV/m}$.\nHiệu điện thế tối đa:\n$$U_{\\max} = E_1 d_1 + E_2 d_2 = 4{,}0\\cdot 2{,}0 + \\frac{4}{3}\\cdot 2{,}0 = \\frac{32}{3}\\text{ kV} \\approx 10{,}7\\text{ kV}.$$"
      },
      {
        "id": "ch3_p3_q12",
        "num": 12,
        "source": "Câu 12 – Phần III",
        "level": "M3",
        "passageId": null,
        "question": "Một tụ điện phẳng gồm hai bản hình vuông cạnh $a$ đặt cách nhau đoạn $d$ trong không khí, kèm một tấm điện môi cùng kích thước $a \\times a \\times d$ có $\\varepsilon = 3{,}0$. So sánh hai thí nghiệm có cùng hiệu điện thế ban đầu $U_0$ lúc tấm điện môi nằm ngoài tụ ($x = 0$): ở Thí nghiệm 1, giữ tụ luôn nối nguồn $U_0$ rồi đưa tấm điện môi vào sâu đến vị trí $x = a/2$, khi đó lực tĩnh điện tác dụng lên tấm có độ lớn $F_1$; ở Thí nghiệm 2, tích điện cho tụ không khí đến $U_0$ rồi **ngắt khỏi nguồn**, sau đó đưa tấm điện môi vào đến đúng vị trí $x = a/2$, lực tĩnh điện khi đó có độ lớn $F_2$. Tỉ số $F_2/F_1$ bằng",
        "figure": null,
        "options": [
          "$1$.",
          "$\\dfrac{1}{4}$.",
          "$\\dfrac{1}{2}$.",
          "$\\dfrac{1}{9}$."
        ],
        "answer": 1,
        "explanation": "Điện dung tụ theo độ sâu $x$: $C(x) = C_0\\left[1 + (\\varepsilon - 1)\\dfrac{x}{a}\\right]$, với $\\dfrac{\\mathrm{d}C}{\\mathrm{d}x} = \\text{const}$.\nTại vị trí $x = a/2$ với $\\varepsilon = 3{,}0$:\n$$C(a/2) = C_0\\left(1 + \\frac{3{,}0 - 1}{2}\\right) = 2C_0$$\n- Thí nghiệm 1 ($U = U_0 = \\text{const}$): $F_1 = \\frac{1}{2}U_0^2\\frac{\\mathrm{d}C}{\\mathrm{d}x}$.\n- Thí nghiệm 2 ($Q = C_0 U_0 = \\text{const}$): $F_2 = \\frac{Q^2}{2C(a/2)^2}\\frac{\\mathrm{d}C}{\\mathrm{d}x} = \\frac{C_0^2 U_0^2}{2(2C_0)^2}\\frac{\\mathrm{d}C}{\\mathrm{d}x} = \\frac{1}{4}F_1$.\nSuy ra $\\dfrac{F_2}{F_1} = \\dfrac{1}{4}$."
      },
      {
        "id": "ch3_p3_q13",
        "num": 13,
        "source": "Câu 13 – Phần III (Chùm 1)",
        "level": "M2",
        "passageId": "g1",
        "question": "Điện dung tương đương $C$ của tụ điện hỗn hợp này xấp xỉ bằng",
        "figure": null,
        "options": [
          "$133\\text{ pF}$.",
          "$66{,}5\\text{ pF}$.",
          "$244\\text{ pF}$.",
          "$33{,}2\\text{ pF}$."
        ],
        "answer": 0,
        "explanation": "Hai nửa trên và dưới mắc song song: $C = C_1 + C_{23}$ với $S/2 = 100\\text{ cm}^2 = 10^{-2}\\text{ m}^2$ và $d = 4{,}0\\cdot 10^{-3}\\text{ m}$:\n- Nửa trên: $C_1 = \\dfrac{\\varepsilon_1\\varepsilon_0(S/2)}{d} = \\dfrac{3{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 10^{-2}}{4{,}0\\cdot 10^{-3}} = 66{,}45\\text{ pF}$.\n- Nửa dưới ($\\varepsilon_2 = 2{,}0$ nối tiếp $\\varepsilon_3 = 6{,}0$, cùng độ dày $d/2$): $\\varepsilon_{23} = \\dfrac{2\\varepsilon_2\\varepsilon_3}{\\varepsilon_2 + \\varepsilon_3} = \\dfrac{2\\cdot 2{,}0\\cdot 6{,}0}{2{,}0 + 6{,}0} = 3{,}0 \\implies C_{23} = \\dfrac{\\varepsilon_{23}\\varepsilon_0(S/2)}{d} = 66{,}45\\text{ pF}$.\n- Điện dung tương đương: $C = C_1 + C_{23} = 132{,}9\\text{ pF} \\approx 133\\text{ pF}$."
      },
      {
        "id": "ch3_p3_q14",
        "num": 14,
        "source": "Câu 14 – Phần III (Chùm 1)",
        "level": "M3",
        "passageId": "g1",
        "question": "Độ lớn cường độ điện trường $E_2$ trong lớp $\\varepsilon_2$ và độ lớn mật độ điện tích liên kết mặt $\\sigma'_1$ trên bề mặt lớp $\\varepsilon_1$ tiếp xúc với bản tụ dương lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$E_2 = 25{,}0\\text{ kV/m}$; $\\sigma'_1 = 0{,}443\\ \\mu\\text{C/m}^2$.",
          "$E_2 = 37{,}5\\text{ kV/m}$; $\\sigma'_1 = 0{,}665\\ \\mu\\text{C/m}^2$.",
          "$E_2 = 37{,}5\\text{ kV/m}$; $\\sigma'_1 = 0{,}443\\ \\mu\\text{C/m}^2$.",
          "$E_2 = 12{,}5\\text{ kV/m}$; $\\sigma'_1 = 0{,}222\\ \\mu\\text{C/m}^2$."
        ],
        "answer": 2,
        "explanation": "- **Trong nửa dưới ($\\varepsilon_2 = 2{,}0$ nối tiếp $\\varepsilon_3 = 6{,}0$):**\n  $\\varepsilon_2 E_2 = \\varepsilon_3 E_3 \\implies E_3 = \\frac{E_2}{3}$.\n  Từ $(E_2 + E_3)\\frac{d}{2} = U \\implies \\frac{4}{3}E_2\\cdot\\frac{d}{2} = U \\implies E_2 = \\frac{3U}{2d} = \\frac{3\\cdot 100}{2\\cdot 4{,}0\\cdot 10^{-3}} = 37{,}5\\text{ kV/m}$.\n- **Trong nửa trên ($\\varepsilon_1 = 3{,}0$):**\n  $E_1 = \\frac{U}{d} = \\frac{100}{4{,}0\\cdot 10^{-3}} = 25{,}0\\text{ kV/m}$.\n  Độ lớn mật độ điện tích liên kết mặt trên bề mặt lớp $\\varepsilon_1$:\n  $$\\sigma'_1 = P_1 = (\\varepsilon_1 - 1)\\varepsilon_0 E_1 = (3{,}0 - 1)\\cdot 8{,}86\\cdot 10^{-12}\\cdot 25{,}0\\cdot 10^3 = 0{,}443\\ \\mu\\text{C/m}^2.$$"
      },
      {
        "id": "ch3_p3_q15",
        "num": 15,
        "source": "Câu 15 – Phần III (Chùm 2)",
        "level": "M2",
        "passageId": "g2",
        "question": "Điện dung $C$ của tụ điện cầu và điện tích tự do $Q$ trên bản trong xấp xỉ bằng",
        "figure": null,
        "options": [
          "$C \\approx 8{,}89\\text{ pF}$; $Q \\approx 16{,}0\\text{ nC}$.",
          "$C \\approx 35{,}6\\text{ pF}$; $Q \\approx 32{,}0\\text{ nC}$.",
          "$C \\approx 71{,}1\\text{ pF}$; $Q \\approx 128\\text{ nC}$.",
          "$C \\approx 35{,}6\\text{ pF}$; $Q \\approx 64{,}0\\text{ nC}$."
        ],
        "answer": 3,
        "explanation": "Áp dụng công thức điện dung tụ cầu lấp đầy điện môi $\\varepsilon = 4{,}0$ với $4\\pi\\varepsilon_0 = 1/k$:\n$$C = \\frac{\\varepsilon R_1 R_2}{k(R_2 - R_1)} = \\frac{4{,}0\\cdot 0{,}04\\cdot 0{,}08}{9\\cdot 10^9\\cdot (0{,}08 - 0{,}04)} = \\frac{3{,}2}{9}\\cdot 10^{-10}\\text{ F} \\approx 35{,}6\\text{ pF}$$\nĐiện tích tự do trên bản trong:\n$$Q = CU = \\frac{3{,}2}{9}\\cdot 10^{-10}\\cdot 1800 = 64{,}0\\cdot 10^{-9}\\text{ C} = 64{,}0\\text{ nC}.$$"
      },
      {
        "id": "ch3_p3_q16",
        "num": 16,
        "source": "Câu 16 – Phần III (Chùm 2)",
        "level": "M3",
        "passageId": "g2",
        "question": "Cường độ điện trường $E$ tại điểm $M$ cách tâm $r = 6{,}0\\text{ cm}$ và tổng năng lượng điện trường $W_e$ tích trữ trong tụ cầu xấp xỉ bằng",
        "figure": null,
        "options": [
          "$E \\approx 160\\text{ kV/m}$; $W_e \\approx 57{,}6\\ \\mu\\text{J}$.",
          "$E \\approx 40{,}0\\text{ kV/m}$; $W_e \\approx 57{,}6\\ \\mu\\text{J}$.",
          "$E \\approx 40{,}0\\text{ kV/m}$; $W_e \\approx 115\\ \\mu\\text{J}$.",
          "$E \\approx 20{,}0\\text{ kV/m}$; $W_e \\approx 28{,}8\\ \\mu\\text{J}$."
        ],
        "answer": 1,
        "explanation": "- **Cường độ điện trường tại $M$ ($r = 6{,}0\\text{ cm}$):** Theo Định lý Gauss cho $\\vec{D}$ với mặt cầu bán kính $r$ ($R_1 < r < R_2$):\n  $$E(r) = \\frac{kQ}{\\varepsilon r^2} = \\frac{9\\cdot 10^9\\cdot 64{,}0\\cdot 10^{-9}}{4{,}0\\cdot (0{,}06)^2} = \\frac{576}{0{,}0144} = 40\\,000\\text{ V/m} = 40{,}0\\text{ kV/m}$$\n- **Tổng năng lượng điện trường tích trữ trong tụ cầu:**\n  $$W_e = \\frac{1}{2}QU = \\frac{1}{2}\\cdot 64{,}0\\cdot 10^{-9}\\cdot 1800 = 57{,}6\\cdot 10^{-6}\\text{ J} = 57{,}6\\ \\mu\\text{J}.$$"
      }
    ]
  },
  "part4": {
    "id": "p4",
    "title": "PHẦN IV. BÀI TẬP TỰ LUẬN CHUẨN FORM THI CK PH1120 (04 BÀI) (Mỗi bài 2,0 điểm: a) Lý thuyết + b) Bài tập)",
    "essays": [
      {
        "num": 1,
        "title": "BÀI 1 (2,0 điểm – Phân cực điện môi & Định lý Gauss cho $\\vec{D}$)",
        "partA_prompt": "Phân biệt điện tích tự do và điện tích liên kết trong chất điện môi. Định nghĩa vectơ phân cực điện môi $\\vec{P}$, viết liên hệ giữa $\\vec{P}$ với $\\vec{E}$ trong điện môi tuyến tính đồng chất và chứng minh biểu thức mật độ điện tích liên kết mặt $\\sigma' = P_n = \\vec{P}\\cdot\\vec{n}$.",
        "partA_solution": "**1. Phân biệt điện tích tự do và điện tích liên kết (0,25đ):**\n- *Điện tích tự do ($q_{\\text{tự do}}$):* Các điện tích có thể dịch chuyển tự do trên phạm vi vĩ mô (như electron dẫn trên vật dẫn, hoặc điện tích đưa từ ngoài vào đặt trên điện môi).\n- *Điện tích liên kết ($q'$):* Các điện tích gắn chặt với nguyên tử/phân tử của chất điện môi; dưới tác dụng của điện trường ngoài, chúng chỉ dịch chuyển vi mô tạo thành lưỡng cực và xuất hiện không bù trừ trên bề mặt ($\\sigma'$) hoặc trong thể tích khi phân cực không đều ($\\rho'$), tổng đại số toàn khối luôn bằng $0$.\n\n**2. Định nghĩa $\\vec{P}$ và liên hệ với $\\vec{E}$ (0,25đ):**\n- Vectơ phân cực điện môi tại một điểm là tổng mômen lưỡng cực điện trong một đơn vị thể tích vô cùng nhỏ quanh điểm đó: $\\vec{P} = \\dfrac{1}{\\Delta V}\\sum_{i\\in\\Delta V} \\vec{p}_i$ (đơn vị $\\text{C/m}^2$).\n- Trong điện môi tuyến tính, đồng chất, đẳng hướng: $\\vec{P} = \\chi_e\\varepsilon_0\\vec{E} = (\\varepsilon - 1)\\varepsilon_0\\vec{E}$, với $\\chi_e > 0$ là độ cảm điện.\n\n**3. Chứng minh $\\sigma' = P_n = \\vec{P}\\cdot\\vec{n}$ (0,50đ):**\n- Xét phần tử diện tích $\\mathrm{d}S$ trên mặt ngoài khối điện môi có pháp tuyến đơn vị $\\vec{n}$ hướng ra ngoài. Giả sử mật độ phân tử là $n_0$, mỗi phân tử phân cực thành lưỡng cực $\\vec{p} = q\\vec{\\ell}$ (tâm điện tích $+q$ dịch chuyển $\\vec{\\ell}$ so với $-q$), nên $\\vec{P} = n_0 q\\vec{\\ell}$.\n- Các điện tích dương thoát qua mặt $\\mathrm{d}S$ nằm trong hình trụ xiên đáy $\\mathrm{d}S$, đường sinh $\\vec{\\ell}$, chiều cao $\\ell\\cos\\theta = \\vec{\\ell}\\cdot\\vec{n}$, thể tích $\\mathrm{d}V = (\\vec{\\ell}\\cdot\\vec{n})\\,\\mathrm{d}S$.\n- Lượng điện tích liên kết xuất hiện trên $\\mathrm{d}S$ là $\\mathrm{d}q' = n_0 q\\,\\mathrm{d}V = (n_0 q\\vec{\\ell})\\cdot\\vec{n}\\,\\mathrm{d}S = (\\vec{P}\\cdot\\vec{n})\\,\\mathrm{d}S$.\n- Suy ra mật độ điện tích liên kết mặt: $\\sigma' = \\dfrac{\\mathrm{d}q'}{\\mathrm{d}S} = \\vec{P}\\cdot\\vec{n} = P_n$ (đpcm).",
        "partB_prompt": "Một quả cầu kim loại đặc bán kính $R_1 = 4{,}0\\text{ cm}$ mang điện tích tự do $Q = +36{,}0\\text{ nC}$, được bọc đồng tâm bởi một lớp vỏ cầu điện môi đồng chất có bán kính ngoài $R_2 = 8{,}0\\text{ cm}$ và hằng số điện môi $\\varepsilon = 3{,}0$ (bên ngoài $r > R_2$ là chân không, xem hình vẽ).\n(i) Áp dụng định lý Ostrogradsky–Gauss cho $\\vec{D}$, tính độ lớn $D, E, P$ tại điểm $M$ trong điện môi cách tâm $r = 6{,}0\\text{ cm}$.\n(ii) Tính mật độ điện tích liên kết mặt $\\sigma'_1$ tại $r = R_1$, $\\sigma'_2$ tại $r = R_2$ và điện thế $V_1$ của quả cầu kim loại (gốc tại vô cực, lấy $k = 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$).",
        "partB_figure": "assets/figs/ch3_p11_f17.png",
        "partB_solution": "**(i) Tính $D, E, P$ tại điểm $M$ ($r = 6{,}0\\text{ cm}$) (0,50đ):**\n- Do hệ đối xứng cầu, chọn mặt kín Gauss là mặt cầu đồng tâm bán kính $r$ ($R_1 < r < R_2$). Điện tích tự do bên trong mặt cầu là $+Q$:\n  $$\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = D(r)\\cdot 4\\pi r^2 = Q \\implies D(r) = \\frac{Q}{4\\pi r^2}$$\n- Tại $M$ ($r = 0{,}06\\text{ m}$):\n  - $D_M = \\dfrac{36{,}0\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot (0{,}06)^2} \\approx 0{,}796\\ \\mu\\text{C/m}^2$.\n  - $E_M = \\dfrac{D_M}{\\varepsilon\\varepsilon_0} = \\dfrac{kQ}{\\varepsilon r^2} = \\dfrac{9\\cdot 10^9\\cdot 36{,}0\\cdot 10^{-9}}{3{,}0\\cdot (0{,}06)^2} = 30{,}0\\text{ kV/m}$.\n  - $P_M = \\dfrac{\\varepsilon - 1}{\\varepsilon}D_M = \\dfrac{2}{3}\\cdot 0{,}7962 \\approx 0{,}531\\ \\mu\\text{C/m}^2$.\n\n**(ii) Tính $\\sigma'_1, \\sigma'_2$ và điện thế $V_1$ (0,50đ):**\n- Trong vỏ điện môi, $\\vec{P}(r) = \\frac{\\varepsilon - 1}{\\varepsilon}\\frac{Q}{4\\pi r^2}\\vec{e}_r$ hướng xuyên tâm ra ngoài.\n- Tại mặt trong $r = R_1 = 0{,}04\\text{ m}$ (pháp tuyến ngoài của lớp vỏ là $-\\vec{e}_r$):\n  $$\\sigma'_1 = -P(R_1) = -\\frac{2}{3}\\cdot\\frac{36{,}0\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot (0{,}04)^2} \\approx -1{,}19\\ \\mu\\text{C/m}^2$$\n- Tại mặt ngoài $r = R_2 = 0{,}08\\text{ m}$ (pháp tuyến ngoài là $+\\vec{e}_r$):\n  $$\\sigma'_2 = +P(R_2) = +\\frac{2}{3}\\cdot\\frac{36{,}0\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot (0{,}08)^2} \\approx +0{,}299\\ \\mu\\text{C/m}^2$$\n- Điện thế $V_1$ của quả cầu kim loại (gốc tại $\\infty$):\n  $$V_1 = \\int_{R_1}^{R_2} \\frac{kQ}{\\varepsilon r^2}\\,\\mathrm{d}r + \\int_{R_2}^{\\infty} \\frac{kQ}{r^2}\\,\\mathrm{d}r = kQ\\left[\\frac{1}{\\varepsilon}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) + \\frac{1}{R_2}\\right]$$\n  Thay $kQ = 9\\cdot 10^9\\cdot 36{,}0\\cdot 10^{-9} = 324\\text{ V}\\cdot\\text{m}$:\n  $$V_1 = 324\\left[\\frac{1}{3{,}0}\\left(\\frac{1}{0{,}04} - \\frac{1}{0{,}08}\\right) + \\frac{1}{0{,}08}\\right] = 324\\left(\\frac{25}{6} + \\frac{25}{2}\\right) = 324\\cdot\\frac{50}{3} = 5400\\text{ V} = 5{,}40\\text{ kV}.$$"
      },
      {
        "num": 2,
        "title": "BÀI 2 (2,0 điểm – Điều kiện biên & Khúc xạ đường sức)",
        "partA_prompt": "Định nghĩa vectơ điện cảm $\\vec{D}$ và phát biểu Định lý Ostrogradsky–Gauss cho $\\vec{D}$. Từ đó thiết lập hai điều kiện biên cho $D_n$ và $E_t$ tại mặt phân cách giữa hai điện môi không mang điện tích tự do, suy ra định luật khúc xạ đường sức $\\varepsilon_1\\cot\\alpha_1 = \\varepsilon_2\\cot\\alpha_2$.",
        "partA_solution": "**1. Định nghĩa $\\vec{D}$ và Định lý Ostrogradsky–Gauss cho $\\vec{D}$ (0,35đ):**\n- Vectơ điện cảm: $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}$ (đơn vị $\\text{C/m}^2$). Trong điện môi đồng chất, đẳng hướng, tuyến tính: $\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E}$.\n- Định lý Ostrogradsky–Gauss cho $\\vec{D}$: Thông lượng của vectơ điện cảm gửi qua một mặt kín $(S)$ bất kỳ bằng tổng đại số các điện tích tự do nằm bên trong mặt kín đó: $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot\\mathrm{d}\\vec{S} = \\sum q_{\\text{tự do}}$.\n\n**2. Thiết lập hai điều kiện biên tại mặt phân cách ($\\sigma_{\\text{td}} = 0$) (0,40đ):**\n- *Thành phần pháp tuyến $D_n$:* Chọn mặt Gauss là hộp trụ dẹt đáy $\\Delta S$ song song và chắn ngang mặt phân cách, chiều cao $h \\to 0$ (thông lượng qua mặt bên triệt tiêu). Vì $\\sigma_{\\text{td}} = 0$ nên $(D_{2n} - D_{1n})\\Delta S = 0 \\implies D_{1n} = D_{2n} \\iff \\varepsilon_1 E_{1n} = \\varepsilon_2 E_{2n}$.\n- *Thành phần tiếp tuyến $E_t$:* Chọn đường cong kín $(C)$ là hình chữ nhật dẹt chiều dài $\\Delta\\ell$ ôm sát hai phía mặt phân cách, chiều rộng $h \\to 0$. Áp dụng tính chất trường thế $\\oint_{(C)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell} = 0 \\implies (E_{1t} - E_{2t})\\Delta\\ell = 0 \\implies E_{1t} = E_{2t}$.\n\n**3. Suy ra định luật khúc xạ đường sức (0,25đ):**\n- Gọi $\\alpha_1, \\alpha_2$ là góc hợp bởi $\\vec{E}_1, \\vec{E}_2$ với pháp tuyến mặt phân cách: $E_{it} = E_i\\sin\\alpha_i$ và $E_{in} = E_i\\cos\\alpha_i$.\n- Chia vế với vế phương trình $E_{1t} = E_{2t}$ cho $\\varepsilon_1 E_{1n} = \\varepsilon_2 E_{2n}$:\n  $$\\frac{\\tan\\alpha_1}{\\varepsilon_1} = \\frac{\\tan\\alpha_2}{\\varepsilon_2} \\iff \\varepsilon_1\\cot\\alpha_1 = \\varepsilon_2\\cot\\alpha_2 \\quad (\\text{đpcm}).$$",
        "partB_prompt": "Một mặt phẳng phân cách không chứa điện tích tự do ngăn cách hai môi trường điện môi đồng chất $\\varepsilon_1 = 3{,}0$ và $\\varepsilon_2 = 9{,}0$. Gần mặt phân cách, đường sức $\\vec{E}_1$ truyền từ $(1)$ sang $(2)$ có độ lớn $E_1 = 120\\text{ V/m}$ và hợp với pháp tuyến $\\vec{n}$ (hướng từ $1$ sang $2$) một góc $\\alpha_1 = 30^\\circ$.\n(i) Tính góc khúc xạ $\\alpha_2$ hợp bởi $\\vec{E}_2$ với pháp tuyến và độ lớn $E_2, D_2$ trong môi trường $(2)$.\n(ii) Tính mật độ điện tích liên kết mặt tổng hợp $\\sigma'_{12}$ trên mặt phân cách.",
        "partB_figure": "assets/figs/ch3_p11_f18.png",
        "partB_solution": "**(i) Góc khúc xạ $\\alpha_2$ và độ lớn $E_2, D_2$ (0,60đ):**\n- Theo định luật khúc xạ đường sức:\n  $$\\tan\\alpha_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\alpha_1 = \\frac{9{,}0}{3{,}0}\\cdot\\tan 30^\\circ = 3\\cdot\\frac{1}{\\sqrt{3}} = \\sqrt{3} \\implies \\alpha_2 = 60^\\circ$$\n- Hai thành phần của $\\vec{E}_2$:\n  - $E_{2t} = E_{1t} = E_1\\sin 30^\\circ = 120\\cdot 0{,}5 = 60{,}0\\text{ V/m}$.\n  - $E_{2n} = \\dfrac{\\varepsilon_1}{\\varepsilon_2}E_{1n} = \\dfrac{3{,}0}{9{,}0}\\cdot 120\\cos 30^\\circ = 20\\sqrt{3}\\text{ V/m} \\approx 34{,}64\\text{ V/m}$.\n- Độ lớn cường độ điện trường và điện cảm trong môi trường $(2)$:\n  $$E_2 = \\sqrt{E_{2t}^2 + E_{2n}^2} = \\sqrt{60^2 + (20\\sqrt{3})^2} = 40\\sqrt{3}\\text{ V/m} \\approx 69{,}3\\text{ V/m}$$\n  $$D_2 = \\varepsilon_2\\varepsilon_0 E_2 = 9{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 40\\sqrt{3} \\approx 5{,}52\\text{ nC/m}^2$$\n\n**(ii) Mật độ điện tích liên kết mặt tổng hợp $\\sigma'_{12}$ (0,40đ):**\n- Thành phần pháp tuyến chung của $\\vec{D}$ (theo chiều $\\vec{n}: 1 \\to 2$):\n  $$D_n = \\varepsilon_1\\varepsilon_0 E_{1n} = 3{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 60\\sqrt{3} \\approx 2{,}762\\text{ nC/m}^2$$\n- Mật độ điện tích liên kết mặt tổng hợp:\n  $$\\sigma'_{12} = P_{1n} - P_{2n} = \\left(\\frac{\\varepsilon_1 - 1}{\\varepsilon_1} - \\frac{\\varepsilon_2 - 1}{\\varepsilon_2}\\right)D_n = \\left(\\frac{2}{3} - \\frac{8}{9}\\right)\\cdot 2{,}762 = -\\frac{2}{9}\\cdot 2{,}762 \\approx -0{,}614\\text{ nC/m}^2\\ (\\approx -614\\text{ pC/m}^2).$$"
      },
      {
        "num": 3,
        "title": "BÀI 3 (2,0 điểm – Năng lượng điện trường & Tụ hai lớp điện môi)",
        "partA_prompt": "Thiết lập biểu thức năng lượng điện trường $W_e = \\dfrac{1}{2}CU^2 = \\dfrac{Q^2}{2C}$ của một tụ điện phẳng và suy ra biểu thức mật độ năng lượng điện trường $w_e = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 = \\dfrac{1}{2}\\vec{E}\\cdot\\vec{D}$ trong điện môi đồng chất.",
        "partA_solution": "**1. Thiết lập năng lượng điện trường $W_e$ của tụ điện (0,50đ):**\n- Xét quá trình nạp điện cho tụ điện điện dung $C$ từ điện tích $0$ đến $Q$. Khi điện tích trên bản dương đang là $q$, hiệu điện thế giữa hai bản là $u = \\dfrac{q}{C}$.\n- Để dịch chuyển thêm một lượng điện tích vi phân $\\mathrm{d}q$ từ bản âm sang bản dương, nguồn ngoài cần thực hiện công:\n  $$\\mathrm{d}A = u\\,\\mathrm{d}q = \\frac{q}{C}\\,\\mathrm{d}q$$\n- Toàn bộ công nạp điện dự trữ thành năng lượng điện trường $W_e$ của tụ:\n  $$W_e = \\int_0^Q \\frac{q}{C}\\,\\mathrm{d}q = \\frac{Q^2}{2C} = \\frac{1}{2}CU^2 = \\frac{1}{2}QU$$\n\n**2. Suy ra mật độ năng lượng điện trường $w_e$ trong điện môi đồng chất (0,50đ):**\n- Xét tụ điện phẳng diện tích bản $S$, khoảng cách $d$, lấp đầy điện môi đồng chất $\\varepsilon$ (bỏ qua hiệu ứng mép). Điện trường bên trong tụ là đều với thể tích $V = Sd$, $C = \\dfrac{\\varepsilon\\varepsilon_0 S}{d}$ và $U = Ed$:\n  $$W_e = \\frac{1}{2}\\left(\\frac{\\varepsilon\\varepsilon_0 S}{d}\\right)(Ed)^2 = \\frac{1}{2}\\varepsilon\\varepsilon_0 E^2(Sd)$$\n- Chia cho thể tích $V = Sd$ và thay $\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E}$ ta được mật độ năng lượng điện trường:\n  $$w_e = \\frac{W_e}{V} = \\frac{1}{2}\\varepsilon\\varepsilon_0 E^2 = \\frac{1}{2}\\vec{E}\\cdot\\vec{D} = \\frac{D^2}{2\\varepsilon\\varepsilon_0}\\ (\\text{J/m}^3).$$",
        "partB_prompt": "Một tụ điện phẳng có diện tích mỗi bản $S = 400\\text{ cm}^2$, khoảng cách hai bản $d = 5{,}0\\text{ mm}$, chứa hai lớp điện môi song song với hai bản: lớp $(1)$ dày $d_1 = 2{,}0\\text{ mm}$ có $\\varepsilon_1 = 2{,}0$, $E_{\\text{gh},1} = 4{,}0\\text{ MV/m}$; lớp $(2)$ dày $d_2 = 3{,}0\\text{ mm}$ có $\\varepsilon_2 = 4{,}0$, $E_{\\text{gh},2} = 6{,}0\\text{ MV/m}$ (như hình vẽ).\n(i) Tính điện dung $C$ của tụ và hiệu điện thế tối đa $U_{\\max}$ trước khi có lớp bị đánh thủng.\n(ii) Khi đặt hiệu điện thế $U = 5{,}00\\text{ kV}$ lên tụ, tính mật độ năng lượng điện trường $w_{e1}, w_{e2}$ trong từng lớp và tổng năng lượng $W_e$ của tụ.",
        "partB_figure": "assets/figs/ch3_p11_f19.png",
        "partB_solution": "**(i) Tính điện dung $C$ và hiệu điện thế tối đa $U_{\\max}$ (0,50đ):**\n- Hai lớp song song hai bản $\\Rightarrow$ ghép nối tiếp ($S = 400\\text{ cm}^2 = 0{,}04\\text{ m}^2$):\n  $$C = \\frac{\\varepsilon_0 S}{\\dfrac{d_1}{\\varepsilon_1} + \\dfrac{d_2}{\\varepsilon_2}} = \\frac{8{,}86\\cdot 10^{-12}\\cdot 0{,}04}{\\dfrac{2{,}0\\cdot 10^{-3}}{2{,}0} + \\dfrac{3{,}0\\cdot 10^{-3}}{4{,}0}} = \\frac{0{,}3544\\cdot 10^{-12}}{1{,}75\\cdot 10^{-3}} \\approx 202{,}5\\text{ pF} \\approx 203\\text{ pF}$$\n- Kiểm tra đánh thủng ($\\varepsilon_1 E_1 = \\varepsilon_2 E_2$):\n  - Lớp $(1)$: $\\varepsilon_1 E_{\\text{gh},1} = 2{,}0\\cdot 4{,}0 = 8{,}0\\text{ MV/m}$.\n  - Lớp $(2)$: $\\varepsilon_2 E_{\\text{gh},2} = 4{,}0\\cdot 6{,}0 = 24{,}0\\text{ MV/m}$.\n  Lớp $(1)$ đánh thủng trước khi $E_1 = 4{,}0\\text{ MV/m} \\implies E_2 = \\frac{\\varepsilon_1}{\\varepsilon_2}E_1 = 2{,}0\\text{ MV/m}$.\n  $$U_{\\max} = E_1 d_1 + E_2 d_2 = 4{,}0\\cdot 2{,}0 + 2{,}0\\cdot 3{,}0 = 14{,}0\\text{ kV}$$\n\n**(ii) Tính $w_{e1}, w_{e2}$ và tổng năng lượng $W_e$ tại $U = 5{,}00\\text{ kV}$ (0,50đ):**\n- Vì $U = 5{,}00\\text{ kV} < U_{\\max}$, tụ hoạt động bình thường. Từ $\\varepsilon_1 E_1 = \\varepsilon_2 E_2 \\implies E_1 = 2E_2$ và $E_1 d_1 + E_2 d_2 = U$:\n  $(2\\cdot 2{,}0 + 3{,}0)\\cdot 10^{-3} E_2 = 5000 \\implies E_2 = \\frac{5}{7}\\text{ MV/m} \\approx 0{,}714\\text{ MV/m}$ và $E_1 = \\frac{10}{7}\\text{ MV/m} \\approx 1{,}43\\text{ MV/m}$.\n- Mật độ năng lượng trong từng lớp:\n  - $w_{e1} = \\frac{1}{2}\\varepsilon_1\\varepsilon_0 E_1^2 = \\frac{1}{2}\\cdot 2{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot \\left(\\frac{10}{7}\\cdot 10^6\\right)^2 \\approx 18{,}1\\text{ J/m}^3$.\n  - $w_{e2} = \\frac{1}{2}\\varepsilon_2\\varepsilon_0 E_2^2 = \\frac{w_{e1}}{2} \\approx 9{,}04\\text{ J/m}^3$.\n- Tổng năng lượng điện trường của tụ:\n  $$W_e = \\frac{1}{2}CU^2 = \\frac{1}{2}\\cdot 202{,}51\\cdot 10^{-12}\\cdot (5000)^2 \\approx 2{,}53\\text{ mJ}$$ (kiểm tra: $w_{e1}Sd_1 + w_{e2}Sd_2 = 1{,}447 + 1{,}085 = 2{,}53\\text{ mJ}$)."
      },
      {
        "num": 4,
        "title": "BÀI 4 (2,0 điểm – Điện môi đặc biệt & Lực kéo tấm điện môi)",
        "partA_prompt": "Trình bày bản chất vật lý và ứng dụng tiêu biểu của ba loại điện môi đặc biệt: chất sắt điện (nêu đặc trưng chu trình điện trễ $P(E)$ và nhiệt độ Curie $T_C$), chất áp điện (hiệu ứng thuận và nghịch) và chất nhiệt điện.",
        "partA_solution": "**1. Chất sắt điện – Ferroelectrics (0,40đ):**\n- *Bản chất:* Là các tinh thể có các miền phân cực tự phát (đômen) ngay cả khi không có điện trường ngoài ($E = 0$), vd: $\\text{BaTiO}_3$, muối Seignette. Hằng số điện môi rất lớn ($\\varepsilon \\sim 10^3\\text{–}10^4$) và phụ thuộc phi tuyến vào $E$.\n- *Chu trình điện trễ $P(E)$ và $T_C$:* Khi biến thiên tuần hoàn $E$, đồ thị $P(E)$ tạo thành vòng điện trễ khép kín đặc trưng bởi độ phân cực bão hòa $P_s$, độ phân cực dư $P_r$ (khi $E = 0$) và điện trường khử cực $E_c$ (để đưa $P \\to 0$). Khi nhiệt độ vượt quá **nhiệt độ Curie $T_C$**, cấu trúc đômen bị phá vỡ, chất mất tính sắt điện và trở thành điện môi thuận điện thông thường.\n- *Ứng dụng:* Tụ điện siêu dung lượng kích thước nhỏ, bộ nhớ sắt điện không bay hơi (FeRAM), cảm biến nhiệt.\n\n**2. Chất áp điện – Piezoelectrics (0,35đ):**\n- *Bản chất:* Tinh thể dị hướng không có tâm đối xứng (vd: thạch anh $\\text{SiO}_2$, gốm PZT).\n- *Hiệu ứng thuận:* Tác dụng ứng suất cơ học (nén/kéo) làm biến dạng tinh thể sẽ xuất hiện điện tích phân cực trái dấu trên các mặt tinh thể (tỉ lệ với lực cơ học).\n- *Hiệu ứng nghịch:* Đặt tinh thể trong điện trường ngoài $\\vec{E}$ gây ra biến dạng cơ học tỉ lệ bậc nhất với $E$ (đổi chiều $E$ thì đổi từ dãn sang nén).\n- *Ứng dụng:* Đầu dò siêu âm y tế, bộ dao động thạch anh đồng hồ – vi mạch, micro áp điện, bộ đánh lửa bếp gas.\n\n**3. Chất nhiệt điện – Pyroelectrics (0,25đ):**\n- *Bản chất:* Tinh thể có phân cực tự phát thay đổi nhạy theo biến thiên nhiệt độ ($\\Delta P = p\\,\\Delta T$), làm xuất hiện điện tích bề mặt khi bị nung nóng hoặc làm lạnh.\n- *Ứng dụng:* Cảm biến hồng ngoại thụ động (PIR), hệ thống báo cháy, camera ảnh nhiệt.",
        "partB_prompt": "Một tụ điện phẳng gồm hai bản hình chữ nhật kích thước $a \\times b$ ($a = 15{,}0\\text{ cm}$ là bề rộng, $b = 25{,}0\\text{ cm}$ là chiều dài), khoảng cách hai bản $d = 2{,}5\\text{ mm}$. Đưa một tấm điện môi có bề rộng $a$, bề dày $d$, hằng số điện môi $\\varepsilon = 5{,}0$ vào khe tụ một đoạn $x = 10{,}0\\text{ cm}$ theo phương chiều dài $b$ (như hình vẽ).\n(i) Nếu tụ luôn được nối với nguồn giữ hiệu điện thế không đổi $U = 800\\text{ V}$, tính độ lớn lực tĩnh điện $F_U$ kéo tấm điện môi vào tụ.\n(ii) Nếu tại vị trí $x = 10{,}0\\text{ cm}$ đang có hiệu điện thế $U = 800\\text{ V}$, người ta **ngắt tụ khỏi nguồn** rồi đưa tấm vào đến vị trí $x' = 20{,}0\\text{ cm}$. Tính hiệu điện thế $U'$ và độ lớn lực tĩnh điện $F_Q(x')$ tại vị trí mới này.",
        "partB_figure": "assets/figs/ch3_p12_f20.png",
        "partB_solution": "**(i) Tính lực tĩnh điện $F_U$ khi nối nguồn $U = 800\\text{ V}$ (0,45đ):**\n- Điện dung tụ theo độ sâu $x$ (hai phần ghép song song):\n  $$C(x) = \\frac{\\varepsilon\\varepsilon_0 a x}{d} + \\frac{\\varepsilon_0 a(b - x)}{d} = \\frac{\\varepsilon_0 a}{d}\\left[b + (\\varepsilon - 1)x\\right]$$\n- Đạo hàm điện dung theo $x$:\n  $$\\frac{\\mathrm{d}C}{\\mathrm{d}x} = \\frac{(\\varepsilon - 1)\\varepsilon_0 a}{d} = \\frac{(5{,}0 - 1)\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}15}{2{,}5\\cdot 10^{-3}} = 2{,}1264\\text{ nF/m}$$\n- Độ lớn lực hút khi $U = 800\\text{ V} = \\text{const}$:\n  $$F_U = \\frac{1}{2}U^2\\frac{\\mathrm{d}C}{\\mathrm{d}x} = \\frac{1}{2}\\cdot 800^2\\cdot 2{,}1264\\cdot 10^{-9} \\approx 0{,}680\\text{ mN}\\ (\\approx 680\\ \\mu\\text{N})$$\n\n**(ii) Ngắt nguồn tại $x = 10{,}0\\text{ cm}$ rồi đưa đến $x' = 20{,}0\\text{ cm}$ (0,55đ):**\n- Tính điện dung tại $x = 0{,}10\\text{ m}$ và $x' = 0{,}20\\text{ m}$:\n  - $C(x) = \\frac{8{,}86\\cdot 10^{-12}\\cdot 0{,}15}{2{,}5\\cdot 10^{-3}}\\cdot (0{,}25 + 4\\cdot 0{,}10) = 531{,}6\\cdot 10^{-12}\\cdot 0{,}65 \\approx 345{,}5\\text{ pF}$.\n  - $C(x') = 531{,}6\\cdot 10^{-12}\\cdot (0{,}25 + 4\\cdot 0{,}20) = 531{,}6\\cdot 10^{-12}\\cdot 1{,}05 \\approx 558{,}2\\text{ pF}$.\n- Vì tụ đã ngắt khỏi nguồn nên điện tích $Q = C(x)U = \\text{const}$ ($Q \\approx 276{,}4\\text{ nC}$). Hiệu điện thế mới:\n  $$U' = U\\cdot\\frac{C(x)}{C(x')} = 800\\cdot\\frac{0{,}65}{1{,}05} = 800\\cdot\\frac{13}{21} \\approx 495\\text{ V}$$\n- Độ lớn lực tĩnh điện tại vị trí mới $x' = 20{,}0\\text{ cm}$:\n  $$F_Q(x') = \\frac{Q^2}{2C(x')^2}\\frac{\\mathrm{d}C}{\\mathrm{d}x} = \\frac{1}{2}(U')^2\\frac{\\mathrm{d}C}{\\mathrm{d}x} = F_U\\left(\\frac{13}{21}\\right)^2 \\approx 0{,}261\\text{ mN}\\ (\\approx 261\\ \\mu\\text{N}).$$"
      }
    ],
    "questions": [
      {
        "id": "ch3_p4_q1",
        "num": 1,
        "source": "Phần IV – Bài 1a (Lý thuyết)",
        "level": "M2",
        "passageId": null,
        "question": "Khi chứng minh mật độ điện tích liên kết mặt $\\sigma' = \\vec{P}\\cdot\\vec{n}$ cho bề mặt khối điện môi có mật độ phân tử $n_0$ và mômen lưỡng cực $\\vec{p} = q\\vec{\\ell}$, tổng điện tích liên kết thoát qua phần tử diện tích $\\mathrm{d}S$ (pháp tuyến ngoài $\\vec{n}$) được tính từ thể tích hình trụ xiên bằng",
        "figure": null,
        "options": [
          "$\\mathrm{d}q' = n_0 q(\\vec{\\ell}\\cdot\\vec{n})\\,\\mathrm{d}S = (\\vec{P}\\cdot\\vec{n})\\,\\mathrm{d}S$.",
          "$\\mathrm{d}q' = n_0 q(\\vec{\\ell}\\times\\vec{n})\\,\\mathrm{d}S = |\\vec{P}\\times\\vec{n}|\\,\\mathrm{d}S$.",
          "$\\mathrm{d}q' = -\\varepsilon_0(\\vec{E}\\cdot\\vec{n})\\,\\mathrm{d}S$.",
          "$\\mathrm{d}q' = n_0 q\\ell\\,\\mathrm{d}S$ không phụ thuộc góc giữa $\\vec{P}$ và $\\vec{n}$."
        ],
        "answer": 0,
        "explanation": "Các điện tích $+q$ dịch chuyển khoảng $\\vec{\\ell}$ đi qua mặt $\\mathrm{d}S$ nằm trong hình trụ xiên đáy $\\mathrm{d}S$, chiều cao $h = \\ell\\cos\\theta = \\vec{\\ell}\\cdot\\vec{n}$, thể tích $\\mathrm{d}V = (\\vec{\\ell}\\cdot\\vec{n})\\,\\mathrm{d}S$. Nhân với mật độ điện tích dương $n_0 q$ và thay $\\vec{P} = n_0 q\\vec{\\ell}$ ta được $\\mathrm{d}q' = (\\vec{P}\\cdot\\vec{n})\\,\\mathrm{d}S \\implies \\sigma' = \\vec{P}\\cdot\\vec{n}$."
      },
      {
        "id": "ch3_p4_q2",
        "num": 2,
        "source": "Phần IV – Bài 1b (Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Một quả cầu kim loại đặc bán kính $R_1 = 4{,}0\\text{ cm}$ mang điện tích tự do $Q = +36{,}0\\text{ nC}$, được bọc đồng tâm bởi lớp vỏ cầu điện môi đồng chất có $R_2 = 8{,}0\\text{ cm}$ và $\\varepsilon = 3{,}0$ (bên ngoài là chân không, xem hình vẽ). Cường độ điện trường $E_M$ tại điểm $M$ trong điện môi ($r = 6{,}0\\text{ cm}$) và điện thế $V_1$ của quả cầu kim loại (gốc ở vô cực, $k = 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$) lần lượt bằng",
        "figure": "assets/figs/ch3_p11_f17.png",
        "options": [
          "$E_M = 90{,}0\\text{ kV/m}$; $V_1 = 5{,}40\\text{ kV}$.",
          "$E_M = 30{,}0\\text{ kV/m}$; $V_1 = 5{,}40\\text{ kV}$.",
          "$E_M = 30{,}0\\text{ kV/m}$; $V_1 = 2{,}70\\text{ kV}$.",
          "$E_M = 30{,}0\\text{ kV/m}$; $V_1 = 8{,}10\\text{ kV}$."
        ],
        "answer": 1,
        "explanation": "- Tại $M$ ($r = 0{,}06\\text{ m}$): $E_M = \\dfrac{kQ}{\\varepsilon r^2} = \\dfrac{9\\cdot 10^9\\cdot 36{,}0\\cdot 10^{-9}}{3{,}0\\cdot 0{,}06^2} = 30{,}0\\text{ kV/m}$.\n- Điện thế $V_1$ của quả cầu kim loại:\n  $$V_1 = kQ\\left[\\frac{1}{\\varepsilon}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) + \\frac{1}{R_2}\\right] = 324\\left[\\frac{1}{3}\\left(25 - 12{,}5\\right) + 12{,}5\\right] = 5400\\text{ V} = 5{,}40\\text{ kV}.$$"
      },
      {
        "id": "ch3_p4_q3",
        "num": 3,
        "source": "Phần IV – Bài 2a (Lý thuyết)",
        "level": "M2",
        "passageId": null,
        "question": "Tại mặt phân cách không chứa điện tích tự do giữa hai môi trường điện môi $\\varepsilon_1, \\varepsilon_2$, kết hợp $E_{1t} = E_{2t}$ và $\\varepsilon_1 E_{1n} = \\varepsilon_2 E_{2n}$ dẫn tới hệ thức nào sau đây đối với góc $\\alpha_1, \\alpha_2$ hợp bởi đường sức với pháp tuyến?",
        "figure": null,
        "options": [
          "$\\varepsilon_1\\sin\\alpha_1 = \\varepsilon_2\\sin\\alpha_2$.",
          "$\\varepsilon_1\\tan\\alpha_1 = \\varepsilon_2\\tan\\alpha_2$.",
          "$\\varepsilon_1\\cot\\alpha_1 = \\varepsilon_2\\cot\\alpha_2$.",
          "$\\varepsilon_1\\cos\\alpha_1 = \\varepsilon_2\\cos\\alpha_2$."
        ],
        "answer": 2,
        "explanation": "Thay $E_{it} = E_i\\sin\\alpha_i$ và $E_{in} = E_i\\cos\\alpha_i$ vào hai điều kiện biên rồi chia vế với vế:\n$$\\frac{E_1\\sin\\alpha_1}{\\varepsilon_1 E_1\\cos\\alpha_1} = \\frac{E_2\\sin\\alpha_2}{\\varepsilon_2 E_2\\cos\\alpha_2} \\implies \\frac{\\tan\\alpha_1}{\\varepsilon_1} = \\frac{\\tan\\alpha_2}{\\varepsilon_2} \\iff \\varepsilon_1\\cot\\alpha_1 = \\varepsilon_2\\cot\\alpha_2.$$"
      },
      {
        "id": "ch3_p4_q4",
        "num": 4,
        "source": "Phần IV – Bài 2b (Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Đường sức $\\vec{E}_1$ truyền từ môi trường $\\varepsilon_1 = 3{,}0$ sang môi trường $\\varepsilon_2 = 9{,}0$ qua mặt phân cách không chứa điện tích tự do với $E_1 = 120\\text{ V/m}$ và góc tới $\\alpha_1 = 30^\\circ$ hợp với pháp tuyến $\\vec{n}$ (hướng từ $1$ sang $2$, như hình vẽ). Góc khúc xạ $\\alpha_2$, độ lớn $E_2$ và mật độ điện tích liên kết mặt tổng hợp $\\sigma'_{12}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch3_p11_f18.png",
        "options": [
          "$\\alpha_2 = 60^\\circ$; $E_2 \\approx 69{,}3\\text{ V/m}$; $\\sigma'_{12} \\approx +0{,}614\\text{ nC/m}^2$.",
          "$\\alpha_2 = 45^\\circ$; $E_2 \\approx 84{,}9\\text{ V/m}$; $\\sigma'_{12} \\approx -0{,}614\\text{ nC/m}^2$.",
          "$\\alpha_2 = 60^\\circ$; $E_2 \\approx 40{,}0\\text{ V/m}$; $\\sigma'_{12} \\approx -2{,}76\\text{ nC/m}^2$.",
          "$\\alpha_2 = 60^\\circ$; $E_2 \\approx 69{,}3\\text{ V/m}$; $\\sigma'_{12} \\approx -0{,}614\\text{ nC/m}^2$."
        ],
        "answer": 3,
        "explanation": "- $\\tan\\alpha_2 = \\frac{9{,}0}{3{,}0}\\tan 30^\\circ = \\sqrt{3} \\implies \\alpha_2 = 60^\\circ$.\n- $E_{2t} = 120\\sin 30^\\circ = 60\\text{ V/m}$, $E_{2n} = \\frac{1}{3}\\cdot 120\\cos 30^\\circ = 20\\sqrt{3}\\text{ V/m} \\implies E_2 = \\sqrt{60^2 + 1200} = 40\\sqrt{3} \\approx 69{,}3\\text{ V/m}$.\n- $D_n = 3{,}0\\cdot 8{,}86\\cdot 10^{-12}\\cdot 60\\sqrt{3} \\approx 2{,}762\\text{ nC/m}^2 \\implies \\sigma'_{12} = \\left(\\frac{2}{3} - \\frac{8}{9}\\right)D_n = -\\frac{2}{9}D_n \\approx -0{,}614\\text{ nC/m}^2$."
      },
      {
        "id": "ch3_p4_q5",
        "num": 5,
        "source": "Phần IV – Bài 3a (Lý thuyết)",
        "level": "M1",
        "passageId": null,
        "question": "Biểu thức nào sau đây biểu diễn **đầy đủ và chính xác** mật độ năng lượng điện trường $w_e$ trong môi trường điện môi đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon$?",
        "figure": null,
        "options": [
          "$w_e = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 = \\dfrac{1}{2}\\vec{E}\\cdot\\vec{D} = \\dfrac{D^2}{2\\varepsilon\\varepsilon_0}$.",
          "$w_e = \\dfrac{1}{2}\\varepsilon_0 E^2 = \\dfrac{1}{2}\\vec{E}\\cdot\\vec{P} = \\dfrac{D^2}{2\\varepsilon_0}$.",
          "$w_e = \\varepsilon\\varepsilon_0 E^2 = \\vec{E}\\cdot\\vec{D}$.",
          "$w_e = \\dfrac{1}{2}\\dfrac{\\varepsilon_0}{\\varepsilon}E^2 = \\dfrac{\\varepsilon D^2}{2\\varepsilon_0}$."
        ],
        "answer": 0,
        "explanation": "Từ $W_e = \\frac{1}{2}CU^2 = \\frac{1}{2}\\left(\\frac{\\varepsilon\\varepsilon_0 S}{d}\\right)(Ed)^2$ chia cho thể tích $V = Sd$ và dùng $\\vec{D} = \\varepsilon\\varepsilon_0\\vec{E}$ thu được $w_e = \\dfrac{1}{2}\\varepsilon\\varepsilon_0 E^2 = \\dfrac{1}{2}\\vec{E}\\cdot\\vec{D} = \\dfrac{D^2}{2\\varepsilon\\varepsilon_0}$."
      },
      {
        "id": "ch3_p4_q6",
        "num": 6,
        "source": "Phần IV – Bài 3b (Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Một tụ phẳng diện tích $S = 400\\text{ cm}^2$, gồm hai lớp điện môi song song hai bản: lớp $(1)$ dày $d_1 = 2{,}0\\text{ mm}$ ($\\varepsilon_1 = 2{,}0, E_{\\text{gh},1} = 4{,}0\\text{ MV/m}$) và lớp $(2)$ dày $d_2 = 3{,}0\\text{ mm}$ ($\\varepsilon_2 = 4{,}0, E_{\\text{gh},2} = 6{,}0\\text{ MV/m}$, như hình vẽ). Điện dung $C$, hiệu điện thế đánh thủng tối đa $U_{\\max}$ và tổng năng lượng $W_e$ khi đặt $U = 5{,}00\\text{ kV}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch3_p11_f19.png",
        "options": [
          "$C \\approx 203\\text{ pF}$; $U_{\\max} = 26{,}0\\text{ kV}$; $W_e \\approx 2{,}53\\text{ mJ}$.",
          "$C \\approx 203\\text{ pF}$; $U_{\\max} = 14{,}0\\text{ kV}$; $W_e \\approx 2{,}53\\text{ mJ}$.",
          "$C \\approx 827\\text{ pF}$; $U_{\\max} = 14{,}0\\text{ kV}$; $W_e \\approx 10{,}3\\text{ mJ}$.",
          "$C \\approx 203\\text{ pF}$; $U_{\\max} = 14{,}0\\text{ kV}$; $W_e \\approx 5{,}06\\text{ mJ}$."
        ],
        "answer": 1,
        "explanation": "- Điện dung: $C = \\dfrac{\\varepsilon_0 S}{d_1/\\varepsilon_1 + d_2/\\varepsilon_2} = \\dfrac{8{,}86\\cdot 10^{-12}\\cdot 0{,}04}{1{,}0\\cdot 10^{-3} + 0{,}75\\cdot 10^{-3}} \\approx 202{,}5\\text{ pF} \\approx 203\\text{ pF}$.\n- Đánh thủng: $\\varepsilon_1 E_{\\text{gh},1} = 8 < \\varepsilon_2 E_{\\text{gh},2} = 24 \\implies$ lớp $(1)$ đánh thủng trước khi $E_1 = 4{,}0\\text{ MV/m}, E_2 = 2{,}0\\text{ MV/m} \\implies U_{\\max} = 4\\cdot 2 + 2\\cdot 3 = 14{,}0\\text{ kV}$.\n- Năng lượng tại $U = 5{,}00\\text{ kV}$: $W_e = \\frac{1}{2}CU^2 = \\frac{1}{2}\\cdot 202{,}51\\cdot 10^{-12}\\cdot 5000^2 \\approx 2{,}53\\text{ mJ}$."
      },
      {
        "id": "ch3_p4_q7",
        "num": 7,
        "source": "Phần IV – Bài 4a (Lý thuyết)",
        "level": "M1",
        "passageId": null,
        "question": "Cặp ghép nào sau đây nêu **đúng** vật liệu và ứng dụng tiêu biểu của ba loại điện môi đặc biệt (sắt điện, áp điện, nhiệt điện)?",
        "figure": null,
        "options": [
          "Sắt điện: thạch anh $\\text{SiO}_2$ (đồng hồ); Áp điện: $\\text{BaTiO}_3$ (báo cháy); Nhiệt điện: khí $\\text{N}_2$ (tụ điện).",
          "Sắt điện: thủy tinh (cảm biến hồng ngoại); Áp điện: $\\text{NaCl}$ (bộ nhớ RAM); Nhiệt điện: gốm PZT (đầu dò siêu âm).",
          "Sắt điện: $\\text{BaTiO}_3$, muối Seignette (có đômen, chu trình điện trễ, mất tính sắt điện trên $T_C$); Áp điện: thạch anh $\\text{SiO}_2$, gốm PZT (đầu dò siêu âm, thạch anh đồng hồ); Nhiệt điện: tinh thể có $\\Delta P = p\\,\\Delta T$ (cảm biến hồng ngoại, báo cháy).",
          "Cả ba loại đều chỉ tồn tại ở chất khí khi bị ion hóa mạnh."
        ],
        "answer": 2,
        "explanation": "Theo chuẩn đáp án Bài 4a: chất sắt điện ($\\text{BaTiO}_3$, muối Seignette) có đômen, chu trình điện trễ $P(E)$ và nhiệt độ Curie $T_C$; chất áp điện (thạch anh $\\text{SiO}_2$, gốm PZT) có hiệu ứng thuận/nghịch dùng trong đầu dò siêu âm, thạch anh đồng hồ, đánh lửa; chất nhiệt điện ($\\Delta P = p\\,\\Delta T$) dùng trong cảm biến hồng ngoại và báo cháy."
      },
      {
        "id": "ch3_p4_q8",
        "num": 8,
        "source": "Phần IV – Bài 4b (Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Một tụ điện phẳng gồm hai bản chữ nhật $a \\times b = 15{,}0\\text{ cm} \\times 25{,}0\\text{ cm}$, cách nhau $d = 2{,}5\\text{ mm}$, đưa tấm điện môi ($\\varepsilon = 5{,}0$) vào sâu $x = 10{,}0\\text{ cm}$ theo chiều dài $b$ (như hình vẽ). Độ lớn lực hút $F_U$ khi nối nguồn $U = 800\\text{ V}$, cùng hiệu điện thế $U'$ và lực $F_Q(x')$ nếu ngắt tụ khỏi nguồn tại $x = 10{,}0\\text{ cm}$ rồi đưa tấm đến $x' = 20{,}0\\text{ cm}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch3_p12_f20.png",
        "options": [
          "$F_U \\approx 0{,}680\\text{ mN}$; $U' \\approx 800\\text{ V}$; $F_Q(x') \\approx 0{,}680\\text{ mN}$.",
          "$F_U \\approx 1{,}36\\text{ mN}$; $U' \\approx 495\\text{ V}$; $F_Q(x') \\approx 0{,}522\\text{ mN}$.",
          "$F_U \\approx 0{,}680\\text{ mN}$; $U' \\approx 400\\text{ V}$; $F_Q(x') \\approx 0{,}170\\text{ mN}$.",
          "$F_U \\approx 0{,}680\\text{ mN}$; $U' \\approx 495\\text{ V}$; $F_Q(x') \\approx 0{,}261\\text{ mN}$."
        ],
        "answer": 3,
        "explanation": "- $\\dfrac{\\mathrm{d}C}{\\mathrm{d}x} = \\dfrac{(\\varepsilon - 1)\\varepsilon_0 a}{d} = \\dfrac{4\\cdot 8{,}86\\cdot 10^{-12}\\cdot 0{,}15}{2{,}5\\cdot 10^{-3}} = 2{,}1264\\text{ nF/m}$.\n- Khi giữ $U = 800\\text{ V}$: $F_U = \\frac{1}{2}U^2\\frac{\\mathrm{d}C}{\\mathrm{d}x} = \\frac{1}{2}\\cdot 800^2\\cdot 2{,}1264\\cdot 10^{-9} \\approx 0{,}680\\text{ mN}$.\n- Ngắt nguồn tại $x = 10\\text{ cm}$ rồi kéo đến $x' = 20\\text{ cm}$ ($Q = \\text{const}$):\n  $$\\frac{C(x)}{C(x')} = \\frac{b + 4x}{b + 4x'} = \\frac{25 + 40}{25 + 80} = \\frac{65}{105} = \\frac{13}{21}$$\n  Suy ra $U' = 800\\cdot\\frac{13}{21} \\approx 495\\text{ V}$ và $F_Q(x') = F_U\\left(\\frac{13}{21}\\right)^2 \\approx 0{,}261\\text{ mN}$."
      }
    ]
  }
});
