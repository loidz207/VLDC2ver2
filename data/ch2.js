window.VLDC2_CHAPTERS = window.VLDC2_CHAPTERS || [];
window.VLDC2_CHAPTERS.push({
  "id": "ch2",
  "order": 2,
  "chapterLabel": "Chương 2",
  "title": "Vật dẫn, Tụ điện & Năng lượng điện trường",
  "subtitle": "Chương 2 Đề cương PH1120 | Tham khảo: Halliday (11th Ed., Ch. 23–25), Giancoli (Ch. 17), Griffiths (4th Ed., Ch. 2–3) & Irodov",
  "sourceFile": "PH1120_CK_CD_VatDanTuDien_HS.pdf",
  "constants": "Cho biết: $\\pi = 3{,}14$; $g = 9{,}81\\text{ m/s}^2$; $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$; $\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ H/m}$; $e = 1{,}60 \\cdot 10^{-19}\\text{ C}$; $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9 \\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$.",
  "overview": "Chương 2 học phần PH1120 khảo sát tương tác tĩnh điện trong môi trường có vật dẫn kim loại, là cầu nối trực tiếp từ trường tĩnh điện trong chân không (Chương 1) sang điện môi (Chương 3) và mạch điện. Trọng tâm thi Cuối kỳ tập trung vào điều kiện cân bằng tĩnh điện, áp suất tĩnh điện, hiện tượng điện hưởng (vỏ cầu/vỏ trụ nối đất, màn chắn Faraday), phương pháp ảnh điện cơ bản, tính điện dung–ghép tụ–chuyển mạch bảo toàn điện tích, và năng lượng điện trường.",
  "part1": {
    "title": "PHẦN I. HỆ THỐNG KIẾN THỨC TRỌNG TÂM & LÝ THUYẾT CHUẨN THI CK (Chương 2 Đề cương PH1120)",
    "sec1_1": {
      "id": "p1_1",
      "title": "1.1. Sơ đồ hệ thống kiến thức & Bảng công thức cốt lõi",
      "mindmap": {
        "rootTitle": "VẬT DẪN TRONG ĐIỆN TRƯỜNG & TỤ ĐIỆN (CHƯƠNG 2 PH1120)",
        "rootSub": "Cân bằng tĩnh điện $\\vec{E}_{\\text{trong}} = \\vec{0} \\longrightarrow$ Điện hưởng & Tụ điện $\\longrightarrow$ Năng lượng $w_e = \\dfrac{1}{2}\\varepsilon_0 E^2$",
        "branches": [
          {
            "title": "1. Vật dẫn & Hiện tượng điện hưởng",
            "bullets": [
              "$\\vec{E}_{\\text{trong}} = \\vec{0}$, $V = \\text{const}$, $\\vec{E} \\perp$ mặt",
              "$p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$; hiệu ứng mũi nhọn",
              "Vỏ cầu nối đất & Ảnh điện $q' = -q$"
            ]
          },
          {
            "title": "2. Điện dung, Tụ điện & Chuyển mạch",
            "bullets": [
              "$C_{\\text{cầu cô lập}} = 4\\pi\\varepsilon_0 R$",
              "Tụ phẳng, tụ trụ, tụ cầu đồng tâm",
              "Ghép nối tiếp/song song/cầu & bảo toàn $q$"
            ]
          },
          {
            "title": "3. Năng lượng & Lực hút bản tụ",
            "bullets": [
              "$W_{\\text{hệ}} = \\dfrac{1}{2}\\sum q_i V_i$; $W_e = \\dfrac{1}{2}CU^2$",
              "$w_e = \\dfrac{1}{2}\\varepsilon_0 E^2$ (mọi điện trường)",
              "$F = \\dfrac{Q^2}{2\\varepsilon_0 S}$; công kéo bản $U/Q$ const"
            ]
          }
        ]
      },
      "formulaGroups": [
        {
          "groupTitle": "Bảng công thức nhóm A: Vật dẫn cân bằng tĩnh điện, Điện hưởng & Ảnh điện (1–5)",
          "rows": [
            {
              "num": 1,
              "name": "Điện trường sát bề mặt vật dẫn",
              "formula": "$E_n = \\dfrac{\\sigma}{\\varepsilon_0}\\quad (\\vec{E}_{\\text{trong}} = \\vec{0},\\; V = \\text{const})$",
              "note": "Sát mặt vật dẫn đặt trong chân không/không khí; phương $\\vec{E} \\perp$ bề mặt."
            },
            {
              "num": 2,
              "name": "Áp suất tĩnh điện bề mặt",
              "formula": "$p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0} = \\dfrac{1}{2}\\varepsilon_0 E_n^2$",
              "note": "Luôn hướng ra ngoài mặt vật dẫn (bất kể $\\sigma > 0$ hay $\\sigma < 0$)."
            },
            {
              "num": 3,
              "name": "Vật dẫn nối dây đẳng thế ở xa",
              "formula": "$V_1 = V_2 \\Rightarrow \\dfrac{q_1}{R_1} = \\dfrac{q_2}{R_2};\\quad \\dfrac{\\sigma_1}{\\sigma_2} = \\dfrac{R_2}{R_1}$",
              "note": "Hai quả cầu rất xa nhau ($\\vec{E}$ và $\\sigma$ tập trung mạnh ở nơi bán kính cong nhỏ)."
            },
            {
              "num": 4,
              "name": "Điện hưởng vỏ cầu đồng tâm",
              "formula": "$q_{\\text{trong}} = -q_{\\text{lõi}};\\quad q_{\\text{ngoài}} = q_{\\text{vỏ}} + q_{\\text{lõi}}$",
              "note": "Khi nối đất vỏ ngoài: $V_{\\text{vỏ}} = 0 \\Rightarrow q'_{\\text{ngoài}} = 0$, còn $q'_{\\text{trong}}$ không đổi."
            },
            {
              "num": 5,
              "name": "Phương pháp ảnh điện phẳng",
              "formula": "$F = \\dfrac{kq^2}{4d^2};\\quad \\sigma(r) = -\\dfrac{qd}{2\\pi(r^2 + d^2)^{3/2}}$",
              "note": "Điện tích điểm $q$ cách mặt phẳng dẫn vô hạn nối đất khoảng $d$; $W = -\\dfrac{kq^2}{4d}$."
            }
          ]
        },
        {
          "groupTitle": "Bảng công thức nhóm B: Tụ điện, Ghép tụ & Năng lượng điện trường (6–10)",
          "rows": [
            {
              "num": 6,
              "name": "Điện dung vật dẫn & Tụ phẳng",
              "formula": "$C_{\\text{cầu}} = 4\\pi\\varepsilon_0 R;\\quad C_{\\text{phẳng}} = \\dfrac{\\varepsilon_0 S}{d}$",
              "note": "$C = \\dfrac{Q}{U}$ chỉ phụ thuộc hình học và môi trường (chân không/không khí $\\varepsilon \\approx 1$)."
            },
            {
              "num": 7,
              "name": "Tụ điện trụ & Tụ điện cầu",
              "formula": "$C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon_0 \\ell}{\\ln(R_2/R_1)};\\quad C_{\\text{cầu}} = \\dfrac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1}$",
              "note": "Tụ trụ dài $\\ell \\gg R_2$; tụ cầu đồng tâm $R_1 < R_2$ ($R_2 \\to \\infty$ thu được $4\\pi\\varepsilon_0 R_1$)."
            },
            {
              "num": 8,
              "name": "Ghép tụ điện",
              "formula": "Nối tiếp: $\\dfrac{1}{C_{\\text{tđ}}} = \\sum \\dfrac{1}{C_i}$; Song song: $C_{\\text{tđ}} = \\sum C_i$",
              "note": "Cầu cân bằng khi $\\dfrac{C_1}{C_2} = \\dfrac{C_3}{C_4} \\Rightarrow U_{MN} = 0$; cầu lệch giải bằng nút thế."
            },
            {
              "num": 9,
              "name": "Năng lượng tụ & Lực hút bản tụ",
              "formula": "$W_e = \\dfrac{1}{2}CU^2 = \\dfrac{Q^2}{2C};\\quad F = \\dfrac{Q^2}{2\\varepsilon_0 S} = \\dfrac{\\varepsilon_0 S U^2}{2d^2}$",
              "note": "Khi ngắt nguồn ($Q = \\text{const}$): $A_{\\text{ng}} = \\Delta W_e$; nối nguồn: $A_{\\text{ng}} + A_{\\text{nguồn}} = \\Delta W_e$."
            },
            {
              "num": 10,
              "name": "Mật độ năng lượng điện trường",
              "formula": "$w_e = \\dfrac{1}{2}\\varepsilon_0 E^2$",
              "note": "Định xứ trong không gian có điện trường; $W_e = \\iiint_V w_e\\,\\mathrm{d}V$."
            }
          ]
        }
      ],
      "questions": [
        {
          "id": "ch2_p1_1_q1",
          "num": 1,
          "source": "Công thức #1 – Điện trường sát mặt vật dẫn",
          "level": "M1",
          "passageId": null,
          "question": "Tại một điểm ngay sát bên ngoài bề mặt của một vật dẫn kim loại đặt trong chân không có mật độ điện mặt $\\sigma = +17{,}72\\,\\mu\\text{C/m}^2$. Vectơ cường độ điện trường $\\vec{E}$ tại điểm đó có phương và độ lớn là",
          "figure": null,
          "options": [
            "vuông góc bề mặt, hướng ra ngoài, $E = 2{,}00 \\cdot 10^6\\text{ V/m}$.",
            "vuông góc bề mặt, hướng ra ngoài, $E = 1{,}00 \\cdot 10^6\\text{ V/m}$.",
            "tiếp tuyến bề mặt vật dẫn, $E = 2{,}00 \\cdot 10^6\\text{ V/m}$.",
            "vuông góc bề mặt, hướng vào trong, $E = 4{,}00 \\cdot 10^6\\text{ V/m}$."
          ],
          "answer": 0,
          "explanation": "Theo công thức #1, ngay sát bề mặt vật dẫn ở trạng thái cân bằng tĩnh điện trong chân không, $\\vec{E}$ vuông góc với bề mặt (thành phần tiếp tuyến $E_t = 0$) và có độ lớn: $$E_n = \\frac{|\\sigma|}{\\varepsilon_0} = \\frac{17{,}72 \\cdot 10^{-6}}{8{,}86 \\cdot 10^{-12}} = 2{,}00 \\cdot 10^6\\text{ V/m}.$$ Vì $\\sigma > 0$, $\\vec{E}$ hướng ra ngoài bề mặt vật dẫn. (Lưu ý tránh nhầm với $\\dfrac{\\sigma}{2\\varepsilon_0}$ của mặt phẳng vô hạn tích điện mảnh trong chân không)."
        },
        {
          "id": "ch2_p1_1_q2",
          "num": 2,
          "source": "Công thức #2 – Áp suất tĩnh điện bề mặt",
          "level": "M1",
          "passageId": null,
          "question": "Xét một vật dẫn kim loại tích điện âm ($\\sigma < 0$) đang cân bằng tĩnh điện trong chân không. Áp suất tĩnh điện $p_e$ tác dụng lên bề mặt vật dẫn có biểu thức và chiều như thế nào?",
          "figure": null,
          "options": [
            "$p_e = \\dfrac{\\sigma^2}{\\varepsilon_0}$, hướng vào trong lòng vật dẫn.",
            "$p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$, hướng vào trong lòng vật dẫn.",
            "$p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$, luôn hướng ra ngoài bề mặt vật dẫn.",
            "$p_e = \\dfrac{\\sigma^2}{\\varepsilon_0}$, luôn hướng ra ngoài bề mặt vật dẫn."
          ],
          "answer": 2,
          "explanation": "Theo công thức #2: $$p_e = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E_n^2.$$ Do các điện tích cùng dấu trên bề mặt vật dẫn luôn đẩy nhau (dù $\\sigma > 0$ hay $\\sigma < 0$), lực tĩnh điện trên mọi phần tử $\\mathrm{d}S$ và áp suất tĩnh điện $p_e$ **luôn hướng pháp tuyến ra ngoài bề mặt vật dẫn**."
        },
        {
          "id": "ch2_p1_1_q3",
          "num": 3,
          "source": "Công thức #3 – Hai quả cầu nối dây ở xa",
          "level": "M2",
          "passageId": null,
          "question": "Hai quả cầu kim loại cô lập đặt rất xa nhau có bán kính $R_2 = 3R_1$, được nối với nhau bằng một dây dẫn mảnh. Khi hệ mang điện đạt cân bằng tĩnh điện, tỉ số mật độ điện mặt $\\dfrac{\\sigma_1}{\\sigma_2}$ và tỉ số áp suất tĩnh điện $\\dfrac{p_{e1}}{p_{e2}}$ lần lượt bằng",
          "figure": null,
          "options": [
            "$\\dfrac{\\sigma_1}{\\sigma_2} = \\dfrac{1}{3}$ và $\\dfrac{p_{e1}}{p_{e2}} = \\dfrac{1}{9}$.",
            "$\\dfrac{\\sigma_1}{\\sigma_2} = 3$ và $\\dfrac{p_{e1}}{p_{e2}} = 9$.",
            "$\\dfrac{\\sigma_1}{\\sigma_2} = 3$ và $\\dfrac{p_{e1}}{p_{e2}} = 3$.",
            "$\\dfrac{\\sigma_1}{\\sigma_2} = 9$ và $\\dfrac{p_{e1}}{p_{e2}} = 81$."
          ],
          "answer": 1,
          "explanation": "Hai quả cầu nối dây ở rất xa nhau có cùng điện thế $V_1 = V_2 \\Rightarrow \\dfrac{q_1}{R_1} = \\dfrac{q_2}{R_2}$. Khi đó: $$\\frac{\\sigma_1}{\\sigma_2} = \\frac{q_1/(4\\pi R_1^2)}{q_2/(4\\pi R_2^2)} = \\frac{R_2}{R_1} = 3.$$ Vì $p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0} \\propto \\sigma^2 \\propto \\dfrac{1}{R^2}$, ta suy ra: $$\\frac{p_{e1}}{p_{e2}} = \\left(\\frac{\\sigma_1}{\\sigma_2}\\right)^2 = \\left(\\frac{R_2}{R_1}\\right)^2 = 9.$$"
        },
        {
          "id": "ch2_p1_1_q4",
          "num": 4,
          "source": "Công thức #4 – Điện hưởng vỏ cầu đồng tâm",
          "level": "M2",
          "passageId": null,
          "question": "Một quả cầu lõi mang điện tích $q_{\\text{lõi}} = +4{,}0\\,\\mu\\text{C}$ đặt đồng tâm trong một vỏ cầu kim loại rỗng có tổng điện tích $q_{\\text{vỏ}} = -1{,}0\\,\\mu\\text{C}$ (ban đầu cô lập). Sau đó nối đất vỏ cầu ngoài. Điện tích trên mặt trong $q'_{\\text{trong}}$ và mặt ngoài $q'_{\\text{ngoài}}$ của vỏ cầu sau khi nối đất lần lượt là",
          "figure": null,
          "options": [
            "$q'_{\\text{trong}} = 0$ và $q'_{\\text{ngoài}} = 0$.",
            "$q'_{\\text{trong}} = -4{,}0\\,\\mu\\text{C}$ và $q'_{\\text{ngoài}} = +3{,}0\\,\\mu\\text{C}$.",
            "$q'_{\\text{trong}} = -3{,}0\\,\\mu\\text{C}$ và $q'_{\\text{ngoài}} = 0$.",
            "$q'_{\\text{trong}} = -4{,}0\\,\\mu\\text{C}$ và $q'_{\\text{ngoài}} = 0$."
          ],
          "answer": 3,
          "explanation": "Theo công thức #4: khi vỏ cô lập thì $q_{\\text{trong}} = -q_{\\text{lõi}} = -4{,}0\\,\\mu\\text{C}$ và $q_{\\text{ngoài}} = q_{\\text{vỏ}} + q_{\\text{lõi}} = +3{,}0\\,\\mu\\text{C}$. Khi nối đất vỏ ngoài, $V_{\\text{vỏ}} = 0 \\Rightarrow q'_{\\text{ngoài}} = 0$ (điện tích mặt ngoài thoát hết xuống đất), còn $q'_{\\text{trong}} = -q_{\\text{lõi}} = -4{,}0\\,\\mu\\text{C}$ **không đổi** để bảo đảm $\\vec{E} = \\vec{0}$ trong thành vỏ kim loại."
        },
        {
          "id": "ch2_p1_1_q5",
          "num": 5,
          "source": "Công thức #5 – Phương pháp ảnh điện phẳng",
          "level": "M1",
          "passageId": null,
          "question": "Một điện tích điểm $q$ đặt trong chân không cách một mặt phẳng kim loại vô hạn nối đất một khoảng $d$. Biểu thức lực tĩnh điện $F$ tác dụng lên $q$ và thế năng tương tác $W$ giữa $q$ với mặt phẳng dẫn là",
          "figure": null,
          "options": [
            "$F = \\dfrac{kq^2}{d^2}$ và $W = -\\dfrac{kq^2}{d}$.",
            "$F = \\dfrac{kq^2}{4d^2}$ và $W = -\\dfrac{kq^2}{2d}$.",
            "$F = \\dfrac{kq^2}{4d^2}$ và $W = -\\dfrac{kq^2}{4d}$.",
            "$F = \\dfrac{kq^2}{2d^2}$ và $W = -\\dfrac{kq^2}{4d}$."
          ],
          "answer": 2,
          "explanation": "Theo công thức #5 (phương pháp ảnh điện với điện tích ảnh $q' = -q$ đặt đối xứng cách $q$ khoảng $2d$): lực hút $F = \\dfrac{k|qq'|}{(2d)^2} = \\dfrac{kq^2}{4d^2}$. Thế năng tương tác bằng một nửa thế năng cặp $(q, q')$ vì điện trường chỉ tồn tại trong một nửa không gian: $$W = -\\int_d^{\\infty} \\frac{kq^2}{4x^2}\\,\\mathrm{d}x = -\\frac{kq^2}{4d}.$$"
        },
        {
          "id": "ch2_p1_1_q6",
          "num": 6,
          "source": "Công thức #6 – Điện dung vật dẫn & Tụ phẳng",
          "level": "M1",
          "passageId": null,
          "question": "Một quả cầu kim loại cô lập đặt trong chân không có bán kính $R = 9{,}0\\text{ cm}$. Điện dung của quả cầu này là bao nhiêu, và nếu tăng điện tích của quả cầu lên gấp đôi thì điện dung thay đổi thế nào?",
          "figure": null,
          "options": [
            "$C = 10{,}0\\text{ pF}$; điện dung không đổi khi tăng điện tích lên gấp đôi.",
            "$C = 10{,}0\\text{ pF}$; điện dung tăng gấp đôi khi tăng điện tích lên gấp đôi.",
            "$C = 5{,}00\\text{ pF}$; điện dung không đổi khi tăng điện tích lên gấp đôi.",
            "$C = 20{,}0\\text{ pF}$; điện dung giảm một nửa khi tăng điện tích lên gấp đôi."
          ],
          "answer": 0,
          "explanation": "Theo công thức #6, điện dung quả cầu cô lập trong chân không là: $$C = 4\\pi\\varepsilon_0 R = \\frac{R}{k} = \\frac{0{,}09}{9 \\cdot 10^9} = 1{,}0 \\cdot 10^{-11}\\text{ F} = 10{,}0\\text{ pF}.$$ Điện dung $C = Q/U$ chỉ phụ thuộc hình học của vật dẫn và môi trường xung quanh, **không phụ thuộc** vào điện tích $Q$ hay điện thế $U$."
        },
        {
          "id": "ch2_p1_1_q7",
          "num": 7,
          "source": "Công thức #7 – Tụ điện trụ & Tụ điện cầu",
          "level": "M2",
          "passageId": null,
          "question": "Biểu thức đúng cho điện dung của tụ điện trụ đồng trục dài $\\ell \\gg R_2$ và tụ điện cầu đồng tâm ($R_1 < R_2$) đặt trong chân không lần lượt là",
          "figure": null,
          "options": [
            "$C_{\\text{trụ}} = \\dfrac{4\\pi\\varepsilon_0 \\ell}{\\ln(R_2/R_1)}$ và $C_{\\text{cầu}} = \\dfrac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 + R_1}$.",
            "$C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon_0 \\ell}{\\ln(R_2/R_1)}$ và $C_{\\text{cầu}} = \\dfrac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1}$.",
            "$C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon_0 \\ell}{R_2 - R_1}$ và $C_{\\text{cầu}} = \\dfrac{4\\pi\\varepsilon_0 R_1 R_2}{\\ln(R_2/R_1)}$.",
            "$C_{\\text{trụ}} = \\dfrac{2\\pi\\varepsilon_0 \\ell}{\\ln(R_1/R_2)}$ và $C_{\\text{cầu}} = 4\\pi\\varepsilon_0 (R_2 - R_1)$."
          ],
          "answer": 1,
          "explanation": "Theo công thức #7: $$C_{\\text{trụ}} = \\frac{2\\pi\\varepsilon_0 \\ell}{\\ln(R_2/R_1)},\\qquad C_{\\text{cầu}} = \\frac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1}.$$ Kiểm tra nhanh bằng giới hạn: với tụ cầu khi $R_2 \\to \\infty$, $\\dfrac{R_1 R_2}{R_2 - R_1} = \\dfrac{R_1}{1 - R_1/R_2} \\to R_1$, thu lại đúng $C_{\\text{cầu cô lập}} = 4\\pi\\varepsilon_0 R_1$."
        },
        {
          "id": "ch2_p1_1_q8",
          "num": 8,
          "source": "Công thức #8 – Ghép tụ điện & Mạch cầu cân bằng",
          "level": "M1",
          "passageId": null,
          "question": "Trong mạch cầu 5 tụ điện $C_1, C_2, C_3, C_4$ và tụ đường chéo $C_5$ nối giữa hai nút $M, N$ (nhánh trên $C_1 - M - C_2$, nhánh dưới $C_3 - N - C_4$), điều kiện để cầu cân bằng (không có điện tích trên $C_5$) là",
          "figure": null,
          "options": [
            "$C_1 + C_2 = C_3 + C_4$.",
            "$C_1 C_3 = C_2 C_4$.",
            "$C_1 C_2 = C_3 C_4$.",
            "$\\dfrac{C_1}{C_2} = \\dfrac{C_3}{C_4}$."
          ],
          "answer": 3,
          "explanation": "Khi $U_{MN} = 0$, ta có $U_1 = U_3$ và $U_2 = U_4$, đồng thời $q_1 = q_2$ và $q_3 = q_4 \\Rightarrow \\dfrac{U_1}{U_2} = \\dfrac{C_2}{C_1}$ và $\\dfrac{U_3}{U_4} = \\dfrac{C_4}{C_3}$. Từ đó điều kiện cầu tụ điện cân bằng là $\\dfrac{C_1}{C_2} = \\dfrac{C_3}{C_4}$ (tức $C_1 C_4 = C_2 C_3$)."
        },
        {
          "id": "ch2_p1_1_q9",
          "num": 9,
          "source": "Công thức #9 – Năng lượng tụ & Lực hút bản tụ",
          "level": "M2",
          "passageId": null,
          "question": "Biểu thức nào sau đây **không** đúng cho độ lớn lực hút tĩnh điện $F$ giữa hai bản của một tụ điện phẳng không khí (diện tích $S$, khoảng cách $d$, điện dung $C$, điện tích $Q$, hiệu điện thế $U$)?",
          "figure": null,
          "options": [
            "$F = \\dfrac{Q^2}{2\\varepsilon_0 S}$.",
            "$F = \\dfrac{\\varepsilon_0 S U^2}{2d^2}$.",
            "$F = \\dfrac{W_e}{d}$.",
            "$F = \\dfrac{Q U}{d}$."
          ],
          "answer": 3,
          "explanation": "Theo công thức #9: $F = \\dfrac{Q^2}{2\\varepsilon_0 S} = \\dfrac{\\varepsilon_0 S U^2}{2d^2}$. Vì $W_e = \\dfrac{1}{2}CU^2 = \\dfrac{\\varepsilon_0 S U^2}{2d} = \\dfrac{1}{2}QU$, ta có: $$F = \\frac{W_e}{d} = \\frac{QU}{2d}.$$ Do đó $F = \\dfrac{QU}{d}$ là **sai** (bị thừa hệ số 2 vì quên hệ số $1/2$)."
        },
        {
          "id": "ch2_p1_1_q10",
          "num": 10,
          "source": "Công thức #10 – Mật độ năng lượng điện trường",
          "level": "M1",
          "passageId": null,
          "question": "Tại một điểm trong chân không có cường độ điện trường $E = 1{,}00 \\cdot 10^5\\text{ V/m}$. Mật độ năng lượng điện trường $w_e$ tại điểm đó bằng",
          "figure": null,
          "options": [
            "$4{,}43\\text{ mJ/m}^3$.",
            "$88{,}6\\text{ mJ/m}^3$.",
            "$44{,}3\\text{ mJ/m}^3$.",
            "$22{,}2\\text{ mJ/m}^3$."
          ],
          "answer": 2,
          "explanation": "Theo công thức #10: $$w_e = \\frac{1}{2}\\varepsilon_0 E^2 = \\frac{1}{2} \\cdot 8{,}86 \\cdot 10^{-12} \\cdot (1{,}00 \\cdot 10^5)^2 = 4{,}43 \\cdot 10^{-2}\\text{ J/m}^3 = 44{,}3\\text{ mJ/m}^3.$$"
        }
      ]
    },
    "sec1_2": {
      "id": "p1_2",
      "title": "1.2. Trọng tâm Lý thuyết Tự luận chuẩn Ngân hàng Câu hỏi PH1120 (ĐHBK Hà Nội)",
      "intro": "Trong đề thi Cuối kỳ PH1120, ý a) (1,0 điểm Lý thuyết) phần Vật dẫn & Tụ điện thường hỏi về điều kiện cân bằng tĩnh điện và áp suất tĩnh điện, hiện tượng điện hưởng (màn chắn tĩnh điện), hoặc thiết lập điện dung tụ cầu/trụ và năng lượng–mật độ năng lượng điện trường.",
      "topics": [
        {
          "label": "Chủ điểm A",
          "title": "Cân bằng tĩnh điện, Phân bố điện tích bề mặt & Áp suất tĩnh điện",
          "points": [
            {
              "heading": "1. Điều kiện cân bằng tĩnh điện của vật dẫn",
              "content": "Khi các điện tích tự do trong vật dẫn đứng yên có trật tự (không có dòng điện vĩ mô):\n• Vectơ cường độ điện trường bên trong khối vật dẫn triệt tiêu: $\\vec{E}_{\\text{trong}} = \\vec{0}$ (nếu khác $\\vec{0}$, lực tĩnh điện $q\\vec{E}$ sẽ làm các electron tự do tiếp tục dịch chuyển).\n• Toàn bộ vật dẫn (cả phần đặc lẫn bề mặt) là một khối đẳng thế: $V = \\text{const}$.\n• Trên bề mặt vật dẫn, $\\vec{E}_{\\text{ngoài}}$ phải vuông góc với bề mặt ($\\vec{E}_t = \\vec{0}$), còn mọi điện tích dư chỉ phân bố ở bề mặt ngoài ($\\rho = 0$ trong lòng vật dẫn đặc, suy từ định lý Gauss)."
            },
            {
              "heading": "2. Chứng minh công thức áp suất tĩnh điện $p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$",
              "content": "Xét một phần tử diện tích rất nhỏ $\\mathrm{d}S$ mang điện tích $\\mathrm{d}q = \\sigma\\,\\mathrm{d}S$ trên bề mặt vật dẫn trong chân không. Điện trường tổng hợp tại hai điểm $A$ (ngay sát ngoài) và $B$ (ngay sát trong) là chồng chất của $\\vec{E}_1$ (do phần tử $\\mathrm{d}S$ gây ra, hướng ra ngoài ở $A$ và hướng vào trong ở $B$ với độ lớn $E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$) và $\\vec{E}_0$ (do toàn bộ phần còn lại của vật dẫn gây ra, liên tục qua $\\mathrm{d}S$).\n$$\\text{Tại } B\\text{ (trong): } E_B = E_0 - E_1 = 0 \\implies E_0 = E_1 = \\frac{\\sigma}{2\\varepsilon_0};\\qquad \\text{Tại } A\\text{ (ngoài): } E_A = E_0 + E_1 = \\frac{\\sigma}{\\varepsilon_0}.$$\nLực tĩnh điện tác dụng lên phần tử $\\mathrm{d}S$ chỉ do điện trường $\\vec{E}_0$ của phần còn lại gây ra: $\\mathrm{d}F = \\mathrm{d}q \\cdot E_0 = (\\sigma\\,\\mathrm{d}S)\\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{\\sigma^2}{2\\varepsilon_0}\\,\\mathrm{d}S$. Vậy áp suất tĩnh điện hướng ra ngoài bề mặt là:\n$$p_e = \\frac{\\mathrm{d}F}{\\mathrm{d}S} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E_A^2.$$"
            },
            {
              "heading": "3. Hiệu ứng mũi nhọn",
              "content": "Điện tích tập trung mật độ $\\sigma$ cao nhất tại các vùng bề mặt lồi có bán kính cong nhỏ (đỉnh nhọn), tạo điện trường cực mạnh làm ion hóa không khí xung quanh (gió điện, ứng dụng trong kim thu lôi và máy phát tĩnh điện Van de Graaff)."
            }
          ],
          "figure": null
        },
        {
          "label": "Chủ điểm B",
          "title": "Hiện tượng điện hưởng, Màn chắn Faraday & Phương pháp ảnh điện",
          "points": [
            {
              "heading": "1. Hiện tượng điện hưởng",
              "content": "Đặt một vật dẫn trung hòa trong điện trường ngoài, các electron tự do dịch chuyển tạo nên các điện tích cảm ứng trái dấu ở hai phía của vật dẫn cho tới khi điện trường tổng hợp bên trong vật dẫn bằng $\\vec{0}$.\n• **Điện hưởng một phần**: Một phần đường sức từ vật mang điện $A$ tới vật dẫn $B$ ($|q'| < |q_A|$).\n• **Điện hưởng toàn phần**: Vật dẫn $B$ bao bọc hoàn toàn vật mang điện $A$ trong hốc rỗng; mọi đường sức từ $A$ đều kết thúc trên mặt trong của $B$, nên theo định lý Gauss: $q_{\\text{trong}} = -q_A$."
            },
            {
              "heading": "2. Màn chắn tĩnh điện Faraday",
              "content": "Khi nối đất vỏ bọc kim loại kín, điện thế vỏ bị giữ bằng $0$, điện tích mặt ngoài thoát xuống đất ($q'_{\\text{ngoài}} = 0$), triệt tiêu hoàn toàn điện trường bên ngoài của điện tích bên trong (và ngược lại, khoang rỗng trong vỏ dẫn không bị ảnh hưởng bởi điện trường bên ngoài)."
            },
            {
              "heading": "3. Phương pháp ảnh điện cơ bản",
              "content": "Khi đặt điện tích điểm $q$ cách mặt phẳng dẫn rộng vô hạn nối đất ($V = 0$) một khoảng $d$, trong nửa không gian chứa $q$, nghiệm duy nhất của phương trình Laplace thỏa mãn điều kiện biên $V_{\\text{mặt dẫn}} = 0$ trùng với điện trường của hệ gồm điện tích thật $q$ và điện tích ảnh ảo $q' = -q$ đặt đối xứng qua mặt phẳng ở khoảng cách $-d$."
            }
          ],
          "figure": "assets/figs/ch2_custom_01.png"
        },
        {
          "label": "Chủ điểm C",
          "title": "Năng lượng Tụ điện, Mật độ năng lượng $w_e$ & So sánh $U = \\text{const}$ vs $Q = \\text{const}$",
          "points": [
            {
              "heading": "1. Thiết lập năng lượng tụ điện & mật độ năng lượng",
              "content": "Nạp tụ từ điện tích $0$ đến $Q$ bằng cách chuyển các điện lượng $\\mathrm{d}q$ qua hiệu điện thế $u(q) = q/C$: $W_e = \\int_0^Q \\dfrac{q}{C}\\,\\mathrm{d}q = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}CU^2 = \\dfrac{1}{2}QU$. Áp dụng cho tụ phẳng không khí ($C = \\dfrac{\\varepsilon_0 S}{d}$, $U = Ed$, thể tích giữa hai bản $V = Sd$):\n$$W_e = \\frac{1}{2}\\left(\\frac{\\varepsilon_0 S}{d}\\right)(Ed)^2 = \\frac{1}{2}\\varepsilon_0 E^2 \\cdot V \\implies w_e = \\frac{W_e}{V} = \\frac{1}{2}\\varepsilon_0 E^2.$$"
            },
            {
              "heading": "2. Lực hút tĩnh điện giữa hai bản tụ phẳng",
              "content": "Điện trường do riêng một bản tụ gây ra là $E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$, nên lực hút lên bản kia mang điện $Q = \\sigma S$ là:\n$$F = Q E_1 = \\frac{Q^2}{2\\varepsilon_0 S} = \\frac{\\varepsilon_0 S U^2}{2d^2} = w_e S.$$"
            }
          ],
          "figure": null
        }
      ],
      "summaryTable": {
        "caption": "So sánh biến đổi các đại lượng của tụ phẳng khi tăng khoảng cách bản tụ $d \\to kd$ ($k > 1$)",
        "headers": [
          "Đại lượng khi tăng $d \\to kd$",
          "Chế độ 1: Ngắt khỏi nguồn ($Q = \\text{const}$)",
          "Chế độ 2: Vẫn nối nguồn ($U = \\text{const}$)"
        ],
        "rows": [
          [
            "Điện dung $C$ & Điện tích $Q$",
            "$C' = C/k;\\quad Q' = Q$ (không đổi)",
            "$C' = C/k;\\quad Q' = Q/k$ ($\\Delta Q < 0$ trả về nguồn)"
          ],
          [
            "Hiệu điện thế $U$ & Điện trường $E$",
            "$U' = kU;\\quad E' = \\dfrac{\\sigma}{\\varepsilon_0} = E$ (không đổi)",
            "$U' = U;\\quad E' = E/k$ (giảm $k$ lần)"
          ],
          [
            "Lực hút bản tụ $F$",
            "$F' = \\dfrac{Q^2}{2\\varepsilon_0 S} = F$ (không đổi)",
            "$F' = \\dfrac{F}{k^2}$ (giảm $k^2$ lần)"
          ],
          [
            "Năng lượng tụ $W_e$ & Công nguồn",
            "$W' = kW_e$ (tăng); $\\quad A_{\\text{nguồn}} = 0$",
            "$W' = W_e/k$ (giảm); $\\quad A_{\\text{nguồn}} = U\\Delta Q < 0$"
          ],
          [
            "Công ngoại lực kéo giãn $A_{\\text{ng}}$",
            "$A_{\\text{ng}} = \\Delta W_e = (k - 1)W_e > 0$",
            "$A_{\\text{ng}} = \\Delta W_e - A_{\\text{nguồn}} = \\left(1 - \\dfrac{1}{k}\\right)W_e > 0$"
          ]
        ]
      },
      "questions": [
        {
          "id": "ch2_p1_2_q1",
          "num": 1,
          "source": "Chủ điểm A – Điều kiện cân bằng tĩnh điện",
          "level": "M1",
          "passageId": null,
          "question": "Tại sao mọi điện tích dư trên một vật dẫn kim loại đặc ở trạng thái cân bằng tĩnh điện chỉ phân bố trên bề mặt ngoài mà mật độ điện khối $\\rho = 0$ ở mọi điểm bên trong?",
          "figure": null,
          "options": [
            "Vì bên trong vật dẫn $\\vec{E}_{\\text{trong}} = \\vec{0}$, áp dụng định lý Gauss cho mọi mặt kín nằm hoàn toàn trong vật dẫn thu được $\\sum q_{\\text{trong}} = 0 \\Rightarrow \\rho = 0$.",
            "Vì trọng lực đẩy các electron tự do rơi ra phía bề mặt ngoài của vật dẫn.",
            "Vì điện thế bên trong vật dẫn luôn bằng không nên không thể chứa điện tích.",
            "Vì các ion dương mạng tinh thể hút toàn bộ điện tích dư ra ngoài bề mặt."
          ],
          "answer": 0,
          "explanation": "Ở cân bằng tĩnh điện, $\\vec{E}_{\\text{trong}} = \\vec{0}$ tại mọi điểm bên trong phần đặc của vật dẫn. Chọn một mặt kín bất kỳ $(S)$ nằm hoàn toàn bên trong vật dẫn, thông lượng điện trường $\\oint_{(S)} \\vec{E}\\cdot\\mathrm{d}\\vec{S} = 0$. Theo định lý Gauss, $\\sum q_{\\text{bên trong}} = \\varepsilon_0 \\Phi_E = 0$ với mọi thể tích con, suy ra $\\rho = 0$ và mọi điện tích dư chỉ nằm trên mặt ngoài."
        },
        {
          "id": "ch2_p1_2_q2",
          "num": 2,
          "source": "Chủ điểm A – Chứng minh áp suất tĩnh điện",
          "level": "M2",
          "passageId": null,
          "question": "Trong phép chứng minh công thức áp suất tĩnh điện $p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$, ta tách điện trường tại hai điểm $A$ (sát ngoài) và $B$ (sát trong) thành chồng chất của $\\vec{E}_1$ (do phần tử $\\mathrm{d}S$ gây ra) và $\\vec{E}_0$ (do phần còn lại của vật dẫn gây ra). Khẳng định nào sau đây đúng?",
          "figure": null,
          "options": [
            "$E_1 = \\dfrac{\\sigma}{\\varepsilon_0}$ và $E_0 = 0$; lực trên $\\mathrm{d}S$ do $\\vec{E}_1$ gây ra.",
            "$E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$ và $E_0 = \\dfrac{\\sigma}{2\\varepsilon_0}$; lực trên $\\mathrm{d}S$ chỉ do $\\vec{E}_0$ gây ra.",
            "$E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$ và $E_0 = \\dfrac{\\sigma}{\\varepsilon_0}$; lực trên $\\mathrm{d}S$ do $\\vec{E}_0 + \\vec{E}_1$ gây ra.",
            "$E_1 = 0$ và $E_0 = \\dfrac{\\sigma}{\\varepsilon_0}$; lực trên $\\mathrm{d}S$ do $\\vec{E}_0$ gây ra."
          ],
          "answer": 1,
          "explanation": "Phần tử rất nhỏ $\\mathrm{d}S$ coi như mặt phẳng tích điện đều gây ra $E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$ ở cả hai phía (hướng ra ngoài tại $A$, vào trong tại $B$). Tại $B$ (trong vật dẫn): $E_B = E_0 - E_1 = 0 \\Rightarrow E_0 = E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$. Vì điện tích $\\mathrm{d}q = \\sigma\\,\\mathrm{d}S$ không tự tác dụng lực lên chính nó nên $\\mathrm{d}F = \\mathrm{d}q \\cdot E_0 = \\dfrac{\\sigma^2}{2\\varepsilon_0}\\,\\mathrm{d}S$."
        },
        {
          "id": "ch2_p1_2_q3",
          "num": 3,
          "source": "Chủ điểm A – Hiệu ứng mũi nhọn",
          "level": "M1",
          "passageId": null,
          "question": "Hiệu ứng mũi nhọn trên vật dẫn tích điện được giải thích dựa trên tính chất nào sau đây?",
          "figure": null,
          "options": [
            "Mật độ điện mặt $\\sigma$ tập trung lớn nhất tại các vùng bề mặt lõm.",
            "Điện thế $V$ tại đầu mũi nhọn cao hơn rất nhiều so với phần thân vật dẫn.",
            "Mật độ điện mặt $\\sigma$ và cường độ điện trường sát bề mặt $E$ lớn nhất tại các vùng bề mặt lồi có bán kính cong nhỏ, dễ ion hóa không khí tạo gió điện.",
            "Áp suất tĩnh điện tại đầu mũi nhọn bằng không nên điện tích dồn về đó."
          ],
          "answer": 2,
          "explanation": "Toàn bộ vật dẫn là một khối đẳng thế ($V = \\text{const}$), nên tại các vùng lồi có bán kính cong $R$ nhỏ, mật độ điện mặt $\\sigma \\propto 1/R$ và cường độ điện trường $E = \\sigma/\\varepsilon_0 \\propto 1/R$ rất lớn. Khi $E$ vượt quá điện trường đánh thủng không khí, không khí bị ion hóa tạo gió điện (ứng dụng trong kim thu lôi và máy phát tĩnh điện Van de Graaff)."
        },
        {
          "id": "ch2_p1_2_q4",
          "num": 4,
          "source": "Chủ điểm B – Điện hưởng một phần & toàn phần",
          "level": "M1",
          "passageId": null,
          "question": "Phát biểu nào sau đây phân biệt **đúng** giữa điện hưởng một phần và điện hưởng toàn phần khi đưa vật mang điện $A$ (điện tích $q_A$) lại gần hoặc vào trong vật dẫn $B$?",
          "figure": null,
          "options": [
            "Điện hưởng một phần có $|q'| = |q_A|$; điện hưởng toàn phần có $|q'| > |q_A|$.",
            "Trong điện hưởng toàn phần, điện tích cảm ứng trên mặt ngoài của $B$ luôn bằng $0$ ngay cả khi $B$ cô lập.",
            "Điện hưởng toàn phần xảy ra khi $A$ chạm trực tiếp vào $B$.",
            "Điện hưởng một phần chỉ có một phần đường sức từ $A$ đến $B$ nên $|q'| < |q_A|$; điện hưởng toàn phần khi $B$ bao bọc hoàn toàn $A$ trong hốc rỗng nên $q_{\\text{trong}} = -q_A$."
          ],
          "answer": 3,
          "explanation": "Trong điện hưởng một phần, chỉ một phần đường sức từ $A$ kết thúc trên $B$ nên độ lớn điện tích cảm ứng $|q'| < |q_A|$. Trong điện hưởng toàn phần, $B$ bao kín $A$ nên mọi đường sức xuất phát từ $A$ đều kết thúc trên mặt trong của $B$; theo định lý Gauss trong thành vỏ dẫn ($\\vec{E} = \\vec{0}$), ta luôn có $q_{\\text{trong}} = -q_A$."
        },
        {
          "id": "ch2_p1_2_q5",
          "num": 5,
          "source": "Chủ điểm B – Màn chắn tĩnh điện Faraday",
          "level": "M2",
          "passageId": null,
          "question": "Đặt một vật mang điện $+q$ vào bên trong khoang rỗng của một vỏ kim loại kín rồi **nối đất** vỏ kim loại đó (màn chắn Faraday). Nhận định nào sau đây đúng?",
          "figure": null,
          "options": [
            "Điện trường bên trong khoang rỗng triệt tiêu hoàn toàn ($\\vec{E}_{\\text{hốc}} = \\vec{0}$).",
            "Điện tích mặt ngoài vỏ thoát xuống đất ($q'_{\\text{ngoài}} = 0$), triệt tiêu hoàn toàn điện trường bên ngoài vỏ do $+q$ gây ra.",
            "Cả điện tích mặt trong và mặt ngoài vỏ đều bằng $0$.",
            "Điện thế của vật mang điện $+q$ cũng bị hạ về $0$."
          ],
          "answer": 1,
          "explanation": "Khi nối đất vỏ kín: $V_{\\text{vỏ}} = 0 \\Rightarrow q'_{\\text{ngoài}} = 0$, nên ngoài vỏ hoàn toàn không có điện trường ($\\vec{E}_{\\text{ngoài}} = \\vec{0}$). Tuy nhiên bên trong khoang rỗng vẫn có điện tích $+q$ và mặt trong vẫn có $q'_{\\text{trong}} = -q$, nên $\\vec{E}_{\\text{hốc}} \\neq \\vec{0}$ và điện thế vật $+q$ vẫn dương."
        },
        {
          "id": "ch2_p1_2_q6",
          "num": 6,
          "source": "Chủ điểm B – Cơ sở phương pháp ảnh điện",
          "level": "M2",
          "passageId": null,
          "question": "Khi áp dụng phương pháp ảnh điện cho điện tích điểm $q$ đặt cách mặt phẳng kim loại vô hạn nối đất khoảng $d$ (thay mặt phẳng dẫn bằng ảnh ảo $q' = -q$ đối xứng ở $-d$), miền không gian nào có điện trường trùng với điện trường của cặp điện tích $(q, q')$?",
          "figure": null,
          "options": [
            "Chỉ trong nửa không gian chứa điện tích thật $q$ (phía bên kia là vật dẫn nên $\\vec{E} = \\vec{0}$).",
            "Toàn bộ không gian ở cả hai phía của mặt phẳng dẫn.",
            "Chỉ trong nửa không gian chứa điện tích ảnh $q'$.",
            "Chỉ tại đúng các điểm nằm trên mặt phẳng dẫn."
          ],
          "answer": 0,
          "explanation": "Theo định lý duy nhất nghiệm của phương trình Laplace, điện thế của cặp $(q, q')$ thỏa mãn đúng điều kiện biên $V = 0$ trên mặt phẳng dẫn và tại vô cùng, nên nghiệm **trùng khớp hoàn toàn trong nửa không gian chứa điện tích thật $q$**. Trong nửa không gian còn lại (bên trong khối kim loại nối đất), $\\vec{E} = \\vec{0}$ và $V = 0$."
        },
        {
          "id": "ch2_p1_2_q7",
          "num": 7,
          "source": "Chủ điểm C – So sánh chế độ Q = const",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng không khí được nạp điện rồi **ngắt khỏi nguồn** ($Q = \\text{const}$). Khi kéo chậm hai bản tụ ra xa sao cho khoảng cách tăng lên $k$ lần ($d' = kd$, $k > 1$), đại lượng nào sau đây **không đổi**?",
          "figure": null,
          "options": [
            "Hiệu điện thế $U$ và năng lượng $W_e$.",
            "Điện dung $C$ và cường độ điện trường $E$.",
            "Cường độ điện trường $E$ và lực hút tĩnh điện $F$ giữa hai bản tụ.",
            "Điện dung $C$ và lực hút tĩnh điện $F$."
          ],
          "answer": 2,
          "explanation": "Khi ngắt khỏi nguồn ($Q = \\text{const}$): $C' = C/k$ giảm $k$ lần; $U' = Q/C' = kU$ tăng $k$ lần; $W'_e = Q^2/(2C') = kW_e$ tăng $k$ lần. Trong khi đó $\\sigma = Q/S$ không đổi nên $E' = \\sigma/\\varepsilon_0 = E$ và $F' = \\dfrac{Q^2}{2\\varepsilon_0 S} = F$ **không đổi**."
        },
        {
          "id": "ch2_p1_2_q8",
          "num": 8,
          "source": "Chủ điểm C – So sánh chế độ U = const",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng không khí đang có năng lượng $W_e$, **vẫn nối thường xuyên với nguồn không đổi** ($U = \\text{const}$). Khi kéo chậm hai bản tụ ra xa sao cho khoảng cách tăng lên $k$ lần ($d' = kd$, $k > 1$), lực hút bản tụ $F'$ và công của ngoại lực $A_{\\text{ng}}$ lần lượt bằng",
          "figure": null,
          "options": [
            "$F' = \\dfrac{F}{k}$ và $A_{\\text{ng}} = -\\left(1 - \\dfrac{1}{k}\\right)W_e$.",
            "$F' = F$ và $A_{\\text{ng}} = \\left(1 - \\dfrac{1}{k}\\right)W_e$.",
            "$F' = \\dfrac{F}{k^2}$ và $A_{\\text{ng}} = (k - 1)W_e$.",
            "$F' = \\dfrac{F}{k^2}$ và $A_{\\text{ng}} = +\\left(1 - \\dfrac{1}{k}\\right)W_e$."
          ],
          "answer": 3,
          "explanation": "Khi giữ $U = \\text{const}$: $F = \\dfrac{\\varepsilon_0 S U^2}{2d^2} \\propto \\dfrac{1}{d^2} \\Rightarrow F' = \\dfrac{F}{k^2}$. Ta có $C' = C/k$, $W'_e = W_e/k \\Rightarrow \\Delta W_e = \\left(\\dfrac{1}{k} - 1\\right)W_e$. Điện tích biến thiên $\\Delta Q = (C' - C)U = \\left(\\dfrac{1}{k} - 1\\right)Q \\Rightarrow A_{\\text{nguồn}} = U\\Delta Q = 2\\left(\\dfrac{1}{k} - 1\\right)W_e$. Do đó công ngoại lực kéo giãn là: $$A_{\\text{ng}} = \\Delta W_e - A_{\\text{nguồn}} = +\\left(1 - \\frac{1}{k}\\right)W_e > 0.$$"
        }
      ]
    },
    "sec1_3": {
      "id": "p1_3",
      "title": "1.3. Cảnh báo 6 bẫy tư duy kinh điển từ đề thi & giáo trình quốc tế",
      "traps": [
        {
          "num": 1,
          "title": "Bẫy điện trường trong hốc rỗng vật dẫn",
          "source": "Halliday Ch. 24–25 & Giancoli Ch. 17",
          "detail": "$\\vec{E}_{\\text{trong vật dẫn}} = \\vec{0}$ chỉ đúng cho **phần thịt kim loại**; bên trong một hốc rỗng, $\\vec{E}_{\\text{hốc}} = \\vec{0}$ chỉ khi trong hốc **không chứa điện tích nào**. Nếu có điện tích $+q$ đặt trong hốc thì trong hốc vẫn có $\\vec{E} \\neq \\vec{0}$!"
        },
        {
          "num": 2,
          "title": "Bẫy thiếu hệ số 1/2 ở áp suất tĩnh điện và lực hút bản tụ",
          "source": "Halliday Ch. 24–25 & Giancoli Ch. 17",
          "detail": "Rất nhiều sinh viên viết $F = Q E_{\\text{tổng}} = \\sigma E_{\\text{ngoài}} S = \\dfrac{\\sigma^2}{\\varepsilon_0}S$ (**sai gấp đôi!**). Nguyên nhân là điện tích không tự tác dụng lực lên chính nó; lực tác dụng lên bản tụ hoặc phần tử $\\mathrm{d}S$ chỉ do điện trường của phần còn lại $E_0 = \\dfrac{E_{\\text{tổng}}}{2} = \\dfrac{\\sigma}{2\\varepsilon_0}$ gây ra."
        },
        {
          "num": 3,
          "title": "Bẫy nối đất vỏ cầu bọc điện tích +q",
          "source": "Halliday Ch. 24–25 & Giancoli Ch. 17",
          "detail": "Nối đất vỏ cầu **không làm điện tích mặt trong $q_{\\text{trong}}$ biến mất!** Theo định lý Gauss, $q_{\\text{trong}} = -q$ vẫn giữ nguyên để giữ $\\vec{E} = \\vec{0}$ trong thành vỏ; nối đất chỉ làm $V_{\\text{vỏ}} = 0 \\Rightarrow q_{\\text{ngoài}} = 0$."
        },
        {
          "num": 4,
          "title": "Bẫy thừa số 4 trong năng lượng ảnh điện",
          "source": "Griffiths Ch. 3 & PH1120",
          "detail": "Điện tích $q$ đặt cách mặt phẳng dẫn nối đất khoảng $d$ chịu lực $F = \\dfrac{kq^2}{(2d)^2}$, nhưng công kéo $q$ ra xa vô cùng (âm của thế năng tương tác) là $W = -\\dfrac{kq^2}{4d}$ chứ **không phải** $-\\dfrac{kq^2}{2d}$ (vì điện trường chỉ tồn tại ở một nửa không gian, không tồn tại bên trong vật dẫn!)."
        },
        {
          "num": 5,
          "title": "Bẫy công ngoại lực khi kéo giãn tụ nối nguồn (U = const)",
          "source": "Halliday Ch. 25 & Giancoli Ch. 17",
          "detail": "Khi tăng khoảng cách bản tụ mà vẫn nối nguồn, năng lượng tụ **giảm** ($\\Delta W_e < 0$), nhưng ngoại lực **vẫn thực hiện công dương** ($A_{\\text{ng}} > 0$) vì hai bản hút nhau; phần năng lượng tụ giảm cùng công ngoại lực đã trả ngược lại cho nguồn điện ($A_{\\text{nguồn}} = U\\Delta Q < 0$)."
        },
        {
          "num": 6,
          "title": "Bẫy bảo toàn điện tích khi chuyển khóa tụ điện",
          "source": "Halliday Ch. 25 & Giancoli Ch. 17",
          "detail": "Khi nối song song hai tụ đã tích điện, phải xét kỹ **hai bản nối vào cùng một nút mang điện tích cùng dấu hay trái dấu** ($Q_{\\text{nút}} = q_1 + q_2$ hay $q_1 - q_2$), và năng lượng tụ **luôn giảm** (phần chênh lệch $\\Delta W > 0$ tỏa nhiệt trên dây nối và bức xạ điện từ)."
        }
      ],
      "questions": [
        {
          "id": "ch2_p1_3_q1",
          "num": 1,
          "source": "Phá Bẫy #1 – Điện trường trong hốc rỗng vật dẫn",
          "level": "M2",
          "passageId": null,
          "question": "Một khối kim loại trung hòa có một hốc rỗng ở bên trong. Đặt một điện tích điểm $+q$ nằm lơ lửng trong hốc rỗng (không chạm vào thành hốc). Sau khi hệ đạt cân bằng tĩnh điện, phát biểu nào sau đây đúng?",
          "figure": null,
          "options": [
            "Điện trường bằng $\\vec{0}$ tại mọi điểm kể cả bên trong hốc rỗng lẫn phần thịt kim loại.",
            "Điện trường bằng $\\vec{0}$ trong phần thịt kim loại, nhưng khác $\\vec{0}$ bên trong hốc rỗng.",
            "Điện trường khác $\\vec{0}$ cả trong hốc rỗng lẫn trong phần thịt kim loại.",
            "Điện tích cảm ứng trên mặt thành hốc bằng $0$ vì hốc nằm bên trong vật dẫn."
          ],
          "answer": 1,
          "explanation": "**Phá Bẫy #1:** Điều kiện $\\vec{E} = \\vec{0}$ chỉ áp dụng cho phần vật liệu dẫn (thịt kim loại). Bên trong hốc rỗng có chứa điện tích $+q$ nên các đường sức điện trường xuất phát từ $+q$ và kết thúc trên điện tích cảm ứng $q_{\\text{trong}} = -q$ ở mặt thành hốc, do đó $\\vec{E}_{\\text{hốc}} \\neq \\vec{0}$."
        },
        {
          "id": "ch2_p1_3_q2",
          "num": 2,
          "source": "Phá Bẫy #2 – Thiếu hệ số 1/2 ở lực hút bản tụ",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng không khí có diện tích mỗi bản $S = 200\\text{ cm}^2$, mang điện tích $Q = 4{,}0\\,\\mu\\text{C}$. Độ lớn lực hút tĩnh điện $F$ giữa hai bản tụ xấp xỉ bằng",
          "figure": null,
          "options": [
            "$90{,}3\\text{ N}$.",
            "$181\\text{ N}$.",
            "$22{,}6\\text{ N}$.",
            "$45{,}1\\text{ N}$."
          ],
          "answer": 3,
          "explanation": "**Phá Bẫy #2:** Cường độ điện trường tổng giữa hai bản là $E = \\dfrac{\\sigma}{\\varepsilon_0}$, nhưng bản tụ không tự tác dụng lực lên chính nó; lực hút lên bản kia chỉ do điện trường của riêng một bản $E_1 = \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{Q}{2\\varepsilon_0 S}$ gây ra: $$F = Q E_1 = \\frac{Q^2}{2\\varepsilon_0 S} = \\frac{(4{,}0 \\cdot 10^{-6})^2}{2 \\cdot 8{,}86 \\cdot 10^{-12} \\cdot 200 \\cdot 10^{-4}} \\approx 45{,}1\\text{ N}.$$ (Nếu quên hệ số $1/2$ sẽ chọn nhầm đáp án bẫy $90{,}3\\text{ N}$)."
        },
        {
          "id": "ch2_p1_3_q3",
          "num": 3,
          "source": "Phá Bẫy #3 – Nối đất vỏ cầu bọc điện tích +q",
          "level": "M2",
          "passageId": null,
          "question": "Một điện tích $+q$ đặt tại tâm một vỏ cầu kim loại rỗng (ban đầu cô lập, trung hòa điện). Nếu dùng dây dẫn nối đất mặt ngoài của vỏ cầu thì điều gì xảy ra với điện tích mặt trong $q_{\\text{trong}}$ và mặt ngoài $q_{\\text{ngoài}}$ của vỏ cầu?",
          "figure": null,
          "options": [
            "Cả $q_{\\text{trong}}$ và $q_{\\text{ngoài}}$ đều chạy xuống đất và trở về $0$.",
            "$q_{\\text{trong}} = 0$, còn $q_{\\text{ngoài}} = -q$.",
            "$q_{\\text{trong}} = -q$ vẫn giữ nguyên, còn $q_{\\text{ngoài}}$ thoát xuống đất trở về $0$.",
            "$q_{\\text{trong}} = +q$ và $q_{\\text{ngoài}} = -q$."
          ],
          "answer": 2,
          "explanation": "**Phá Bẫy #3:** Khi nối đất vỏ cầu, điện thế của vỏ bị giữ bằng $V_{\\text{vỏ}} = 0$, buộc điện tích mặt ngoài $q'_{\\text{ngoài}} = 0$ (để $E = 0$ ngoài vỏ). Tuy nhiên theo định lý Gauss cho mặt cầu nằm trong thành kim loại của vỏ ($\\vec{E} = \\vec{0}$), ta vẫn phải có $q + q'_{\\text{trong}} = 0 \\Rightarrow q'_{\\text{trong}} = -q$ **không hề biến mất**."
        },
        {
          "id": "ch2_p1_3_q4",
          "num": 4,
          "source": "Phá Bẫy #4 – Thừa số 4 trong năng lượng ảnh điện",
          "level": "M2",
          "passageId": null,
          "question": "Đặt một điện tích điểm $q = +2{,}0\\,\\mu\\text{C}$ trong không khí cách một mặt phẳng kim loại vô hạn nối đất một khoảng $d = 20{,}0\\text{ cm}$. Công tối thiểu của ngoại lực cần thực hiện để đưa chậm $q$ ra xa vô cùng bằng",
          "figure": null,
          "options": [
            "$45{,}0\\text{ mJ}$.",
            "$90{,}0\\text{ mJ}$.",
            "$180\\text{ mJ}$.",
            "$22{,}5\\text{ mJ}$."
          ],
          "answer": 0,
          "explanation": "**Phá Bẫy #4:** Ở khoảng cách $x$ bất kỳ, lực hút lên $q$ là $F(x) = \\dfrac{kq^2}{4x^2}$. Công tối thiểu của ngoại lực để thắng lực hút đưa $q$ từ $x = d$ ra $x = \\infty$ là: $$A_{\\text{ng}} = \\int_d^\\infty \\frac{kq^2}{4x^2}\\,\\mathrm{d}x = +\\frac{kq^2}{4d} = \\frac{9 \\cdot 10^9 \\cdot (2{,}0 \\cdot 10^{-6})^2}{4 \\cdot 0{,}20} = 0{,}045\\text{ J} = 45{,}0\\text{ mJ}.$$ (Đáp án bẫy $90{,}0\\text{ mJ}$ xuất phát từ việc nhầm $W = -\\dfrac{kq^2}{2d}$ của hai điện tích thật)."
        },
        {
          "id": "ch2_p1_3_q5",
          "num": 5,
          "source": "Phá Bẫy #5 – Dấu công ngoại lực khi kéo tụ nối nguồn",
          "level": "M2",
          "passageId": null,
          "question": "Một tụ điện phẳng không khí đang **mắc thường xuyên vào nguồn một chiều $U = \\text{const}$**. Kéo chậm hai bản tụ ra xa nhau. Về dấu của độ biến thiên năng lượng tụ $\\Delta W_e$, công ngoại lực $A_{\\text{ng}}$ và công của nguồn điện $A_{\\text{nguồn}}$, bộ dấu nào sau đây đúng?",
          "figure": null,
          "options": [
            "$\\Delta W_e < 0$, $A_{\\text{ng}} < 0$, $A_{\\text{nguồn}} = 0$.",
            "$\\Delta W_e < 0$, $A_{\\text{ng}} > 0$, $A_{\\text{nguồn}} < 0$.",
            "$\\Delta W_e > 0$, $A_{\\text{ng}} > 0$, $A_{\\text{nguồn}} > 0$.",
            "$\\Delta W_e < 0$, $A_{\\text{ng}} > 0$, $A_{\\text{nguồn}} > 0$."
          ],
          "answer": 1,
          "explanation": "**Phá Bẫy #5:** Khi tăng $d$ với $U = \\text{const}$: $C$ giảm nên $W_e = \\dfrac{1}{2}CU^2$ giảm ($\\Delta W_e < 0$). Tuy nhiên hai bản tụ tích điện trái dấu luôn hút nhau, nên để kéo chúng ra xa, ngoại lực phải kéo cùng chiều dịch chuyển $\\Rightarrow A_{\\text{ng}} > 0$. Đồng thời $Q = CU$ giảm ($\\Delta Q < 0$, điện tích chạy ngược về nguồn) nên $A_{\\text{nguồn}} = U\\Delta Q < 0$ (nguồn nhận lại năng lượng bằng $A_{\\text{ng}} + |\\Delta W_e|$)."
        },
        {
          "id": "ch2_p1_3_q6",
          "num": 6,
          "source": "Phá Bẫy #6 – Nối ngược cực & thất thoát năng lượng",
          "level": "M2",
          "passageId": null,
          "question": "Hai tụ điện giống hệt nhau có cùng điện dung $C$ được tích điện đến cùng hiệu điện thế $U_0$, rồi ngắt khỏi nguồn. Sau đó nối **bản dương của tụ này với bản âm của tụ kia** thành mạch kín. Hiệu điện thế sau cân bằng $U'$ và nhiệt lượng tỏa ra trên dây nối $Q_{\\text{tỏa}}$ bằng",
          "figure": null,
          "options": [
            "$U' = U_0$ và $Q_{\\text{tỏa}} = 0$.",
            "$U' = \\dfrac{U_0}{2}$ và $Q_{\\text{tỏa}} = \\dfrac{1}{2}CU_0^2$.",
            "$U' = 0$ và $Q_{\\text{tỏa}} = CU_0^2$.",
            "$U' = 0$ và $Q_{\\text{tỏa}} = 0$."
          ],
          "answer": 2,
          "explanation": "**Phá Bẫy #6:** Khi nối ngược cực (bản $+$ với bản $-$), tổng đại số điện tích trên cụm bản nối vào cùng một nút là $Q_{\\text{nút}} = q_1 - q_2 = CU_0 - CU_0 = 0$. Do đó $U' = \\dfrac{|q_1 - q_2|}{2C} = 0$ và năng lượng sau $W_{\\text{sau}} = 0$. Toàn bộ năng lượng tĩnh điện ban đầu $W_{\\text{đầu}} = 2 \\cdot \\dfrac{1}{2}CU_0^2 = CU_0^2$ đã chuyển hóa thành nhiệt lượng trên dây nối (và bức xạ điện từ): $Q_{\\text{tỏa}} = W_{\\text{đầu}} - W_{\\text{sau}} = CU_0^2$."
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
        "title": "Dạng 1: Vật dẫn cân bằng tĩnh điện, mật độ điện mặt & áp suất tĩnh điện",
        "methods": [
          "**Hai quả cầu nối dây mảnh ở rất xa nhau**: Khi cân bằng tĩnh điện, điện thế bằng nhau ($V_1 = V_2 \\Rightarrow \\dfrac{q_1}{R_1} = \\dfrac{q_2}{R_2}$) và tổng điện tích bảo toàn ($q_1 + q_2 = Q_{\\text{tổng}}$). Từ đó mật độ điện mặt $\\sigma \\propto \\dfrac{1}{R}$, cường độ điện trường sát bề mặt $E = \\dfrac{\\sigma}{\\varepsilon_0} \\propto \\dfrac{1}{R}$, và áp suất tĩnh điện $p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0} \\propto \\dfrac{1}{R^2}$.",
          "**Áp suất tĩnh điện trên mặt vật dẫn**: $p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0} = \\dfrac{1}{2}\\varepsilon_0 E_{\\text{mặt}}^2$ luôn hướng pháp tuyến ra ngoài bề mặt. Lực đẩy giữa hai nửa bán cầu tích điện đều bằng tích phân hình chiếu $\\mathrm{d}F_z = p_e\\,\\mathrm{d}S\\cos\\theta = p_e\\,\\mathrm{d}S_\\perp \\Rightarrow F = p_e \\cdot \\pi R^2$."
        ],
        "questions": [
          {
            "id": "ch2_p2_d1_q1",
            "num": 1,
            "source": "Ví dụ 1 [Halliday Ch. 24 – P62]",
            "level": "M2",
            "passageId": null,
            "question": "Hai quả cầu kim loại đặc bán kính $R_1 = 4{,}0\\text{ cm}$ và $R_2 = 12{,}0\\text{ cm}$ đặt cách nhau rất xa trong không khí. Ban đầu quả cầu 1 mang điện tích $q_0 = +8{,}0\\text{ nC}$, quả cầu 2 chưa mang điện. Nối hai quả cầu bằng một dây dẫn mảnh rất dài. Khi đạt cân bằng tĩnh điện, điện tích $q_1, q_2$, điện thế chung $V$ và cường độ điện trường sát bề mặt $E_1$ lần lượt bằng",
            "figure": "assets/figs/ch2_custom_02.png",
            "options": [
              "$q_1 = 2{,}0\\text{ nC};\\; q_2 = 6{,}0\\text{ nC};\\; V = 450\\text{ V};\\; E_1 = 11{,}25\\text{ kV/m}$.",
              "$q_1 = 4{,}0\\text{ nC};\\; q_2 = 4{,}0\\text{ nC};\\; V = 900\\text{ V};\\; E_1 = 22{,}5\\text{ kV/m}$.",
              "$q_1 = 6{,}0\\text{ nC};\\; q_2 = 2{,}0\\text{ nC};\\; V = 1350\\text{ V};\\; E_1 = 33{,}75\\text{ kV/m}$.",
              "$q_1 = 2{,}0\\text{ nC};\\; q_2 = 6{,}0\\text{ nC};\\; V = 900\\text{ V};\\; E_1 = 3{,}75\\text{ kV/m}$."
            ],
            "answer": 0,
            "explanation": "**a) Điện tích và điện thế chung:**\nKhi nối dây ở rất xa nhau ($d \\gg R_1, R_2$), hai quả cầu đẳng thế: $$V_1 = V_2 \\implies \\frac{k q_1}{R_1} = \\frac{k q_2}{R_2} \\implies \\frac{q_1}{q_2} = \\frac{R_1}{R_2} = \\frac{4{,}0}{12{,}0} = \\frac{1}{3}.$$ Kết hợp bảo toàn điện tích $q_1 + q_2 = q_0 = +8{,}0\\text{ nC}$:\n$$q_1 = \\frac{R_1}{R_1 + R_2}q_0 = 2{,}0\\text{ nC};\\qquad q_2 = \\frac{R_2}{R_1 + R_2}q_0 = 6{,}0\\text{ nC}.$$\nĐiện thế chung của hệ: $$V = \\frac{k q_1}{R_1} = \\frac{9 \\cdot 10^9 \\cdot 2{,}0 \\cdot 10^{-9}}{0{,}04} = 450\\text{ V}.$$\n**b) Mật độ điện mặt, điện trường sát bề mặt và áp suất tĩnh điện:**\n• Tỉ số mật độ điện mặt: $\\dfrac{\\sigma_1}{\\sigma_2} = \\dfrac{R_2}{R_1} = 3$.\n• Cường độ điện trường sát bề mặt: $$E_1 = \\frac{k q_1}{R_1^2} = \\frac{V}{R_1} = \\frac{450}{0{,}04} = 11{,}25\\text{ kV/m};\\qquad E_2 = \\frac{V}{R_2} = \\frac{450}{0{,}12} = 3{,}75\\text{ kV/m}.$$\n• Áp suất tĩnh điện: $$p_{e1} = \\frac{1}{2}\\varepsilon_0 E_1^2 \\approx 0{,}561\\text{ mPa};\\qquad p_{e2} = \\frac{1}{2}\\varepsilon_0 E_2^2 \\approx 0{,}0623\\text{ mPa} = \\frac{p_{e1}}{9}.$$"
          },
          {
            "id": "ch2_p2_d1_q2",
            "num": 2,
            "source": "Ví dụ 2 [Griffiths Ch. 2 – §2.5.3 & Purcell–Morin §1.14]",
            "level": "M3",
            "passageId": null,
            "question": "Một quả cầu kim loại rỗng bán kính $R = 10{,}0\\text{ cm}$ đặt cô lập trong chân không được tích điện đều tới điện thế $V = 30{,}0\\text{ kV}$. Tưởng tượng chia quả cầu thành hai nửa bán cầu bởi mặt phẳng xích đạo vuông góc trục $Oz$. Áp suất tĩnh điện $p_e$ trên bề mặt và lực đẩy tĩnh điện $F$ giữa hai nửa bán cầu lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch2_p04_f03.png",
            "options": [
              "$p_e = 0{,}399\\text{ Pa};\\; F = 25{,}0\\text{ mN}$.",
              "$p_e = 0{,}797\\text{ Pa};\\; F = 25{,}0\\text{ mN}$.",
              "$p_e = 0{,}399\\text{ Pa};\\; F = 12{,}5\\text{ mN}$.",
              "$p_e = 0{,}199\\text{ Pa};\\; F = 6{,}26\\text{ mN}$."
            ],
            "answer": 2,
            "explanation": "**a) Mật độ điện mặt $\\sigma$ và áp suất tĩnh điện $p_e$:**\nCường độ điện trường ngay sát mặt ngoài quả cầu: $$E = \\frac{V}{R} = \\frac{30{,}0 \\cdot 10^3}{0{,}10} = 3{,}00 \\cdot 10^5\\text{ V/m}.$$\nMật độ điện mặt: $\\sigma = \\varepsilon_0 E = 8{,}86 \\cdot 10^{-12} \\cdot 3{,}00 \\cdot 10^5 = 2{,}658 \\cdot 10^{-6}\\text{ C/m}^2 \\approx 2{,}66\\,\\mu\\text{C/m}^2$.\nÁp suất tĩnh điện trên bề mặt: $$p_e = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2 = \\frac{1}{2} \\cdot 8{,}86 \\cdot 10^{-12} \\cdot (3{,}00 \\cdot 10^5)^2 \\approx 0{,}399\\text{ Pa}.$$\n**b) Lực đẩy giữa hai nửa bán cầu (tích phân trên nửa mặt cầu $0 \\le \\theta \\le \\pi/2$):**\nDo tính đối xứng quanh trục $Oz$, các thành phần ngang triệt tiêu; chỉ còn thành phần dọc $Oz$: $\\mathrm{d}F_z = p_e\\,\\mathrm{d}S\\cos\\theta$ với dải cầu $\\mathrm{d}S = 2\\pi R^2 \\sin\\theta\\,\\mathrm{d}\\theta$: $$F = \\int_0^{\\pi/2} p_e (2\\pi R^2 \\sin\\theta\\,\\mathrm{d}\\theta)\\cos\\theta = 2\\pi R^2 p_e \\left[\\frac{\\sin^2\\theta}{2}\\right]_0^{\\pi/2} = p_e \\cdot \\pi R^2.$$ Thay số với $\\pi = 3{,}14$: $$F = 0{,}3987 \\cdot 3{,}14 \\cdot (0{,}10)^2 \\approx 12{,}5 \\cdot 10^{-3}\\text{ N} = 12{,}5\\text{ mN}.$$"
          },
          {
            "id": "ch2_p2_d1_q3",
            "num": 3,
            "source": "Luyện tập 1 [Halliday Ch. 24 – P73]",
            "level": "M2",
            "passageId": null,
            "question": "Một quả cầu kim loại cô lập bán kính $R = 5{,}0\\text{ cm}$ đặt trong không khí khô. Biết không khí bị đánh thủng (phóng điện) khi cường độ điện trường đạt giá trị giới hạn $E_{\\text{gh}} = 3{,}0 \\cdot 10^6\\text{ V/m}$. Điện tích cực đại $Q_{\\max}$, điện thế cực đại $V_{\\max}$ và áp suất tĩnh điện cực đại $p_{e,\\max}$ trên bề mặt quả cầu lần lượt xấp xỉ bằng",
            "figure": null,
            "options": [
              "$Q_{\\max} = 833\\text{ nC};\\; V_{\\max} = 150\\text{ kV};\\; p_{e,\\max} = 79{,}7\\text{ Pa}$.",
              "$Q_{\\max} = 833\\text{ nC};\\; V_{\\max} = 150\\text{ kV};\\; p_{e,\\max} = 39{,}9\\text{ Pa}$.",
              "$Q_{\\max} = 417\\text{ nC};\\; V_{\\max} = 75{,}0\\text{ kV};\\; p_{e,\\max} = 39{,}9\\text{ Pa}$.",
              "$Q_{\\max} = 1{,}67\\,\\mu\\text{C};\\; V_{\\max} = 300\\text{ kV};\\; p_{e,\\max} = 19{,}9\\text{ Pa}$."
            ],
            "answer": 1,
            "explanation": "**a) Điện tích cực đại và điện thế cực đại:**\nTại bề mặt quả cầu $E_{\\max} = \\dfrac{k Q_{\\max}}{R^2} = E_{\\text{gh}} \\Rightarrow$: $$Q_{\\max} = \\frac{E_{\\text{gh}} R^2}{k} = \\frac{3{,}0 \\cdot 10^6 \\cdot (0{,}05)^2}{9 \\cdot 10^9} = 8{,}33 \\cdot 10^{-7}\\text{ C} = 833\\text{ nC}.$$\nĐiện thế cực đại: $$V_{\\max} = E_{\\text{gh}} R = 3{,}0 \\cdot 10^6 \\cdot 0{,}05 = 150 \\cdot 10^3\\text{ V} = 150\\text{ kV}.$$\n**b) Mật độ điện mặt và áp suất tĩnh điện cực đại:**\n$$\\sigma_{\\max} = \\varepsilon_0 E_{\\text{gh}} = 8{,}86 \\cdot 10^{-12} \\cdot 3{,}0 \\cdot 10^6 \\approx 26{,}6\\,\\mu\\text{C/m}^2.$$\n$$p_{e,\\max} = \\frac{1}{2}\\varepsilon_0 E_{\\text{gh}}^2 = \\frac{1}{2} \\cdot 8{,}86 \\cdot 10^{-12} \\cdot (3{,}0 \\cdot 10^6)^2 \\approx 39{,}9\\text{ Pa}.$$"
          }
        ]
      },
      {
        "id": "p2_d2",
        "num": 2,
        "title": "Dạng 2: Hiện tượng điện hưởng, Vỏ cầu/Vỏ trụ kim loại đồng tâm & Nối đất",
        "methods": [
          "**Bước 1 (Áp dụng định lý Gauss trong thành vỏ dẫn)**: Vẽ mặt Gauss nằm trọn trong lớp kim loại của vỏ dẫn (nơi $\\vec{E} = \\vec{0}$) $\\Rightarrow \\sum q_{\\text{bên trong}} = 0 \\Rightarrow q_{\\text{mặt trong}} = -q_{\\text{lõi}}$.",
          "**Bước 2 (Bảo toàn điện tích hoặc điều kiện nối đất)**:\n– Nếu vỏ dẫn cô lập: $q_{\\text{mặt ngoài}} = Q_{\\text{vỏ}} - q_{\\text{mặt trong}} = Q_{\\text{vỏ}} + q_{\\text{lõi}}$.\n– Nếu vỏ ngoài nối đất: $V_{\\text{vỏ}} = 0 \\Rightarrow q'_{\\text{mặt ngoài}} = 0$ (điện lượng $\\Delta q = -q_{\\text{mặt ngoài}}$ thoát qua dây nối đất), còn $q'_{\\text{mặt trong}} = -q_{\\text{lõi}}$ không đổi!",
          "**Bước 3 (Tính $E(r)$ và $V(r)$ từng miền)**: Dùng $V(r) = \\int_r^\\infty E(r')\\,\\mathrm{d}r'$ tích phân theo từng khoảng bán kính (trong mỗi lớp kim loại thì $E = 0 \\Rightarrow V = \\text{const}$)."
        ],
        "questions": [
          {
            "id": "ch2_p2_d2_q1",
            "num": 1,
            "source": "Ví dụ 3 (ý a) [Halliday Ch. 23–P49, Ch. 24–P98 & Griffiths P2.38]",
            "level": "M3",
            "passageId": null,
            "question": "Một quả cầu kim loại đặc bán kính $R_1 = 4{,}0\\text{ cm}$ mang điện tích $q_1 = +4{,}0\\,\\mu\\text{C}$, đặt đồng tâm bên trong một vỏ cầu kim loại rỗng có bán kính trong $R_2 = 8{,}0\\text{ cm}$ và bán kính ngoài $R_3 = 10{,}0\\text{ cm}$ (như hình vẽ). Ban đầu khóa $K$ mở và vỏ cầu rỗng mang điện tích tổng cộng $q_2 = -1{,}0\\,\\mu\\text{C}$. Điện tích $q_{\\text{trong}}, q_{\\text{ngoài}}$ trên vỏ cầu và điện thế $V_1$ của quả cầu trong (gốc ở vô cùng) bằng",
            "figure": "assets/figs/ch2_p05_f04.png",
            "options": [
              "$q_{\\text{trong}} = -1{,}0\\,\\mu\\text{C};\\; q_{\\text{ngoài}} = +3{,}0\\,\\mu\\text{C};\\; V_1 = 900\\text{ kV}$.",
              "$q_{\\text{trong}} = -4{,}0\\,\\mu\\text{C};\\; q_{\\text{ngoài}} = -1{,}0\\,\\mu\\text{C};\\; V_1 = 360\\text{ kV}$.",
              "$q_{\\text{trong}} = -4{,}0\\,\\mu\\text{C};\\; q_{\\text{ngoài}} = +3{,}0\\,\\mu\\text{C};\\; V_1 = 450\\text{ kV}$.",
              "$q_{\\text{trong}} = -4{,}0\\,\\mu\\text{C};\\; q_{\\text{ngoài}} = +3{,}0\\,\\mu\\text{C};\\; V_1 = 720\\text{ kV}$."
            ],
            "answer": 3,
            "explanation": "• Áp dụng định lý Gauss cho mặt cầu bán kính $R_2 < r < R_3$ nằm trong thành kim loại của vỏ ($\\vec{E} = \\vec{0}$): $$q_1 + q_{\\text{trong}} = 0 \\implies q_{\\text{trong}} = -q_1 = -4{,}0\\,\\mu\\text{C}.$$\n• Bảo toàn điện tích của vỏ cầu cô lập (khóa $K$ mở): $$q_{\\text{trong}} + q_{\\text{ngoài}} = q_2 \\implies q_{\\text{ngoài}} = q_2 - q_{\\text{trong}} = (-1{,}0) - (-4{,}0) = +3{,}0\\,\\mu\\text{C}.$$\n• Điện thế $V_1$ của quả cầu trong (chồng chất 3 mặt cầu tích điện đều): $$V_1 = k\\left(\\frac{q_1}{R_1} + \\frac{q_{\\text{trong}}}{R_2} + \\frac{q_{\\text{ngoài}}}{R_3}\\right) = 9\\cdot 10^9\\left(\\frac{4{,}0}{0{,}04} - \\frac{4{,}0}{0{,}08} + \\frac{3{,}0}{0{,}10}\\right)\\cdot 10^{-6} = 9\\cdot 10^3(100 - 50 + 30) = 720\\text{ kV}.$$"
          },
          {
            "id": "ch2_p2_d2_q2",
            "num": 2,
            "source": "Ví dụ 3 (ý b) [Halliday Ch. 23–P49, Ch. 24–P98 & Griffiths P2.38]",
            "level": "M3",
            "passageId": null,
            "question": "Tiếp tục bài toán Ví dụ 3 ($R_1 = 4{,}0\\text{ cm}, q_1 = +4{,}0\\,\\mu\\text{C}, R_2 = 8{,}0\\text{ cm}, R_3 = 10{,}0\\text{ cm}, q_2 = -1{,}0\\,\\mu\\text{C}$): Đóng khóa $K$ để nối đất vỏ cầu ngoài. Điện lượng chạy từ vỏ cầu xuống đất và điện thế mới $V'_1$ của quả cầu trong lần lượt bằng",
            "figure": "assets/figs/ch2_p05_f04.png",
            "options": [
              "$3{,}0\\,\\mu\\text{C}$ chạy xuống đất; $V'_1 = 900\\text{ kV}$.",
              "$3{,}0\\,\\mu\\text{C}$ chạy xuống đất; $V'_1 = 450\\text{ kV}$.",
              "$1{,}0\\,\\mu\\text{C}$ chạy xuống đất; $V'_1 = 450\\text{ kV}$.",
              "$4{,}0\\,\\mu\\text{C}$ chạy xuống đất; $V'_1 = 0\\text{ kV}$."
            ],
            "answer": 1,
            "explanation": "Khi đóng khóa $K$ nối đất vỏ ngoài: $V'_{\\text{vỏ}} = 0 \\Rightarrow q'_{\\text{ngoài}} = 0$, trong khi $q'_{\\text{trong}} = -q_1 = -4{,}0\\,\\mu\\text{C}$ không đổi.\n• Điện lượng trên vỏ thay đổi từ $q_2 = -1{,}0\\,\\mu\\text{C}$ thành $q'_2 = q'_{\\text{trong}} = -4{,}0\\,\\mu\\text{C}$, tức là điện lượng dương $q_{\\text{ngoài}} = +3{,}0\\,\\mu\\text{C}$ đã chạy từ mặt ngoài vỏ xuống đất (hay electron mang tổng điện tích $-3{,}0\\,\\mu\\text{C}$ chạy từ đất lên vỏ).\n• Điện thế mới của quả cầu trong: $$V'_1 = k\\left(\\frac{q_1}{R_1} + \\frac{q'_{\\text{trong}}}{R_2} + 0\\right) = 9\\cdot 10^9 \\cdot 4{,}0\\cdot 10^{-6}\\left(\\frac{1}{0{,}04} - \\frac{1}{0{,}08}\\right) = 450\\text{ kV}.$$"
          },
          {
            "id": "ch2_p2_d2_q3",
            "num": 3,
            "source": "Luyện tập 2 [Halliday Ch. 23 – P28 & P29]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Một dây dẫn hình trụ đặc rất dài bán kính $R_1 = 2{,}0\\text{ mm}$ mang mật độ điện dài đều $\\lambda = +6{,}0\\text{ nC/m}$, đặt đồng trục bên trong một vỏ trụ kim loại rỗng rất dài (ban đầu trung hòa điện) có $R_2 = 10{,}0\\text{ mm}$ và $R_3 = 12{,}0\\text{ mm}$. Cường độ điện trường tại $A, B, C$ ($r_A = 5{,}0\\text{ mm}, r_B = 11{,}0\\text{ mm}, r_C = 20{,}0\\text{ mm}$) khi vỏ cô lập và hiệu điện thế $U_{12}$ giữa dây dẫn trong và vỏ trụ khi nối đất vỏ trụ ngoài lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch2_p05_f05.png",
            "options": [
              "$E_A = 10{,}8\\text{ kV/m};\\; E_B = 0;\\; E_C = 2{,}70\\text{ kV/m};\\; U_{12} = 86{,}9\\text{ V}$.",
              "$E_A = 21{,}6\\text{ kV/m};\\; E_B = 9{,}82\\text{ kV/m};\\; E_C = 5{,}40\\text{ kV/m};\\; U_{12} = 174\\text{ V}$.",
              "$E_A = 21{,}6\\text{ kV/m};\\; E_B = 0;\\; E_C = 5{,}40\\text{ kV/m};\\; U_{12} = 174\\text{ V}$.",
              "$E_A = 21{,}6\\text{ kV/m};\\; E_B = 0;\\; E_C = 0;\\; U_{12} = 108\\text{ V}$."
            ],
            "answer": 2,
            "explanation": "**a) Vỏ trụ cô lập (trung hòa điện):**\n• Mật độ điện mặt cảm ứng trên mặt trong ($R_2$) và mặt ngoài ($R_3$) vỏ trụ: $$\\sigma_2 = -\\frac{\\lambda}{2\\pi R_2} = -\\frac{6{,}0\\cdot 10^{-9}}{2\\cdot 3{,}14\\cdot 0{,}010} \\approx -95{,}5\\text{ nC/m}^2;\\qquad \\sigma_3 = +\\frac{\\lambda}{2\\pi R_3} \\approx +79{,}6\\text{ nC/m}^2.$$\n• Áp dụng định lý Gauss cho mặt trụ đồng trục bán kính $r$: $E(r) = \\dfrac{\\lambda_{\\text{trong}}}{2\\pi\\varepsilon_0 r} = \\dfrac{2k\\lambda_{\\text{trong}}}{r}$:\n  – Tại $A$ ($R_1 < r_A = 5{,}0\\text{ mm} < R_2$): $E_A = \\dfrac{2\\cdot 9\\cdot 10^9 \\cdot 6{,}0\\cdot 10^{-9}}{5{,}0\\cdot 10^{-3}} = 21{,}6\\text{ kV/m}$.\n  – Tại $B$ ($R_2 < r_B = 11{,}0\\text{ mm} < R_3$, nằm trong thành kim loại vỏ trụ): $E_B = 0$.\n  – Tại $C$ ($r_C = 20{,}0\\text{ mm} > R_3$, tổng mật độ dài bên trong là $+\\lambda - \\lambda + \\lambda = +\\lambda$): $E_C = \\dfrac{2\\cdot 9\\cdot 10^9 \\cdot 6{,}0\\cdot 10^{-9}}{20{,}0\\cdot 10^{-3}} = 5{,}40\\text{ kV/m}$.\n**b) Khi nối đất vỏ trụ ngoài:**\n$\\sigma'_3 = 0 \\Rightarrow E'_C = 0$, còn trong khe giữa hai trụ không đổi ($E'_A = 21{,}6\\text{ kV/m}$). Hiệu điện thế giữa dây trong và vỏ ngoài: $$U_{12} = \\int_{R_1}^{R_2} \\frac{2k\\lambda}{r}\\,\\mathrm{d}r = 2k\\lambda \\ln\\frac{R_2}{R_1} = 2\\cdot 9\\cdot 10^9 \\cdot 6{,}0\\cdot 10^{-9} \\cdot \\ln\\frac{10{,}0}{2{,}0} = 108 \\ln 5 \\approx 174\\text{ V}.$$"
          }
        ]
      },
      {
        "id": "p2_d3",
        "num": 3,
        "title": "Dạng 3: Phương pháp ảnh điện cơ bản (Điện tích điểm trước mặt phẳng dẫn nối đất)",
        "methods": [
          "**Thiết lập ảnh điện**: Đặt điện tích điểm $q$ cách mặt phẳng dẫn rộng vô hạn nối đất ($V = 0$) khoảng $d$. Thay toàn bộ điện tích cảm ứng trên mặt phẳng dẫn bằng một điện tích ảnh ảo $q' = -q$ đặt đối xứng với $q$ qua mặt phẳng dẫn (cách $q$ khoảng $2d$).",
          "**Các đại lượng suy trực tiếp từ cặp $(q, q')$**:\n– Lực hút tĩnh điện lên $q$: $F = \\dfrac{kq^2}{(2d)^2} = \\dfrac{kq^2}{4d^2}$ (luôn hướng vuông góc về phía mặt phẳng dẫn).\n– Năng lượng tương tác & Công đưa $q$ ra xa vô cùng: $W = -\\dfrac{kq^2}{4d} \\implies A_{\\text{ng}} = -W = +\\dfrac{kq^2}{4d}$.\n– Điện trường sát bề mặt tại điểm $M$ cách chân đường vuông góc $H$ đoạn $r$ là $\\vec{E} = \\vec{E}_q + \\vec{E}_{q'}$ hướng vuông góc vào mặt phẳng (khi $q > 0$), cho mật độ điện cảm ứng $\\sigma(r) = -\\dfrac{qd}{2\\pi(r^2 + d^2)^{3/2}}$."
        ],
        "questions": [
          {
            "id": "ch2_p2_d3_q1",
            "num": 1,
            "source": "Ví dụ 4 [Griffiths Ch. 3 – §3.2.1–§3.2.2 & Irodov 3.54]",
            "level": "M3",
            "passageId": null,
            "question": "Một điện tích điểm $q = +2{,}0\\,\\mu\\text{C}$ đặt trong chân không, cách một mặt phẳng kim loại rộng vô hạn nối đất một khoảng $d = 30{,}0\\text{ cm}$. Gọi $H$ là hình chiếu vuông góc của $q$ lên mặt phẳng dẫn. Độ lớn lực tĩnh điện $F$ tác dụng lên $q$ và mật độ điện mặt cảm ứng $\\sigma(H)$ tại điểm $H$ lần lượt bằng",
            "figure": "assets/figs/ch2_p06_f06.png",
            "options": [
              "$F = 0{,}100\\text{ N}$ (hút về mặt phẳng); $\\sigma(H) = -3{,}54\\,\\mu\\text{C/m}^2$.",
              "$F = 0{,}400\\text{ N}$ (hút về mặt phẳng); $\\sigma(H) = -3{,}54\\,\\mu\\text{C/m}^2$.",
              "$F = 0{,}100\\text{ N}$ (hút về mặt phẳng); $\\sigma(H) = -1{,}77\\,\\mu\\text{C/m}^2$.",
              "$F = 0{,}200\\text{ N}$ (đẩy ra xa mặt phẳng); $\\sigma(H) = +3{,}54\\,\\mu\\text{C/m}^2$."
            ],
            "answer": 0,
            "explanation": "**a) Lực tĩnh điện lên $q$:**\nĐặt điện tích ảnh $q' = -q$ đối xứng cách $q$ khoảng $2d = 60{,}0\\text{ cm}$: $$F = \\frac{kq^2}{4d^2} = \\frac{9\\cdot 10^9 \\cdot (2{,}0\\cdot 10^{-6})^2}{4 \\cdot (0{,}30)^2} = 0{,}100\\text{ N}$$ (hướng vuông góc về phía mặt phẳng dẫn).\n**b) Mật độ điện mặt cảm ứng $\\sigma(r)$ và kiểm chứng tổng điện tích cảm ứng:**\nTại $M$ cách $H$ đoạn $r$, khoảng cách tới $q$ và $q'$ cùng bằng $R = \\sqrt{r^2 + d^2}$. Các thành phần tiếp tuyến triệt tiêu, thành phần pháp tuyến hướng vào mặt dẫn: $$E_n(r) = 2\\frac{kq}{r^2 + d^2}\\cdot\\frac{d}{\\sqrt{r^2 + d^2}} = \\frac{qd}{2\\pi\\varepsilon_0 (r^2 + d^2)^{3/2}}.$$ Do $\\vec{E}$ hướng vào mặt dẫn ($q > 0$), $\\sigma(r) = -\\varepsilon_0 E_n(r) = -\\dfrac{qd}{2\\pi(r^2 + d^2)^{3/2}}$.\nTại $H$ ($r = 0$): $$\\sigma(H) = -\\frac{q}{2\\pi d^2} = -\\frac{2{,}0\\cdot 10^{-6}}{2 \\cdot 3{,}14 \\cdot (0{,}30)^2} \\approx -3{,}54\\,\\mu\\text{C/m}^2.$$\nTổng điện tích cảm ứng trên toàn mặt phẳng: $$q_{\\text{cư}} = \\int_0^\\infty \\sigma(r)\\,2\\pi r\\,\\mathrm{d}r = -qd\\int_0^\\infty \\frac{r\\,\\mathrm{d}r}{(r^2 + d^2)^{3/2}} = qd\\left[\\frac{1}{\\sqrt{r^2 + d^2}}\\right]_0^\\infty = -q.$$"
          },
          {
            "id": "ch2_p2_d3_q2",
            "num": 2,
            "source": "Luyện tập 3 [Griffiths Ch. 3 – §3.2.2–§3.2.3]",
            "level": "M3",
            "passageId": null,
            "question": "Một điện tích điểm $q = +4{,}0\\text{ nC}$ đặt cách mặt phẳng kim loại rộng vô hạn nối đất một khoảng $d = 20{,}0\\text{ cm}$ trong chân không. Gọi $H$ là hình chiếu vuông góc của $q$ lên mặt phẳng dẫn. Công tối thiểu $A_{\\text{ng}}$ để đưa chậm $q$ ra xa vô cùng và độ lớn tổng điện lượng cảm ứng $|q_{\\text{tròn}}|$ nằm trên phần hình tròn bán kính $R = 20{,}0\\text{ cm}$ tâm tại $H$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch2_custom_03.png",
            "options": [
              "$A_{\\text{ng}} = 90{,}0\\text{ nJ};\\; |q_{\\text{tròn}}| = 2{,}00\\text{ nC}$.",
              "$A_{\\text{ng}} = 360\\text{ nJ};\\; |q_{\\text{tròn}}| = 1{,}17\\text{ nC}$.",
              "$A_{\\text{ng}} = 180\\text{ nJ};\\; |q_{\\text{tròn}}| = 2{,}83\\text{ nC}$.",
              "$A_{\\text{ng}} = 180\\text{ nJ};\\; |q_{\\text{tròn}}| = 1{,}17\\text{ nC}$."
            ],
            "answer": 3,
            "explanation": "**a) Công tối thiểu của ngoại lực đưa $q$ ra vô cùng:**\n$$A_{\\text{ng}} = -W = +\\frac{kq^2}{4d} = \\frac{9\\cdot 10^9 \\cdot (4{,}0\\cdot 10^{-9})^2}{4 \\cdot 0{,}20} = 1{,}80 \\cdot 10^{-7}\\text{ J} = 180\\text{ nJ}.$$\n**b) Tổng điện lượng cảm ứng trên đĩa tròn bán kính $R = 20{,}0\\text{ cm}$:**\n$$q_{\\text{tròn}} = \\int_0^R \\sigma(r)\\,2\\pi r\\,\\mathrm{d}r = -qd\\int_0^R \\frac{r\\,\\mathrm{d}r}{(r^2 + d^2)^{3/2}} = qd\\left[\\frac{1}{\\sqrt{r^2 + d^2}}\\right]_0^R = -q\\left(1 - \\frac{d}{\\sqrt{R^2 + d^2}}\\right).$$\nVới $R = d = 20{,}0\\text{ cm}$, $\\dfrac{d}{\\sqrt{R^2 + d^2}} = \\dfrac{1}{\\sqrt{2}}$, suy ra: $$|q_{\\text{tròn}}| = 4{,}0\\left(1 - \\frac{1}{\\sqrt{2}}\\right) \\approx 1{,}17\\text{ nC}.$$"
          }
        ]
      },
      {
        "id": "p2_d4",
        "num": 4,
        "title": "Dạng 4: Tính điện dung tụ điện (phẳng, trụ, cầu) & Ghép tụ mạch cầu",
        "methods": [
          "**Thiết lập điện dung $C$ theo định nghĩa $C = Q/U$**: Giả sử hai bản mang điện $+Q$ và $-Q$; dùng định lý Gauss tìm $\\vec{E}(r)$ trong khoảng giữa hai bản; tính $U = \\int_{(+)}^{(-)} \\vec{E}\\cdot\\mathrm{d}\\vec{\\ell}$ theo $Q$ rồi rút gọn $C = Q/U$.",
          "**Mạch cầu tụ điện (5 tụ)**: Kiểm tra điều kiện cầu cân bằng $\\dfrac{C_1}{C_2} = \\dfrac{C_3}{C_4}$ (khi đó $U_{MN} = 0$, bỏ $C_5$). Nếu cầu không cân bằng, đặt $V_B = 0, V_A = U$ và lập phương trình bảo toàn điện tích tại hai nút cô lập $M, N$: $\\sum_k C_{Mk}(V_M - V_k) = 0$ và $\\sum_k C_{Nk}(V_N - V_k) = 0$ (nếu các tụ ban đầu chưa tích điện)."
        ],
        "questions": [
          {
            "id": "ch2_p2_d4_q1",
            "num": 1,
            "source": "Ví dụ 5 (ý a) [Halliday Ch. 25 – §25-2, P4 & Giancoli §17-7]",
            "level": "M2",
            "passageId": null,
            "question": "Một tụ điện cầu gồm hai vỏ cầu kim loại đồng tâm đặt trong chân không có bán kính $R_1 = 5{,}0\\text{ cm}$ và $R_2 = 10{,}0\\text{ cm}$. Điện dung $C$ của tụ điện cầu này xấp xỉ bằng",
            "figure": null,
            "options": [
              "$22{,}2\\text{ pF}$.",
              "$5{,}56\\text{ pF}$.",
              "$11{,}1\\text{ pF}$.",
              "$3{,}70\\text{ pF}$."
            ],
            "answer": 2,
            "explanation": "**Thiết lập công thức:** Giả sử bản trong mang điện $+Q$, bản ngoài mang điện $-Q$. Theo định lý Gauss, điện trường trong khoảng $R_1 < r < R_2$ là $E(r) = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2}$. Hiệu điện thế giữa hai bản: $$U = \\int_{R_1}^{R_2} E(r)\\,\\mathrm{d}r = \\frac{Q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = \\frac{Q(R_2 - R_1)}{4\\pi\\varepsilon_0 R_1 R_2}.$$ Suy ra: $$C = \\frac{Q}{U} = \\frac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1} = \\frac{R_1 R_2}{k(R_2 - R_1)}.$$\nThay số $R_1 = 0{,}05\\text{ m}, R_2 = 0{,}10\\text{ m}$: $$C = \\frac{0{,}05 \\cdot 0{,}10}{9\\cdot 10^9 \\cdot (0{,}10 - 0{,}05)} = \\frac{10^{-10}}{9} \\approx 11{,}1\\text{ pF}.$$"
          },
          {
            "id": "ch2_p2_d4_q2",
            "num": 2,
            "source": "Ví dụ 5 (ý b) [Halliday Ch. 25 – §25-2, P4 & Giancoli §17-7]",
            "level": "M2–M3",
            "passageId": null,
            "question": "Cho mạch 5 tụ điện ghép cầu như hình bên với $C_1 = 2{,}0\\,\\mu\\text{F}$, $C_2 = 4{,}0\\,\\mu\\text{F}$, $C_3 = 3{,}0\\,\\mu\\text{F}$, $C_4 = 6{,}0\\,\\mu\\text{F}$ và $C_5 = 5{,}0\\,\\mu\\text{F}$. Đặt vào hai đầu $A, B$ hiệu điện thế $U_{AB} = 120\\text{ V}$. Điện dung tương đương $C_{AB}$, hiệu điện thế $U_{MN}$ và điện tích trên các tụ $C_1, C_3, C_5$ lần lượt bằng",
            "figure": "assets/figs/ch2_p06_f07.png",
            "options": [
              "$C_{AB} = 4{,}00\\,\\mu\\text{F};\\; U_{MN} = 20\\text{ V};\\; q_1 = 160\\,\\mu\\text{C};\\; q_3 = 240\\,\\mu\\text{C};\\; q_5 = 100\\,\\mu\\text{C}$.",
              "$C_{AB} = 3{,}33\\,\\mu\\text{F};\\; U_{MN} = 0;\\; q_1 = 160\\,\\mu\\text{C};\\; q_3 = 240\\,\\mu\\text{C};\\; q_5 = 0$.",
              "$C_{AB} = 3{,}33\\,\\mu\\text{F};\\; U_{MN} = 0;\\; q_1 = 240\\,\\mu\\text{C};\\; q_3 = 160\\,\\mu\\text{C};\\; q_5 = 0$.",
              "$C_{AB} = 2{,}50\\,\\mu\\text{F};\\; U_{MN} = 0;\\; q_1 = 120\\,\\mu\\text{C};\\; q_3 = 180\\,\\mu\\text{C};\\; q_5 = 0$."
            ],
            "answer": 1,
            "explanation": "Kiểm tra điều kiện cầu cân bằng: $$\\frac{C_1}{C_2} = \\frac{2{,}0}{4{,}0} = \\frac{1}{2} = \\frac{3{,}0}{6{,}0} = \\frac{C_3}{C_4}.$$ Cầu cân bằng nên $U_{MN} = 0$ và $q_5 = 0$ (có thể bỏ $C_5$).\nMạch còn $(C_1\\text{ nt }C_2) \\parallel (C_3\\text{ nt }C_4)$: $$C_{12} = \\frac{2\\cdot 4}{2+4} = \\frac{4}{3}\\,\\mu\\text{F};\\qquad C_{34} = \\frac{3\\cdot 6}{3+6} = 2{,}0\\,\\mu\\text{F}.$$ $$C_{AB} = C_{12} + C_{34} = \\frac{10}{3}\\,\\mu\\text{F} \\approx 3{,}33\\,\\mu\\text{F}.$$\nĐiện tích trên từng tụ: $$q_1 = q_2 = C_{12} U_{AB} = \\frac{4}{3}\\cdot 120 = 160\\,\\mu\\text{C};\\qquad q_3 = q_4 = C_{34} U_{AB} = 2{,}0\\cdot 120 = 240\\,\\mu\\text{C};\\qquad q_5 = 0.$$"
          },
          {
            "id": "ch2_p2_d4_q3",
            "num": 3,
            "source": "Luyện tập 4 [Halliday Ch. 25 – P14 mở rộng]",
            "level": "M3",
            "passageId": null,
            "question": "Cho mạch cầu gồm 5 tụ điện (ban đầu chưa tích điện) ghép như hình bên với $C_1 = C_4 = 2{,}0\\,\\mu\\text{F}$, $C_2 = C_3 = 6{,}0\\,\\mu\\text{F}$ và $C_5 = 2{,}0\\,\\mu\\text{F}$. Đặt vào hai đầu $A, B$ hiệu điện thế không đổi $U_{AB} = 90\\text{ V}$. Hiệu điện thế $U_{NM} = V_N - V_M$, điện tích trên tụ $C_5$ và điện dung tương đương $C_{AB}$ của mạch cầu lần lượt bằng",
            "figure": "assets/figs/ch2_p06_f08.png",
            "options": [
              "$U_{NM} = 15{,}0\\text{ V};\\; q_5 = 30{,}0\\,\\mu\\text{C};\\; C_{AB} = 3{,}33\\,\\mu\\text{F}$.",
              "$U_{NM} = 45{,}0\\text{ V};\\; q_5 = 90{,}0\\,\\mu\\text{C};\\; C_{AB} = 3{,}00\\,\\mu\\text{F}$.",
              "$U_{NM} = 30{,}0\\text{ V};\\; q_5 = 60{,}0\\,\\mu\\text{C};\\; C_{AB} = 3{,}00\\,\\mu\\text{F}$.",
              "$U_{NM} = 30{,}0\\text{ V};\\; q_5 = 60{,}0\\,\\mu\\text{C};\\; C_{AB} = 3{,}33\\,\\mu\\text{F}$."
            ],
            "answer": 3,
            "explanation": "Kiểm tra: $\\dfrac{C_1}{C_2} = \\dfrac{1}{3} \\neq \\dfrac{C_3}{C_4} = 3 \\Rightarrow$ cầu không cân bằng, giải bằng phương pháp nút thế.\nChọn $V_B = 0 \\Rightarrow V_A = 90\\text{ V}$. Bảo toàn điện tích tại hai nút cô lập $M, N$:\n• Nút $M$: $C_1(V_M - V_A) + C_2(V_M - V_B) + C_5(V_M - V_N) = 0 \\Rightarrow 2(V_M - 90) + 6V_M + 2(V_M - V_N) = 0 \\Rightarrow 5V_M - V_N = 90$.\n• Nút $N$: $C_3(V_N - V_A) + C_4(V_N - V_B) + C_5(V_N - V_M) = 0 \\Rightarrow 6(V_N - 90) + 2V_N + 2(V_N - V_M) = 0 \\Rightarrow -V_M + 5V_N = 270$.\nGiải hệ thu được $V_M = 30{,}0\\text{ V}$, $V_N = 60{,}0\\text{ V}$. Suy ra:\n• $U_{NM} = V_N - V_M = 30{,}0\\text{ V}$.\n• $q_5 = C_5 U_{NM} = 2{,}0 \\cdot 30{,}0 = 60{,}0\\,\\mu\\text{C}$.\n• Tổng điện tích tại nút $A$: $q_A = C_1(V_A - V_M) + C_3(V_A - V_N) = 2\\cdot 60 + 6\\cdot 30 = 300\\,\\mu\\text{C} \\Rightarrow C_{AB} = \\dfrac{q_A}{U_{AB}} = \\dfrac{300}{90} = \\dfrac{10}{3}\\,\\mu\\text{F} \\approx 3{,}33\\,\\mu\\text{F}$."
          }
        ]
      },
      {
        "id": "p2_d5",
        "num": 5,
        "title": "Dạng 5: Bài toán đóng/ngắt khóa chuyển mạch & Bảo toàn điện tích",
        "methods": [
          "**Bước 1 (Trạng thái đầu)**: Xác định rõ điện tích $q_i$ và cực tính ($+/-$) của từng bản tụ trước khi chuyển khóa; tính năng lượng đầu $W_{\\text{đầu}} = \\sum \\dfrac{1}{2}C_i U_i^2$.",
          "**Bước 2 (Bảo toàn điện tích trên các cụm bản tụ cô lập)**: Khi ngắt nguồn và đóng khóa nối các bản tụ với nhau, các bản cùng nối vào một nút tạo thành một vật dẫn cô lập có tổng đại số điện tích không đổi: $\\sum q'_i = \\sum q_i$. Giải tìm hiệu điện thế chung $U' = \\dfrac{|q_1 \\pm q_2|}{C_1 + C_2}$ (dấu $+$ nếu nối cùng cực, dấu $-$ nếu nối ngược cực).",
          "**Bước 3 (Cân bằng năng lượng)**: Nếu không có nguồn tham gia, nhiệt lượng tỏa ra trên dây nối bằng $Q_{\\text{tỏa}} = W_{\\text{đầu}} - W_{\\text{sau}}$. Nếu có nguồn $\\mathcal{E}$ nối kín trong mạch, phải cộng thêm công nguồn $A_{\\text{nguồn}} = \\mathcal{E}\\Delta q_{\\text{qua nguồn}}$: $Q_{\\text{tỏa}} = W_{\\text{đầu}} + A_{\\text{nguồn}} - W_{\\text{sau}}$."
        ],
        "questions": [
          {
            "id": "ch2_p2_d5_q1",
            "num": 1,
            "source": "Ví dụ 6 (ý a) [Giancoli Ch. 17 – P45 & Halliday Ch. 25 – P21]",
            "level": "M2",
            "passageId": null,
            "question": "Hai tụ điện $C_1 = 4{,}0\\,\\mu\\text{F}$ và $C_2 = 6{,}0\\,\\mu\\text{F}$ được nạp điện riêng rẽ tới hiệu điện thế $U_1 = 100\\text{ V}$ và $U_2 = 50\\text{ V}$, rồi ngắt khỏi nguồn. Sau đó nối hai bản tích điện **cùng dấu** với nhau qua khóa $K_1, K_2$ như hình vẽ. Hiệu điện thế chung $U'$, điện tích $q'_1, q'_2$ sau ổn định và nhiệt lượng tỏa ra trên dây nối lần lượt bằng",
            "figure": "assets/figs/ch2_p07_f09.png",
            "options": [
              "$U' = 70{,}0\\text{ V};\\; q'_1 = 280\\,\\mu\\text{C};\\; q'_2 = 420\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 3{,}00\\text{ mJ}$.",
              "$U' = 75{,}0\\text{ V};\\; q'_1 = 300\\,\\mu\\text{C};\\; q'_2 = 450\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 2{,}50\\text{ mJ}$.",
              "$U' = 70{,}0\\text{ V};\\; q'_1 = 280\\,\\mu\\text{C};\\; q'_2 = 420\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 0$.",
              "$U' = 10{,}0\\text{ V};\\; q'_1 = 40\\,\\mu\\text{C};\\; q'_2 = 60\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 27{,}0\\text{ mJ}$."
            ],
            "answer": 0,
            "explanation": "Ban đầu: $q_1 = C_1 U_1 = 400\\,\\mu\\text{C}$, $q_2 = C_2 U_2 = 300\\,\\mu\\text{C}$; năng lượng đầu: $$W_{\\text{đầu}} = \\frac{1}{2}C_1 U_1^2 + \\frac{1}{2}C_2 U_2^2 = 20{,}0 + 7{,}50 = 27{,}5\\text{ mJ}.$$\nKhi nối bản $+$ với bản $+$, bảo toàn điện tích nút trên: $$q'_1 + q'_2 = q_1 + q_2 = 700\\,\\mu\\text{C} \\implies U' = \\frac{q_1 + q_2}{C_1 + C_2} = \\frac{700}{4{,}0 + 6{,}0} = 70{,}0\\text{ V}.$$\nSuy ra $q'_1 = C_1 U' = 280\\,\\mu\\text{C}$, $q'_2 = C_2 U' = 420\\,\\mu\\text{C}$.\nNăng lượng sau: $W_{\\text{sau}} = \\dfrac{1}{2}(C_1 + C_2)U'^2 = \\dfrac{1}{2}\\cdot 10\\cdot 10^{-6}\\cdot 70^2 = 24{,}5\\text{ mJ}$.\nNhiệt lượng tỏa ra: $Q_{\\text{tỏa}} = W_{\\text{đầu}} - W_{\\text{sau}} = 27{,}5 - 24{,}5 = 3{,}00\\text{ mJ}$."
          },
          {
            "id": "ch2_p2_d5_q2",
            "num": 2,
            "source": "Ví dụ 6 (ý b) [Giancoli Ch. 17 – P45 & Halliday Ch. 25 – P21]",
            "level": "M3",
            "passageId": null,
            "question": "Với hai tụ điện ở Ví dụ 6 ($C_1 = 4{,}0\\,\\mu\\text{F}, U_1 = 100\\text{ V}$; $C_2 = 6{,}0\\,\\mu\\text{F}, U_2 = 50\\text{ V}$), nếu đảo cực tụ $C_2$ rồi nối hai bản tích điện **trái dấu** với nhau thì hiệu điện thế chung $U''$, điện tích $q''_1, q''_2$ và nhiệt lượng tỏa ra trên dây nối lần lượt bằng",
            "figure": "assets/figs/ch2_p07_f09.png",
            "options": [
              "$U'' = 25{,}0\\text{ V};\\; q''_1 = 100\\,\\mu\\text{C};\\; q''_2 = 150\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 24{,}4\\text{ mJ}$.",
              "$U'' = 10{,}0\\text{ V};\\; q''_1 = 40{,}0\\,\\mu\\text{C};\\; q''_2 = 60{,}0\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 27{,}0\\text{ mJ}$.",
              "$U'' = 10{,}0\\text{ V};\\; q''_1 = 40{,}0\\,\\mu\\text{C};\\; q''_2 = 60{,}0\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 13{,}5\\text{ mJ}$.",
              "$U'' = 50{,}0\\text{ V};\\; q''_1 = 200\\,\\mu\\text{C};\\; q''_2 = 300\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 15{,}0\\text{ mJ}$."
            ],
            "answer": 1,
            "explanation": "Khi đảo cực $C_2$ (nối bản $+$ của $C_1$ với bản $-$ của $C_2$), tổng đại số điện tích trên nút trên là: $$Q_{\\text{nút}} = q_1 - q_2 = 400 - 300 = +100\\,\\mu\\text{C}.$$\nHiệu điện thế chung: $$U'' = \\frac{|q_1 - q_2|}{C_1 + C_2} = \\frac{100}{4{,}0 + 6{,}0} = 10{,}0\\text{ V}.$$\nĐiện tích mỗi tụ: $q''_1 = C_1 U'' = 40{,}0\\,\\mu\\text{C}$, $q''_2 = C_2 U'' = 60{,}0\\,\\mu\\text{C}$.\nNăng lượng sau: $W'' = \\dfrac{1}{2}(C_1 + C_2)U''^2 = \\dfrac{1}{2}\\cdot 10\\cdot 10^{-6}\\cdot 10^2 = 0{,}50\\text{ mJ}$.\nNhiệt lượng tỏa ra: $Q_{\\text{tỏa}} = W_{\\text{đầu}} - W'' = 27{,}5 - 0{,}50 = 27{,}0\\text{ mJ}$."
          },
          {
            "id": "ch2_p2_d5_q3",
            "num": 3,
            "source": "Luyện tập 5 [Halliday Ch. 25 – SP 25.03 & P22]",
            "level": "M2",
            "passageId": null,
            "question": "Cho mạch điện như hình bên gồm nguồn một chiều lý tưởng $\\mathcal{E} = 120\\text{ V}$, hai tụ điện $C_1 = 3{,}0\\,\\mu\\text{F}, C_2 = 6{,}0\\,\\mu\\text{F}$ (ban đầu đều chưa tích điện) và khóa $K$. Sau khi đóng $K$ sang chốt 1 đủ lâu để nạp đầy $C_1$, gạt nhanh $K$ sang chốt 2. Khi mạch ổn định, hiệu điện thế chung $U'$, điện lượng chạy qua chốt 2 và nhiệt lượng tỏa ra trên dây nối lần lượt bằng",
            "figure": "assets/figs/ch2_p07_f10.png",
            "options": [
              "$U' = 40{,}0\\text{ V};\\; \\Delta q = 120\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 7{,}20\\text{ mJ}$.",
              "$U' = 60{,}0\\text{ V};\\; \\Delta q = 180\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 10{,}8\\text{ mJ}$.",
              "$U' = 40{,}0\\text{ V};\\; \\Delta q = 240\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 14{,}4\\text{ mJ}$.",
              "$U' = 80{,}0\\text{ V};\\; \\Delta q = 240\\,\\mu\\text{C};\\; Q_{\\text{tỏa}} = 14{,}4\\text{ mJ}$."
            ],
            "answer": 2,
            "explanation": "**a) Khóa $K$ ở chốt 1:** $C_1$ được nạp đầy tới $U_1 = \\mathcal{E} = 120\\text{ V}$:\n$$Q_1 = C_1 \\mathcal{E} = 3{,}0 \\cdot 120 = 360\\,\\mu\\text{C};\\qquad W_1 = \\frac{1}{2}C_1 \\mathcal{E}^2 = \\frac{1}{2}\\cdot 3{,}0\\cdot 10^{-6}\\cdot 120^2 = 21{,}6\\text{ mJ}.$$\n**b) Gạt $K$ sang chốt 2:** Nguồn bị ngắt, $C_1$ mắc song song $C_2$. Bảo toàn điện tích:\n$$U' = \\frac{Q_1}{C_1 + C_2} = \\frac{360}{3{,}0 + 6{,}0} = 40{,}0\\text{ V}.$$\nĐiện lượng chạy qua chốt 2 để nạp cho $C_2$: $\\Delta q = Q'_2 = C_2 U' = 6{,}0 \\cdot 40{,}0 = 240\\,\\mu\\text{C}$.\nNăng lượng sau: $W' = \\dfrac{1}{2}(C_1 + C_2)U'^2 = \\dfrac{1}{2}\\cdot 9{,}0\\cdot 10^{-6}\\cdot 40^2 = 7{,}20\\text{ mJ}$.\nNhiệt lượng tỏa ra: $Q_{\\text{tỏa}} = W_1 - W' = 21{,}6 - 7{,}20 = 14{,}4\\text{ mJ}$."
          }
        ]
      },
      {
        "id": "p2_d6",
        "num": 6,
        "title": "Dạng 6: Năng lượng tụ điện, Mật độ năng lượng $w_e = \\frac{1}{2}\\varepsilon_0 E^2$ & Lực hút giữa hai bản tụ",
        "methods": [
          "**Tính năng lượng và điện dung từ mật độ năng lượng**: Dùng định lý Gauss tìm $E(r)$ trong khoảng giữa hai bản tụ; tính mật độ $w_e(r) = \\dfrac{1}{2}\\varepsilon_0 E(r)^2$; tích phân $W_e = \\iiint_V w_e\\,\\mathrm{d}V$ theo $Q$ rồi suy ra $C = \\dfrac{Q^2}{2W_e}$.",
          "**Kéo giãn bản tụ phẳng**: Lực hút hai bản tụ phẳng luôn là $F = \\dfrac{Q^2}{2\\varepsilon_0 S} = \\dfrac{\\varepsilon_0 S U^2}{2d^2} = w_e S$. Khi thay đổi khoảng cách bản tụ, áp dụng định luật bảo toàn năng lượng: $A_{\\text{ng}} + A_{\\text{nguồn}} = W_{\\text{sau}} - W_{\\text{đầu}}$, trong đó $A_{\\text{nguồn}} = U\\Delta Q$ (bằng $0$ nếu ngắt nguồn)."
        ],
        "questions": [
          {
            "id": "ch2_p2_d6_q1",
            "num": 1,
            "source": "Ví dụ 7 (ý a & b) [Halliday Ch. 25 – P37 & Giancoli Ch. 17 – P85]",
            "level": "M3",
            "passageId": null,
            "question": "Một tụ điện phẳng không khí có diện tích mỗi bản $S = 200\\text{ cm}^2$, khoảng cách hai bản ban đầu $d_1 = 2{,}0\\text{ mm}$, được nạp điện tới hiệu điện thế $U_0 = 300\\text{ V}$. Sau đó **ngắt tụ khỏi nguồn** rồi kéo chậm hai bản ra xa đến $d_2 = 6{,}0\\text{ mm}$. Điện dung $C_1$, lực hút $F_1$ ban đầu và công $A_1$ của ngoại lực lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch2_custom_04.png",
            "options": [
              "$C_1 = 44{,}3\\text{ pF};\\; F_1 = 1{,}99\\text{ mN};\\; A_1 = 2{,}66\\,\\mu\\text{J}$.",
              "$C_1 = 88{,}6\\text{ pF};\\; F_1 = 3{,}99\\text{ mN};\\; A_1 = 7{,}97\\,\\mu\\text{J}$.",
              "$C_1 = 88{,}6\\text{ pF};\\; F_1 = 1{,}99\\text{ mN};\\; A_1 = 11{,}96\\,\\mu\\text{J}$.",
              "$C_1 = 88{,}6\\text{ pF};\\; F_1 = 1{,}99\\text{ mN};\\; A_1 = 7{,}97\\,\\mu\\text{J}$."
            ],
            "answer": 3,
            "explanation": "**a) Trạng thái ban đầu:**\n• Điện dung: $C_1 = \\dfrac{\\varepsilon_0 S}{d_1} = \\dfrac{8{,}86\\cdot 10^{-12} \\cdot 200\\cdot 10^{-4}}{2{,}0\\cdot 10^{-3}} = 88{,}6\\text{ pF}$.\n• Năng lượng: $W_1 = \\dfrac{1}{2}C_1 U_0^2 = \\dfrac{1}{2}\\cdot 88{,}6\\cdot 10^{-12}\\cdot 300^2 = 3{,}987\\,\\mu\\text{J} \\approx 3{,}99\\,\\mu\\text{J}$.\n• Điện trường $E_1 = \\dfrac{U_0}{d_1} = 1{,}50\\cdot 10^5\\text{ V/m}$; mật độ năng lượng $w_{e1} = \\dfrac{1}{2}\\varepsilon_0 E_1^2 \\approx 0{,}0997\\text{ J/m}^3$.\n• Lực hút hai bản: $F_1 = w_{e1} S = 0{,}09968 \\cdot 200\\cdot 10^{-4} \\approx 1{,}99\\text{ mN}$.\n**b) Ngắt nguồn ($Q = \\text{const}$) kéo từ $d_1$ ra $d_2 = 3d_1$:**\n$C_2 = C_1/3 \\Rightarrow W_2 = 3W_1 = 11{,}96\\,\\mu\\text{J}$. Công ngoại lực: $$A_1 = W_2 - W_1 = 2W_1 = 7{,}974\\,\\mu\\text{J} \\approx 7{,}97\\,\\mu\\text{J}$$ (kiểm chứng trực tiếp: $A_1 = F_1(d_2 - d_1) = 1{,}9935\\cdot 10^{-3} \\cdot 4{,}0\\cdot 10^{-3} = 7{,}974\\,\\mu\\text{J}$)."
          },
          {
            "id": "ch2_p2_d6_q2",
            "num": 2,
            "source": "Ví dụ 7 (ý c) [Halliday Ch. 25 – P37 & Giancoli Ch. 17 – P85]",
            "level": "M3",
            "passageId": null,
            "question": "Với tụ điện phẳng ở Ví dụ 7 ($S = 200\\text{ cm}^2, d_1 = 2{,}0\\text{ mm}, U_0 = 300\\text{ V}$), nếu **vẫn giữ tụ nối với nguồn $U_0 = 300\\text{ V}$** trong khi kéo chậm hai bản từ $d_1 = 2{,}0\\text{ mm}$ ra $d_2 = 6{,}0\\text{ mm}$ thì độ biến thiên năng lượng $\\Delta W$, công của nguồn điện $A_{\\text{nguồn}}$ và công ngoại lực $A_2$ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch2_custom_04.png",
            "options": [
              "$\\Delta W = -2{,}66\\,\\mu\\text{J};\\; A_{\\text{nguồn}} = -5{,}32\\,\\mu\\text{J};\\; A_2 = +2{,}66\\,\\mu\\text{J}$.",
              "$\\Delta W = -2{,}66\\,\\mu\\text{J};\\; A_{\\text{nguồn}} = 0;\\; A_2 = -2{,}66\\,\\mu\\text{J}$.",
              "$\\Delta W = +2{,}66\\,\\mu\\text{J};\\; A_{\\text{nguồn}} = +5{,}32\\,\\mu\\text{J};\\; A_2 = -2{,}66\\,\\mu\\text{J}$.",
              "$\\Delta W = -2{,}66\\,\\mu\\text{J};\\; A_{\\text{nguồn}} = -7{,}97\\,\\mu\\text{J};\\; A_2 = +5{,}32\\,\\mu\\text{J}$."
            ],
            "answer": 0,
            "explanation": "Khi vẫn nối nguồn ($U_0 = \\text{const}$), tăng $d_2 = 3d_1 \\Rightarrow C_2 = C_1/3$:\n• $W_1 = 3{,}987\\,\\mu\\text{J}$, $W'_2 = W_1/3 = 1{,}329\\,\\mu\\text{J} \\Rightarrow \\Delta W = W'_2 - W_1 = -\\dfrac{2}{3}W_1 = -2{,}658\\,\\mu\\text{J} \\approx -2{,}66\\,\\mu\\text{J}$.\n• Công của nguồn điện: $$A_{\\text{nguồn}} = U_0 \\Delta Q = (C_2 - C_1)U_0^2 = 2\\Delta W = -\\frac{4}{3}W_1 = -5{,}316\\,\\mu\\text{J} \\approx -5{,}32\\,\\mu\\text{J}.$$\n• Công ngoại lực theo định luật bảo toàn năng lượng $A_2 + A_{\\text{nguồn}} = \\Delta W$: $$A_2 = \\Delta W - A_{\\text{nguồn}} = +\\frac{2}{3}W_1 = +2{,}658\\,\\mu\\text{J} \\approx +2{,}66\\,\\mu\\text{J}.$$"
          },
          {
            "id": "ch2_p2_d6_q3",
            "num": 3,
            "source": "Luyện tập 6 [Halliday Ch. 25 – §25-4 & P66]",
            "level": "M3",
            "passageId": null,
            "question": "Một tụ điện trụ đồng trục đặt trong không khí (bỏ qua hiệu ứng mép) gồm lõi trụ đặc bán kính $R_1 = 1{,}0\\text{ cm}$ mang điện tích $+Q$ và vỏ trụ đồng trục bán kính trong $R_2 = 3{,}0\\text{ cm}$ mang điện tích $-Q$, chiều dài $\\ell = 1{,}0\\text{ m}$, với $Q = 40{,}0\\text{ nC}$. Tổng năng lượng điện trường $W_e$ của tụ và điện dung $C$ của tụ lần lượt xấp xỉ bằng",
            "figure": "assets/figs/ch2_p08_f12.png",
            "options": [
              "$W_e = 7{,}90\\,\\mu\\text{J};\\; C = 101\\text{ pF}$.",
              "$W_e = 31{,}6\\,\\mu\\text{J};\\; C = 25{,}3\\text{ pF}$.",
              "$W_e = 15{,}8\\,\\mu\\text{J};\\; C = 50{,}6\\text{ pF}$.",
              "$W_e = 15{,}8\\,\\mu\\text{J};\\; C = 25{,}3\\text{ pF}$."
            ],
            "answer": 2,
            "explanation": "**a) Điện trường và mật độ năng lượng trong khoảng $R_1 < r < R_2$:**\nTheo định lý Gauss: $E(r) = \\dfrac{Q}{2\\pi\\varepsilon_0 \\ell r}$. Mật độ năng lượng điện trường: $$w_e(r) = \\frac{1}{2}\\varepsilon_0 E(r)^2 = \\frac{Q^2}{8\\pi^2 \\varepsilon_0 \\ell^2 r^2}.$$\n**b) Tích phân tìm $W_e$ và suy ra $C$:**\nVới phần tử thể tích vỏ trụ $\\mathrm{d}V = 2\\pi r \\ell\\,\\mathrm{d}r$: $$W_e = \\int_{R_1}^{R_2} w_e(r)\\,2\\pi r\\ell\\,\\mathrm{d}r = \\frac{Q^2}{4\\pi\\varepsilon_0 \\ell}\\int_{R_1}^{R_2} \\frac{\\mathrm{d}r}{r} = \\frac{Q^2}{4\\pi\\varepsilon_0 \\ell}\\ln\\frac{R_2}{R_1}.$$\nTừ $W_e = \\dfrac{Q^2}{2C} \\implies C = \\dfrac{2\\pi\\varepsilon_0 \\ell}{\\ln(R_2/R_1)}$. Thay số ($\\pi = 3{,}14, \\varepsilon_0 = 8{,}86\\cdot 10^{-12}, \\ln 3 \\approx 1{,}0986$):\n$$C = \\frac{2 \\cdot 3{,}14 \\cdot 8{,}86\\cdot 10^{-12} \\cdot 1{,}0}{\\ln 3} \\approx 50{,}6\\text{ pF};\\qquad W_e = \\frac{(40{,}0\\cdot 10^{-9})^2}{2 \\cdot 50{,}65\\cdot 10^{-12}} \\approx 15{,}8\\,\\mu\\text{J}.$$"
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
        "title": "Dữ kiện dùng chung cho Câu 13 và Câu 14 (Vỏ cầu kim loại đồng tâm & Nối đất)",
        "text": "Một quả cầu kim loại đặc bán kính $R_1 = 5{,}0\\text{ cm}$ mang điện tích $q_1 = +3{,}0\\,\\mu\\text{C}$, đặt đồng tâm bên trong một vỏ cầu kim loại rỗng bán kính trong $R_2 = 10{,}0\\text{ cm}$ và bán kính ngoài $R_3 = 15{,}0\\text{ cm}$ (như hình bên). Ban đầu vỏ cầu rỗng mang điện tích tổng cộng $q_2 = +2{,}0\\,\\mu\\text{C}$ và khóa $K$ nối đất đang **mở**.",
        "figure": "assets/figs/ch2_p09_f15.png"
      },
      "g2": {
        "title": "Dữ kiện dùng chung cho Câu 15 và Câu 16 (Halliday Ch. 25 – P22: Mạch tụ chuyển khóa K)",
        "text": "Cho mạch điện như hình vẽ gồm nguồn một chiều lý tưởng $\\mathcal{E} = 100\\text{ V}$, hai tụ điện $C_1 = 4{,}0\\,\\mu\\text{F}$, $C_2 = 6{,}0\\,\\mu\\text{F}$ và khóa chuyển mạch $K$. Ban đầu cả hai tụ đều chưa tích điện và khóa $K$ đặt ở vị trí $1$ trong thời gian dài.",
        "figure": "assets/figs/ch2_p09_f16.png"
      }
    },
    "questions": [
      {
        "id": "ch2_p3_q1",
        "num": 1,
        "source": "PH1120 – Lý thuyết cân bằng tĩnh điện",
        "level": "M1",
        "passageId": null,
        "question": "Một vật dẫn kim loại đặc bất kỳ đang ở trạng thái cân bằng tĩnh điện và mang điện tích dương $Q > 0$. Phát biểu nào sau đây là **đúng**?",
        "figure": null,
        "options": [
          "Cường độ điện trường bên trong vật dẫn khác không và hướng từ tâm ra bề mặt.",
          "Toàn bộ vật dẫn là một khối đẳng thế và điện tích $Q$ chỉ phân bố trên bề mặt ngoài.",
          "Mật độ điện mặt $\\sigma$ luôn bằng nhau tại mọi điểm bất kể hình dạng bề mặt vật dẫn.",
          "Đường sức điện trường sát bề mặt vật dẫn hợp với pháp tuyến bề mặt một góc $45^\\circ$."
        ],
        "answer": 1,
        "explanation": "Ở trạng thái cân bằng tĩnh điện của vật dẫn đặc: $\\vec{E}_{\\text{trong}} = \\vec{0}$ (A sai), toàn bộ vật dẫn là khối đẳng thế $V = \\text{const}$ và mọi điện tích dư $Q$ chỉ phân bố trên bề mặt ngoài (B đúng). Mật độ $\\sigma$ phụ thuộc độ cong bề mặt (C sai), còn $\\vec{E}$ sát bề mặt phải vuông góc với bề mặt, tức hợp với pháp tuyến góc $0^\\circ$ (D sai)."
      },
      {
        "id": "ch2_p3_q2",
        "num": 2,
        "source": "Halliday Ch. 23 – SP 23.05 & P21",
        "level": "M2",
        "passageId": null,
        "question": "Một điện tích điểm $q = +5{,}0\\,\\mu\\text{C}$ được đặt tại tâm một vỏ cầu kim loại rỗng (cô lập, ban đầu trung hòa điện) có bán kính trong $R_1 = 6{,}0\\text{ cm}$ và bán kính ngoài $R_2 = 10{,}0\\text{ cm}$. Điện tích phân bố trên mặt trong và mặt ngoài của vỏ cầu lần lượt là",
        "figure": null,
        "options": [
          "$q_{\\text{trong}} = 0$ và $q_{\\text{ngoài}} = +5{,}0\\,\\mu\\text{C}$.",
          "$q_{\\text{trong}} = +5{,}0\\,\\mu\\text{C}$ và $q_{\\text{ngoài}} = -5{,}0\\,\\mu\\text{C}$.",
          "$q_{\\text{trong}} = -5{,}0\\,\\mu\\text{C}$ và $q_{\\text{ngoài}} = 0$.",
          "$q_{\\text{trong}} = -5{,}0\\,\\mu\\text{C}$ và $q_{\\text{ngoài}} = +5{,}0\\,\\mu\\text{C}$."
        ],
        "answer": 3,
        "explanation": "Áp dụng định lý Gauss cho mặt cầu bán kính $R_1 < r < R_2$ nằm trong thành kim loại của vỏ ($\\vec{E} = \\vec{0}$): $$q + q_{\\text{trong}} = 0 \\implies q_{\\text{trong}} = -q = -5{,}0\\,\\mu\\text{C}.$$ Vì vỏ cầu cô lập và ban đầu trung hòa điện: $$q_{\\text{trong}} + q_{\\text{ngoài}} = 0 \\implies q_{\\text{ngoài}} = +5{,}0\\,\\mu\\text{C}.$$"
      },
      {
        "id": "ch2_p3_q3",
        "num": 3,
        "source": "PH1120 – Áp suất tĩnh điện",
        "level": "M2",
        "passageId": null,
        "question": "Một bản kim loại phẳng rộng đặt trong không khí mang điện tích phân bố đều ở mỗi mặt với mật độ điện mặt $\\sigma = 4{,}0 \\cdot 10^{-5}\\text{ C/m}^2$. Áp suất tĩnh điện $p_e$ tác dụng lên mỗi mặt của bản kim loại xấp xỉ bằng",
        "figure": null,
        "options": [
          "$90{,}3\\text{ Pa}$.",
          "$181\\text{ Pa}$.",
          "$45{,}1\\text{ Pa}$.",
          "$9{,}03\\text{ Pa}$."
        ],
        "answer": 0,
        "explanation": "Áp suất tĩnh điện tác dụng lên bề mặt vật dẫn trong không khí ($\\varepsilon \\approx 1$): $$p_e = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{(4{,}0 \\cdot 10^{-5})^2}{2 \\cdot 8{,}86 \\cdot 10^{-12}} \\approx 90{,}3\\text{ Pa}.$$"
      },
      {
        "id": "ch2_p3_q4",
        "num": 4,
        "source": "PH1120 – Ảnh điện phẳng",
        "level": "M2",
        "passageId": null,
        "question": "Một điện tích điểm $q = +3{,}0\\,\\mu\\text{C}$ đặt trong không khí, cách một mặt phẳng kim loại rộng vô hạn nối đất một khoảng $d = 15{,}0\\text{ cm}$. Độ lớn lực hút tĩnh điện tác dụng lên điện tích $q$ và thế năng tương tác $W$ của hệ điện tích–mặt phẳng lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$F = 3{,}60\\text{ N};\\; W = -0{,}540\\text{ J}$.",
          "$F = 0{,}900\\text{ N};\\; W = -0{,}270\\text{ J}$.",
          "$F = 0{,}900\\text{ N};\\; W = -0{,}135\\text{ J}$.",
          "$F = 1{,}80\\text{ N};\\; W = -0{,}135\\text{ J}$."
        ],
        "answer": 2,
        "explanation": "Theo phương pháp ảnh điện ($q' = -q$ cách $q$ khoảng $2d = 30{,}0\\text{ cm}$): $$F = \\frac{kq^2}{4d^2} = \\frac{9\\cdot 10^9 \\cdot (3{,}0\\cdot 10^{-6})^2}{4 \\cdot (0{,}15)^2} = 0{,}900\\text{ N}.$$ Thế năng tương tác của hệ điện tích–mặt phẳng dẫn (nhớ thừa số $4$ ở mẫu!): $$W = -\\frac{kq^2}{4d} = -\\frac{9\\cdot 10^9 \\cdot (3{,}0\\cdot 10^{-6})^2}{4 \\cdot 0{,}15} = -0{,}135\\text{ J}.$$"
      },
      {
        "id": "ch2_p3_q5",
        "num": 5,
        "source": "Halliday Ch. 24 – P62",
        "level": "M2",
        "passageId": null,
        "question": "Hai quả cầu kim loại cô lập đặt rất xa nhau có bán kính $R_1 = 2{,}0\\text{ cm}$ và $R_2 = 6{,}0\\text{ cm}$. Ban đầu quả cầu 1 mang điện tích $q_0 = 16{,}0\\text{ nC}$, quả cầu 2 trung hòa điện. Sau khi nối hai quả cầu bằng một dây dẫn mảnh, tỉ số cường độ điện trường sát bề mặt $\\dfrac{E_1}{E_2}$ và điện tích $q_2$ của quả cầu 2 bằng",
        "figure": null,
        "options": [
          "$\\dfrac{E_1}{E_2} = \\dfrac{1}{3};\\; q_2 = 12{,}0\\text{ nC}$.",
          "$\\dfrac{E_1}{E_2} = 3;\\; q_2 = 12{,}0\\text{ nC}$.",
          "$\\dfrac{E_1}{E_2} = 9;\\; q_2 = 8{,}0\\text{ nC}$.",
          "$\\dfrac{E_1}{E_2} = 3;\\; q_2 = 4{,}0\\text{ nC}$."
        ],
        "answer": 1,
        "explanation": "Khi cân bằng tĩnh điện, $V_1 = V_2 \\Rightarrow \\dfrac{q_1}{R_1} = \\dfrac{q_2}{R_2}$. Với $q_1 + q_2 = q_0 = 16{,}0\\text{ nC}$: $$q_2 = q_0 \\frac{R_2}{R_1 + R_2} = 16{,}0 \\cdot \\frac{6{,}0}{2{,}0 + 6{,}0} = 12{,}0\\text{ nC}.$$ Cường độ điện trường sát bề mặt $E = V/R \\propto 1/R$, nên: $$\\frac{E_1}{E_2} = \\frac{R_2}{R_1} = \\frac{6{,}0}{2{,}0} = 3.$$"
      },
      {
        "id": "ch2_p3_q6",
        "num": 6,
        "source": "Giancoli Ch. 17 – §17-7",
        "level": "M2",
        "passageId": null,
        "question": "Một tụ điện cầu gồm hai mặt cầu kim loại đồng tâm đặt trong chân không có bán kính $R_1 = 4{,}5\\text{ cm}$ và $R_2 = 9{,}0\\text{ cm}$. Điện dung của tụ điện cầu này xấp xỉ bằng",
        "figure": null,
        "options": [
          "$10{,}0\\text{ pF}$.",
          "$5{,}00\\text{ pF}$.",
          "$20{,}0\\text{ pF}$.",
          "$3{,}33\\text{ pF}$."
        ],
        "answer": 0,
        "explanation": "Điện dung tụ điện cầu trong chân không: $$C = \\frac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1} = \\frac{R_1 R_2}{k(R_2 - R_1)} = \\frac{0{,}045 \\cdot 0{,}090}{9\\cdot 10^9 \\cdot (0{,}090 - 0{,}045)} = \\frac{0{,}090}{9\\cdot 10^9} = 1{,}00 \\cdot 10^{-11}\\text{ F} = 10{,}0\\text{ pF}.$$"
      },
      {
        "id": "ch2_p3_q7",
        "num": 7,
        "source": "PH1120 – Đồ thị điện trường quả cầu dẫn",
        "level": "M2",
        "passageId": null,
        "question": "Đồ thị biểu diễn sự phụ thuộc của độ lớn cường độ điện trường $E$ theo khoảng cách $r$ tính từ tâm một quả cầu kim loại đặc bán kính $R$ mang điện tích dương $Q$ đặt trong chân không được cho như hình bên, với $E_{\\max} = 45{,}0\\text{ kV/m}$ tại $r = R = 6{,}0\\text{ cm}$. Điện thế $V_0$ của quả cầu (gốc điện thế ở vô cùng) và giá trị $E$ tại $r = 18{,}0\\text{ cm}$ lần lượt bằng",
        "figure": "assets/figs/ch2_p08_f13.png",
        "options": [
          "$V_0 = 2{,}70\\text{ kV};\\; E = 15{,}0\\text{ kV/m}$.",
          "$V_0 = 1{,}35\\text{ kV};\\; E = 5{,}00\\text{ kV/m}$.",
          "$V_0 = 5{,}40\\text{ kV};\\; E = 15{,}0\\text{ kV/m}$.",
          "$V_0 = 2{,}70\\text{ kV};\\; E = 5{,}00\\text{ kV/m}$."
        ],
        "answer": 3,
        "explanation": "Ngoài quả cầu dẫn ($r \\ge R$), $E(r) = \\dfrac{kQ}{r^2}$ và $E_{\\max} = \\dfrac{kQ}{R^2}$. Điện thế của quả cầu: $$V_0 = \\frac{kQ}{R} = E_{\\max} R = 45{,}0 \\cdot 10^3 \\cdot 0{,}060 = 2700\\text{ V} = 2{,}70\\text{ kV}.$$ Tại $r = 18{,}0\\text{ cm} = 3R$, cường độ điện trường giảm $3^2 = 9$ lần: $$E(18{,}0\\text{ cm}) = \\frac{E_{\\max}}{3^2} = \\frac{45{,}0}{9} = 5{,}00\\text{ kV/m}.$$"
      },
      {
        "id": "ch2_p3_q8",
        "num": 8,
        "source": "Halliday Ch. 25 – SP 25.02 & P15",
        "level": "M2",
        "passageId": null,
        "question": "Cho mạch tụ điện ghép hỗn hợp như hình vẽ với $C_1 = 6{,}0\\,\\mu\\text{F}$, $C_2 = 3{,}0\\,\\mu\\text{F}$, $C_3 = 4{,}0\\,\\mu\\text{F}$ và $C_4 = 6{,}0\\,\\mu\\text{F}$. Điện dung tương đương $C_{AB}$ của đoạn mạch bằng",
        "figure": "assets/figs/ch2_p09_f14.png",
        "options": [
          "$12{,}0\\,\\mu\\text{F}$.",
          "$4{,}5\\,\\mu\\text{F}$.",
          "$3{,}0\\,\\mu\\text{F}$.",
          "$19{,}0\\,\\mu\\text{F}$."
        ],
        "answer": 2,
        "explanation": "Cấu trúc mạch: $[(C_1\\text{ nt }C_2) \\parallel C_3]\\text{ nt }C_4$.\n• Nhánh trên $C_1$ nối tiếp $C_2$: $C_{12} = \\dfrac{C_1 C_2}{C_1 + C_2} = \\dfrac{6{,}0 \\cdot 3{,}0}{6{,}0 + 3{,}0} = 2{,}0\\,\\mu\\text{F}$.\n• Mắc song song với $C_3$: $C_{123} = C_{12} + C_3 = 2{,}0 + 4{,}0 = 6{,}0\\,\\mu\\text{F}$.\n• Mắc nối tiếp với $C_4$: $$C_{AB} = \\frac{C_{123} C_4}{C_{123} + C_4} = \\frac{6{,}0 \\cdot 6{,}0}{6{,}0 + 6{,}0} = 3{,}0\\,\\mu\\text{F}.$$"
      },
      {
        "id": "ch2_p3_q9",
        "num": 9,
        "source": "PH1120 – Năng lượng hệ điện tích",
        "level": "M2",
        "passageId": null,
        "question": "Ba điện tích điểm giống nhau $q_1 = q_2 = q_3 = +2{,}0\\,\\mu\\text{C}$ đặt tại ba đỉnh của một tam giác đều cạnh $a = 30{,}0\\text{ cm}$ trong không khí. Thế năng tĩnh điện $W$ của hệ ba điện tích này (chọn gốc thế năng ở vô cùng) bằng",
        "figure": null,
        "options": [
          "$0{,}360\\text{ J}$.",
          "$0{,}120\\text{ J}$.",
          "$0{,}720\\text{ J}$.",
          "$0{,}180\\text{ J}$."
        ],
        "answer": 0,
        "explanation": "Thế năng tĩnh điện của hệ 3 điện tích gồm 3 cặp tương tác giống nhau: $$W = \\frac{1}{2}\\sum_{i=1}^3 q_i V_i = \\frac{k q_1 q_2}{a} + \\frac{k q_2 q_3}{a} + \\frac{k q_3 q_1}{a} = 3\\frac{kq^2}{a}.$$ Thay số: $$W = 3 \\cdot \\frac{9\\cdot 10^9 \\cdot (2{,}0\\cdot 10^{-6})^2}{0{,}30} = 0{,}360\\text{ J}.$$"
      },
      {
        "id": "ch2_p3_q10",
        "num": 10,
        "source": "Giancoli Ch. 17 – MisConceptual Q8",
        "level": "M2",
        "passageId": null,
        "question": "Một tụ điện phẳng không khí được nạp điện bằng nguồn $U_0$, sau đó **ngắt khỏi nguồn** rồi tăng khoảng cách giữa hai bản tụ lên gấp đôi ($d' = 2d$). So với trạng thái ban đầu, nhận định nào sau đây **đúng**?",
        "figure": null,
        "options": [
          "Điện tích trên tụ giảm một nửa và năng lượng tụ giảm một nửa.",
          "Điện tích trên tụ không đổi và năng lượng tụ tăng gấp đôi.",
          "Hiệu điện thế giữa hai bản không đổi và năng lượng tụ giảm một nửa.",
          "Cường độ điện trường giữa hai bản giảm một nửa và lực hút giữa hai bản giảm bốn lần."
        ],
        "answer": 1,
        "explanation": "Vì tụ đã **ngắt khỏi nguồn**, điện tích trên tụ được bảo toàn ($Q' = Q = \\text{const}$). Khi tăng $d' = 2d$, điện dung giảm một nửa ($C' = C/2$), nên: $$W' = \\frac{Q^2}{2C'} = 2\\frac{Q^2}{2C} = 2W$$ (năng lượng tăng gấp đôi nhờ công ngoại lực kéo hai bản ra xa), $U' = 2U_0$, còn $E$ và $F$ không đổi."
      },
      {
        "id": "ch2_p3_q11",
        "num": 11,
        "source": "Halliday Ch. 25 – P13 & Giancoli Ch. 17 – P46",
        "level": "M2",
        "passageId": null,
        "question": "Tụ điện $C_1 = 2{,}0\\,\\mu\\text{F}$ được tích điện đến hiệu điện thế $U_1 = 150\\text{ V}$, ngắt khỏi nguồn rồi nối song song với tụ $C_2 = 4{,}0\\,\\mu\\text{F}$ ban đầu chưa tích điện. Nhiệt lượng tỏa ra trên dây nối trong quá trình cân bằng điện tích bằng",
        "figure": null,
        "options": [
          "$22{,}5\\text{ mJ}$.",
          "$7{,}50\\text{ mJ}$.",
          "$30{,}0\\text{ mJ}$.",
          "$15{,}0\\text{ mJ}$."
        ],
        "answer": 3,
        "explanation": "Năng lượng ban đầu: $W_1 = \\dfrac{1}{2}C_1 U_1^2 = \\dfrac{1}{2}\\cdot 2{,}0\\cdot 10^{-6}\\cdot 150^2 = 22{,}5\\text{ mJ}$.\nBảo toàn điện tích: $U' = \\dfrac{C_1 U_1}{C_1 + C_2} = \\dfrac{2{,}0 \\cdot 150}{2{,}0 + 4{,}0} = 50{,}0\\text{ V}$.\nNăng lượng sau: $W' = \\dfrac{1}{2}(C_1 + C_2)U'^2 = \\dfrac{1}{2}\\cdot 6{,}0\\cdot 10^{-6}\\cdot 50^2 = 7{,}50\\text{ mJ}$.\nNhiệt lượng tỏa ra: $$Q_{\\text{tỏa}} = W_1 - W' = 22{,}5 - 7{,}50 = 15{,}0\\text{ mJ}.$$"
      },
      {
        "id": "ch2_p3_q12",
        "num": 12,
        "source": "Halliday Ch. 25 – P37",
        "level": "M2",
        "passageId": null,
        "question": "Một tụ điện phẳng không khí có diện tích mỗi bản $S = 100\\text{ cm}^2$, khoảng cách hai bản $d = 2{,}0\\text{ mm}$, tích điện tới hiệu điện thế $U = 400\\text{ V}$. Độ lớn lực hút tĩnh điện giữa hai bản tụ và mật độ năng lượng điện trường trong tụ lần lượt xấp xỉ bằng",
        "figure": null,
        "options": [
          "$F = 3{,}54\\text{ mN};\\; w_e = 0{,}354\\text{ J/m}^3$.",
          "$F = 7{,}09\\text{ mN};\\; w_e = 0{,}177\\text{ J/m}^3$.",
          "$F = 1{,}77\\text{ mN};\\; w_e = 0{,}177\\text{ J/m}^3$.",
          "$F = 1{,}77\\text{ mN};\\; w_e = 0{,}354\\text{ J/m}^3$."
        ],
        "answer": 2,
        "explanation": "Cường độ điện trường giữa hai bản tụ: $E = \\dfrac{U}{d} = \\dfrac{400}{2{,}0\\cdot 10^{-3}} = 2{,}00 \\cdot 10^5\\text{ V/m}$.\nMật độ năng lượng điện trường: $$w_e = \\frac{1}{2}\\varepsilon_0 E^2 = \\frac{1}{2}\\cdot 8{,}86\\cdot 10^{-12} \\cdot (2{,}00\\cdot 10^5)^2 = 0{,}1772\\text{ J/m}^3 \\approx 0{,}177\\text{ J/m}^3.$$\nĐộ lớn lực hút giữa hai bản tụ: $$F = w_e S = 0{,}1772 \\cdot 100\\cdot 10^{-4} = 1{,}772\\cdot 10^{-3}\\text{ N} \\approx 1{,}77\\text{ mN}.$$"
      },
      {
        "id": "ch2_p3_q13",
        "num": 13,
        "source": "Chùm ngữ cảnh 1 – Vỏ cầu đồng tâm",
        "level": "M2",
        "passageId": "g1",
        "question": "Khi khóa $K$ đang mở, điện tích trên mặt ngoài của vỏ cầu $q_{\\text{ngoài}}$ và điện thế $V_{\\text{vỏ}}$ của vỏ cầu (chọn gốc điện thế ở vô cùng) bằng",
        "figure": null,
        "options": [
          "$q_{\\text{ngoài}} = +5{,}0\\,\\mu\\text{C};\\; V_{\\text{vỏ}} = 300\\text{ kV}$.",
          "$q_{\\text{ngoài}} = +2{,}0\\,\\mu\\text{C};\\; V_{\\text{vỏ}} = 120\\text{ kV}$.",
          "$q_{\\text{ngoài}} = -3{,}0\\,\\mu\\text{C};\\; V_{\\text{vỏ}} = -180\\text{ kV}$.",
          "$q_{\\text{ngoài}} = +5{,}0\\,\\mu\\text{C};\\; V_{\\text{vỏ}} = 450\\text{ kV}$."
        ],
        "answer": 0,
        "explanation": "Khi $K$ mở: theo định lý Gauss trong thành vỏ, $q_{\\text{trong}} = -q_1 = -3{,}0\\,\\mu\\text{C}$. Bảo toàn điện tích của vỏ cô lập: $$q_{\\text{ngoài}} = q_2 - q_{\\text{trong}} = q_1 + q_2 = +3{,}0 + 2{,}0 = +5{,}0\\,\\mu\\text{C}.$$ Điện thế của vỏ cầu bằng điện thế tại mặt ngoài $r = R_3 = 15{,}0\\text{ cm}$ (vì tổng điện tích $q_1 + q_{\\text{trong}} = 0$): $$V_{\\text{vỏ}} = \\frac{k q_{\\text{ngoài}}}{R_3} = \\frac{9\\cdot 10^9 \\cdot 5{,}0\\cdot 10^{-6}}{0{,}15} = 300\\text{ kV}.$$"
      },
      {
        "id": "ch2_p3_q14",
        "num": 14,
        "source": "Chùm ngữ cảnh 1 – Vỏ cầu nối đất",
        "level": "M3",
        "passageId": "g1",
        "question": "Đóng khóa $K$ để nối đất vỏ cầu. Khi hệ đạt cân bằng mới, điện tích trên mặt trong vỏ cầu $q'_{\\text{trong}}$ và điện thế mới $V'_1$ của quả cầu đặc bên trong lần lượt bằng",
        "figure": null,
        "options": [
          "$q'_{\\text{trong}} = 0;\\; V'_1 = 540\\text{ kV}$.",
          "$q'_{\\text{trong}} = -3{,}0\\,\\mu\\text{C};\\; V'_1 = 540\\text{ kV}$.",
          "$q'_{\\text{trong}} = -3{,}0\\,\\mu\\text{C};\\; V'_1 = 270\\text{ kV}$.",
          "$q'_{\\text{trong}} = -5{,}0\\,\\mu\\text{C};\\; V'_1 = 270\\text{ kV}$."
        ],
        "answer": 2,
        "explanation": "Khi đóng $K$ nối đất vỏ cầu: $V'_{\\text{vỏ}} = 0 \\Rightarrow q'_{\\text{ngoài}} = 0$, nhưng điện tích cảm ứng trên mặt trong **không đổi**: $q'_{\\text{trong}} = -q_1 = -3{,}0\\,\\mu\\text{C}$.\nĐiện thế mới của quả cầu đặc bên trong ($R_1 = 5{,}0\\text{ cm}, R_2 = 10{,}0\\text{ cm}$): $$V'_1 = k\\left(\\frac{q_1}{R_1} + \\frac{q'_{\\text{trong}}}{R_2}\\right) = 9\\cdot 10^9 \\cdot 3{,}0\\cdot 10^{-6}\\left(\\frac{1}{0{,}05} - \\frac{1}{0{,}10}\\right) = 270\\text{ kV}.$$"
      },
      {
        "id": "ch2_p3_q15",
        "num": 15,
        "source": "Chùm ngữ cảnh 2 – Halliday Ch. 25 – P22",
        "level": "M2",
        "passageId": "g2",
        "question": "Tiếp theo, gạt khóa $K$ từ vị trí $1$ sang vị trí $2$. Khi mạch ổn định trở lại, hiệu điện thế chung $U'$ trên hai tụ và điện tích trên tụ $C_2$ lần lượt bằng",
        "figure": null,
        "options": [
          "$U' = 60{,}0\\text{ V};\\; Q'_2 = 360\\,\\mu\\text{C}$.",
          "$U' = 50{,}0\\text{ V};\\; Q'_2 = 300\\,\\mu\\text{C}$.",
          "$U' = 40{,}0\\text{ V};\\; Q'_2 = 160\\,\\mu\\text{C}$.",
          "$U' = 40{,}0\\text{ V};\\; Q'_2 = 240\\,\\mu\\text{C}$."
        ],
        "answer": 3,
        "explanation": "Khi $K$ ở vị trí 1 lâu dài, $C_1$ nạp đầy: $Q_1 = C_1 \\mathcal{E} = 4{,}0 \\cdot 100 = 400\\,\\mu\\text{C}$.\nGạt $K$ sang vị trí 2, $C_1$ mắc song song $C_2$ (cô lập với nguồn). Bảo toàn điện tích: $$U' = \\frac{Q_1}{C_1 + C_2} = \\frac{400}{4{,}0 + 6{,}0} = 40{,}0\\text{ V}.$$ Điện tích trên $C_2$: $$Q'_2 = C_2 U' = 6{,}0 \\cdot 40{,}0 = 240\\,\\mu\\text{C}.$$"
      },
      {
        "id": "ch2_p3_q16",
        "num": 16,
        "source": "Chùm ngữ cảnh 2 – Halliday Ch. 25 – P22",
        "level": "M3",
        "passageId": "g2",
        "question": "Nhiệt lượng $Q_{\\text{tỏa}}$ tỏa ra trên các dây nối trong quá trình chuyển khóa $K$ từ vị trí $1$ sang vị trí $2$ bằng",
        "figure": null,
        "options": [
          "$20{,}0\\text{ mJ}$.",
          "$12{,}0\\text{ mJ}$.",
          "$8{,}00\\text{ mJ}$.",
          "$4{,}00\\text{ mJ}$."
        ],
        "answer": 1,
        "explanation": "Năng lượng trước khi chuyển khóa: $W_1 = \\dfrac{1}{2}C_1 \\mathcal{E}^2 = \\dfrac{1}{2}\\cdot 4{,}0\\cdot 10^{-6}\\cdot 100^2 = 20{,}0\\text{ mJ}$.\nNăng lượng sau khi ổn định: $W_2 = \\dfrac{1}{2}(C_1 + C_2)U'^2 = \\dfrac{1}{2}\\cdot 10{,}0\\cdot 10^{-6}\\cdot 40^2 = 8{,}00\\text{ mJ}$.\nNhiệt lượng tỏa ra trên dây nối: $$Q_{\\text{tỏa}} = W_1 - W_2 = 20{,}0 - 8{,}00 = 12{,}0\\text{ mJ}.$$"
      }
    ]
  },
  "part4": {
    "id": "p4",
    "title": "PHẦN IV. BÀI TẬP TỰ LUẬN CHUẨN FORM THI CK PH1120 (04 BÀI) (Mỗi bài 2,0 điểm: a) Lý thuyết + b) Bài tập)",
    "essays": [
      {
        "num": 1,
        "title": "BÀI 1 (2,0 điểm – Cân bằng tĩnh điện & Áp suất tĩnh điện)",
        "partA_prompt": "Phát biểu các điều kiện cân bằng tĩnh điện của vật dẫn (cường độ điện trường bên trong, điện thế, phương của $\\vec{E}$ sát bề mặt và phân bố điện tích). Chứng minh công thức áp suất tĩnh điện $p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$ tác dụng lên bề mặt vật dẫn tích điện trong chân không.",
        "partA_solution": "**1. Điều kiện cân bằng tĩnh điện của vật dẫn (0,5 điểm):**\n• Cường độ điện trường tại mọi điểm bên trong phần đặc của vật dẫn bằng không: $\\vec{E}_{\\text{trong}} = \\vec{0}$ (nếu $\\vec{E}_{\\text{trong}} \\neq \\vec{0}$, các electron tự do sẽ chịu lực tĩnh điện tiếp tục dịch chuyển tạo dòng điện).\n• Toàn bộ vật dẫn (từ trong lòng ra tới bề mặt) là một khối đẳng thế: $V = \\text{const}$.\n• Vectơ cường độ điện trường ngay sát bên ngoài bề mặt vật dẫn phải vuông góc với bề mặt ($\\vec{E}_t = \\vec{0}$, độ lớn $E_n = \\sigma/\\varepsilon_0$).\n• Mọi điện tích dư chỉ phân bố trên bề mặt ngoài của vật dẫn; mật độ điện khối bên trong lòng vật dẫn đặc bằng không ($\\rho = 0$, suy từ định lý Gauss).\n\n**2. Chứng minh công thức áp suất tĩnh điện $p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$ (0,5 điểm):**\nXét một phần tử diện tích vô cùng nhỏ $\\mathrm{d}S$ trên bề mặt vật dẫn mang điện tích $\\mathrm{d}q = \\sigma\\,\\mathrm{d}S$. Điện trường tại hai điểm $A$ (sát ngoài $\\mathrm{d}S$) và $B$ (sát trong $\\mathrm{d}S$) là chồng chất của:\n– $\\vec{E}_1$ do riêng phần tử phẳng nhỏ $\\mathrm{d}S$ gây ra, có độ lớn $E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$ (hướng ra ngoài ở $A$, vào trong ở $B$).\n– $\\vec{E}_0$ do toàn bộ phần còn lại của vật dẫn gây ra, liên tục khi đi qua $\\mathrm{d}S$.\nTại $B$ (bên trong vật dẫn): $E_B = E_0 - E_1 = 0 \\implies E_0 = E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$ (hướng ra ngoài khi $\\sigma > 0$).\nTại $A$ (bên ngoài vật dẫn): $E_A = E_0 + E_1 = \\dfrac{\\sigma}{\\varepsilon_0}$.\nVì điện tích $\\mathrm{d}q$ không tự tác dụng lực lên chính nó, lực tĩnh điện tác dụng lên phần tử $\\mathrm{d}S$ chỉ do $\\vec{E}_0$ gây ra: $$\\mathrm{d}F = \\mathrm{d}q \\cdot E_0 = (\\sigma\\,\\mathrm{d}S)\\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma^2}{2\\varepsilon_0}\\,\\mathrm{d}S.$$ Vậy áp suất tĩnh điện (luôn hướng pháp tuyến ra ngoài bề mặt vật dẫn) là: $$p_e = \\frac{\\mathrm{d}F}{\\mathrm{d}S} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E_A^2.$$",
        "partB_prompt": "Hai quả cầu kim loại đặc bán kính $R_1 = 3{,}0\\text{ cm}$ và $R_2 = 9{,}0\\text{ cm}$ đặt cách nhau rất xa trong không khí. Truyền cho quả cầu 1 điện tích $Q_0 = 24{,}0\\text{ nC}$, còn quả cầu 2 ban đầu chưa tích điện, sau đó nối hai quả cầu bằng một dây dẫn mảnh.\n(i) Tính điện tích $q_1, q_2$ trên mỗi quả cầu và điện thế chung $V$ khi đạt cân bằng tĩnh điện.\n(ii) Tính mật độ điện mặt $\\sigma_1, \\sigma_2$ và áp suất tĩnh điện $p_{e1}, p_{e2}$ trên bề mặt mỗi quả cầu.",
        "partB_figure": "assets/figs/ch2_custom_05.png",
        "partB_solution": "**(i) Điện tích $q_1, q_2$ và điện thế chung $V$ (0,5 điểm):**\nVì hai quả cầu đặt cách nhau rất xa ($d \\gg R_1, R_2$), ảnh hưởng điện hưởng lẫn nhau không đáng kể. Khi cân bằng tĩnh điện:\n• Điều kiện đẳng thế: $V_1 = V_2 \\Rightarrow \\dfrac{k q_1}{R_1} = \\dfrac{k q_2}{R_2} \\Rightarrow \\dfrac{q_1}{q_2} = \\dfrac{R_1}{R_2} = \\dfrac{3{,}0}{9{,}0} = \\dfrac{1}{3}$.\n• Bảo toàn điện tích: $q_1 + q_2 = Q_0 = 24{,}0\\text{ nC}$.\nGiải hệ thu được: $$q_1 = 6{,}0\\text{ nC};\\qquad q_2 = 18{,}0\\text{ nC}.$$\nĐiện thế chung của hai quả cầu: $$V = \\frac{k q_1}{R_1} = \\frac{9\\cdot 10^9 \\cdot 6{,}0\\cdot 10^{-9}}{0{,}030} = 1800\\text{ V} = 1{,}80\\text{ kV}.$$\n\n**(ii) Mật độ điện mặt và áp suất tĩnh điện (0,5 điểm):**\n• Mật độ điện mặt (với $\\pi = 3{,}14$): $$\\sigma_1 = \\frac{q_1}{4\\pi R_1^2} = \\frac{6{,}0\\cdot 10^{-9}}{4\\cdot 3{,}14\\cdot (0{,}030)^2} \\approx 531\\text{ nC/m}^2 \\approx 0{,}531\\,\\mu\\text{C/m}^2;$$ $$\\sigma_2 = \\frac{q_2}{4\\pi R_2^2} = \\frac{\\sigma_1}{3} \\approx 177\\text{ nC/m}^2 \\approx 0{,}177\\,\\mu\\text{C/m}^2.$$\n• Áp suất tĩnh điện trên bề mặt mỗi quả cầu: $$p_{e1} = \\frac{\\sigma_1^2}{2\\varepsilon_0} = \\frac{(5{,}308\\cdot 10^{-7})^2}{2\\cdot 8{,}86\\cdot 10^{-12}} \\approx 15{,}9\\text{ mPa}\\quad \\left(\\text{hoặc } \\frac{1}{2}\\varepsilon_0 E_1^2 \\approx 15{,}95\\text{ mPa}\\right);$$ $$p_{e2} = \\frac{p_{e1}}{9} \\approx 1{,}77\\text{ mPa}.$$"
      },
      {
        "num": 2,
        "title": "BÀI 2 (2,0 điểm – Điện hưởng, Màn chắn Faraday & Ảnh điện)",
        "partA_prompt": "Trình bày hiện tượng điện hưởng (phân biệt điện hưởng một phần và điện hưởng toàn phần). Giải thích ngắn gọn nguyên lý màn chắn tĩnh điện Faraday khi nối đất vỏ bọc kim loại kín.",
        "partA_solution": "**1. Hiện tượng điện hưởng (0,6 điểm):**\n• **Khái niệm:** Khi đặt một vật dẫn trung hòa điện trong điện trường ngoài, dưới tác dụng của lực tĩnh điện, các electron tự do dịch chuyển ngược chiều điện trường, làm xuất hiện các điện tích cảm ứng trái dấu ở hai phía của vật dẫn. Quá trình dừng lại khi điện trường do điện tích cảm ứng sinh ra triệt tiêu hoàn toàn điện trường ngoài bên trong khối vật dẫn ($\\vec{E}_{\\text{trong}} = \\vec{0}$).\n• **Điện hưởng một phần:** Vật dẫn $B$ không bao bọc hoàn toàn vật mang điện $A$; chỉ một phần đường sức từ $A$ kết thúc trên $B$, nên độ lớn điện tích cảm ứng mỗi phía $|q'| < |q_A|$.\n• **Điện hưởng toàn phần:** Vật dẫn $B$ bao bọc hoàn toàn vật mang điện $A$ trong một hốc rỗng kín; mọi đường sức xuất phát từ $A$ đều kết thúc trên mặt trong của $B$. Áp dụng định lý Gauss cho mặt kín nằm trong thành kim loại của $B$ ($\\vec{E} = \\vec{0}$), ta có $q_{\\text{trong}} = -q_A$.\n\n**2. Nguyên lý màn chắn tĩnh điện Faraday khi nối đất vỏ bọc kim loại kín (0,4 điểm):**\n• Khi nối đất vỏ bọc kim loại kín, điện thế vỏ luôn bằng $0$ ($V_{\\text{vỏ}} = 0$), mọi điện tích dư trên mặt ngoài vỏ đều thoát xuống đất ($q'_{\\text{ngoài}} = 0$).\n• Điện trường bên ngoài vỏ hoàn toàn triệt tiêu ($\\vec{E}_{\\text{ngoài}} = \\vec{0}$), tức vỏ nối đất che chắn hoàn toàn môi trường ngoài khỏi ảnh hưởng của các điện tích bên trong. Ngược lại, khoang rỗng bên trong không có điện tích luôn đẳng thế với vỏ nên $\\vec{E}_{\\text{hốc}} = \\vec{0}$, bảo vệ các thiết bị đặt bên trong khỏi điện trường tĩnh bên ngoài.",
        "partB_prompt": "Một điện tích điểm $q = +4{,}0\\,\\mu\\text{C}$ đặt trong không khí, cách một mặt phẳng kim loại rất rộng nối đất một khoảng $d = 40{,}0\\text{ cm}$. Gọi $H$ là hình chiếu vuông góc của $q$ trên mặt phẳng dẫn.\n(i) Dùng phương pháp ảnh điện, tính cường độ điện trường tại điểm $A$ nằm trên đoạn $Hq$, cách $H$ một khoảng $h = 20{,}0\\text{ cm}$.\n(ii) Tính mật độ điện mặt cảm ứng tại điểm $H$ và tại điểm $B$ trên mặt phẳng dẫn cách $H$ một đoạn $r = 30{,}0\\text{ cm}$.",
        "partB_figure": "assets/figs/ch2_p10_f17.png",
        "partB_solution": "**(i) Cường độ điện trường tại điểm $A$ (0,5 điểm):**\nÁp dụng phương pháp ảnh điện: trong nửa không gian chứa $q$, thay mặt phẳng dẫn nối đất bằng điện tích ảnh $q' = -q = -4{,}0\\,\\mu\\text{C}$ đặt đối xứng với $q$ qua $H$ (cách $H$ đoạn $d = 40{,}0\\text{ cm}$).\nĐiểm $A$ nằm trên đoạn $Hq$, cách $+q$ đoạn $d - h = 20{,}0\\text{ cm} = 0{,}20\\text{ m}$ và cách $q' = -q$ đoạn $d + h = 60{,}0\\text{ cm} = 0{,}60\\text{ m}$.\nCả hai vectơ $\\vec{E}_q$ (hướng ra xa $+q$) và $\\vec{E}_{q'}$ (hướng về phía $q' < 0$) tại $A$ đều hướng vuông góc xuống mặt phẳng dẫn (cùng chiều từ $q$ đến $H$). Do đó: $$E_A = E_q + E_{q'} = kq\\left[\\frac{1}{(d - h)^2} + \\frac{1}{(d + h)^2}\\right] = 9\\cdot 10^9 \\cdot 4{,}0\\cdot 10^{-6}\\left(\\frac{1}{0{,}20^2} + \\frac{1}{0{,}60^2}\\right) = 36000\\cdot \\frac{250}{9} = 1{,}00 \\cdot 10^6\\text{ V/m} = 1{,}00\\text{ MV/m}.$$\n\n**(ii) Mật độ điện mặt cảm ứng tại $H$ và tại $B$ (0,5 điểm):**\nTheo công thức ảnh điện phẳng: $\\sigma(r) = -\\dfrac{qd}{2\\pi(r^2 + d^2)^{3/2}}$.\n• Tại điểm $H$ ($r = 0$): $$\\sigma(H) = -\\frac{q}{2\\pi d^2} = -\\frac{4{,}0\\cdot 10^{-6}}{2\\cdot 3{,}14 \\cdot (0{,}40)^2} \\approx -3{,}98\\,\\mu\\text{C/m}^2.$$\n• Tại điểm $B$ ($r = 30{,}0\\text{ cm}$, suy ra $\\sqrt{r^2 + d^2} = \\sqrt{30^2 + 40^2} = 50{,}0\\text{ cm} = 0{,}50\\text{ m}$): $$\\sigma(B) = -\\frac{4{,}0\\cdot 10^{-6} \\cdot 0{,}40}{2\\cdot 3{,}14 \\cdot (0{,}50)^3} \\approx -2{,}04\\,\\mu\\text{C/m}^2.$$"
      },
      {
        "num": 3,
        "title": "BÀI 3 (2,0 điểm – Điện dung tụ trụ & Chuyển mạch tụ điện)",
        "partA_prompt": "Định nghĩa điện dung của tụ điện. Áp dụng định lý Gauss thiết lập công thức tính điện dung $C$ của tụ điện trụ đồng trục chiều dài $\\ell$, bán kính hai bản $R_1 < R_2$ đặt trong chân không.",
        "partA_solution": "**1. Định nghĩa điện dung tụ điện (0,3 điểm):**\nTụ điện là hệ hai vật dẫn (hai bản tụ) đặt gần nhau, ngăn cách bởi điện môi sao cho giữa chúng có điện hưởng toàn phần (khi nạp điện, hai bản tích điện $+Q$ và $-Q$). Điện dung $C$ của tụ điện được định nghĩa là tỉ số giữa độ lớn điện tích $Q$ trên một bản tụ và hiệu điện thế $U$ giữa hai bản: $$C = \\frac{Q}{U}\\quad (\\text{đơn vị SI: Farad, F}).$$\n\n**2. Thiết lập điện dung tụ điện trụ đồng trục dài $\\ell \\gg R_2$ trong chân không (0,7 điểm):**\n• Giả sử bản trụ trong (bán kính $R_1$) tích điện $+Q$, bản trụ ngoài (bán kính $R_2$) tích điện $-Q$; mật độ điện dài là $\\lambda = Q/\\ell$. Bỏ qua hiệu ứng mép, điện trường có đối xứng trụ hướng xuyên tâm.\n• Chọn mặt Gauss là mặt trụ đồng trục bán kính $r$ ($R_1 < r < R_2$), chiều dài $\\ell$. Thông lượng điện trường qua hai đáy bằng $0$, chỉ còn qua mặt xung quanh: $$\\Phi_E = \\oint \\vec{E}\\cdot\\mathrm{d}\\vec{S} = E(r) \\cdot 2\\pi r \\ell = \\frac{Q}{\\varepsilon_0} \\implies E(r) = \\frac{Q}{2\\pi\\varepsilon_0 \\ell r}.$$\n• Hiệu điện thế giữa hai bản trụ: $$U = V_1 - V_2 = \\int_{R_1}^{R_2} E(r)\\,\\mathrm{d}r = \\frac{Q}{2\\pi\\varepsilon_0 \\ell}\\int_{R_1}^{R_2}\\frac{\\mathrm{d}r}{r} = \\frac{Q}{2\\pi\\varepsilon_0 \\ell}\\ln\\frac{R_2}{R_1}.$$\n• Suy ra điện dung của tụ điện trụ: $$C = \\frac{Q}{U} = \\frac{2\\pi\\varepsilon_0 \\ell}{\\ln(R_2/R_1)}.$$",
        "partB_prompt": "Cho mạch điện như hình vẽ gồm nguồn một chiều lý tưởng $\\mathcal{E} = 120\\text{ V}$, ba tụ điện $C_1 = 2{,}0\\,\\mu\\text{F}$, $C_2 = 3{,}0\\,\\mu\\text{F}$, $C_3 = 6{,}0\\,\\mu\\text{F}$ (ban đầu đều chưa tích điện) và hai khóa $K_1, K_2$.\n(i) Đóng $K_1$ (giữ $K_2$ mở) để nạp đầy $C_1$, sau đó mở $K_1$ rồi đóng $K_2$. Tính điện tích và hiệu điện thế trên mỗi tụ khi mạch ổn định.\n(ii) Tính nhiệt lượng tỏa ra trên các dây nối trong quá trình đóng khóa $K_2$.",
        "partB_figure": "assets/figs/ch2_p10_f18.png",
        "partB_solution": "**(i) Điện tích và hiệu điện thế trên mỗi tụ khi ổn định (0,6 điểm):**\n• Khi đóng $K_1$ ($K_2$ mở): tụ $C_1$ được nạp đầy tới $U_{10} = \\mathcal{E} = 120\\text{ V}$, mang điện tích: $$Q_0 = C_1 \\mathcal{E} = 2{,}0 \\cdot 120 = 240\\,\\mu\\text{C}.$$\n• Khi mở $K_1$ rồi đóng $K_2$: nguồn bị ngắt, tụ $C_1$ nối song song với bộ nối tiếp $(C_2\\text{ nt }C_3)$. Điện dung tương đương của nhánh $(C_2, C_3)$: $$C_{23} = \\frac{C_2 C_3}{C_2 + C_3} = \\frac{3{,}0 \\cdot 6{,}0}{3{,}0 + 6{,}0} = 2{,}0\\,\\mu\\text{F}.$$\n• Bảo toàn điện tích trên cụm bản trên (nối bản dương của $C_1$ với bản trên của $C_2$): $$q'_1 + q'_{23} = Q_0 = 240\\,\\mu\\text{C} \\implies U'_1 = U'_{23} = \\frac{Q_0}{C_1 + C_{23}} = \\frac{240}{2{,}0 + 2{,}0} = 60{,}0\\text{ V}.$$\n• Suy ra điện tích và hiệu điện thế từng tụ:\n  – Tụ $C_1$: $U'_1 = 60{,}0\\text{ V}$, $q'_1 = C_1 U'_1 = 120\\,\\mu\\text{C}$.\n  – Nhánh nối tiếp $C_2, C_3$: $q'_2 = q'_3 = C_{23} U'_{23} = 120\\,\\mu\\text{C}$; $$U'_2 = \\frac{q'_2}{C_2} = \\frac{120}{3{,}0} = 40{,}0\\text{ V};\\qquad U'_3 = \\frac{q'_3}{C_3} = \\frac{120}{6{,}0} = 20{,}0\\text{ V}.$$\n\n**(ii) Nhiệt lượng tỏa ra khi đóng $K_2$ (0,4 điểm):**\n• Năng lượng trước khi đóng $K_2$: $W_{\\text{đầu}} = \\dfrac{1}{2}C_1 \\mathcal{E}^2 = \\dfrac{1}{2}\\cdot 2{,}0\\cdot 10^{-6}\\cdot 120^2 = 14{,}4\\text{ mJ}$.\n• Năng lượng sau khi ổn định: $W_{\\text{sau}} = \\dfrac{1}{2}(C_1 + C_{23})U'^2_1 = \\dfrac{1}{2}\\cdot 4{,}0\\cdot 10^{-6}\\cdot 60^2 = 7{,}20\\text{ mJ}$.\n• Nhiệt lượng tỏa ra trên dây nối: $$Q_{\\text{tỏa}} = W_{\\text{đầu}} - W_{\\text{sau}} = 14{,}4 - 7{,}20 = 7{,}20\\text{ mJ}.$$"
      },
      {
        "num": 4,
        "title": "BÀI 4 (2,0 điểm – Năng lượng tụ điện, Mật độ năng lượng & Lực hút bản tụ)",
        "partA_prompt": "Thiết lập công thức năng lượng điện trường $W_e = \\dfrac{1}{2}CU^2$ của tụ điện phẳng và suy ra mật độ năng lượng $w_e = \\dfrac{1}{2}\\varepsilon_0 E^2$. Chứng minh công thức lực hút tĩnh điện giữa hai bản tụ phẳng là $F = \\dfrac{Q^2}{2\\varepsilon_0 S}$.",
        "partA_solution": "**1. Thiết lập năng lượng tụ điện $W_e$ và mật độ năng lượng $w_e$ (0,6 điểm):**\n• Giả sử tại thời điểm trung gian tụ đang có điện tích $q$ và hiệu điện thế $u = q/C$. Để chuyển thêm một điện lượng nhỏ $\\mathrm{d}q$ từ bản âm sang bản dương, ngoại lực/nguồn cần thực hiện công: $$\\mathrm{d}A = u\\,\\mathrm{d}q = \\frac{q}{C}\\,\\mathrm{d}q.$$ Tổng công nạp tụ từ $0$ đến $Q$ chuyển hóa thành năng lượng điện trường của tụ: $$W_e = \\int_0^Q \\frac{q}{C}\\,\\mathrm{d}q = \\frac{Q^2}{2C} = \\frac{1}{2}CU^2 = \\frac{1}{2}QU.$$\n• Áp dụng cho tụ điện phẳng không khí ($C = \\dfrac{\\varepsilon_0 S}{d}$, $U = Ed$, thể tích miền chứa điện trường đều $V = Sd$): $$W_e = \\frac{1}{2}\\left(\\frac{\\varepsilon_0 S}{d}\\right)(Ed)^2 = \\frac{1}{2}\\varepsilon_0 E^2 \\cdot (Sd) \\implies w_e = \\frac{W_e}{V} = \\frac{1}{2}\\varepsilon_0 E^2.$$\n\n**2. Chứng minh công thức lực hút hai bản tụ phẳng $F = \\dfrac{Q^2}{2\\varepsilon_0 S}$ (0,4 điểm):**\n• **Cách 1 (Từ điện trường một bản):** Điện trường do riêng một bản tụ phẳng mang mật độ $\\sigma = Q/S$ gây ra là $E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$. Lực hút tác dụng lên bản kia mang điện tích $Q$ là: $$F = Q E_1 = Q\\frac{\\sigma}{2\\varepsilon_0} = \\frac{Q^2}{2\\varepsilon_0 S}.$$\n• **Cách 2 (Từ công ảo ở $Q = \\text{const}$):** Khi dịch chậm một bản tụ ra xa thêm $\\mathrm{d}x$ (tụ cô lập, $Q = \\text{const}$), công ngoại lực bằng độ tăng năng lượng tụ: $F\\,\\mathrm{d}x = \\mathrm{d}W_e = \\mathrm{d}\\left(\\dfrac{Q^2 x}{2\\varepsilon_0 S}\\right) = \\dfrac{Q^2}{2\\varepsilon_0 S}\\,\\mathrm{d}x \\implies F = \\dfrac{Q^2}{2\\varepsilon_0 S}$.",
        "partB_prompt": "Một tụ điện phẳng không khí có diện tích mỗi bản $S = 250\\text{ cm}^2$, khoảng cách ban đầu $d_1 = 2{,}5\\text{ mm}$, được mắc thường xuyên vào nguồn một chiều không đổi $U = 400\\text{ V}$.\n(i) Tính điện dung $C_1$, năng lượng điện trường $W_1$ và lực hút tĩnh điện $F_1$ giữa hai bản tụ.\n(ii) Trong khi vẫn nối tụ với nguồn $U$, kéo chậm hai bản tụ ra xa đến khoảng cách $d_2 = 5{,}0\\text{ mm}$. Tính công $A_{\\text{nguồn}}$ của nguồn điện và công $A_{\\text{ng}}$ của ngoại lực.",
        "partB_figure": "assets/figs/ch2_p11_f19.png",
        "partB_solution": "**(i) Điện dung $C_1$, năng lượng $W_1$ và lực hút $F_1$ ban đầu (0,5 điểm):**\n• Điện dung ban đầu: $$C_1 = \\frac{\\varepsilon_0 S}{d_1} = \\frac{8{,}86\\cdot 10^{-12} \\cdot 250\\cdot 10^{-4}}{2{,}5\\cdot 10^{-3}} = 88{,}6\\text{ pF}.$$\n• Năng lượng điện trường ban đầu: $$W_1 = \\frac{1}{2}C_1 U^2 = \\frac{1}{2}\\cdot 88{,}6\\cdot 10^{-12} \\cdot 400^2 = 7{,}088\\,\\mu\\text{J} \\approx 7{,}09\\,\\mu\\text{J}.$$\n• Lực hút tĩnh điện giữa hai bản tụ: $$F_1 = \\frac{\\varepsilon_0 S U^2}{2 d_1^2} = \\frac{W_1}{d_1} = \\frac{7{,}088\\cdot 10^{-6}}{2{,}5\\cdot 10^{-3}} = 2{,}835\\cdot 10^{-3}\\text{ N} \\approx 2{,}84\\text{ mN}.$$\n\n**(ii) Kéo chậm từ $d_1 = 2{,}5\\text{ mm}$ ra $d_2 = 5{,}0\\text{ mm} = 2d_1$ khi vẫn nối nguồn $U = \\text{const}$ (0,5 điểm):**\n• Điện dung mới $C_2 = C_1/2 = 44{,}3\\text{ pF}$; năng lượng mới $W_2 = W_1/2 = 3{,}544\\,\\mu\\text{J} \\Rightarrow \\Delta W = W_2 - W_1 = -3{,}544\\,\\mu\\text{J}$.\n• Độ biến thiên điện tích: $\\Delta Q = (C_2 - C_1)U = -44{,}3\\cdot 10^{-12}\\cdot 400 = -17{,}72\\text{ nC}$.\n• Công của nguồn điện: $$A_{\\text{nguồn}} = U\\Delta Q = 400 \\cdot (-17{,}72\\cdot 10^{-9}) = -7{,}088\\,\\mu\\text{J} \\approx -7{,}09\\,\\mu\\text{J}$$ (âm vì điện tích chảy ngược về nguồn).\n• Công của ngoại lực kéo bản tụ: $$A_{\\text{ng}} = \\Delta W - A_{\\text{nguồn}} = (-3{,}544) - (-7{,}088) = +3{,}544\\,\\mu\\text{J} \\approx +3{,}54\\,\\mu\\text{J}.$$"
      }
    ],
    "questions": [
      {
        "id": "ch2_p4_q1",
        "num": 1,
        "source": "Bài 1 (ý a – Lý thuyết)",
        "level": "M1",
        "passageId": null,
        "question": "Khi chứng minh công thức áp suất tĩnh điện $p_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$ trên bề mặt vật dẫn trong chân không (Bài 1a), cường độ điện trường $\\vec{E}_0$ do toàn bộ phần còn lại của vật dẫn gây ra tại vị trí phần tử $\\mathrm{d}S$ có độ lớn bằng",
        "figure": null,
        "options": [
          "$E_0 = \\dfrac{\\sigma}{\\varepsilon_0}$.",
          "$E_0 = \\dfrac{\\sigma}{2\\varepsilon_0}$.",
          "$E_0 = 0$.",
          "$E_0 = \\dfrac{2\\sigma}{\\varepsilon_0}$."
        ],
        "answer": 1,
        "explanation": "Tại điểm $B$ ngay sát bên trong phần tử $\\mathrm{d}S$, điều kiện cân bằng tĩnh điện đòi hỏi $E_B = E_0 - E_1 = 0$, với $E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$ là điện trường do chính $\\mathrm{d}S$ sinh ra. Do đó $E_0 = E_1 = \\dfrac{\\sigma}{2\\varepsilon_0}$, và lực trên $\\mathrm{d}S$ là $\\mathrm{d}F = (\\sigma\\,\\mathrm{d}S)E_0 = \\dfrac{\\sigma^2}{2\\varepsilon_0}\\,\\mathrm{d}S$."
      },
      {
        "id": "ch2_p4_q2",
        "num": 2,
        "source": "Bài 1 (ý b – Bài tập)",
        "level": "M2",
        "passageId": null,
        "question": "Trong Bài 1b, hai quả cầu kim loại đặc bán kính $R_1 = 3{,}0\\text{ cm}$ và $R_2 = 9{,}0\\text{ cm}$ ở rất xa nhau; ban đầu quả 1 mang $Q_0 = 24{,}0\\text{ nC}$, quả 2 trung hòa, rồi nối dây mảnh. Khi cân bằng, điện thế chung $V$, mật độ điện mặt $\\sigma_1$ và áp suất tĩnh điện $p_{e1}$ trên quả cầu 1 lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch2_custom_05.png",
        "options": [
          "$V = 1{,}80\\text{ kV};\\; \\sigma_1 = 177\\text{ nC/m}^2;\\; p_{e1} = 1{,}77\\text{ mPa}$.",
          "$V = 3{,}60\\text{ kV};\\; \\sigma_1 = 531\\text{ nC/m}^2;\\; p_{e1} = 31{,}8\\text{ mPa}$.",
          "$V = 1{,}80\\text{ kV};\\; \\sigma_1 = 531\\text{ nC/m}^2;\\; p_{e1} = 15{,}9\\text{ mPa}$.",
          "$V = 2{,}40\\text{ kV};\\; \\sigma_1 = 708\\text{ nC/m}^2;\\; p_{e1} = 28{,}3\\text{ mPa}$."
        ],
        "answer": 2,
        "explanation": "Ta có $q_1 = \\dfrac{3}{12}\\cdot 24{,}0 = 6{,}0\\text{ nC}$, $q_2 = 18{,}0\\text{ nC}$, suy ra $V = \\dfrac{k q_1}{R_1} = 1{,}80\\text{ kV}$. Mật độ điện mặt $\\sigma_1 = \\dfrac{q_1}{4\\pi R_1^2} \\approx 531\\text{ nC/m}^2$ và áp suất tĩnh điện $p_{e1} = \\dfrac{\\sigma_1^2}{2\\varepsilon_0} \\approx 15{,}9\\text{ mPa}$ (còn $\\sigma_2 \\approx 177\\text{ nC/m}^2, p_{e2} \\approx 1{,}77\\text{ mPa}$)."
      },
      {
        "id": "ch2_p4_q3",
        "num": 3,
        "source": "Bài 2 (ý a – Lý thuyết)",
        "level": "M1",
        "passageId": null,
        "question": "Trong nguyên lý màn chắn tĩnh điện Faraday (Bài 2a), điều kiện quyết định để một vỏ bọc kim loại kín triệt tiêu hoàn toàn điện trường bên ngoài của điện tích đặt bên trong nó là",
        "figure": null,
        "options": [
          "vỏ kim loại phải có dạng hình cầu thật đều và cô lập với đất.",
          "vỏ kim loại phải được tích điện cùng dấu với điện tích bên trong.",
          "điện tích đặt bên trong phải chạm vào thành vỏ để trung hòa.",
          "vỏ kim loại phải được nối đất để giữ $V_{\\text{vỏ}} = 0$ và làm điện tích mặt ngoài $q'_{\\text{ngoài}} = 0$."
        ],
        "answer": 3,
        "explanation": "Nếu vỏ kín cô lập, điện tích cảm ứng trên mặt ngoài $q_{\\text{ngoài}} = +q$ vẫn tạo ra điện trường bên ngoài vỏ. Chỉ khi **nối đất** vỏ bọc kim loại kín ($V_{\\text{vỏ}} = 0$), điện tích mặt ngoài mới thoát hết xuống đất ($q'_{\\text{ngoài}} = 0$), làm triệt tiêu hoàn toàn điện trường bên ngoài vỏ."
      },
      {
        "id": "ch2_p4_q4",
        "num": 4,
        "source": "Bài 2 (ý b – Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Trong Bài 2b, điện tích $q = +4{,}0\\,\\mu\\text{C}$ đặt cách mặt phẳng kim loại vô hạn nối đất khoảng $d = 40{,}0\\text{ cm}$ ($H$ là hình chiếu của $q$). Cường độ điện trường tại điểm $A$ trên đoạn $Hq$ cách $H$ đoạn $h = 20{,}0\\text{ cm}$ và mật độ điện mặt cảm ứng tại điểm $B$ trên mặt dẫn cách $H$ đoạn $r = 30{,}0\\text{ cm}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch2_p10_f17.png",
        "options": [
          "$E_A = 1{,}00\\text{ MV/m};\\; \\sigma(B) = -2{,}04\\,\\mu\\text{C/m}^2$.",
          "$E_A = 0{,}800\\text{ MV/m};\\; \\sigma(B) = -2{,}04\\,\\mu\\text{C/m}^2$.",
          "$E_A = 1{,}00\\text{ MV/m};\\; \\sigma(B) = -3{,}98\\,\\mu\\text{C/m}^2$.",
          "$E_A = 0{,}900\\text{ MV/m};\\; \\sigma(B) = -2{,}55\\,\\mu\\text{C/m}^2$."
        ],
        "answer": 0,
        "explanation": "Điểm $A$ cách $+q$ đoạn $0{,}20\\text{ m}$ và cách ảnh $q' = -q$ đoạn $0{,}60\\text{ m}$; hai điện trường cùng hướng xuống $H$: $$E_A = 9\\cdot 10^9 \\cdot 4{,}0\\cdot 10^{-6}\\left(\\frac{1}{0{,}20^2} + \\frac{1}{0{,}60^2}\\right) = 1{,}00\\text{ MV/m}.$$ Tại $B$ ($r = 0{,}30\\text{ m} \\Rightarrow \\sqrt{r^2 + d^2} = 0{,}50\\text{ m}$): $$\\sigma(B) = -\\frac{qd}{2\\pi(r^2 + d^2)^{3/2}} = -\\frac{4{,}0\\cdot 10^{-6}\\cdot 0{,}40}{2\\cdot 3{,}14 \\cdot 0{,}50^3} \\approx -2{,}04\\,\\mu\\text{C/m}^2.$$"
      },
      {
        "id": "ch2_p4_q5",
        "num": 5,
        "source": "Bài 3 (ý a – Lý thuyết)",
        "level": "M2",
        "passageId": null,
        "question": "Trong phép thiết lập điện dung tụ điện trụ đồng trục $C = \\dfrac{2\\pi\\varepsilon_0 \\ell}{\\ln(R_2/R_1)}$ (Bài 3a), cường độ điện trường $E(r)$ và hiệu điện thế $U$ giữa hai bản trụ (mang điện $\\pm Q$) được biểu diễn đúng là",
        "figure": null,
        "options": [
          "$E(r) = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2}$ và $U = \\dfrac{Q}{4\\pi\\varepsilon_0}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$.",
          "$E(r) = \\dfrac{Q}{2\\pi\\varepsilon_0 \\ell r}$ và $U = \\dfrac{Q}{2\\pi\\varepsilon_0 \\ell}\\ln\\dfrac{R_2}{R_1}$.",
          "$E(r) = \\dfrac{Q}{2\\pi\\varepsilon_0 \\ell r}$ và $U = \\dfrac{Q}{2\\pi\\varepsilon_0 \\ell}(R_2 - R_1)$.",
          "$E(r) = \\dfrac{Q}{\\pi\\varepsilon_0 \\ell r}$ và $U = \\dfrac{Q}{\\pi\\varepsilon_0 \\ell}\\ln\\dfrac{R_2}{R_1}$."
        ],
        "answer": 1,
        "explanation": "Theo định lý Gauss cho mặt trụ đồng trục bán kính $r$ ($R_1 < r < R_2$): $E(r)\\cdot 2\\pi r \\ell = Q/\\varepsilon_0 \\Rightarrow E(r) = \\dfrac{Q}{2\\pi\\varepsilon_0 \\ell r}$. Tích phân từ $R_1$ đến $R_2$ cho $U = \\dfrac{Q}{2\\pi\\varepsilon_0 \\ell}\\ln\\dfrac{R_2}{R_1}$, từ đó suy ra $C = Q/U = \\dfrac{2\\pi\\varepsilon_0 \\ell}{\\ln(R_2/R_1)}$."
      },
      {
        "id": "ch2_p4_q6",
        "num": 6,
        "source": "Bài 3 (ý b – Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Trong Bài 3b, nguồn $\\mathcal{E} = 120\\text{ V}$, $C_1 = 2{,}0\\,\\mu\\text{F}$, $C_2 = 3{,}0\\,\\mu\\text{F}$, $C_3 = 6{,}0\\,\\mu\\text{F}$. Sau khi đóng $K_1$ ($K_2$ mở) nạp đầy $C_1$, mở $K_1$ rồi đóng $K_2$. Hiệu điện thế $U'_2$ trên tụ $C_2$ khi ổn định và nhiệt lượng tỏa ra $Q_{\\text{tỏa}}$ khi đóng $K_2$ lần lượt bằng",
        "figure": "assets/figs/ch2_p10_f18.png",
        "options": [
          "$U'_2 = 40{,}0\\text{ V};\\; Q_{\\text{tỏa}} = 3{,}60\\text{ mJ}$.",
          "$U'_2 = 60{,}0\\text{ V};\\; Q_{\\text{tỏa}} = 7{,}20\\text{ mJ}$.",
          "$U'_2 = 20{,}0\\text{ V};\\; Q_{\\text{tỏa}} = 14{,}4\\text{ mJ}$.",
          "$U'_2 = 40{,}0\\text{ V};\\; Q_{\\text{tỏa}} = 7{,}20\\text{ mJ}$."
        ],
        "answer": 3,
        "explanation": "Điện tích ban đầu trên $C_1$: $Q_0 = C_1 \\mathcal{E} = 240\\,\\mu\\text{C}$, $W_{\\text{đầu}} = 14{,}4\\text{ mJ}$. Khi mở $K_1$ đóng $K_2$, $C_{23} = \\dfrac{3\\cdot 6}{3+6} = 2{,}0\\,\\mu\\text{F}$ song song $C_1$: $U'_1 = U'_{23} = \\dfrac{240}{2 + 2} = 60{,}0\\text{ V}$. Khi đó $q'_2 = q'_3 = 120\\,\\mu\\text{C} \\Rightarrow U'_2 = \\dfrac{120}{3{,}0} = 40{,}0\\text{ V}$ (còn $U'_3 = 20{,}0\\text{ V}$). Năng lượng sau $W_{\\text{sau}} = 7{,}20\\text{ mJ} \\Rightarrow Q_{\\text{tỏa}} = 14{,}4 - 7{,}20 = 7{,}20\\text{ mJ}$."
      },
      {
        "id": "ch2_p4_q7",
        "num": 7,
        "source": "Bài 4 (ý a – Lý thuyết)",
        "level": "M2",
        "passageId": null,
        "question": "Khi thiết lập công thức lực hút $F = \\dfrac{Q^2}{2\\varepsilon_0 S}$ giữa hai bản tụ phẳng theo phương pháp công ảo (Bài 4a), giả thiết nào phải được giữ không đổi khi cho khoảng cách bản tụ tăng thêm $\\mathrm{d}x$ để viết trực tiếp $F\\,\\mathrm{d}x = \\mathrm{d}W_e$?",
        "figure": null,
        "options": [
          "Hiệu điện thế $U$ giữa hai bản tụ không đổi.",
          "Điện dung $C$ của tụ không đổi.",
          "Điện tích $Q$ trên các bản tụ không đổi (tụ ngắt khỏi nguồn, $A_{\\text{nguồn}} = 0$).",
          "Mật độ năng lượng $w_e$ giảm tuyến tính theo $x$."
        ],
        "answer": 2,
        "explanation": "Chỉ khi tụ cô lập ($Q = \\text{const}$, tức $A_{\\text{nguồn}} = 0$) thì toàn bộ công ngoại lực dịch chuyển chậm $F\\,\\mathrm{d}x$ mới bằng đúng độ tăng năng lượng tụ $\\mathrm{d}W_e$, suy ra $F = \\left(\\dfrac{\\partial W_e}{\\partial x}\\right)_Q = \\dfrac{\\partial}{\\partial x}\\left(\\dfrac{Q^2 x}{2\\varepsilon_0 S}\\right) = \\dfrac{Q^2}{2\\varepsilon_0 S}$. (Nếu giữ $U = \\text{const}$ thì phải viết $F = -\\left(\\dfrac{\\partial W_e}{\\partial x}\\right)_U$ do có thêm công của nguồn)."
      },
      {
        "id": "ch2_p4_q8",
        "num": 8,
        "source": "Bài 4 (ý b – Bài tập)",
        "level": "M3",
        "passageId": null,
        "question": "Trong Bài 4b, tụ phẳng không khí $S = 250\\text{ cm}^2, d_1 = 2{,}5\\text{ mm}$ mắc thường xuyên vào nguồn $U = 400\\text{ V}$, sau đó kéo chậm hai bản ra đến $d_2 = 5{,}0\\text{ mm}$. Lực hút ban đầu $F_1$, công của nguồn $A_{\\text{nguồn}}$ và công ngoại lực $A_{\\text{ng}}$ lần lượt xấp xỉ bằng",
        "figure": "assets/figs/ch2_p11_f19.png",
        "options": [
          "$F_1 = 2{,}84\\text{ mN};\\; A_{\\text{nguồn}} = -7{,}09\\,\\mu\\text{J};\\; A_{\\text{ng}} = +3{,}54\\,\\mu\\text{J}$.",
          "$F_1 = 2{,}84\\text{ mN};\\; A_{\\text{nguồn}} = +7{,}09\\,\\mu\\text{J};\\; A_{\\text{ng}} = -3{,}54\\,\\mu\\text{J}$.",
          "$F_1 = 5{,}67\\text{ mN};\\; A_{\\text{nguồn}} = -7{,}09\\,\\mu\\text{J};\\; A_{\\text{ng}} = +7{,}09\\,\\mu\\text{J}$.",
          "$F_1 = 2{,}84\\text{ mN};\\; A_{\\text{nguồn}} = -3{,}54\\,\\mu\\text{J};\\; A_{\\text{ng}} = +7{,}09\\,\\mu\\text{J}$."
        ],
        "answer": 0,
        "explanation": "Ban đầu: $C_1 = 88{,}6\\text{ pF}$, $W_1 = 7{,}088\\,\\mu\\text{J}$, $F_1 = W_1/d_1 \\approx 2{,}84\\text{ mN}$. Khi kéo ra $d_2 = 2d_1$ với $U = \\text{const}$: $C_2 = C_1/2$, $W_2 = W_1/2 = 3{,}544\\,\\mu\\text{J} \\Rightarrow \\Delta W = -3{,}544\\,\\mu\\text{J}$. Công nguồn: $A_{\\text{nguồn}} = U\\Delta Q = 2\\Delta W = -7{,}088\\,\\mu\\text{J} \\approx -7{,}09\\,\\mu\\text{J}$. Công ngoại lực: $A_{\\text{ng}} = \\Delta W - A_{\\text{nguồn}} = +3{,}544\\,\\mu\\text{J} \\approx +3{,}54\\,\\mu\\text{J}$."
      }
    ]
  }
});
