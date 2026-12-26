// Dữ liệu đồng bộ lên GitHub Pages cho mọi học sinh trên mọi thiết bị
window.TTM_PUBLISHED_DATA = {
  "students": [],
  "docs": [
    {
      "id": "d-1798213208764",
      "title": "Nguyên hàm",
      "cat": "Toán 10",
      "format": "PDF",
      "link": "",
      "fileKey": "doc-file-d-1798213208764",
      "fileName": "Nguyên hàm.pdf"
    }
  ],
  "exams": [
    {
      "id": "exam-vsat-bank-1798305179115",
      "title": "Kho V-SAT (27/12 · 12 câu)",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": true,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT up bằng LaTeX (12 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Có hai hộp đựng bi. Hộp một chứa $5$ đỏ, $5$ xanh. Hộp hai chứa $6$ đỏ, $4$ xanh. Chuyển $1$ bi từ hộp một sang hộp hai, rồi lấy $1$ bi từ hộp hai. Gọi $A$ là ``Bi lấy từ hộp hai là đỏ'', $B$ là ``Bi chuyển từ hộp một là đỏ''.",
          "statements": [
            "1. Xác suất của biến cố $B$ là $P(B) = 0{,}5$.",
            "2. Biết bi chuyển sang là đỏ, xác suất bi lấy ra từ hộp hai là đỏ bằng $5/7$.",
            "3. Biết bi chuyển sang là xanh, xác suất bi lấy ra từ hộp hai là đỏ bằng $7/11$.",
            "4. Xác suất để viên bi được lấy ra từ hộp thứ hai là viên bi đỏ là $P(A) = 13/21$."
          ],
          "answer": [
            true,
            false,
            false,
            false
          ],
          "solution": "$P(B)=0{,}5$. Nếu chuyển đỏ: $P(A\\mid B)=\\dfrac{7}{11}$. Nếu chuyển xanh: $P(A\\mid\\overline{B})=\\dfrac{6}{11}$. Do đó $P(A)=0{,}5\\cdot\\dfrac{7}{11}+0{,}5\\cdot\\dfrac{6}{11}=\\dfrac{13}{22}$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Thống kê tại một bệnh viện phụ sản cho thấy trong số các cặp sinh đôi, có $34\\%$ là cặp cùng là con trai, $30\\%$ là cặp cùng là con gái, còn lại là các cặp khác giới tính. Biết rằng các cặp sinh đôi cùng trứng luôn có cùng giới tính, còn các cặp sinh đôi khác trứng, xác suất sinh con trai hay con gái là như nhau và giới tính của mỗi đứa trẻ là độc lập. Chọn ngẫu nhiên một cặp sinh đôi, gọi $C$ là biến cố ``Cặp song sinh cùng trứng'' và $G$ là biến cố ``Cặp song sinh cùng giới tính''.",
          "statements": [
            "1. Xác suất để chọn được một cặp song sinh cùng giới tính là $0{,}64$.",
            "2. Xác suất để một cặp song sinh là khác trứng là $0{,}72$.",
            "3. Nếu biết cặp song sinh đó khác trứng, xác suất để chúng khác giới tính là $0{,}25$.",
            "4. Nếu biết cặp sinh đôi được chọn có cùng giới tính, xác suất để cặp đó là song sinh cùng trứng khoảng $0{,}44$. (Kết quả làm tròn đến hàng phần trăm)"
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "$P(G)=0{,}34+0{,}30=0{,}64$. $P(\\text{khác giới})=0{,}36=0{,}5\\cdot P(\\overline{C}) \\Rightarrow P(\\overline{C})=0{,}72$, $P(C)=0{,}28$. $P(C\\mid G)=\\dfrac{0{,}28}{0{,}64}=0{,}4375\\approx 0{,}44$."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Một hộp đựng $7$ viên bi đỏ và $2$ viên bi xanh. Lấy lần lượt $2$ viên bi từ túi và không hoàn lại. Gọi $A$ là biến cố ``lần thứ nhất lấy được viên bi đỏ'' và $B$ là biến cố ``lần thứ hai lấy được viên bi đỏ''.",
          "statements": [
            "1. Xác suất để lần thứ nhất lấy được bi đỏ, biết lần thứ hai đã lấy được bi đỏ là $\\dfrac{3}{4}$.",
            "2. Xác suất để lần thứ nhất lấy được bi đỏ, biết lần thứ hai lấy được bi xanh là $\\dfrac{7}{8}$.",
            "3. Xác suất để lần thứ nhất lấy được bi xanh, biết lần thứ hai lấy được bi xanh là $\\dfrac{1}{9}$.",
            "4. Xác suất để lần thứ hai lấy được bi đỏ, biết lần thứ nhất lấy được bi xanh là $\\dfrac{7}{8}$."
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "$P(A\\mid B)=\\dfrac{6}{8}=\\dfrac{3}{4}$; $P(A\\mid\\overline{B})=\\dfrac{7}{8}$; $P(\\overline{A}\\mid\\overline{B})=\\dfrac{1}{8}$; $P(B\\mid\\overline{A})=\\dfrac{7}{8}$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Thống kê tại tỉnh X cho bảng số liệu sau:\n<table class=\"w-full mt-2 text-xs border border-slate-300 text-center\"><tr class=\"bg-slate-100\"><th class=\"border p-1\"></th><th class=\"border p-1\">Bị bệnh phổi</th><th class=\"border p-1\">Không bị bệnh phổi</th></tr><tr><th class=\"border p-1\">Hút thuốc</th><td class=\"border p-1\">140</td><td class=\"border p-1\">60</td></tr><tr><th class=\"border p-1\">Không hút thuốc</th><td class=\"border p-1\">120</td><td class=\"border p-1\">680</td></tr></table>\nChọn ngẫu nhiên một người dân của tỉnh X. Khi đó:",
          "statements": [
            "1. Xác suất để người được chọn bị bệnh phổi bằng $0{,}26$.",
            "2. Xác suất để người được chọn hút thuốc lá lớn hơn xác suất để người đó bị bệnh phổi.",
            "3. Biết người được chọn bị bệnh phổi, xác suất để người đó hút thuốc lá lớn hơn $0{,}6$.",
            "4. Biết người được chọn không hút thuốc lá, xác suất để người đó không bị bệnh phổi bằng $0{,}85$."
          ],
          "answer": [
            true,
            false,
            false,
            true
          ],
          "solution": "$P(\\text{bệnh})=\\dfrac{260}{1000}=0{,}26 > P(\\text{hút})=0{,}20$. $P(\\text{hút}\\mid\\text{bệnh})=\\dfrac{140}{260}\\approx 0{,}538 < 0{,}6$. $P(\\text{không bệnh}\\mid\\text{không hút})=\\dfrac{680}{800}=0{,}85$."
        },
        {
          "num": 5,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Biết $P(A) = 0{,}6$; $P(B) = 0{,}7$ và $P(A \\cup B) = 0{,}9$. Khi đó:",
          "statements": [
            "1. $P(\\overline{AB}) = 0{,}6$.",
            "2. $P(\\overline{A}) = 0{,}3$.",
            "3. $P(A\\overline{B}) = 0{,}4$.",
            "4. $P(A \\mid \\overline{B}) = \\dfrac{2}{3}$."
          ],
          "answer": [
            true,
            false,
            false,
            true
          ],
          "solution": "$P(AB)=0{,}6+0{,}7-0{,}9=0{,}4 \\Rightarrow P(\\overline{AB})=0{,}6$, $P(\\overline{A})=0{,}4$, $P(A\\overline{B})=0{,}2$, $P(A\\mid\\overline{B})=\\dfrac{0{,}2}{0{,}3}=\\dfrac{2}{3}$."
        },
        {
          "num": 6,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Một kho hạt giống có hai loại hạt: loại I chiếm $70\\%$ và loại II chiếm $30\\%$. Khả năng nảy mầm của hạt loại I là $80\\%$ và hạt loại II là $90\\%$. Lấy ngẫu nhiên một hạt giống từ kho.",
          "statements": [
            "1. Xác suất để hạt giống được chọn là hạt loại I và nảy mầm là $0{,}56$.",
            "2. Xác suất để hạt giống được chọn nảy mầm là $0{,}85$.",
            "3. Biết hạt giống được chọn nảy mầm, xác suất nó là hạt loại I là $\\dfrac{56}{83}$.",
            "4. Biết hạt giống được chọn không nảy mầm, xác suất nó là hạt loại II là $\\dfrac{3}{17}$."
          ],
          "answer": [
            true,
            false,
            true,
            true
          ],
          "solution": "$P(I\\cap N)=0{,}7\\cdot 0{,}8=0{,}56$. $P(N)=0{,}56+0{,}27=0{,}83$. $P(I\\mid N)=\\dfrac{56}{83}$. $P(II\\mid\\overline{N})=\\dfrac{0{,}03}{0{,}17}=\\dfrac{3}{17}$."
        },
        {
          "num": 7,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong một giải bóng đá, thống kê $40$ bàn thắng. Có $25$ bàn được ghi bằng chân phải, $16$ bàn được ghi từ ngoài vòng cấm, và có $12$ bàn vừa được ghi bằng chân phải vừa từ ngoài vòng cấm. Chọn ngẫu nhiên một bàn thắng. Gọi $A$ là biến cố ``Bàn thắng được ghi bằng chân phải'' và $B$ là biến cố ``Bàn thắng được ghi từ ngoài vòng cấm''.",
          "statements": [
            "1. $P(A) = 0{,}4$.",
            "2. $P(B) = 0{,}625$.",
            "3. $P(A \\mid B) = 0{,}75$.",
            "4. $P(B \\mid A) = 0{,}48$."
          ],
          "answer": [
            false,
            false,
            true,
            true
          ],
          "solution": "$P(A)=\\dfrac{25}{40}=0{,}625$, $P(B)=\\dfrac{16}{40}=0{,}4$, $P(A\\mid B)=\\dfrac{12}{16}=0{,}75$, $P(B\\mid A)=\\dfrac{12}{25}=0{,}48$."
        },
        {
          "num": 8,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Trong một lớp học có $3$ học sinh nam và $7$ học sinh nữ. Cô giáo chọn ngẫu nhiên $3$ học sinh. Gọi $A$ là biến cố ``ít nhất một nam'', $B$ là biến cố ``ba học sinh cùng giới tính''. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.\n\\match{Xác suất biến cố có ít nhất một học sinh nam $P(A)$ bằng|Xác suất ba học sinh được chọn cùng giới tính $P(B)$ bằng|Xác suất của biến cố $A \\setminus B$ bằng|Xác suất của biến cố $A \\setminus \\overline{B}$ bằng}{$17/24$|$3/10$|$5/8$|$1/120$|$7/24$|$1$}{A,B,C,D}",
          "answer": "",
          "solution": "$P(A)=17/24$, $P(B)=3/10$, $P(A\\setminus\\overline{B})=1/120$."
        },
        {
          "num": 9,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Có hai đồng xu, một đồng chất và một không đồng chất (sấp gấp đôi ngửa). Lấy ngẫu nhiên một đồng xu rồi gieo. Gọi $A$ là biến cố lấy được đồng xu đồng chất và $B$ là biến cố gieo được mặt sấp. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.\n\\match{Xác suất lấy được đồng xu đồng chất $P(A)$ bằng|Xác suất gieo được mặt sấp $P(B)$ bằng|Xác suất mặt sấp với điều kiện lấy được đồng xu đồng chất $P(B\\mid A)$ bằng|Xác suất mặt sấp với điều kiện lấy được đồng xu không đồng chất $P(B\\mid\\overline{A})$ bằng}{$1/2$|$7/12$|$2/3$|$1/3$|$3/4$|$5/12$}{A,B,A,C}",
          "answer": "",
          "solution": "$P(A)=1/2$, $P(B\\mid A)=1/2$, $P(B\\mid\\overline{A})=2/3$, $P(B)=\\dfrac{1}{2}\\cdot\\dfrac{1}{2}+\\dfrac{1}{2}\\cdot\\dfrac{2}{3}=\\dfrac{7}{12}$."
        },
        {
          "num": 10,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Tỉ lệ người hút thuốc lá là $40\\%$. Trong số người hút thuốc có $30\\%$ chơi thể thao; trong số người không hút thuốc có $45\\%$ chơi thể thao. Gọi $H$ là ``hút thuốc'', $T$ là ``chơi thể thao''. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.\n\\match{Xác suất chơi thể thao biết rằng người đó hút thuốc $P(T\\mid H)$ bằng|Xác suất chơi thể thao biết rằng người đó không hút thuốc $P(T\\mid\\overline{H})$ bằng|Xác suất hút thuốc biết rằng người đó chơi thể thao $P(H\\mid T)$ bằng|Xác suất hút thuốc biết rằng người đó không chơi thể thao $P(H\\mid\\overline{T})$ bằng}{$0{,}3$|$0{,}45$|$4/13$|$28/61$|$0{,}39$|$0{,}12$}{A,B,C,D}",
          "answer": "",
          "solution": "$P(T)=0{,}4\\cdot 0{,}3+0{,}6\\cdot 0{,}45=0{,}39$. $P(H\\mid T)=\\dfrac{0{,}12}{0{,}39}=\\dfrac{4}{13}$. $P(H\\mid\\overline{T})=\\dfrac{0{,}28}{0{,}61}=\\dfrac{28}{61}$."
        },
        {
          "num": 11,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Lớp $35$ học sinh giỏi Toán hoặc Văn. Có $20$ em giỏi Văn, $23$ em giỏi Toán. Chọn ngẫu nhiên $1$ học sinh. Gọi $V$ là giỏi Văn, $T$ là giỏi Toán. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.\n\\match{Xác suất học sinh được chọn giỏi cả hai môn bằng|Xác suất chọn được học sinh giỏi Toán, biết em đó giỏi Văn bằng|Xác suất chọn được học sinh giỏi Văn, biết em đó giỏi Toán bằng|Xác suất học sinh được chọn chỉ giỏi Văn bằng}{$8/35$|$2/5$|$8/23$|$12/35$|$15/35$|$20/35$}{A,B,C,D}",
          "answer": "",
          "solution": "Số em giỏi cả hai là $20+23-35=8$. Chỉ giỏi Văn là $20-8=12$."
        },
        {
          "num": 12,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Hộp đựng $4$ bi xanh, $6$ bi đỏ. Lấy $1$ viên ghi màu rồi trả lại, lặp lại $3$ lần. Gọi $A, B, C$ lần lượt là lần $1$ đỏ, lần $2$ xanh, lần $3$ xanh. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.\n\\match{Xác suất lần một lấy được bi đỏ $P(A)$ bằng|Xác suất lần hai lấy được bi xanh $P(B)$ bằng|Xác suất lần hai xanh biết lần một đỏ $P(B\\mid A)$ bằng|Xác suất lần hai và lần ba đều lấy được bi xanh $P(B\\cap C)$ bằng}{$0{,}6$|$0{,}4$|$0{,}16$|$0{,}24$|$0{,}36$|$1$}{A,B,B,C}",
          "answer": "",
          "solution": "$P(A)=0{,}6$, $P(B)=0{,}4$, $P(B\\mid A)=0{,}4$, $P(B\\cap C)=0{,}4\\cdot 0{,}4=0{,}16$."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798305168081",
      "title": "Kho V-SAT (27/12 · 8 câu)",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": true,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT up bằng LaTeX (8 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong một lớp học có $3$ học sinh nam và $7$ học sinh nữ. Cô giáo chọn ngẫu nhiên $3$ học sinh để tham gia kì thi. Gọi $A$ là biến cố: ``Trong $3$ học sinh được chọn có ít nhất một học sinh nam'', $B$ là biến cố: ``Ba học sinh được chọn cùng giới tính''. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            "1. Xác suất của biến cố $A$ là $P(A) = \\dfrac{17}{24}$.",
            "2. Xác suất của biến cố $B$ là $P(B) = \\dfrac{3}{10}$.",
            "3. Xác suất của biến cố hiệu $P(A \\setminus B)$ bằng $\\dfrac{5}{8}$.",
            "4. Xác suất của biến cố $P(A \\setminus \\overline{B})$ bằng $\\dfrac{1}{120}$."
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "$n(\\Omega) = C_{10}^3 = 120$. $P(A) = 1 - \\dfrac{C_7^3}{120} = \\dfrac{17}{24}$. $P(B) = \\dfrac{C_3^3 + C_7^3}{120} = \\dfrac{3}{10}$. $P(A \\setminus B) = \\dfrac{85-1}{120} = \\dfrac{7}{10}$. $A \\setminus \\overline{B} = A \\cap B$ (3 nam) nên xác suất là $\\dfrac{1}{120}$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "$100$ người thực hiện bài trắc nghiệm để đo chỉ số IQ, kết quả thu được như sau:\n<table class=\"w-full mt-2 text-xs border border-slate-300 text-center\"><tr class=\"bg-slate-100\"><th class=\"border p-1\">Chỉ số IQ</th><th class=\"border p-1\">Dưới 70</th><th class=\"border p-1\">[70; 85)</th><th class=\"border p-1\">[85; 115)</th><th class=\"border p-1\">[115; 130)</th><th class=\"border p-1\">[130; 145)</th><th class=\"border p-1\">Từ 145 trở lên</th></tr><tr><th class=\"border p-1\">Số người</th><td class=\"border p-1\">2</td><td class=\"border p-1\">15</td><td class=\"border p-1\">45</td><td class=\"border p-1\">20</td><td class=\"border p-1\">15</td><td class=\"border p-1\">3</td></tr></table>\nXét tính đúng sai của các mệnh đề sau:",
          "statements": [
            "1. Tần số tích lũy của nhóm $[115; 130)$ bằng $20$.",
            "2. Số người có chỉ số IQ từ $85$ đến dưới $115$ chiếm tỉ lệ cao nhất.",
            "3. Biết rằng người có chỉ số IQ từ $85$ đến dưới $115$ là ở mức trung bình, tỉ lệ người có IQ cao hơn mức trung bình là $38\\%$.",
            "4. Tỉ lệ người có IQ thấp hơn mức trung bình là $15\\%$."
          ],
          "answer": [
            false,
            true,
            true,
            false
          ],
          "solution": "Tần số tích lũy nhóm $[115;130)$ là $2+15+45+20 = 82$. Cao hơn trung bình có $20+15+3=38$ ($38\\%$). Thấp hơn trung bình có $2+15=17$ ($17\\%$)."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Gieo một con xúc sắc cân đối, đồng chất một lần. Gọi $A$ là biến cố xuất hiện mặt $5$ chấm và $B$ là biến cố xuất hiện mặt lẻ. Mỗi mệnh đề sau đây là đúng hay sai?",
          "statements": [
            "1. Xác suất của biến cố $A$ là $P(A) = \\dfrac{1}{2}$.",
            "2. Xác suất của biến cố $B$ là $P(B) = \\dfrac{1}{2}$.",
            "3. Xác suất có điều kiện $P(B \\mid A) = 1$.",
            "4. Xác suất có điều kiện $P(A \\mid B) = \\dfrac{1}{3}$."
          ],
          "answer": [
            false,
            true,
            true,
            true
          ],
          "solution": "$P(A) = \\dfrac{1}{6}$, $P(B) = \\dfrac{3}{6} = \\dfrac{1}{2}$, $A \\subset B \\Rightarrow P(B\\mid A) = 1$, $P(A\\mid B) = \\dfrac{1}{3}$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong hộp có $3$ viên bi trắng, $7$ viên bi đỏ. Lấy lần lượt từng bi không hoàn lại. Mỗi mệnh đề sau đây là đúng hay sai?",
          "statements": [
            "1. Xác suất để viên bi lấy ra lần đầu có màu trắng bằng $\\dfrac{3}{10}$.",
            "2. Xác suất để viên bi lấy ra lần thứ hai có màu đỏ là $\\dfrac{7}{10}$.",
            "3. Biết rằng lần đầu lấy được bi trắng, xác suất lần hai lấy được bi đỏ là $\\dfrac{7}{30}$.",
            "4. Xác suất để viên bi lấy ra ở lần một có màu trắng và viên bi lấy ra lần hai có màu đỏ là $\\dfrac{7}{9}$."
          ],
          "answer": [
            true,
            true,
            false,
            false
          ],
          "solution": "$P(\\text{lần 2 đỏ}) = \\dfrac{3}{10}\\cdot\\dfrac{7}{9} + \\dfrac{7}{10}\\cdot\\dfrac{6}{9} = \\dfrac{7}{10}$. Nếu lần 1 trắng thì lần 2 đỏ là $\\dfrac{7}{9}$. Xác suất cả hai là $\\dfrac{3}{10}\\cdot\\dfrac{7}{9} = \\dfrac{7}{30}$."
        },
        {
          "num": 5,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong hộp thứ nhất có $5$ bi xanh và $5$ bi đỏ, trong hộp thứ hai có $6$ bi xanh và $4$ bi đỏ. Lấy ngẫu nhiên một viên bi từ hộp thứ nhất chuyển sang hộp thứ hai, rồi lấy ngẫu nhiên một viên bi từ hộp thứ hai.",
          "statements": [
            "1. Xác suất để viên bi lấy ra từ hộp thứ nhất có màu đỏ là $\\dfrac{1}{2}$.",
            "2. Xác suất lấy được bi xanh từ hộp thứ hai là $\\dfrac{7}{22}$.",
            "3. Xác suất để lần một lấy được bi đỏ và lần hai lấy được bi xanh là $\\dfrac{3}{11}$.",
            "4. Xác suất lần hai lấy được bi xanh biết lần đầu lấy được bi đỏ là $\\dfrac{7}{11}$."
          ],
          "answer": [
            true,
            false,
            true,
            false
          ],
          "solution": "$P(\\text{hộp 2 xanh}) = \\dfrac{1}{2}\\cdot\\dfrac{7}{11} + \\dfrac{1}{2}\\cdot\\dfrac{6}{11} = \\dfrac{13}{22}$. $P(\\text{lần 1 đỏ, lần 2 xanh}) = \\dfrac{1}{2}\\cdot\\dfrac{6}{11} = \\dfrac{3}{11}$. $P(\\text{lần 2 xanh} \\mid \\text{lần 1 đỏ}) = \\dfrac{6}{11}$."
        },
        {
          "num": 6,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho một hộp gồm $4$ bi đỏ và $6$ bi đen. Chọn ngẫu nhiên một viên bi từ hộp rồi bỏ lại, lần hai chọn ngẫu nhiên một viên bi nữa. Gọi $A$ là biến cố lần đầu chọn được bi đỏ và $B$ là biến cố lần hai chọn được bi đen.",
          "statements": [
            "1. Xác suất biến cố $A$ là $P(A) = 0{,}4$.",
            "2. Xác suất biến cố $B$ là $P(B) = 0{,}6$.",
            "3. Xác suất có điều kiện $P(B \\mid A) = \\dfrac{2}{3}$.",
            "4. Xác suất có điều kiện $P(\\overline{B} \\mid A) = \\dfrac{1}{3}$."
          ],
          "answer": [
            true,
            true,
            false,
            false
          ],
          "solution": "Vì có bỏ lại nên $A, B$ độc lập: $P(B\\mid A) = P(B) = 0{,}6 = \\dfrac{3}{5}$, $P(\\overline{B}\\mid A) = 0{,}4 = \\dfrac{2}{5}$."
        },
        {
          "num": 7,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong một trò chơi có $5$ bạn $A, B, C, D, E$ đứng thành vòng tròn. Bạn $A$ tung đồng xu: nếu ngửa thì $A$ ngồi xuống, nếu sấp thì $A$ tiếp tục đứng; sau đó chuyển lượt cho các bạn tiếp theo. Trò chơi kết thúc khi tất cả đều ngồi.",
          "statements": [
            "1. Nếu ngay ở vòng đầu tiên cả $5$ bạn đều tung được mặt ngửa thì không có người thua.",
            "2. Xác suất để trò chơi kết thúc ở vòng thứ hai bằng $0{,}2$.",
            "3. Biết rằng sau $3$ vòng chơi chỉ còn hai bạn $A$ và $B$ vẫn đứng, thì xác suất để $A$ là người thua bằng $\\dfrac{1}{2}$.",
            "4. Biết rằng ở vòng thứ nhất cả ba bạn $E, A, B$ đều đứng và đến vòng thứ hai thì cả ba đều ngồi, thì xác suất để $E$ là người thua bằng $\\dfrac{1}{3}$."
          ],
          "answer": [
            false,
            false,
            false,
            false
          ],
          "solution": "Theo thứ tự $A\\to B\\to C\\to D\\to E$: ở vòng 1 nếu cả 5 đều ngửa thì $E$ ngồi cuối cùng. Xác suất kết thúc đúng ở vòng 2 là $(3/4)^5 - (1/2)^5 = \\dfrac{235}{1024} \\approx 0{,}229$. Khi chỉ còn $A, B$ thì $P(A\\text{ thua}) = \\dfrac{1}{3}$. Ở vòng 2 theo thứ tự $A, B, E$ thì $E$ ngồi cuối nên $P(E\\text{ thua}) = 1$."
        },
        {
          "num": 8,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Một căn bệnh có $1\\%$ dân số mắc phải. Một phương pháp chẩn đoán được phát triển có tỷ lệ chính xác là $99\\%$. Với những người bị bệnh, phương pháp này sẽ đưa ra kết quả dương tính $99\\%$ số trường hợp. Với người không mắc bệnh, phương pháp này cũng chẩn đoán đúng $99/100$ trường hợp.",
          "statements": [
            "1. Xác suất để người đó mắc bệnh khi chưa kiểm tra là $0{,}01$.",
            "2. Xác suất để người đó không mắc bệnh khi chưa kiểm tra là $0{,}95$.",
            "3. Xác suất kết quả dương tính nếu người đó mắc bệnh là $0{,}98$.",
            "4. Xác suất để người đó mắc bệnh nếu kết quả kiểm tra người đó là dương tính là $0{,}5$."
          ],
          "answer": [
            true,
            false,
            false,
            true
          ],
          "solution": "$P(B)=0{,}01$, $P(\\overline{B})=0{,}99$, $P(+\\mid B)=0{,}99$. Theo công thức Bayes: $P(B\\mid +) = \\dfrac{0{,}01\\cdot 0{,}99}{0{,}01\\cdot 0{,}99 + 0{,}99\\cdot 0{,}01} = 0{,}5$."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798305136944",
      "title": "Kho V-SAT (27/12 · 8 câu)",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": true,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT up bằng LaTeX (8 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong một lớp học có $3$ học sinh nam và $7$ học sinh nữ. Cô giáo chọn ngẫu nhiên $3$ học sinh để tham gia kì thi. Gọi $A$ là biến cố: ``Trong $3$ học sinh được chọn có ít nhất một học sinh nam'', $B$ là biến cố: ``Ba học sinh được chọn cùng giới tính''. Xét tính đúng sai của các mệnh đề sau:",
          "statements": [
            "1. Xác suất của biến cố $A$ là $P(A) = \\dfrac{17}{24}$.",
            "2. Xác suất của biến cố $B$ là $P(B) = \\dfrac{3}{10}$.",
            "3. Xác suất của biến cố hiệu $P(A \\setminus B)$ bằng $\\dfrac{5}{8}$.",
            "4. Xác suất của biến cố $P(A \\setminus \\overline{B})$ bằng $\\dfrac{1}{120}$."
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "$n(\\Omega) = C_{10}^3 = 120$. $P(A) = 1 - \\dfrac{C_7^3}{120} = \\dfrac{17}{24}$. $P(B) = \\dfrac{C_3^3 + C_7^3}{120} = \\dfrac{3}{10}$. $P(A \\setminus B) = \\dfrac{85-1}{120} = \\dfrac{7}{10}$. $A \\setminus \\overline{B} = A \\cap B$ (3 nam) nên xác suất là $\\dfrac{1}{120}$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "$100$ người thực hiện bài trắc nghiệm để đo chỉ số IQ, kết quả thu được như sau:\n<table class=\"w-full mt-2 text-xs border border-slate-300 text-center\"><tr class=\"bg-slate-100\"><th class=\"border p-1\">Chỉ số IQ</th><th class=\"border p-1\">Dưới 70</th><th class=\"border p-1\">[70; 85)</th><th class=\"border p-1\">[85; 115)</th><th class=\"border p-1\">[115; 130)</th><th class=\"border p-1\">[130; 145)</th><th class=\"border p-1\">Từ 145 trở lên</th></tr><tr><th class=\"border p-1\">Số người</th><td class=\"border p-1\">2</td><td class=\"border p-1\">15</td><td class=\"border p-1\">45</td><td class=\"border p-1\">20</td><td class=\"border p-1\">15</td><td class=\"border p-1\">3</td></tr></table>\nXét tính đúng sai của các mệnh đề sau:",
          "statements": [
            "1. Tần số tích lũy của nhóm $[115; 130)$ bằng $20$.",
            "2. Số người có chỉ số IQ từ $85$ đến dưới $115$ chiếm tỉ lệ cao nhất.",
            "3. Biết rằng người có chỉ số IQ từ $85$ đến dưới $115$ là ở mức trung bình, tỉ lệ người có IQ cao hơn mức trung bình là $38\\%$.",
            "4. Tỉ lệ người có IQ thấp hơn mức trung bình là $15\\%$."
          ],
          "answer": [
            false,
            true,
            true,
            false
          ],
          "solution": "Tần số tích lũy nhóm $[115;130)$ là $2+15+45+20 = 82$. Cao hơn trung bình có $20+15+3=38$ ($38\\%$). Thấp hơn trung bình có $2+15=17$ ($17\\%$)."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Gieo một con xúc sắc cân đối, đồng chất một lần. Gọi $A$ là biến cố xuất hiện mặt $5$ chấm và $B$ là biến cố xuất hiện mặt lẻ. Mỗi mệnh đề sau đây là đúng hay sai?",
          "statements": [
            "1. Xác suất của biến cố $A$ là $P(A) = \\dfrac{1}{2}$.",
            "2. Xác suất của biến cố $B$ là $P(B) = \\dfrac{1}{2}$.",
            "3. Xác suất có điều kiện $P(B \\mid A) = 1$.",
            "4. Xác suất có điều kiện $P(A \\mid B) = \\dfrac{1}{3}$."
          ],
          "answer": [
            false,
            true,
            true,
            true
          ],
          "solution": "$P(A) = \\dfrac{1}{6}$, $P(B) = \\dfrac{3}{6} = \\dfrac{1}{2}$, $A \\subset B \\Rightarrow P(B\\mid A) = 1$, $P(A\\mid B) = \\dfrac{1}{3}$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong hộp có $3$ viên bi trắng, $7$ viên bi đỏ. Lấy lần lượt từng bi không hoàn lại. Mỗi mệnh đề sau đây là đúng hay sai?",
          "statements": [
            "1. Xác suất để viên bi lấy ra lần đầu có màu trắng bằng $\\dfrac{3}{10}$.",
            "2. Xác suất để viên bi lấy ra lần thứ hai có màu đỏ là $\\dfrac{7}{10}$.",
            "3. Biết rằng lần đầu lấy được bi trắng, xác suất lần hai lấy được bi đỏ là $\\dfrac{7}{30}$.",
            "4. Xác suất để viên bi lấy ra ở lần một có màu trắng và viên bi lấy ra lần hai có màu đỏ là $\\dfrac{7}{9}$."
          ],
          "answer": [
            true,
            true,
            false,
            false
          ],
          "solution": "$P(\\text{lần 2 đỏ}) = \\dfrac{3}{10}\\cdot\\dfrac{7}{9} + \\dfrac{7}{10}\\cdot\\dfrac{6}{9} = \\dfrac{7}{10}$. Nếu lần 1 trắng thì lần 2 đỏ là $\\dfrac{7}{9}$. Xác suất cả hai là $\\dfrac{3}{10}\\cdot\\dfrac{7}{9} = \\dfrac{7}{30}$."
        },
        {
          "num": 5,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong hộp thứ nhất có $5$ bi xanh và $5$ bi đỏ, trong hộp thứ hai có $6$ bi xanh và $4$ bi đỏ. Lấy ngẫu nhiên một viên bi từ hộp thứ nhất chuyển sang hộp thứ hai, rồi lấy ngẫu nhiên một viên bi từ hộp thứ hai.",
          "statements": [
            "1. Xác suất để viên bi lấy ra từ hộp thứ nhất có màu đỏ là $\\dfrac{1}{2}$.",
            "2. Xác suất lấy được bi xanh từ hộp thứ hai là $\\dfrac{7}{22}$.",
            "3. Xác suất để lần một lấy được bi đỏ và lần hai lấy được bi xanh là $\\dfrac{3}{11}$.",
            "4. Xác suất lần hai lấy được bi xanh biết lần đầu lấy được bi đỏ là $\\dfrac{7}{11}$."
          ],
          "answer": [
            true,
            false,
            true,
            false
          ],
          "solution": "$P(\\text{hộp 2 xanh}) = \\dfrac{1}{2}\\cdot\\dfrac{7}{11} + \\dfrac{1}{2}\\cdot\\dfrac{6}{11} = \\dfrac{13}{22}$. $P(\\text{lần 1 đỏ, lần 2 xanh}) = \\dfrac{1}{2}\\cdot\\dfrac{6}{11} = \\dfrac{3}{11}$. $P(\\text{lần 2 xanh} \\mid \\text{lần 1 đỏ}) = \\dfrac{6}{11}$."
        },
        {
          "num": 6,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho một hộp gồm $4$ bi đỏ và $6$ bi đen. Chọn ngẫu nhiên một viên bi từ hộp rồi bỏ lại, lần hai chọn ngẫu nhiên một viên bi nữa. Gọi $A$ là biến cố lần đầu chọn được bi đỏ và $B$ là biến cố lần hai chọn được bi đen.",
          "statements": [
            "1. Xác suất biến cố $A$ là $P(A) = 0{,}4$.",
            "2. Xác suất biến cố $B$ là $P(B) = 0{,}6$.",
            "3. Xác suất có điều kiện $P(B \\mid A) = \\dfrac{2}{3}$.",
            "4. Xác suất có điều kiện $P(\\overline{B} \\mid A) = \\dfrac{1}{3}$."
          ],
          "answer": [
            true,
            true,
            false,
            false
          ],
          "solution": "Vì có bỏ lại nên $A, B$ độc lập: $P(B\\mid A) = P(B) = 0{,}6 = \\dfrac{3}{5}$, $P(\\overline{B}\\mid A) = 0{,}4 = \\dfrac{2}{5}$."
        },
        {
          "num": 7,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong một trò chơi có $5$ bạn $A, B, C, D, E$ đứng thành vòng tròn. Bạn $A$ tung đồng xu: nếu ngửa thì $A$ ngồi xuống, nếu sấp thì $A$ tiếp tục đứng; sau đó chuyển lượt cho các bạn tiếp theo. Trò chơi kết thúc khi tất cả đều ngồi.",
          "statements": [
            "1. Nếu ngay ở vòng đầu tiên cả $5$ bạn đều tung được mặt ngửa thì không có người thua.",
            "2. Xác suất để trò chơi kết thúc ở vòng thứ hai bằng $0{,}2$.",
            "3. Biết rằng sau $3$ vòng chơi chỉ còn hai bạn $A$ và $B$ vẫn đứng, thì xác suất để $A$ là người thua bằng $\\dfrac{1}{2}$.",
            "4. Biết rằng ở vòng thứ nhất cả ba bạn $E, A, B$ đều đứng và đến vòng thứ hai thì cả ba đều ngồi, thì xác suất để $E$ là người thua bằng $\\dfrac{1}{3}$."
          ],
          "answer": [
            false,
            false,
            false,
            false
          ],
          "solution": "Theo thứ tự $A\\to B\\to C\\to D\\to E$: ở vòng 1 nếu cả 5 đều ngửa thì $E$ ngồi cuối cùng. Xác suất kết thúc đúng ở vòng 2 là $(3/4)^5 - (1/2)^5 = \\dfrac{235}{1024} \\approx 0{,}229$. Khi chỉ còn $A, B$ thì $P(A\\text{ thua}) = \\dfrac{1}{3}$. Ở vòng 2 theo thứ tự $A, B, E$ thì $E$ ngồi cuối nên $P(E\\text{ thua}) = 1$."
        },
        {
          "num": 8,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Một căn bệnh có $1\\%$ dân số mắc phải. Một phương pháp chẩn đoán được phát triển có tỷ lệ chính xác là $99\\%$. Với những người bị bệnh, phương pháp này sẽ đưa ra kết quả dương tính $99\\%$ số trường hợp. Với người không mắc bệnh, phương pháp này cũng chẩn đoán đúng $99/100$ trường hợp.",
          "statements": [
            "1. Xác suất để người đó mắc bệnh khi chưa kiểm tra là $0{,}01$.",
            "2. Xác suất để người đó không mắc bệnh khi chưa kiểm tra là $0{,}95$.",
            "3. Xác suất kết quả dương tính nếu người đó mắc bệnh là $0{,}98$.",
            "4. Xác suất để người đó mắc bệnh nếu kết quả kiểm tra người đó là dương tính là $0{,}5$."
          ],
          "answer": [
            true,
            false,
            false,
            true
          ],
          "solution": "$P(B)=0{,}01$, $P(\\overline{B})=0{,}99$, $P(+\\mid B)=0{,}99$. Theo công thức Bayes: $P(B\\mid +) = \\dfrac{0{,}01\\cdot 0{,}99}{0{,}01\\cdot 0{,}99 + 0{,}99\\cdot 0{,}01} = 0{,}5$."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798304893643",
      "title": "Kho V-SAT (27/12 · 9 câu)",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": true,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT up bằng LaTeX (9 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số $(u_n)$ với $u_1 = 1$ và $u_{n+1} = 2u_n$ với mọi $n \\ge 1$.",
          "statements": [
            "1. Dãy số $(u_n)$ là cấp số nhân.",
            "2. $u_1 + u_3 = 2u_2$.",
            "3. Dãy $(u_n)$ là dãy số bị chặn.",
            "4. Dãy $(u_n)$ là dãy số tăng."
          ],
          "answer": [
            true,
            false,
            false,
            true
          ],
          "solution": "Công bội $q = 2 > 0$, $u_1 = 1$ nên $(u_n)$ là cấp số nhân tăng, bị chặn dưới bởi $1$ và không bị chặn trên. Ta có $u_1 + u_3 = 1 + 4 = 5 \\ne 2u_2 = 4$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số $(u_n)$ là cấp số nhân thỏa mãn $u_1 = 6$ và $u_3 = \\dfrac{u_2}{2}$.",
          "statements": [
            "1. Công bội của cấp số nhân là $q = \\dfrac{1}{2}$.",
            "2. Tổng $4$ số hạng đầu tiên bằng $\\dfrac{45}{4}$.",
            "3. Dãy $(u_n)$ là dãy số bị chặn.",
            "4. Dãy $(u_n)$ là dãy tăng."
          ],
          "answer": [
            true,
            true,
            true,
            false
          ],
          "solution": "$q = \\dfrac{u_3}{u_2} = \\dfrac{1}{2}$. $S_4 = 6\\cdot\\dfrac{1-(1/2)^4}{1-1/2} = \\dfrac{45}{4}$. Vì $0 < u_n \\le 6$ nên dãy bị chặn và là dãy giảm."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số xác định bởi $u_n = \\dfrac{n}{n^2+1}$.",
          "statements": [
            "1. $|u_n| < \\dfrac{1}{n+1}$.",
            "2. $|u_n| > \\dfrac{1}{n+2}$.",
            "3. $|u_n| > \\dfrac{1}{n}$.",
            "4. $\\lim_{n\\to\\infty} u_n = 0$."
          ],
          "answer": [
            false,
            true,
            false,
            true
          ],
          "solution": "Với $n \\ge 1$: $\\dfrac{n}{n^2+1} > \\dfrac{1}{n+2} \\Leftrightarrow n^2+2n > n^2+1 \\Leftrightarrow 2n > 1$ (đúng). Còn $\\dfrac{n}{n^2+1} < \\dfrac{n}{n^2} = \\dfrac{1}{n}$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số $(u_n)$ là một cấp số cộng thỏa mãn $u_1 = 2$ và $u_3 = u_2 + 2$.",
          "statements": [
            "1. Tổng $n$ số hạng đầu tiên của dãy số $(u_n)$ là $S_n = 2n$.",
            "2. Dãy số $(u_n)$ thỏa $2u_4 = u_6 + u_3$.",
            "3. Tổng bốn số hạng đầu tiên của dãy bằng $22$.",
            "4. Công sai của cấp số cộng $(u_n)$ là $d = 2$."
          ],
          "answer": [
            false,
            false,
            false,
            true
          ],
          "solution": "$d = u_3 - u_2 = 2 \\Rightarrow u_n = 2n$. $S_n = n(n+1)$, $S_4 = 20$, $2u_4 = 16 \\ne u_6 + u_3 = 18$."
        },
        {
          "num": 5,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số $(u_n)$ là một cấp số nhân với $u_1 = 16$ và $u_3 = \\dfrac{u_2}{2}$.",
          "statements": [
            "1. Công bội của cấp số nhân đã cho là $q = \\dfrac{1}{2}$.",
            "2. Tổng $4$ số hạng đầu tiên của cấp số nhân là $S_4 = 30$.",
            "3. Tích của số hạng thứ ba và số hạng thứ tư bằng $8$, tức là $u_3 u_4 = 8$.",
            "4. Số hạng tổng quát của dãy số được cho bởi công thức $u_n = 2^{-n+4}$."
          ],
          "answer": [
            true,
            true,
            true,
            false
          ],
          "solution": "$q = \\dfrac{1}{2}$, $S_4 = 16+8+4+2 = 30$, $u_3 u_4 = 4 \\cdot 2 = 8$, $u_n = 16\\cdot(1/2)^{n-1} = 2^{-n+5}$."
        },
        {
          "num": 6,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho cấp số nhân $(u_n)$ có $u_2 = 4$ và công bội $q = 2$.",
          "statements": [
            "1. Số hạng đầu của cấp số nhân là $u_1 = 2$.",
            "2. Công thức số hạng tổng quát của cấp số nhân là $u_n = 2^{n+1}$.",
            "3. Số hạng thứ ba của cấp số nhân là $u_3 = 8$.",
            "4. Số hạng thứ bảy của cấp số nhân là $u_7 = 124$."
          ],
          "answer": [
            true,
            false,
            true,
            false
          ],
          "solution": "$u_1 = \\dfrac{u_2}{q} = 2$, $u_n = 2^n$, $u_3 = 8$, $u_7 = 2^7 = 128$."
        },
        {
          "num": 7,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 3$ và công sai $d = 5$.",
          "statements": [
            "1. Số hạng thứ hai của dãy số là $u_2 = 8$.",
            "2. Công thức số hạng tổng quát là $u_n = 5n - 2$.",
            "3. Số hạng thứ $21$ của dãy số là $130$.",
            "4. Tổng của $u_1 + u_3 + u_5 + \\cdots + u_{99} = 12400$."
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "$u_{21} = 5(21) - 2 = 103$. Tổng $50$ số hạng lẻ từ $u_1=3$ đến $u_{99}=493$ là $\\dfrac{50(3+493)}{2} = 12400$."
        },
        {
          "num": 8,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số $(u_n)$ có số hạng tổng quát là $u_n = \\dfrac{2n+1}{n+2}$.",
          "statements": [
            "1. Số hạng đầu tiên của dãy số là $1$.",
            "2. Số hạng $u_2 = \\dfrac{5}{4}; u_3 = \\dfrac{7}{5}$.",
            "3. Số hạng $u_4 = \\dfrac{3}{2}; u_5 = \\dfrac{11}{7}$.",
            "4. Số $\\dfrac{167}{84}$ là số hạng thứ $252$ của dãy số $(u_n)$."
          ],
          "answer": [
            true,
            true,
            true,
            false
          ],
          "solution": "Giải $\\dfrac{2n+1}{n+2} = \\dfrac{167}{84} \\Rightarrow 168n + 84 = 167n + 334 \\Rightarrow n = 250$."
        },
        {
          "num": 9,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho hai dãy số $(u_n)$ và $(v_n)$ xác định bởi $u_n = 1 + 3(n-1)$ và $v_n = 2^{n-1}$.",
          "statements": [
            "1. Dãy $(u_n)$ là cấp số cộng có công sai bằng $3$.",
            "2. Tổng $n$ số hạng đầu của dãy $(u_n)$ là $S_n = \\dfrac{n(3n-1)}{2}$.",
            "3. Dãy $(v_n)$ là dãy số bị chặn trên.",
            "4. Dãy $(u_n - v_n)$ đạt giá trị lớn nhất tại $n = 2$."
          ],
          "answer": [
            true,
            true,
            false,
            false
          ],
          "solution": "$S_n = \\dfrac{n(1 + 3n - 2)}{2} = \\dfrac{n(3n-1)}{2}$. Dãy $(v_n)$ tăng ra $+\\infty$. Với $w_n = 3n-2-2^{n-1}$: $w_1=0, w_2=2, w_3=3, w_4=2, w_5=-3$, nên đạt GTLN tại $n=3$."
        }
      ]
    },
    {
      "id": "exam-vsat-2025-ctu",
      "title": "Đề minh họa V-SAT 2025 — Môn Toán (ĐH Cần Thơ)",
      "category": "V-SAT",
      "duration": 90,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Đề minh họa bài thi đánh giá đầu vào Đại học trên máy tính năm 2025: 25 câu (Đúng/Sai, Trắc nghiệm, Ghép nối, Trả lời ngắn).",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số $(u_n)$ biết $u_n = 2n + 3, \\forall n \\in \\mathbb{N}^*$.",
          "statements": [
            "1. Dãy số $(u_n)$ là cấp số cộng.",
            "2. Dãy số $(u_n)$ là dãy tăng.",
            "3. Dãy số $(u_n)$ bị chặn dưới.",
            "4. Dãy số $(u_n)$ bị chặn trên."
          ],
          "answer": [
            true,
            true,
            true,
            false
          ],
          "solution": "Công sai $d = 2 > 0$ nên là cấp số cộng tăng, bị chặn dưới bởi $u_1 = 5$, không bị chặn trên."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho hàm số $y = \\dfrac{2x-1}{x+1}$ có đồ thị là $(C)$.",
          "statements": [
            "1. Đường thẳng $x = 1$ là tiệm cận đứng của $(C)$.",
            "2. Đường thẳng $y = 2$ là tiệm cận ngang của $(C)$.",
            "3. $(C)$ chứa ít nhất một điểm có tung độ bằng $-1$.",
            "4. $(C)$ không chứa điểm nào có tung độ bằng $0$."
          ],
          "answer": [
            false,
            true,
            true,
            false
          ],
          "solution": "TCĐ $x = -1$, TCN $y = 2$. Khi $y = -1 \\Rightarrow x=0$. Khi $y = 0 \\Rightarrow x = \\dfrac{1}{2}$."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong không gian $Oxyz$ cho đường thẳng $(d): \\begin{cases} x=1-2t \\\\ y=3+t \\\\ z=2 \\end{cases}$.",
          "statements": [
            "1. Một vectơ chỉ phương của $(d)$ là $\\vec{u}(-2;1;2)$.",
            "2. Điểm $M(1;3;2)$ nằm trên đường thẳng $(d)$.",
            "3. Đường thẳng $(d)$ vuông góc với trục $Oz$.",
            "4. Gọi $\\alpha$ là góc giữa $(d)$ và trục $Oy$, khi đó $\\cos\\alpha = \\dfrac{1}{\\sqrt{5}}$."
          ],
          "answer": [
            false,
            true,
            true,
            true
          ],
          "solution": "VTCP đúng là $(-2;1;0)$. $\\vec{u}\\cdot\\vec{k}=0$ nên $(d)\\perp Oz$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "Bảng thống kê 100 con bọ cánh cứng: Thối rữa cao (Tự phân hủy cao: 14, thấp: 59); Thối rữa thấp (Tự phân hủy cao: 18, thấp: 9).",
          "content": "Chọn ngẫu nhiên một con bọ cánh cứng trong mẫu phân tích trên:",
          "statements": [
            "1. Xác suất để mẫu chọn ra có quá trình tự phân hủy cao là $\\dfrac{7}{50}$.",
            "2. Xác suất để mẫu chọn ra có tự phân hủy cao và thối rữa thấp là $\\dfrac{9}{50}$.",
            "3. Nếu tự phân hủy cao thì xác suất để thối rữa thấp là $\\dfrac{9}{16}$.",
            "4. Nếu thối rữa cao thì xác suất để tự phân hủy cao là $\\dfrac{14}{73}$."
          ],
          "answer": [
            false,
            true,
            true,
            true
          ],
          "solution": "Tổng tự phân hủy cao là $14+18=32 \\Rightarrow P=\\dfrac{32}{100}=\\dfrac{8}{25}$."
        },
        {
          "num": 5,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho các mệnh đề nguyên hàm sau:",
          "statements": [
            "1. $\\displaystyle\\int 2x\\,dx = x^2 + C$.",
            "2. $\\displaystyle\\int \\cos x\\,dx = \\sin x + C$.",
            "3. $\\displaystyle\\int x\\sqrt{x}\\,dx = \\dfrac{2x^2\\sqrt{x}}{5} + C$.",
            "4. $\\displaystyle\\int \\cot^2 x\\,dx = \\cot x - x + C$."
          ],
          "answer": [
            true,
            true,
            true,
            false
          ],
          "solution": "$\\displaystyle\\int \\cot^2 x\\,dx = -\\cot x - x + C$."
        },
        {
          "num": 6,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Trong $Oxyz$ cho mặt cầu $(S): x^2+y^2+z^2-4x+10y-2z+14=0$ và $A(3;-4;4), B(5;-2;4)$.",
          "statements": [
            "1. Mặt cầu $(S)$ có tâm $I(2;-5;1)$ và bán kính $R=4$.",
            "2. Điểm $A$ nằm ngoài mặt cầu $(S)$.",
            "3. Mặt cầu tâm $A$ đi qua $B$ là $(x-3)^2+(y+4)^2+(z-4)^2=4$.",
            "4. Mặt cầu đường kính $AB$ là $(x-4)^2+(y+3)^2+(z-4)^2=2$."
          ],
          "answer": [
            true,
            false,
            false,
            true
          ],
          "solution": "$R=4$, $IA=\\sqrt{11}<4$ nên $A$ nằm trong $(S)$."
        },
        {
          "num": 7,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Nhiệt độ nước trong ấm khi đun: $T = 95 - 75e^{-t}$ ($t\\ge 0$). Khi đạt $85^\\circ C$ tắt bếp, nhiệt độ là $T = 15 + Ae^{-t/20}$.",
          "statements": [
            "1. Nhiệt độ ban đầu của nước trong ấm là $20^\\circ C$.",
            "2. Ta có $A = 85$.",
            "3. Sau khoảng 2 phút kể từ lúc bật bếp nước đạt $85^\\circ C$.",
            "4. Sau khoảng 21 phút kể từ lúc bật bếp nhiệt độ nước giảm xuống $40^\\circ C$."
          ],
          "answer": [
            true,
            false,
            true,
            true
          ],
          "solution": "Tại $t=0$ khi tắt bếp: $15+A=85 \\Rightarrow A=70$."
        },
        {
          "num": 8,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho hình chóp $S.ABCD$ đáy là hình thang vuông tại $A, B$, $SA\\perp (ABCD)$, $SA=AB=BC=a, AD=2a$.",
          "statements": [
            "1. Thể tích khối chóp $S.ABCD$ bằng $\\dfrac{3a^3}{2}$.",
            "2. Đường thẳng $SC$ tạo với $(ABCD)$ góc $45^\\circ$.",
            "3. Khoảng cách từ $A$ đến $CD$ bằng $\\sqrt{2}a$.",
            "4. Khoảng cách từ $B$ đến $(SCD)$ bằng $\\dfrac{\\sqrt{5}a}{5}$."
          ],
          "answer": [
            false,
            false,
            true,
            false
          ],
          "solution": "$V = \\dfrac{1}{3}a \\cdot \\dfrac{(a+2a)a}{2} = \\dfrac{a^3}{2}$."
        },
        {
          "num": 9,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Xét nghiệm RT-PCR có tỉ lệ dương tính giả là $5\\%$, âm tính giả là $13\\%$, tỉ lệ mắc bệnh của vùng dân cư là $5\\%$.",
          "statements": [
            "1. Tỉ lệ dương tính thật bằng $95\\%$.",
            "2. Tỉ lệ xét nghiệm có kết quả dương tính là $9{,}1\\%$.",
            "3. Tỉ lệ người nhiễm trong số dương tính khoảng $47{,}8\\%$.",
            "4. Tỉ lệ không nhiễm trong số âm tính khoảng $90{,}9\\%$."
          ],
          "answer": [
            false,
            true,
            true,
            false
          ],
          "solution": "Dương tính thật là $1 - 13\\% = 87\\%$."
        },
        {
          "num": 10,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "<strong>Đọc nội dung sau và trả lời các câu hỏi từ 10 đến 12:</strong><br/>Một vật di chuyển trên một đường thẳng. Tại thời điểm $t$ giây sau khi bắt đầu di chuyển từ điểm $O$ trên đường thẳng, vật có gia tốc $a(t) = -0{,}8t + 4\\,(ms^{-2})$.",
          "content": "Tìm gia tốc cực đại (đơn vị: $ms^{-2}$) của vật trong khoảng thời gian từ $1$ tới $3$ giây.",
          "options": [
            "A. $3{,}2$",
            "B. $2{,}6$",
            "C. $4{,}8$",
            "D. $6{,}4$"
          ],
          "answer": 0,
          "solution": "$a(t)$ nghịch biến nên đạt cực đại tại $t=1$: $a(1) = 3{,}2$."
        },
        {
          "num": 11,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "<strong>Đọc nội dung sau và trả lời các câu hỏi từ 10 đến 12:</strong><br/>Một vật di chuyển trên một đường thẳng. Tại thời điểm $t$ giây sau khi bắt đầu di chuyển từ điểm $O$ trên đường thẳng, vật có gia tốc $a(t) = -0{,}8t + 4\\,(ms^{-2})$.",
          "content": "Tốc độ của vật giảm trong khoảng thời gian nào dưới đây?",
          "options": [
            "A. $[5; 6]$",
            "B. $[2; 4]$",
            "C. $[4; 5]$",
            "D. $[1; 3]$"
          ],
          "answer": 0,
          "solution": "$a(t) < 0 \\Leftrightarrow t > 5$."
        },
        {
          "num": 12,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "<strong>Đọc nội dung sau và trả lời các câu hỏi từ 10 đến 12:</strong><br/>Một vật di chuyển trên một đường thẳng. Tại thời điểm $t$ giây sau khi bắt đầu di chuyển từ điểm $O$ trên đường thẳng, vật có gia tốc $a(t) = -0{,}8t + 4\\,(ms^{-2})$.",
          "content": "Tính độ dài quãng đường ($m$) vật di chuyển trong khoảng thời gian từ $5$ giây tới $11$ giây (làm tròn đến hàng phần chục).",
          "options": [
            "A. $35{,}5$",
            "B. $31{,}2$",
            "C. $33{,}3$",
            "D. $37{,}4$"
          ],
          "answer": 1,
          "solution": "Tích phân $|v(t)|$ từ $5$ đến $11$ cho kết quả xấp xỉ $31{,}2\\,m$."
        },
        {
          "num": 13,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "<strong>Đọc nội dung sau và trả lời các câu hỏi từ 13 đến 15:</strong><br/>Thời gian trung bình sử dụng ChatGPT trên một ngày của 40 học sinh:<br/><table class=\"w-full mt-2 text-xs border border-slate-300 text-center\"><tr class=\"bg-slate-100\"><th class=\"border p-1\">Thời gian (phút)</th><th class=\"border p-1\">[0; 5)</th><th class=\"border p-1\">[5; 15)</th><th class=\"border p-1\">[15; 25)</th><th class=\"border p-1\">[25; 30)</th><th class=\"border p-1\">[30; 35)</th></tr><tr><th class=\"border p-1\">Tần số</th><td class=\"border p-1\">3</td><td class=\"border p-1\">11</td><td class=\"border p-1\">6</td><td class=\"border p-1\">15</td><td class=\"border p-1\">5</td></tr></table>",
          "content": "Tính tứ phân vị thứ nhất $Q_1$ của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần chục, đơn vị: phút).",
          "options": [
            "A. $11{,}4$",
            "B. $11{,}3$",
            "C. $11{,}2$",
            "D. $11{,}1$"
          ],
          "answer": 0,
          "solution": "$Q_1 = 5 + \\dfrac{10 - 3}{11}\\cdot 10 \\approx 11{,}4$."
        },
        {
          "num": 14,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "<strong>Đọc nội dung sau và trả lời các câu hỏi từ 13 đến 15:</strong><br/>Thời gian trung bình sử dụng ChatGPT trên một ngày của 40 học sinh:<br/><table class=\"w-full mt-2 text-xs border border-slate-300 text-center\"><tr class=\"bg-slate-100\"><th class=\"border p-1\">Thời gian (phút)</th><th class=\"border p-1\">[0; 5)</th><th class=\"border p-1\">[5; 15)</th><th class=\"border p-1\">[15; 25)</th><th class=\"border p-1\">[25; 30)</th><th class=\"border p-1\">[30; 35)</th></tr><tr><th class=\"border p-1\">Tần số</th><td class=\"border p-1\">3</td><td class=\"border p-1\">11</td><td class=\"border p-1\">6</td><td class=\"border p-1\">15</td><td class=\"border p-1\">5</td></tr></table>",
          "content": "Xác suất để bạn học sinh được chọn ngẫu nhiên sử dụng ChatGPT từ $25$ phút/ngày trở lên là:",
          "options": [
            "A. $0{,}50$",
            "B. $0{,}38$",
            "C. $0{,}37$",
            "D. $0{,}51$"
          ],
          "answer": 0,
          "solution": "$P = \\dfrac{15+5}{40} = 0{,}50$."
        },
        {
          "num": 15,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "<strong>Đọc nội dung sau và trả lời các câu hỏi từ 13 đến 15:</strong><br/>Thời gian trung bình sử dụng ChatGPT trên một ngày của 40 học sinh:<br/><table class=\"w-full mt-2 text-xs border border-slate-300 text-center\"><tr class=\"bg-slate-100\"><th class=\"border p-1\">Thời gian (phút)</th><th class=\"border p-1\">[0; 5)</th><th class=\"border p-1\">[5; 15)</th><th class=\"border p-1\">[15; 25)</th><th class=\"border p-1\">[25; 30)</th><th class=\"border p-1\">[30; 35)</th></tr><tr><th class=\"border p-1\">Tần số</th><td class=\"border p-1\">3</td><td class=\"border p-1\">11</td><td class=\"border p-1\">6</td><td class=\"border p-1\">15</td><td class=\"border p-1\">5</td></tr></table>",
          "content": "Tất cả mốc thời gian bị ghi lùi $5$ phút. Gọi $s_1, s_2$ là độ lệch chuẩn trước và sau khi sửa. Khẳng định đúng:",
          "options": [
            "A. $s_1 = s_2$",
            "B. $s_1 > s_2$",
            "C. $s_1 < s_2$",
            "D. $s_1 = s_2 - 5$"
          ],
          "answer": 0,
          "solution": "Tịnh tiến toàn bộ số liệu không làm thay đổi độ lệch chuẩn."
        },
        {
          "num": 16,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "content": "Cho hàm số $y = f(x)$ xác định trên $[-2;4]$, đạt cực đại tại $x=-1$ ($y=6$) và đạt cực tiểu tại $x=3$ ($y=-26$).",
          "leftItems": [
            "1. Điểm cực đại $x_{cđ} =$",
            "2. Điểm cực tiểu $x_{ct} =$",
            "3. Giá trị cực đại $y_{cđ} =$",
            "4. Giá trị cực tiểu $y_{ct} =$"
          ],
          "rightItems": [
            "A. $3$",
            "B. $-26$",
            "C. $-1$",
            "D. $-2$",
            "E. $6$",
            "F. $-19$"
          ],
          "answer": [
            "C",
            "A",
            "E",
            "B"
          ],
          "solution": "1-C ($-1$), 2-A ($3$), 3-E ($6$), 4-B ($-26$)."
        },
        {
          "num": 17,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "content": "Cho hình chóp $S.ABCD$ đáy chữ nhật $AB=a, AD=\\sqrt{3}a, SA\\perp (ABCD), SA=2\\sqrt{3}a$.",
          "leftItems": [
            "1. $\\tan(CD, SB)$",
            "2. $\\tan(SC, (ABCD))$",
            "3. $\\tan[S, CD, A]$",
            "4. $\\tan[C, SA, D]$"
          ],
          "rightItems": [
            "A. $\\dfrac{1}{2}$",
            "B. $\\dfrac{\\sqrt{3}}{3}$",
            "C. $1$",
            "D. $\\sqrt{3}$",
            "E. $2\\sqrt{3}$",
            "F. $2$"
          ],
          "answer": [
            "E",
            "D",
            "F",
            "B"
          ],
          "solution": "1-E, 2-D, 3-F, 4-B."
        },
        {
          "num": 18,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "content": "Trong $Oxyz$ cho $(P): 2x-y+z-2=0$ và $A(1;-1;0), B(2;0;1), C(1;2;-1)$.",
          "leftItems": [
            "1. Mp qua $A$ vuông góc $BC$",
            "2. Mp qua $A$ song song $(P)$",
            "3. Mp qua $A, B, C$",
            "4. Mp qua $A, B$ vuông góc $(P)$"
          ],
          "rightItems": [
            "A. $2x-y+z-3=0$",
            "B. $x-2y+2z-3=0$",
            "C. $4x-y-3z-5=0$",
            "D. $2x-y+3z-3=0$",
            "E. $x+y+z=0$",
            "F. $x+y-3z-1=0$"
          ],
          "answer": [
            "B",
            "A",
            "C",
            "F"
          ],
          "solution": "1-B, 2-A, 3-C, 4-F."
        },
        {
          "num": 19,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "content": "Trong $Oxyz$ cho $M(0;0;4)$, $d_1: x=2-t, y=3, z=-1+t$ và $d_2: x=3+t', y=2-t', z=-1$ cắt nhau tại $A$. Đường thẳng $d_3$ qua $M$ cắt $d_1, d_2$ tại $B, C$ sao cho $\\triangle ABC$ đều.",
          "leftItems": [
            "1. Tọa độ điểm $A$",
            "2. VTCP của đường thẳng $d_3$",
            "3. Tọa độ điểm $B$",
            "4. Tọa độ điểm $C$"
          ],
          "rightItems": [
            "A. $(2;3;-1)$",
            "B. $(0;1;-1)$",
            "C. $(0;3;1)$",
            "D. $(0;5;-1)$",
            "E. $(2;-1;-1)$",
            "F. $(4;3;-3)$"
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "solution": "1-A, 2-B, 3-C, 4-D."
        },
        {
          "num": 20,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "content": "Cho hàm đa thức bậc bốn $y=f(x)$ có đồ thị $y=f'(x)$ cắt trục hoành tại $-1, 1, 4$. Đặt $g(x)=f(-x^2+3x-m)$.",
          "leftItems": [
            "1. Khi $m=1$, số điểm cực trị của $g(x)$",
            "2. Số giá trị nguyên của $m$ để $g(x)$ có đúng 3 cực trị",
            "3. Số giá trị nguyên của $m$ để $g(x)$ có đúng 5 cực trị",
            "4. Số giá trị nguyên của $m\\in(-2;5)$ để $g(x)$ có đúng 7 cực trị"
          ],
          "rightItems": [
            "A. $2$",
            "B. $3$",
            "C. $5$",
            "D. $7$",
            "E. $12$",
            "F. $13$"
          ],
          "answer": [
            "C",
            "B",
            "D",
            "A"
          ],
          "solution": "1-C, 2-B, 3-D, 4-A."
        },
        {
          "num": 21,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Cho $\\displaystyle\\int_0^1 f(x)\\,dx = -3$ và $\\displaystyle\\int_0^1 g(x)\\,dx = 2$. Tính $\\displaystyle\\int_0^1 [f(x) + 2g(x)]\\,dx$.",
          "answer": "1",
          "solution": "$-3 + 2(2) = 1$."
        },
        {
          "num": 22,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Cho $a,b,c > 0$ thỏa $\\log_a b = 3$ và $\\log_c a = -\\dfrac{1}{2}$. Tính $P = \\log_{ac}(a^2 bc)$.",
          "answer": "-3",
          "solution": "Đưa về cơ số $a$: $P = \\dfrac{2+3-2}{1-2} = -3$."
        },
        {
          "num": 23,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Sông rộng $300\\,m$, $B$ cách chân đường vuông góc $C$ là $2\\,km$. Chèo thuyền $6\\,km/h$, chạy bộ $8\\,km/h$. Tính thời gian nhanh nhất từ $A$ đến $B$ (phút, làm tròn 1 chữ số thập phân).",
          "answer": "16,5",
          "solution": "$\\min t \\approx 16{,}5$ phút."
        },
        {
          "num": 24,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Xác suất chạy bộ sáng thứ nhất là $90\\%$. Hôm sau chạy bộ là $70\\%$ nếu hôm trước có chạy, $80\\%$ nếu hôm trước không chạy. Tính xác suất (%) chạy bộ sáng thứ hai.",
          "answer": "71",
          "solution": "$0{,}9\\cdot 0{,}7 + 0{,}1\\cdot 0{,}8 = 0{,}71 = 71\\%$."
        },
        {
          "num": 25,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "content": "Tính thể tích khối đa diện $(H)$ gồm các điểm $M(x;y;z)$ thỏa $|x|+|y|+|z|\\le 6$ và $|x|+|y|+|z-2|\\le 6$.",
          "answer": "166,67",
          "solution": "Giao của 2 bát diện đều có tâm $(0;0;0)$ và $(0;0;2)$."
        }
      ]
    },
    {
      "id": "exam-vact-2026-math",
      "title": "Đề thi mẫu V-ACT 2026 — Phần Toán học (Câu 61–90)",
      "category": "V-ACT",
      "duration": 45,
      "scoring": {
        "tf": 1,
        "mcq": 1,
        "match": 1,
        "short": 1
      },
      "description": "Đề thi mẫu Đánh giá năng lực ĐHQG-HCM năm 2026 — Trích đúng 30 câu Toán học đánh số 61–90.",
      "questions": [
        {
          "num": 61,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Hình chữ nhật và hình vuông có cùng chu vi $24$. Diện tích hình vuông lớn hơn diện tích hình chữ nhật là $4$. Hiệu giữa chiều dài và chiều rộng hình chữ nhật là:",
          "options": [
            "A. $2$",
            "B. $4$",
            "C. $6$",
            "D. $8$"
          ],
          "answer": 1,
          "solution": "$a=8, b=4 \\Rightarrow a-b=4$."
        },
        {
          "num": 62,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Tập hợp tất cả giá trị của $m$ để $\\sqrt{-x^2+mx} = 2x-1$ vô nghiệm là:",
          "options": [
            "A. $\\left(\\dfrac{1}{2}; +\\infty\\right)$",
            "B. $\\left(\\dfrac{1}{2}; 2\\right)$",
            "C. $\\left(-\\infty; \\dfrac{1}{2}\\right)$",
            "D. $(-\\infty; 2)$"
          ],
          "answer": 2,
          "solution": "$m < \\dfrac{1}{2}$."
        },
        {
          "num": 63,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Gửi tiết kiệm đều hàng tháng lãi suất $0{,}6\\%$/tháng để sau 3 năm có $800$ triệu đồng. Số tiền gửi mỗi tháng gần nhất là:",
          "options": [
            "A. 19.785.000 đồng",
            "B. 19.895.000 đồng",
            "C. 19.975.000 đồng",
            "D. 19.665.000 đồng"
          ],
          "answer": 0,
          "solution": "Áp dụng công thức gửi góp 36 tháng."
        },
        {
          "num": 64,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Cho $a=\\log_2 5, b=\\log_5 3$. Biết $\\log_{24} 15 = \\dfrac{ma+ab}{n+ab}$ ($m,n\\in\\mathbb{Z}$). Giá trị $S=m^2+n^2$ là:",
          "options": [
            "A. $2$",
            "B. $6$",
            "C. $10$",
            "D. $13$"
          ],
          "answer": 2,
          "solution": "$m=1, n=3 \\Rightarrow S=10$."
        },
        {
          "num": 65,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Từ bảng khoảng cách 6 thị trấn A, B, C, D, E, F (các cặp nối nhau: A-B, A-D, A-E, A-F, B-C, C-D, D-E, E-F). Tổng số tuyến đường là:",
          "options": [
            "A. $8$",
            "B. $6$",
            "C. $10$",
            "D. $9$"
          ],
          "answer": 0,
          "solution": "Có 8 tuyến đường."
        },
        {
          "num": 66,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Tìm chi phí tối thiểu (nghìn đô la) nối cáp quang cả 6 thị trấn (cây khung nhỏ nhất):",
          "options": [
            "A. $780$",
            "B. $820$",
            "C. $760$",
            "D. $800$"
          ],
          "answer": 2,
          "solution": "Thuật toán Kruskal/Prim."
        },
        {
          "num": 67,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Tập nghiệm phương trình $\\cos 2x + 3\\sin x - 2 = 0$ là:",
          "options": [
            "A. $\\left\\{\\dfrac{\\pi}{2}+k2\\pi; \\dfrac{\\pi}{6}+k2\\pi; \\dfrac{5\\pi}{6}+k2\\pi\\right\\}$",
            "B. $\\left\\{\\dfrac{\\pi}{6}+k2\\pi; \\dfrac{5\\pi}{6}+k2\\pi\\right\\}$",
            "C. $\\left\\{\\dfrac{\\pi}{3}+k2\\pi; \\dfrac{2\\pi}{3}+k2\\pi\\right\\}$",
            "D. $\\left\\{\\dfrac{\\pi}{2}+k2\\pi; \\dfrac{\\pi}{3}+k2\\pi; \\dfrac{2\\pi}{3}+k2\\pi\\right\\}$"
          ],
          "answer": 0,
          "solution": "$\\sin x = 1$ hoặc $\\sin x = \\dfrac{1}{2}$."
        },
        {
          "num": 68,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Tam giác $ABC$ thỏa $b(b^2-a^2) = c(a^2-c^2)$. Số đo góc $A$ bằng:",
          "options": [
            "A. $30^\\circ$",
            "B. $45^\\circ$",
            "C. $60^\\circ$",
            "D. $120^\\circ$"
          ],
          "answer": 2,
          "solution": "$\\cos A = \\dfrac{1}{2} \\Rightarrow A=60^\\circ$."
        },
        {
          "num": 69,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Giá trị $m$ để $f(x) = \\begin{cases}\\dfrac{x^2-4}{x-2} & x\\ne 2 \\\\ m+1 & x=2\\end{cases}$ liên tục tại $x=2$ là:",
          "options": [
            "A. $m=3$",
            "B. $m=2$",
            "C. $m=4$",
            "D. $m=1$"
          ],
          "answer": 0,
          "solution": "$m+1=4 \\Rightarrow m=3$."
        },
        {
          "num": 70,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Cho $y = x e^x$. Tập nghiệm của bất phương trình $y'' - y' - y > 0$ là:",
          "options": [
            "A. $(-1;+\\infty)$",
            "B. $(-\\infty;1)$",
            "C. $(1;+\\infty)$",
            "D. $(-\\infty;-1)$"
          ],
          "answer": 2,
          "solution": "Giải bất phương trình."
        },
        {
          "num": 71,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Cho $\\displaystyle\\int_0^2 f(x)\\,dx = 7$. Tính $\\displaystyle\\int_2^0 (f(x)-x)\\,dx$.",
          "options": [
            "A. $5$",
            "B. $-5$",
            "C. $-3$",
            "D. $3$"
          ],
          "answer": 1,
          "solution": "$-(7 - 2) = -5$."
        },
        {
          "num": 72,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Hàm số $f(x)$ có $f'(x)=3x(x-2)$ và đồ thị qua gốc tọa độ. Diện tích hình phẳng giới hạn bởi $(C)$ và trục hoành là:",
          "options": [
            "A. $0$",
            "B. $-\\dfrac{27}{4}$",
            "C. $4$",
            "D. $\\dfrac{27}{4}$"
          ],
          "answer": 3,
          "solution": "$S = \\dfrac{27}{4}$."
        },
        {
          "num": 73,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Bánh A cần 200g bột, 25g thịt; bánh B cần 100g bột, 50g thịt. Có 5kg bột, 1kg thịt. Hệ bất phương trình ràng buộc:",
          "options": [
            "A. $200x+100y\\le 5000; 25x+50y\\le 1000; x,y\\ge 0$",
            "B. $200x+100y\\le 1000; 25x+50y\\le 5000; x,y\\ge 0$",
            "C. $200x+25y\\le 5000; 100x+50y\\le 1000; x,y\\ge 0$",
            "D. $200x+25y\\le 1000; 100x+50y\\le 5000; x,y\\ge 0$"
          ],
          "answer": 0,
          "solution": "Đổi 5kg = 5000g, 1kg = 1000g."
        },
        {
          "num": 74,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Lợi nhuận mỗi bánh A là 10 nghìn, bánh B là 15 nghìn. Lợi nhuận tối đa (nghìn đồng):",
          "options": [
            "A. $250$",
            "B. $300$",
            "C. $350$",
            "D. $400$"
          ],
          "answer": 2,
          "solution": "Tại đỉnh $(20; 10)$: $F = 350$."
        },
        {
          "num": 75,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Cấp số cộng $(u_n)$ có $u_1+u_5=12$ và $u_2+u_6=16$. Công sai $d$ là:",
          "options": [
            "A. $d=1$",
            "B. $d=2$",
            "C. $d=3$",
            "D. $d=4$"
          ],
          "answer": 1,
          "solution": "$2d = 4 \\Rightarrow d = 2$."
        },
        {
          "num": 76,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Tính $\\lim_{n\\to\\infty} \\dfrac{5u_n - 3}{n+2}$ với cấp số cộng trên ($u_n = 2n$):",
          "options": [
            "A. $0$",
            "B. $5$",
            "C. $10$",
            "D. $+\\infty$"
          ],
          "answer": 2,
          "solution": "$\\lim \\dfrac{10n-3}{n+2} = 10$."
        },
        {
          "num": 77,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Trong $Oxyz$ cho $A(2;2;-3)$ và $(P): 2x+y-2z=0$. Khoảng cách từ $A$ đến $(P)$:",
          "options": [
            "A. $3$",
            "B. $4$",
            "C. $2$",
            "D. $5$"
          ],
          "answer": 1,
          "solution": "$\\dfrac{12}{3} = 4$."
        },
        {
          "num": 78,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Mặt phẳng qua $A(2;2;-3)$ vuông góc $(P):2x+y-2z=0$ và $(Q):2x-y+z=0$:",
          "options": [
            "A. $x+6y+4z-2=0$",
            "B. $x-6y-4z-2=0$",
            "C. $x-6y+4z+22=0$",
            "D. $x+6y-4z-26=0$"
          ],
          "answer": 0,
          "solution": "VTPT $(-1;-6;-4)$."
        },
        {
          "num": 79,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Cho $y=x^3-3x+m$. Với $m=1$, giá trị lớn nhất trên $[-2;2]$ là:",
          "options": [
            "A. $4$",
            "B. $3$",
            "C. $2$",
            "D. $1$"
          ],
          "answer": 1,
          "solution": "Max $= 3$."
        },
        {
          "num": 80,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Tất cả giá trị $m$ để $y=x^3-3x+m$ nghịch biến trên $\\mathbb{R}$ là:",
          "options": [
            "A. $[-1;3]$",
            "B. $m=1$",
            "C. $[-1/2;4]$",
            "D. $\\emptyset$"
          ],
          "answer": 3,
          "solution": "Không có $m$ thỏa mãn."
        },
        {
          "num": 81,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Tổng tất cả giá trị nguyên của $m$ để $-x^3+3x=m$ có 3 nghiệm thực phân biệt:",
          "options": [
            "A. $-1$",
            "B. $2$",
            "C. $1$",
            "D. $0$"
          ],
          "answer": 3,
          "solution": "Tổng $= 0$."
        },
        {
          "num": 82,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Lô A có 10 sp (7 tốt, 3 lỗi). Lấy ngẫu nhiên 2 sp từ lô A. Xác suất cả 2 tốt:",
          "options": [
            "A. $\\dfrac{7}{15}$",
            "B. $\\dfrac{23}{94}$",
            "C. $\\dfrac{7}{30}$",
            "D. $\\dfrac{11}{90}$"
          ],
          "answer": 0,
          "solution": "$\\dfrac{21}{45} = \\dfrac{7}{15}$."
        },
        {
          "num": 83,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Lô A (7/10 tốt), lô B (10/15 tốt). Chọn ngẫu nhiên 1 lô rồi lấy 2 sp. Xác suất cả 2 tốt:",
          "options": [
            "A. $\\dfrac{94}{105}$",
            "B. $\\dfrac{23}{94}$",
            "C. $\\dfrac{47}{105}$",
            "D. $\\dfrac{49}{94}$"
          ],
          "answer": 2,
          "solution": "$\\dfrac{47}{105}$."
        },
        {
          "num": 84,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Chọn ngẫu nhiên 1 lô rồi lấy 1 sp. Biết sp lỗi, xác suất thuộc lô B:",
          "options": [
            "A. $\\dfrac{9}{19}$",
            "B. $\\dfrac{10}{19}$",
            "C. $\\dfrac{1}{2}$",
            "D. $\\dfrac{3}{5}$"
          ],
          "answer": 1,
          "solution": "$\\dfrac{10}{19}$."
        },
        {
          "num": 85,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Trong $Oxy$ cho $A(-5;1), B(1;5), C(7;-3)$. Khoảng cách $OG$ ($G$ trọng tâm $\\triangle ABC$) là:",
          "options": [
            "A. $\\sqrt{2}$",
            "B. $\\sqrt{3}$",
            "C. $1$",
            "D. $2$"
          ],
          "answer": 0,
          "solution": "$OG = \\sqrt{2}$."
        },
        {
          "num": 86,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "$M$ là trung điểm $AC$, $BMCN$ là hình bình hành. Tổng hoành độ và tung độ của $N$:",
          "options": [
            "A. $7$",
            "B. $8$",
            "C. $9$",
            "D. $10$"
          ],
          "answer": 0,
          "solution": "Tổng bằng $7$."
        },
        {
          "num": 87,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "$D$ trên cạnh $BC$ sao cho đường tròn đường kính $DB$ tiếp xúc trục tung. Hiệu hoành độ và tung độ của $D$:",
          "options": [
            "A. $2$",
            "B. $2{,}5$",
            "C. $3$",
            "D. $3{,}5$"
          ],
          "answer": 1,
          "solution": "Hiệu bằng $2{,}5$."
        },
        {
          "num": 88,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Hình chóp $S.ABCD$ đáy vuông cạnh $a$, $H$ trung điểm $AB$, $SH\\perp(ABCD), SH=a$. Thể tích $S.BHD$:",
          "options": [
            "A. $\\dfrac{a^3}{6}$",
            "B. $\\dfrac{a^3}{12}$",
            "C. $\\dfrac{a^3\\sqrt{2}}{12}$",
            "D. $\\dfrac{a^3\\sqrt{3}}{12}$"
          ],
          "answer": 1,
          "solution": "$V = \\dfrac{a^3}{12}$."
        },
        {
          "num": 89,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Chu vi tam giác $SBD$ trong hình chóp trên là:",
          "options": [
            "A. $\\dfrac{2\\sqrt{2}+3+\\sqrt{5}}{2}a$",
            "B. $\\dfrac{2\\sqrt{2}+2\\sqrt{5}}{2}a$",
            "C. $\\dfrac{2\\sqrt{2}+\\sqrt{3}+\\sqrt{5}}{2}a$",
            "D. $\\dfrac{2\\sqrt{2}+\\sqrt{3}+5}{2}a$"
          ],
          "answer": 0,
          "solution": "Cộng độ dài 3 cạnh."
        },
        {
          "num": 90,
          "type": "mcq",
          "part": "Phần 2 • Toán học",
          "content": "Khoảng cách từ $H$ đến mặt phẳng $(SBD)$ xấp xỉ:",
          "options": [
            "A. $0{,}5a$",
            "B. $0{,}66a$",
            "C. $0{,}33a$",
            "D. $0{,}25a$"
          ],
          "answer": 2,
          "solution": "$d \\approx 0{,}33a$."
        }
      ]
    }
  ]
};
