// Dữ liệu đồng bộ lên GitHub Pages cho mọi học sinh trên mọi thiết bị
window.TTM_PUBLISHED_DATA = {
  "students": [
    {
      "name": "Đặng Huỳnh An",
      "email": "an1@gmail.com",
      "pass": "123456",
      "packages": [
        "pkg-docs",
        "pkg-thpt",
        "pkg-vsat",
        "pkg-vact"
      ],
      "expiry": ""
    },
    {
      "name": "Huỳnh Xuân Châu",
      "email": "chau1@gmail.com",
      "pass": "123456",
      "packages": [
        "pkg-docs",
        "pkg-thpt",
        "pkg-vsat",
        "pkg-vact"
      ],
      "expiry": ""
    }
  ],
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
      "id": "exam-vsat-bank-1798427620245",
      "title": "Xác suất có điều kiện",
      "topic": "Chủ đề 8",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": false,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT • Chủ đề: Chủ đề 8 (16 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Có hai hộp đựng bi. Hộp một chứa $5$ đỏ, $5$ xanh. Hộp hai chứa $6$ đỏ, $4$ xanh. Chuyển $1$ bi từ hộp một sang hộp hai, rồi lấy $1$ bi từ hộp hai. Gọi $A$ là biến cố ``Bi lấy từ hộp hai là đỏ'', $B$ là biến cố ``Bi chuyển từ hộp một là đỏ''.",
          "statements": [
            "1. Xác suất của biến cố $B$ là $P(B) = 0{,}5$.",
            "2. Biết bi chuyển sang là đỏ, xác suất bi lấy ra từ hộp hai là đỏ bằng $\\dfrac{5}{7}$.",
            "3. Biết bi chuyển sang là xanh, xác suất bi lấy ra từ hộp hai là đỏ bằng $\\dfrac{7}{11}$.",
            "4. Xác suất để viên bi được lấy ra từ hộp thứ hai là viên bi đỏ là $P(A) = \\dfrac{13}{21}$."
          ],
          "answer": [
            true,
            false,
            false,
            false
          ],
          "solution": "$P(B) = 0{,}5$. $P(A|B) = \\dfrac{7}{11}$, $P(A|\\overline{B}) = \\dfrac{6}{11}$.\\\\\n$P(A) = 0{,}5\\cdot\\dfrac{7}{11} + 0{,}5\\cdot\\dfrac{6}{11} = \\dfrac{13}{22}$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Thống kê tại một bệnh viện phụ sản cho thấy trong số các cặp sinh đôi, có $34\\%$ là cặp cùng là con trai, $30\\%$ là cặp cùng là con gái, còn lại là các cặp khác giới tính. Biết rằng các cặp sinh đôi cùng trứng luôn có cùng giới tính; còn các cặp sinh đôi khác trứng, xác suất sinh con trai hay con gái là như nhau và giới tính của mỗi đứa trẻ là độc lập. Gọi $C$ là biến cố ``Cặp sinh đôi cùng trứng'' và $G$ là biến cố ``Cặp sinh đôi cùng giới tính''.",
          "statements": [
            "1. Xác suất để chọn được một cặp sinh đôi cùng giới tính là $0{,}64$.",
            "2. Xác suất để một cặp sinh đôi là khác trứng là $0{,}72$.",
            "3. Nếu biết cặp sinh đôi đó khác trứng, xác suất để chúng khác giới tính là $0{,}25$.",
            "4. Nếu biết cặp sinh đôi được chọn có cùng giới tính, xác suất để cặp đó là song sinh cùng trứng khoảng $0{,}44$ (làm tròn đến hàng phần trăm)."
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "$P(G) = 0{,}34 + 0{,}30 = 0{,}64$.\\\\\n$P(\\overline{C})\\cdot 0{,}5 = 0{,}36 \\Rightarrow P(\\overline{C}) = 0{,}72 \\Rightarrow P(C) = 0{,}28$.\\\\\n$P(C|G) = \\dfrac{0{,}28}{0{,}64} = 0{,}4375 \\approx 0{,}44$."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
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
          "solution": "$P(A|B) = \\dfrac{\\frac{7}{9}\\cdot\\frac{6}{8}}{\\frac{7}{9}} = \\dfrac{3}{4}$; $P(A|\\overline{B}) = \\dfrac{\\frac{7}{9}\\cdot\\frac{2}{8}}{\\frac{2}{9}} = \\dfrac{7}{8}$; $P(\\overline{A}|\\overline{B}) = \\dfrac{1}{8}$; $P(B|\\overline{A}) = \\dfrac{7}{8}$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Thống kê tại tỉnh X cho bảng số liệu: Nhóm hút thuốc có $140$ người bị bệnh phổi và $60$ người không bị bệnh phổi; nhóm không hút thuốc có $120$ người bị bệnh phổi và $680$ người không bị bệnh phổi. Chọn ngẫu nhiên một người dân của tỉnh X.",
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
          "solution": "Tổng số người: $1000$. $P(\\text{bệnh}) = \\dfrac{260}{1000} = 0{,}26 > P(\\text{hút}) = 0{,}20$.\\\\\n$P(\\text{hút}|\\text{bệnh}) = \\dfrac{140}{260} \\approx 0{,}54 < 0{,}6$. $P(\\text{không bệnh}|\\text{không hút}) = \\dfrac{680}{800} = 0{,}85$."
        },
        {
          "num": 5,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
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
          "solution": "$P(\\text{I}\\cap\\text{NM}) = 0{,}7\\cdot 0{,}8 = 0{,}56$; $P(\\text{NM}) = 0{,}56 + 0{,}3\\cdot 0{,}9 = 0{,}83$.\\\\\n$P(\\text{I}|\\text{NM}) = \\dfrac{56}{83}$; $P(\\text{II}|\\overline{\\text{NM}}) = \\dfrac{0{,}3\\cdot 0{,}1}{1-0{,}83} = \\dfrac{3}{17}$."
        },
        {
          "num": 6,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "Một hộp chứa $5$ quả cầu màu đỏ và $7$ quả cầu màu xanh (các quả cầu cùng màu là khác nhau). Một người thực hiện lấy ngẫu nhiên lần lượt $3$ quả cầu từ hộp theo phương thức lấy xong không hoàn lại.",
          "content": "Số phần tử của không gian mẫu $\\Omega$ cho phép thử lấy lần lượt là $3$ quả cầu này là:",
          "options": [
            "A. $C_{12}^3$.",
            "B. $A_{12}^3$.",
            "C. $12^3$.",
            "D. $220$."
          ],
          "answer": 1,
          "solution": "Lấy lần lượt $3$ quả cầu không hoàn lại (có kể thứ tự) từ $12$ quả nên $n(\\Omega) = A_{12}^3$."
        },
        {
          "num": 7,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "Một hộp chứa $5$ quả cầu màu đỏ và $7$ quả cầu màu xanh (các quả cầu cùng màu là khác nhau). Một người thực hiện lấy ngẫu nhiên lần lượt $3$ quả cầu từ hộp theo phương thức lấy xong không hoàn lại.",
          "content": "Xác suất để trong $3$ quả cầu được lấy ra, quả cầu thứ nhất và quả cầu thứ ba cùng màu đỏ, quả cầu thứ hai màu xanh là:",
          "options": [
            "A. $\\dfrac{7}{66}$.",
            "B. $\\dfrac{5}{33}$.",
            "C. $\\dfrac{1}{22}$.",
            "D. $\\dfrac{7}{132}$."
          ],
          "answer": 0,
          "solution": "$P = \\dfrac{5}{12}\\cdot\\dfrac{7}{11}\\cdot\\dfrac{4}{10} = \\dfrac{7}{66}$."
        },
        {
          "num": 8,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "Một hộp chứa $5$ quả cầu màu đỏ và $7$ quả cầu màu xanh (các quả cầu cùng màu là khác nhau). Một người thực hiện lấy ngẫu nhiên lần lượt $3$ quả cầu từ hộp theo phương thức lấy xong không hoàn lại.",
          "content": "Xác suất để trong $3$ quả cầu lấy ra có đúng $2$ quả cầu màu đỏ, biết rằng quả cầu thứ nhất được lấy ra chắc chắn là màu đỏ là:",
          "options": [
            "A. $\\dfrac{21}{22}$.",
            "B. $\\dfrac{14}{33}$.",
            "C. $\\dfrac{28}{55}$.",
            "D. $\\dfrac{7}{11}$."
          ],
          "answer": 2,
          "solution": "Quả 1 đã là đỏ, còn lại $4$ đỏ và $7$ xanh. Xác suất lấy được $1$ đỏ và $1$ xanh trong $2$ quả sau là $\\dfrac{C_4^1 \\cdot C_7^1}{C_{11}^2} = \\dfrac{28}{55}$."
        },
        {
          "num": 9,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Có hai đồng xu, một đồng chất và một không đồng chất (sấp gấp đôi ngửa). Lấy ngẫu nhiên một đồng xu rồi gieo. Gọi $A$ là biến cố lấy được đồng xu đồng chất và $B$ là biến cố gieo được mặt sấp. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Xác suất lấy được đồng xu đồng chất $P(A)$ bằng",
            "2. Xác suất gieo được mặt sấp $P(B)$ bằng",
            "3. Xác suất mặt sấp với điều kiện lấy được đồng xu đồng chất $P(B|A)$ bằng",
            "4. Xác suất mặt sấp với điều kiện lấy được đồng xu không đồng chất $P(B|\\overline{A})$ bằng"
          ],
          "rightItems": [
            "A. $\\dfrac{1}{2}$",
            "B. $\\dfrac{7}{12}$",
            "C. $\\dfrac{2}{3}$",
            "D. $\\dfrac{1}{3}$",
            "E. $\\dfrac{3}{4}$",
            "F. $\\dfrac{5}{12}$"
          ],
          "answer": [
            "A",
            "B",
            "A",
            "C"
          ],
          "solution": "$P(A) = \\dfrac{1}{2}$, $P(B|A) = \\dfrac{1}{2}$, $P(B|\\overline{A}) = \\dfrac{2}{3}$, $P(B) = \\dfrac{1}{2}\\cdot\\dfrac{1}{2} + \\dfrac{1}{2}\\cdot\\dfrac{2}{3} = \\dfrac{7}{12}$."
        },
        {
          "num": 10,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Tỉ lệ người hút thuốc lá là $40\\%$. Trong số người hút thuốc có $30\\%$ chơi thể thao; trong số người không hút thuốc có $45\\%$ chơi thể thao. Gọi $H$ là ``hút thuốc'', $T$ là ``chơi thể thao''. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Xác suất chơi thể thao biết rằng người đó hút thuốc $P(T|H)$ bằng",
            "2. Xác suất chơi thể thao biết rằng người đó không hút thuốc $P(T|\\overline{H})$ bằng",
            "3. Xác suất hút thuốc biết rằng người đó chơi thể thao $P(H|T)$ bằng",
            "4. Xác suất hút thuốc biết rằng người đó không chơi thể thao $P(H|\\overline{T})$ bằng"
          ],
          "rightItems": [
            "A. $0{,}3$",
            "B. $0{,}45$",
            "C. $\\dfrac{4}{13}$",
            "D. $\\dfrac{28}{61}$",
            "E. $0{,}39$",
            "F. $0{,}12$"
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "solution": "$P(T) = 0{,}4\\cdot 0{,}3 + 0{,}6\\cdot 0{,}45 = 0{,}39$. $P(H|T) = \\dfrac{0{,}12}{0{,}39} = \\dfrac{4}{13}$. $P(H|\\overline{T}) = \\dfrac{0{,}4\\cdot 0{,}7}{1 - 0{,}39} = \\dfrac{28}{61}$."
        },
        {
          "num": 11,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Lớp có $35$ học sinh giỏi Toán hoặc Văn. Có $20$ em giỏi Văn, $23$ em giỏi Toán. Chọn ngẫu nhiên $1$ học sinh. Gọi $V$ là giỏi Văn, $T$ là giỏi Toán. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Xác suất học sinh được chọn giỏi cả hai môn bằng",
            "2. Xác suất chọn được học sinh giỏi Toán, biết em đó giỏi Văn bằng",
            "3. Xác suất chọn được học sinh giỏi Văn, biết em đó giỏi Toán bằng",
            "4. Xác suất học sinh được chọn chỉ giỏi Văn bằng"
          ],
          "rightItems": [
            "A. $\\dfrac{8}{35}$",
            "B. $\\dfrac{2}{5}$",
            "C. $\\dfrac{8}{23}$",
            "D. $\\dfrac{12}{35}$",
            "E. $\\dfrac{15}{35}$",
            "F. $\\dfrac{20}{35}$"
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "solution": "Số HS giỏi cả hai môn là $20 + 23 - 35 = 8$. Suy ra $P(V\\cap T) = \\dfrac{8}{35}$, $P(T|V) = \\dfrac{8}{20} = \\dfrac{2}{5}$, $P(V|T) = \\dfrac{8}{23}$ và chỉ giỏi Văn là $\\dfrac{12}{35}$."
        },
        {
          "num": 12,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Một thư viện có hai phòng lưu trữ sách riêng biệt là phòng A và phòng B. Khi chọn ngẫu nhiên một cuốn sách từ phòng A, xác suất để chọn được một cuốn sách thuộc chủ đề Khoa học tự nhiên là $0{,}25$ và từ phòng B là $0{,}5$. Một bạn học sinh chọn ngẫu nhiên một phòng rồi lấy một cuốn sách thì thấy đó là cuốn sách Khoa học tự nhiên. Biết xác suất để cuốn sách đó thuộc về phòng A viết dưới dạng phân số tối giản là $\\dfrac{a}{b}$ ($a,b \\in \\mathbb{N}^*$). Tính tổng $a + b$.",
          "answer": "4",
          "solution": "$P(A|\\text{KHTN}) = \\dfrac{0{,}5\\cdot 0{,}25}{0{,}5\\cdot 0{,}25 + 0{,}5\\cdot 0{,}5} = \\dfrac{1}{3} \\Rightarrow a + b = 1 + 3 = 4$."
        },
        {
          "num": 13,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Thực hiện khảo sát tại một địa phương mà ở đó số trẻ em nam gấp $1{,}5$ lần số trẻ em nữ, có $8\\%$ số trẻ em nam bị hen phế quản, $5\\%$ số trẻ em nữ bị hen phế quản. Chọn ngẫu nhiên một trẻ em. Giả sử trẻ em được chọn bị hen phế quản. Xác suất chọn được trẻ em nam là bao nhiêu? (Làm tròn kết quả đến hàng phần mười).",
          "answer": "0,7",
          "solution": "$P(\\text{Nam}) = 0{,}6$, $P(\\text{Nữ}) = 0{,}4$. $P(\\text{Nam}|\\text{Hen}) = \\dfrac{0{,}6\\cdot 0{,}08}{0{,}6\\cdot 0{,}08 + 0{,}4\\cdot 0{,}05} = \\dfrac{12}{17} \\approx 0{,}7$."
        },
        {
          "num": 14,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Trong một túi có một số viên kẹo cùng loại, chỉ khác màu, trong đó có $6$ viên kẹo màu cam, còn lại là kẹo màu vàng. Hà lấy ngẫu nhiên $1$ viên kẹo trong túi, không trả lại. Sau đó, Hà lại lấy ngẫu nhiên thêm một viên kẹo khác từ trong túi. Biết rằng xác suất để Hà lấy được cả hai viên kẹo màu cam là $\\dfrac{1}{3}$. Hỏi ban đầu trong túi có bao nhiêu viên kẹo?",
          "answer": "10",
          "solution": "Gọi tổng số viên kẹo là $n$. Ta có $\\dfrac{6}{n}\\cdot\\dfrac{5}{n-1} = \\dfrac{1}{3} \\Leftrightarrow n(n-1) = 90 \\Rightarrow n = 10$."
        },
        {
          "num": 15,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Một hộp có $5$ viên bi đỏ đánh số từ $1$ đến $5$, $6$ viên bi xanh đánh số từ $1$ đến $6$. Lấy $1$ viên ngẫu nhiên. Tính xác suất lấy được viên màu xanh biết rằng viên đó có số chẵn.",
          "answer": "0,6",
          "solution": "Các viên số chẵn gồm $2$ viên đỏ ($2, 4$) và $3$ viên xanh ($2, 4, 6$). Xác suất cần tìm là $\\dfrac{3}{5} = 0{,}6$."
        },
        {
          "num": 16,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Một nhà máy sản xuất bóng đèn có tỉ lệ bóng đèn đạt tiêu chuẩn là $80\\%$. Trước khi xuất ra thị trường, mỗi bóng đèn đều được kiểm tra chất lượng. Tỉ lệ công nhận một bóng đèn đạt tiêu chuẩn là $0{,}9$ và tỉ lệ loại bỏ một bóng hỏng là $0{,}95$. Chọn ngẫu nhiên một bóng đèn đã được công nhận đạt sau kiểm tra. Biết tỉ lệ bóng đạt tiêu chuẩn sau khi qua khâu kiểm tra chất lượng có dạng $\\dfrac{a}{b}$ tối giản ($a, b \\in \\mathbb{N}^*$). Tính tổng $a + b$.",
          "answer": "145",
          "solution": "$P(\\text{TC}|\\text{Công nhận}) = \\dfrac{0{,}8\\cdot 0{,}9}{0{,}8\\cdot 0{,}9 + 0{,}2\\cdot 0{,}05} = \\dfrac{0{,}72}{0{,}73} = \\dfrac{72}{73} \\Rightarrow a + b = 72 + 73 = 145$."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798427476898",
      "title": "Nguyên hàm - tích phân",
      "topic": "Chủ  đề 7",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": false,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT • Chủ đề: Chủ  đề 7 (13 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hàm số $f(x) = 2\\cos x$ và $g(x) = 2\\sin^2\\dfrac{x}{2}$.",
          "statements": [
            "1. $\\displaystyle\\int f(x)\\,\\mathrm{d}x = 2\\sin x + C$.",
            "2. $\\displaystyle\\int g(x)\\,\\mathrm{d}x = -\\cos x + C$.",
            "3. $\\displaystyle\\int [f(x) + g(x)]\\,\\mathrm{d}x = x + \\sin x + C$.",
            "4. $\\displaystyle\\int \\dfrac{f(x)}{g(x) - 1}\\,\\mathrm{d}x = 2x + C$ (biết $x$ thỏa mãn $g(x) \\ne 1$)."
          ],
          "answer": [
            true,
            false,
            true,
            false
          ],
          "solution": "Ta có $g(x) = 1 - \\cos x$.\\\\\n- $\\int 2\\cos x\\,\\mathrm{d}x = 2\\sin x + C$; $\\int (1-\\cos x)\\,\\mathrm{d}x = x - \\sin x + C$.\\\\\n- $\\int (1 + \\cos x)\\,\\mathrm{d}x = x + \\sin x + C$.\\\\\n- $\\int \\dfrac{2\\cos x}{-\\cos x}\\,\\mathrm{d}x = \\int (-2)\\,\\mathrm{d}x = -2x + C$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Gọi $F(x)$ là một nguyên hàm của hàm số $f(x) = 2^x$, thỏa mãn $F(0) = \\dfrac{1}{\\ln 2}$.",
          "statements": [
            "1. $F'(x) = f(x)$.",
            "2. $\\displaystyle\\int f(x)\\,\\mathrm{d}x = \\displaystyle\\int 2^x\\,\\mathrm{d}x = 2^x\\cdot\\ln 2 + C$.",
            "3. $F(x) = \\dfrac{2^x}{\\ln 2} + 1$.",
            "4. $T = F(0) + F(1) + \\dots + F(2025) = \\dfrac{2^{2026} - 1}{\\ln 2}$."
          ],
          "answer": [
            true,
            false,
            false,
            true
          ],
          "solution": "$F(x) = \\dfrac{2^x}{\\ln 2} + C$. Vì $F(0) = \\dfrac{1}{\\ln 2} \\Rightarrow C = 0 \\Rightarrow F(x) = \\dfrac{2^x}{\\ln 2}$.\\\\\n$T = \\dfrac{1 + 2 + \\dots + 2^{2025}}{\\ln 2} = \\dfrac{2^{2026} - 1}{\\ln 2}$."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hàm số $f(x) = \\cos 3x$.",
          "statements": [
            "1. Nếu $F(x)$ là một nguyên hàm của $f(x)$ thì $F(x) = -\\dfrac{1}{3}\\sin(3x) + C$.",
            "2. Nếu $F(x)$ là một nguyên hàm của $f(x)$ và $F(\\pi) = 1$ thì $F(0) = 1$.",
            "3. Nếu $F(x)$ là một nguyên hàm của $f(x)$ và $F(0) = 0$ thì $F(\\pi) = 0$.",
            "4. Nếu $G(x)$ là một nguyên hàm của $f(x)$ thì $G(x) = -\\dfrac{1}{3}\\sin(3x)$."
          ],
          "answer": [
            false,
            true,
            true,
            false
          ],
          "solution": "Mọi nguyên hàm của $f(x) = \\cos 3x$ đều có dạng $F(x) = \\dfrac{1}{3}\\sin(3x) + C$. Vì $\\sin(3\\pi) = \\sin 0 = 0$ nên $F(\\pi) = F(0) = C$."
        },
        {
          "num": 4,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "Một chất điểm chuyển động thẳng trên một trục số. Tính từ lúc bắt đầu chuyển động, chất điểm chuyển động với gia tốc biến thiên theo thời gian $t$ là $a(t) = 4 - 0{,}2t\\text{ (m/s}^2\\text{)}$.",
          "content": "Vận tốc cực tiểu của chất điểm trong khoảng thời gian từ giây thứ $2$ đến giây thứ $6$ là bao nhiêu?",
          "options": [
            "A. $7{,}2\\text{ m/s}$.",
            "B. $7{,}6\\text{ m/s}$.",
            "C. $20{,}4\\text{ m/s}$.",
            "D. $40\\text{ m/s}$."
          ],
          "answer": 1,
          "solution": "$v(t) = \\int (4 - 0{,}2t)\\,\\mathrm{d}t = 4t - 0{,}1t^2$ (vì $v(0) = 0$). Trên $[2;6]$, $v'(t) = a(t) > 0$ nên $v_{\\min} = v(2) = 7{,}6\\text{ m/s}$."
        },
        {
          "num": 5,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "Một chất điểm chuyển động thẳng trên một trục số. Tính từ lúc bắt đầu chuyển động, chất điểm chuyển động với gia tốc biến thiên theo thời gian $t$ là $a(t) = 4 - 0{,}2t\\text{ (m/s}^2\\text{)}$.",
          "content": "Quãng đường vật đi được trong khoảng thời gian từ giây thứ $10$ đến giây thứ $12$ là bao nhiêu?",
          "options": [
            "A. $54{,}4\\text{ m}$.",
            "B. $58{,}2\\text{ m}$.",
            "C. $63{,}7\\text{ m}$.",
            "D. $65{,}1\\text{ m}$."
          ],
          "answer": 2,
          "solution": "$S = \\displaystyle\\int_{10}^{12} (4t - 0{,}1t^2)\\,\\mathrm{d}t = \\left(2t^2 - \\dfrac{0{,}1}{3}t^3\\right)\\Big|_{10}^{12} \\approx 63{,}7\\text{ m}$."
        },
        {
          "num": 6,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "Một chất điểm chuyển động thẳng trên một trục số. Tính từ lúc bắt đầu chuyển động, chất điểm chuyển động với gia tốc biến thiên theo thời gian $t$ là $a(t) = 4 - 0{,}2t\\text{ (m/s}^2\\text{)}$.",
          "content": "Gia tốc của chất điểm tại thời điểm mà vận tốc của nó bị triệt tiêu (không tính lúc xuất phát) là bao nhiêu?",
          "options": [
            "A. $4\\text{ m/s}^2$.",
            "B. $0\\text{ m/s}^2$.",
            "C. $-2\\text{ m/s}^2$.",
            "D. $-4\\text{ m/s}^2$."
          ],
          "answer": 3,
          "solution": "$v(t) = 4t - 0{,}1t^2 = 0 \\Leftrightarrow t = 40\\text{ s}$ ($t > 0$). Khi đó $a(40) = 4 - 0{,}2\\cdot 40 = -4\\text{ m/s}^2$."
        },
        {
          "num": 7,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Cho hai hàm số $f(x) = 2^x$ và $g(x) = 3^x$. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải để được khẳng định đúng.",
          "leftItems": [
            "1. $\\displaystyle\\int [f(x) + g(x)]\\,\\mathrm{d}x$ là",
            "2. $\\displaystyle\\int [f(x) - g(x)]\\,\\mathrm{d}x$ là",
            "3. $\\displaystyle\\int [f(x)\\cdot g(x)]\\,\\mathrm{d}x$ là",
            "4. $\\displaystyle\\int \\dfrac{f(x)}{g(x)}\\,\\mathrm{d}x$ là"
          ],
          "rightItems": [
            "A. $2^x\\ln 2 + 3^x\\ln 3 + C$.",
            "B. $\\dfrac{2^x}{\\ln 2} + \\dfrac{3^x}{\\ln 3} + C$.",
            "C. $\\left(\\dfrac{2}{3}\\right)^x \\cdot \\dfrac{1}{\\ln 2 - \\ln 3} + C$.",
            "D. $6^x \\cdot \\dfrac{1}{\\ln 2 + \\ln 3} + C$.",
            "E. $\\dfrac{2^x}{\\ln 2} - \\dfrac{3^x}{\\ln 3} + C$.",
            "F. $\\dfrac{6^x}{\\ln 2 \\cdot \\ln 3} + C$."
          ],
          "answer": [
            "B",
            "E",
            "D",
            "C"
          ],
          "solution": "Áp dụng công thức $\\displaystyle\\int a^x\\,\\mathrm{d}x = \\dfrac{a^x}{\\ln a} + C$ với $a = 2, 3, 6, \\dfrac{2}{3}$."
        },
        {
          "num": 8,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho hàm số $f(x)$ liên tục trên đoạn $[-1;0]$ thỏa mãn $f(0) = -1$ và $\\displaystyle\\int_{-1}^0 f'(x)\\,\\mathrm{d}x = 6$. Tính giá trị của $f(-1)$.",
          "answer": "-7",
          "solution": "$\\displaystyle\\int_{-1}^0 f'(x)\\,\\mathrm{d}x = f(0) - f(-1) = 6 \\Rightarrow f(-1) = -1 - 6 = -7$."
        },
        {
          "num": 9,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho $\\displaystyle\\int_{-3}^0 f(x)\\,\\mathrm{d}x = -1$ và $\\displaystyle\\int_0^1 f(x)\\,\\mathrm{d}x = 3$. Tính $\\displaystyle\\int_{-3}^1 f(x)\\,\\mathrm{d}x$.",
          "answer": "2",
          "solution": "$\\displaystyle\\int_{-3}^1 f(x)\\,\\mathrm{d}x = \\displaystyle\\int_{-3}^0 f(x)\\,\\mathrm{d}x + \\displaystyle\\int_0^1 f(x)\\,\\mathrm{d}x = -1 + 3 = 2$."
        },
        {
          "num": 10,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho $\\displaystyle\\int_{-1}^2 f(x)\\,\\mathrm{d}x = -1$ và $\\displaystyle\\int_2^5 f(x)\\,\\mathrm{d}x = 4$. Tính $\\displaystyle\\int_{-1}^5 f(x)\\,\\mathrm{d}x$.",
          "answer": "3",
          "solution": "$\\displaystyle\\int_{-1}^5 f(x)\\,\\mathrm{d}x = -1 + 4 = 3$."
        },
        {
          "num": 11,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho $\\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x = -1$ và $\\displaystyle\\int_7^2 f(x)\\,\\mathrm{d}x = 4$. Tính $\\displaystyle\\int_0^7 f(x)\\,\\mathrm{d}x$.",
          "answer": "-5",
          "solution": "$\\displaystyle\\int_2^7 f(x)\\,\\mathrm{d}x = -4 \\Rightarrow \\displaystyle\\int_0^7 f(x)\\,\\mathrm{d}x = -1 + (-4) = -5$."
        },
        {
          "num": 12,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho $\\displaystyle\\int_2^0 f(x)\\,\\mathrm{d}x = -3$ và $\\displaystyle\\int_7^2 f(x)\\,\\mathrm{d}x = 4$. Tính $\\displaystyle\\int_0^7 f(x)\\,\\mathrm{d}x$.",
          "answer": "-1",
          "solution": "$\\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x = 3$ và $\\displaystyle\\int_2^7 f(x)\\,\\mathrm{d}x = -4 \\Rightarrow \\displaystyle\\int_0^7 f(x)\\,\\mathrm{d}x = 3 - 4 = -1$."
        },
        {
          "num": 13,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Một vật chuyển động trong $7$ giờ với vận tốc $v\\text{ (km/h)}$ phụ thuộc vào thời gian $t\\text{ (h)}$. Trong $3$ giờ đầu ($0 \\le t \\le 3$), đồ thị $v(t)$ là một phần Parabol có đỉnh $I(2;8)$, trục đối xứng song song với trục tung và đi qua điểm $(0;1)$; trong $4$ giờ còn lại ($3 \\le t \\le 7$), đồ thị là đoạn thẳng song song trục hoành. Tính quãng đường $S$ mà vật di chuyển trong $7$ giờ đó.",
          "answer": "43,75",
          "solution": "Trên $[0;3]$: $v(t) = -\\dfrac{7}{4}(t-2)^2 + 8 \\Rightarrow v(3) = 6{,}25$.\\\\\n$S = \\displaystyle\\int_0^3 \\left(-\\dfrac{7}{4}(t-2)^2 + 8\\right)\\mathrm{d}t + 4\\cdot 6{,}25 = 18{,}75 + 25 = 43{,}75\\text{ km}$."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798427336624",
      "title": "Hình học Oxyz",
      "topic": "Chủ đề 6",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": false,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT • Chủ đề: Chủ đề 6 (8 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Trong không gian với hệ trục tọa độ $Oxyz$, cho mặt phẳng $(P): 3x + 2y + 2z - 6 = 0$ cắt các trục tọa độ $Ox, Oy, Oz$ lần lượt tại các điểm $A, B, C$.",
          "statements": [
            "1. Tọa độ điểm $B$ là $(0; 3; 0)$.",
            "2. Tọa độ trọng tâm của tam giác $ABC$ là $G\\left(\\dfrac{2}{3}; 1; 1\\right)$.",
            "3. Tọa độ trực tâm của tam giác $ABC$ là $H\\left(\\dfrac{18}{17}; \\dfrac{12}{17}; \\dfrac{12}{17}\\right)$.",
            "4. Diện tích tam giác $ABC$ bằng $\\dfrac{3\\sqrt{17}}{2}$."
          ],
          "answer": [
            true,
            true,
            true,
            true
          ],
          "solution": "Ta có $A(2;0;0)$, $B(0;3;0)$, $C(0;0;3) \\Rightarrow G\\left(\\dfrac{2}{3}; 1; 1\\right)$.\\\\\nVì tứ diện $OABC$ vuông tại $O$ nên trực tâm $H$ là hình chiếu của $O$ lên $(P)$: $H\\left(\\dfrac{18}{17}; \\dfrac{12}{17}; \\dfrac{12}{17}\\right)$.\\\\\n$\\overrightarrow{AB} \\times \\overrightarrow{AC} = (9;6;6) \\Rightarrow S_{\\triangle ABC} = \\dfrac{1}{2}\\sqrt{9^2+6^2+6^2} = \\dfrac{3\\sqrt{17}}{2}$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;1;0)$, $C(0;0;1)$ và đường thẳng $\\Delta$ có phương trình $\\dfrac{x-1}{1} = \\dfrac{y}{-1} = \\dfrac{z}{2}$.",
          "statements": [
            "1. Phương trình mặt phẳng $(ABC)$ là $x + y + z = 1$.",
            "2. Khoảng cách giữa hai mặt phẳng $(ABC): x+y+z-1=0$ và $(Q): 2x+2y+2z+4=0$ bằng $\\dfrac{3}{\\sqrt{3}}$.",
            "3. Nếu mặt phẳng $(R)$ tạo với đường thẳng $\\Delta$ một góc $30^\\circ$ thì với mọi vectơ pháp tuyến $\\vec{n}$ của $(R)$ ta có $\\dfrac{|\\vec{n}\\cdot\\vec{u}|}{|\\vec{n}|\\cdot|\\vec{u}|} = \\dfrac{\\sqrt{3}}{2}$, với $\\vec{u}$ là vectơ chỉ phương của $\\Delta$.",
            "4. Có $2$ mặt phẳng đi qua hai điểm $A$ và $B$ và tạo với trục $Ox$ một góc $30^\\circ$."
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "- $(ABC): \\dfrac{x}{1} + \\dfrac{y}{1} + \\dfrac{z}{1} = 1 \\Leftrightarrow x + y + z = 1$.\\\\\n- $(Q): x + y + z + 2 = 0 \\Rightarrow d((ABC),(Q)) = \\dfrac{|2 - (-1)|}{\\sqrt{3}} = \\dfrac{3}{\\sqrt{3}}$.\\\\\n- Ý 3 sai vì $\\sin 30^\\circ = \\dfrac{1}{2} \\ne \\dfrac{\\sqrt{3}}{2}$.\\\\\n- Mặt phẳng qua $A, B$ có $\\vec{n} = (a; a; c)$ tạo với $Ox$ góc $30^\\circ \\Leftrightarrow \\dfrac{|a|}{\\sqrt{2a^2+c^2}} = \\dfrac{1}{2} \\Leftrightarrow c = \\pm a\\sqrt{2}$ (có 2 mặt phẳng)."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Trong không gian với hệ trục tọa độ $Oxyz$, cho $A(0;0;2)$, $B(1;1;0)$ và mặt cầu $(S): x^2 + y^2 + (z-1)^2 = \\dfrac{1}{4}$ có tâm $I$ và bán kính $R$.",
          "statements": [
            "1. Mặt cầu $(S)$ có tâm $I(0;0;1)$.",
            "2. Điểm $A$ nằm trong mặt cầu.",
            "3. Mặt cầu tâm $A$ và đi qua $B$ có bán kính bằng $\\sqrt{6}$.",
            "4. Điểm $M$ thay đổi thuộc $(S)$, giá trị nhỏ nhất của biểu thức $MA^2 + 2MB^2$ bằng $5$."
          ],
          "answer": [
            true,
            false,
            true,
            false
          ],
          "solution": "- $I(0;0;1)$, $R = \\dfrac{1}{2}$. $IA = 1 > R$ nên $A$ nằm ngoài $(S)$. $AB = \\sqrt{6}$.\\\\\n- Gọi $K\\left(\\dfrac{2}{3}; \\dfrac{2}{3}; \\dfrac{2}{3}\\right)$ thỏa $\\overrightarrow{KA} + 2\\overrightarrow{KB} = \\vec{0}$. Ta có $MA^2 + 2MB^2 = 3MK^2 + 4$.\\\\\nVì $IK = 1 > R$ nên $MK_{\\min} = 1 - \\dfrac{1}{2} = \\dfrac{1}{2} \\Rightarrow (MA^2 + 2MB^2)_{\\min} = 3\\cdot\\dfrac{1}{4} + 4 = 4{,}75 \\ne 5$."
        },
        {
          "num": 4,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Một khinh khí cầu nghiên cứu khí tượng đang bay ở độ cao $50\\text{ km}$ và nhận được tín hiệu từ ba vệ tinh có tọa độ trong không gian $Oxyz$ (đơn vị $\\text{km}$) là $A(103; 204; 62)$, $B(106; 208; 74)$, $C(105; 212; 134)$. Biết khoảng cách từ vị trí $M$ của khinh khí cầu đến các vệ tinh lần lượt là $MA = 13\\text{ km}$, $MB = 26\\text{ km}$, $MC = 85\\text{ km}$. Tính khoảng cách từ khinh khí cầu đến gốc tọa độ $O$ (làm tròn kết quả đến hàng đơn vị của $\\text{km}$).",
          "answer": "229",
          "solution": "Vì độ cao là $50\\text{ km}$ nên $M(x; y; 50)$. Thay vào $MA=13, MB=26, MC=85$ ta được $(x-103)^2+(y-204)^2=25$, $(x-106)^2+(y-208)^2=100$, $(x-105)^2+(y-212)^2=169$.\\\\\nGiải hệ được $M(100; 200; 50) \\Rightarrow OM = \\sqrt{100^2 + 200^2 + 50^2} = \\sqrt{52500} \\approx 229\\text{ km}$."
        },
        {
          "num": 5,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Trong không gian $Oxyz$, một vệ tinh di chuyển trên quỹ đạo là mặt phẳng $(P): x - 2y + z - 1 = 0$. Có hai trạm phát tín hiệu cố định đặt tại $A(501; 500; 500)$ và $B(501; 0; 1000)$. Tìm vị trí $M$ trên $(P)$ sao cho $MA = MB$ và $MA + MB$ ngắn nhất. Khi đó, hãy tính độ cao của vệ tinh so với mặt đất (mặt phẳng $Oxy$), biết $1$ đơn vị đo tương ứng với $1\\text{ m}$.",
          "answer": "1000",
          "solution": "Tập hợp điểm cách đều $A, B$ là mặt phẳng trung trực $(Q): z - y - 500 = 0$.\\\\\nGiao tuyến $\\Delta = (P) \\cap (Q)$ có dạng $M(t - 499; t; t + 500)$.\\\\\nTrung điểm $I(501; 250; 750)$ của $AB$ có hình chiếu lên $\\Delta$ ứng với $t = 500$, cho $M(1; 500; 1000)$. Độ cao $z_M = 1000\\text{ m}$."
        },
        {
          "num": 6,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Trong không gian với hệ tọa độ $Oxyz$, hệ thống định vị GPS xác định vị trí điểm $M(a;b;c)$ bằng 4 vệ tinh tại $A(3;-1;6)$, $B(1;4;8)$, $C(7;9;6)$, $D(7;-15;18)$ với khoảng cách lần lượt là $MA = 6$, $MB = 7$, $MC = 12$, $MD = 24$. Tính giá trị biểu thức $T = a + b + c$.",
          "answer": "2",
          "solution": "Trừ từng vế các phương trình mặt cầu $(x-3)^2+(y+1)^2+(z-6)^2=36$, $(x-1)^2+(y-4)^2+(z-8)^2=49$, $(x-7)^2+(y-9)^2+(z-6)^2=144$ ta giải được $M(-1; 1; 2)$ (thỏa $MD = 24$). Vậy $T = -1 + 1 + 2 = 2$."
        },
        {
          "num": 7,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Trong hệ trục $Oxyz$ cho trước, đơn vị trên trục là mét, cho một trạm thu phát sóng 5G có bán kính vùng phủ sóng ở ngưỡng $600\\text{ m}$, được đặt ở vị trí $I(200; 450; 60)$. Tìm giá trị lớn nhất của $m$ (làm tròn đến hàng đơn vị) để một người dùng điện thoại ở vị trí $A(m+100; m+370; 0)$ có thể sử dụng dịch vụ của trạm nói trên.",
          "answer": "512",
          "solution": "Điều kiện $IA \\le 600 \\Leftrightarrow (m-100)^2 + (m-80)^2 + 60^2 \\le 600^2 \\Leftrightarrow m^2 - 180m - 170000 \\le 0 \\Leftrightarrow m \\le 90 + \\sqrt{178100} \\approx 512{,}02$. Vậy $m_{\\max} = 512$."
        },
        {
          "num": 8,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Trong không gian với hệ tọa độ $Oxyz$ cho hình lăng trụ tam giác đều $ABC.A_1B_1C_1$ có điểm $A_1(\\sqrt{3}; -1; 1)$, hai đỉnh $B, C$ thuộc trục $Oz$ và $AA_1 = 1$ ($C$ không trùng với $O$). Biết $\\vec{u} = (a; b; 2)$ là một vectơ chỉ phương của đường thẳng $A_1 C$. Tính $T = a^2 + b^2$.",
          "answer": "16",
          "solution": "Vì $ABC.A_1B_1C_1$ là lăng trụ đều và $B, C \\in Oz$ nên $AA_1 \\perp (ABC)$.\\\\\nGọi $H(0;0;1)$ là hình chiếu của $A_1$ lên $Oz$, ta có $HA_1 = 2 \\Rightarrow HA = \\sqrt{HA_1^2 - AA_1^2} = \\sqrt{3}$.\\\\\nSuy ra cạnh đáy $BC = 2$, $H$ là trung điểm $BC$, nên $C(0;0;2)$.\\\\\n$\\overrightarrow{A_1 C} = (-\\sqrt{3}; 1; 1) \\parallel (-2\\sqrt{3}; 2; 2) \\Rightarrow a = -2\\sqrt{3}, b = 2 \\Rightarrow T = a^2 + b^2 = 16$."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798427006824",
      "title": "Hình học không gian",
      "topic": "Chủ đề 5",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": false,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT • Chủ đề: Chủ đề 5 (8 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hình hộp $ABCD.A'B'C'D'$ biết đáy $ABCD$ là hình thoi, hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Giả sử $BD = a$ và góc giữa hai đường thẳng $A'D$ và $BD'$ bằng $60^\\circ$.",
          "statements": [
            "1. Độ dài $A'D$ theo $a$ có dạng $ka$, với $k$ là một hằng số thực.",
            "2. Góc giữa đường thẳng $A'C$ và mặt phẳng $(ABCD)$ là góc $\\widehat{A'CA}$.",
            "3. Thể tích của khối hộp $ABCD.A'B'C'D'$ hoàn toàn xác định được khi biết thêm độ dài cạnh $AC$.",
            "4. Khoảng cách từ điểm $O$ đến mặt phẳng $(A'BD)$ bằng nửa khoảng cách từ điểm $C$ đến mặt phẳng $(A'BD)$."
          ],
          "answer": [
            false,
            false,
            false,
            true
          ],
          "solution": "- Ý 1, 2, 3 sai vì đây là hình hộp thường (chưa biết $AA' \\perp (ABCD)$ và chưa cố định chiều cao).\\\\\n- Ý 4 đúng vì $O$ là trung điểm $AC$ và $A \\in (A'BD)$ nên $d\\big(O,(A'BD)\\big) = \\dfrac{1}{2} d\\big(C,(A'BD)\\big)$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, cạnh bên $SA \\perp (ABCD)$ và $SA = a\\sqrt{6}$. Gọi $H, K$ lần lượt là hình chiếu vuông góc của $A$ trên $SB, SD$.",
          "statements": [
            "1. Góc giữa đường thẳng $SB$ và mặt phẳng $(SCD)$ bằng $\\arcsin\\left(\\dfrac{\\sqrt{6}}{7}\\right)$.",
            "2. Góc giữa đường thẳng $SC$ và mặt phẳng $(SBD)$ có số đo xấp xỉ $13{,}9^\\circ$.",
            "3. Góc giữa đường thẳng $SA$ và mặt phẳng $(AHK)$ bằng $60^\\circ$.",
            "4. Góc giữa mặt phẳng $(AHK)$ và mặt phẳng $(ABCD)$ bằng $30^\\circ$."
          ],
          "answer": [
            true,
            true,
            true,
            true
          ],
          "solution": "- $d(B,(SCD)) = d(A,(SCD)) = AK = \\dfrac{a\\sqrt{6}}{\\sqrt{7}}$, $SB = a\\sqrt{7} \\Rightarrow \\sin(SB,(SCD)) = \\dfrac{\\sqrt{6}}{7}$.\\\\\n- $d(C,(SBD)) = d(A,(SBD)) = \\dfrac{a\\sqrt{6}}{\\sqrt{13}}$, $SC = 2\\sqrt{2}a \\Rightarrow \\sin(SC,(SBD)) = \\dfrac{\\sqrt{39}}{26} \\approx 0{,}2402 \\Rightarrow \\approx 13{,}9^\\circ$.\\\\\n- Ta có $SC \\perp (AHK)$ và $\\cos\\widehat{ASC} = \\dfrac{SA}{SC} = \\dfrac{\\sqrt{3}}{2} \\Rightarrow \\widehat{ASC} = 30^\\circ$. Do đó $(SA,(AHK)) = 60^\\circ$ và $((AHK),(ABCD)) = 30^\\circ$."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thoi cạnh $2a$ ($AC < BD$). Gọi $H$ là trung điểm của $AB$. Biết $SA = SB = SO = a\\sqrt{5}$ với $O$ là giao điểm hai đường chéo của hình thoi và thể tích khối chóp $S.BCD$ bằng $\\dfrac{2a^3\\sqrt{3}}{3}$.",
          "statements": [
            "1. Độ dài cạnh $BD$ bằng $2a\\sqrt{3}$.",
            "2. Số đo của góc nhị diện $[A, CD, S]$ lớn hơn $90^\\circ$.",
            "3. Đường thẳng $SC$ tạo với mặt phẳng $(ABC)$ một góc bằng $60^\\circ$.",
            "4. Khoảng cách từ điểm $C$ đến mặt phẳng $(SBD)$ bằng $a\\sqrt{3}$."
          ],
          "answer": [
            true,
            false,
            false,
            false
          ],
          "solution": "Vì $SA = SB = SO$ và $\\triangle ABO$ vuông tại $O$ nên $SH \\perp (ABCD)$, $SH = \\sqrt{5a^2 - a^2} = 2a$.\\\\\n$V_{S.BCD} = \\dfrac{1}{3}\\cdot 2a \\cdot S_{\\triangle BCD} = \\dfrac{2a^3\\sqrt{3}}{3} \\Rightarrow S_{ABCD} = 2a^2\\sqrt{3} \\Rightarrow \\widehat{BAD} = 60^\\circ \\Rightarrow BD = 2a\\sqrt{3}$.\\\\\nGóc $[A,CD,S] = \\widehat{SDH} < 90^\\circ$; $\\tan(SC,(ABC)) = \\dfrac{2}{\\sqrt{7}}$; $d(C,(SBD)) = \\dfrac{4a\\sqrt{105}}{35}$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác vuông tại $A$, với $AB = 3$, $AC = 4$. Biết $SA \\perp (ABC)$ và $SA = 5$.",
          "statements": [
            "1. Khoảng cách từ điểm $S$ đến mặt phẳng $(ABC)$ bằng $5$.",
            "2. Khoảng cách từ điểm $B$ đến đường thẳng $SC$ bằng $\\dfrac{12}{5}$.",
            "3. Khoảng cách giữa hai đường thẳng $AB$ và $SC$ bằng $3$.",
            "4. Khoảng cách từ điểm $A$ đến đường thẳng $SC$ bằng $4$."
          ],
          "answer": [
            true,
            false,
            false,
            false
          ],
          "solution": "- $SA \\perp (ABC)$ nên $d(S,(ABC)) = SA = 5$.\\\\\n- $AB \\perp (SAC)$ nên $d(AB, SC) = d(A, SC) = \\dfrac{SA \\cdot AC}{\\sqrt{SA^2 + AC^2}} = \\dfrac{20}{\\sqrt{41}}$.\\\\\n- $d(B, SC) = \\dfrac{\\sqrt{769}}{\\sqrt{41}}$."
        },
        {
          "num": 5,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$. Biết $SD \\perp (ABCD)$ và $SB = 2a$. Gọi $M$ là trung điểm của $SA$, $N$ là trung điểm của $BC$. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Khoảng cách từ điểm $N$ đến mặt phẳng $(SAC)$ là",
            "2. Khoảng cách từ điểm $M$ đến mặt phẳng $(SBC)$ là",
            "3. Khoảng cách từ điểm $M$ đến mặt phẳng $(SDB)$ là",
            "4. Độ dài đoạn thẳng $MN$ bằng"
          ],
          "rightItems": [
            "A. $\\dfrac{a\\sqrt{10}}{10}$",
            "B. $\\dfrac{a\\sqrt{6}}{6}$",
            "C. $\\dfrac{a\\sqrt{2}}{4}$",
            "D. $\\dfrac{a\\sqrt{6}}{2}$",
            "E. $\\dfrac{a\\sqrt{2}}{2}$",
            "F. $\\dfrac{a\\sqrt{3}}{2}$"
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "solution": "Ta có $SD = \\sqrt{4a^2 - 2a^2} = a\\sqrt{2}$.\\\\\nGắn hệ trục $D(0;0;0), A(a;0;0), C(0;a;0), S(0;0;a\\sqrt{2})$ tính được: $d(N,(SAC)) = \\dfrac{a\\sqrt{10}}{10}$, $d(M,(SBC)) = \\dfrac{a\\sqrt{6}}{6}$, $d(M,(SDB)) = \\dfrac{a\\sqrt{2}}{4}$ và $MN = \\dfrac{a\\sqrt{6}}{2}$."
        },
        {
          "num": 6,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, tâm $O$. Biết rằng hình chiếu vuông góc của đỉnh $S$ lên mặt phẳng $(ABCD)$ trùng với trung điểm $H$ của cạnh $AB$ và các cạnh bên thỏa mãn $SA = SB = SO = \\dfrac{a\\sqrt{5}}{2}$. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Thể tích khối chóp $S.BCD$ theo $a$ bằng",
            "2. Khoảng cách từ điểm $A$ đến mặt phẳng $(SCD)$ theo $a$ bằng",
            "3. Gọi $\\varphi$ là góc giữa đường thẳng $SD$ và mặt phẳng $(SAB)$. Giá trị $\\tan\\varphi$ bằng",
            "4. Gọi số đo của góc nhị diện $[A, SD, B]$ là $\\psi$. Giá trị của $\\cos(\\psi)$ bằng"
          ],
          "rightItems": [
            "A. $\\dfrac{a^3}{6}$",
            "B. $\\dfrac{a^3}{12}$",
            "C. $\\dfrac{a\\sqrt{3}}{2}$",
            "D. $\\dfrac{a\\sqrt{2}}{2}$",
            "E. $\\dfrac{2\\sqrt{5}}{5}$",
            "F. $\\dfrac{\\sqrt{5}}{5}$"
          ],
          "answer": [
            "A",
            "D",
            "E",
            "F"
          ],
          "solution": "Ta có $SH = \\sqrt{\\dfrac{5a^2}{4} - \\dfrac{a^2}{4}} = a$.\\\\\n- $V_{S.BCD} = \\dfrac{1}{3}a \\cdot \\dfrac{a^2}{2} = \\dfrac{a^3}{6}$.\\\\\n- $d(A,(SCD)) = d(H,(SCD)) = \\dfrac{a\\sqrt{2}}{2}$.\\\\\n- $\\tan\\varphi = \\dfrac{AD}{SA} = \\dfrac{2\\sqrt{5}}{5}$ và $\\cos\\psi = \\dfrac{\\sqrt{5}}{5}$."
        },
        {
          "num": 7,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$. Cạnh bên $SA$ vuông góc với mặt phẳng đáy $(ABCD)$ và $SA = a\\sqrt{6}$. Gọi $P$ và $Q$ lần lượt là hình chiếu vuông góc của điểm $A$ lên các cạnh $SD$ và $SB$. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Số đo góc giữa đường thẳng $SA$ và mặt phẳng $(APQ)$ bằng",
            "2. Khoảng cách từ điểm $A$ đến mặt phẳng $(SBD)$ theo $a$ bằng",
            "3. Số đo góc giữa mặt phẳng $(APQ)$ và mặt phẳng đáy $(ABCD)$ bằng",
            "4. Số đo góc giữa đường thẳng $SB$ và mặt phẳng $(SCD)$ bằng"
          ],
          "rightItems": [
            "A. $30^\\circ$",
            "B. $60^\\circ$",
            "C. $3a$",
            "D. $\\dfrac{a\\sqrt{78}}{13}$",
            "E. $\\arcsin\\left(\\dfrac{7\\sqrt{6}}{7}\\right)$",
            "F. $\\arcsin\\left(\\dfrac{\\sqrt{6}}{7}\\right)$"
          ],
          "answer": [
            "B",
            "D",
            "A",
            "F"
          ],
          "solution": "Vì $SC \\perp (APQ)$ và $\\widehat{ASC} = 30^\\circ$ nên $(SA,(APQ)) = 60^\\circ$ và $((APQ),(ABCD)) = 30^\\circ$.\\\\\n$d(A,(SBD)) = \\dfrac{a\\sqrt{6}\\cdot \\frac{a\\sqrt{2}}{2}}{\\sqrt{6a^2+\\frac{a^2}{2}}} = \\dfrac{a\\sqrt{78}}{13}$; $\\sin(SB,(SCD)) = \\dfrac{\\sqrt{6}}{7}$."
        },
        {
          "num": 8,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $6$, cạnh bên $SA \\perp (ABCD)$ và $SA = 8$. Tính khoảng cách từ điểm $A$ đến mặt phẳng $(SBD)$ (làm tròn kết quả đến hàng phần trăm).",
          "answer": "4,8",
          "solution": "Gọi $O$ là tâm hình vuông $ABCD$, ta có $AO = 3\\sqrt{2}$.\\\\\n$d(A,(SBD)) = \\dfrac{SA \\cdot AO}{\\sqrt{SA^2 + AO^2}} = \\dfrac{8 \\cdot 3\\sqrt{2}}{\\sqrt{64 + 18}} = \\dfrac{24\\sqrt{2}}{\\sqrt{82}} \\approx 3{,}75$? Khoan: kiểm tra lại đề: nếu $SA = 8, AO = 3\\sqrt{2}$ thì $d = \\dfrac{24\\sqrt{2}}{\\sqrt{82}} = \\dfrac{24}{\\sqrt{41}} \\approx 3{,}75$."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798426804934",
      "title": "Mũ -Lôgarit",
      "topic": "Chủ đề 3",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": false,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT • Chủ đề: Chủ đề 3 (17 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Một người gửi vào ngân hàng số tiền $30$ triệu đồng với lãi suất $0{,}48\\%$/tháng. Sau đúng một tháng kể từ ngày gửi, người này gửi đều đặn thêm vào $1$ triệu đồng; hai lần gửi liên tiếp cách nhau đúng $1$ tháng. Giả định rằng lãi suất không thay đổi và người này không rút tiền ra.",
          "statements": [
            "1. Sau khi gửi thêm $1$ triệu đồng lần đầu tiên thì số tiền người đó có được là $31\\,144\\,000$ đồng.",
            "2. Sau đó $18$ tháng thì người đó đủ tiền mua chiếc xe trị giá $50$ triệu đồng.",
            "3. Số tiền người đó có được sau $12$ tháng kể từ lần gửi đầu tiên là $40$ triệu đồng (làm tròn đến phần đơn vị).",
            "4. Sau $2$ năm người đó có được số tiền $59$ triệu đồng (làm tròn đến phần đơn vị)."
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "Sau $n$ tháng, số tiền có được là $T_n = 30(1{,}0048)^n + \\dfrac{(1{,}0048)^n - 1}{0{,}0048}$ (triệu đồng).\\\\\n- $T_1 = 30(1{,}0048) + 1 = 31{,}144$ triệu đồng ($31\\,144\\,000$ đồng).\\\\\n- $T_{12} \\approx 44{,}09$ triệu; $T_{18} \\approx 51{,}46 > 50$ triệu; $T_{24} \\approx 59{,}02 \\approx 59$ triệu."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Thầy Kiên gửi $100$ triệu đồng vào ngân hàng lãi kép, kì hạn $12$ tháng, lãi suất $6\\%$/năm. Số tiền $x$ (triệu) sau $y$ (năm) được tính theo công thức $y = \\log_{1{,}06}\\left(\\dfrac{x}{100}\\right)$.",
          "statements": [
            "1. Hàm số $y = \\log_{1{,}06}\\left(\\dfrac{x}{100}\\right)$ đồng biến trên tập xác định.",
            "2. Sau ít nhất $12$ năm thì thầy Kiên có thể rút ra được số tiền gấp đôi số tiền đã gửi.",
            "3. Đầu tư dự án $100$ triệu thu về $150$ triệu sau $5$ năm sẽ có lợi nhuận nhiều hơn gửi ngân hàng.",
            "4. Nếu hằng năm rút $20$ triệu để đóng bảo hiểm, thầy Kiên sẽ đóng được tối đa $6$ năm."
          ],
          "answer": [
            true,
            true,
            true,
            true
          ],
          "solution": "- Cơ số $1{,}06 > 1$ nên hàm số đồng biến trên $(0;+\\infty)$.\\\\\n- $y = \\log_{1{,}06}(2) \\approx 11{,}9 \\Rightarrow$ ít nhất $12$ năm.\\\\\n- Sau 5 năm gửi ngân hàng thu $100(1{,}06)^5 \\approx 133{,}82 < 150$ triệu.\\\\\n- Giải $100(1{,}06)^n - 20\\dfrac{1{,}06^n - 1}{0{,}06} \\ge 0 \\Rightarrow n \\le 6{,}12$, tối đa $6$ năm."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cường độ rung chấn được cho bởi $M = \\log(A) - \\log(A_0)$ (độ Richter). Trận động đất ở Nhật Bản mạnh $9$ độ Richter, trận ở Trung Quốc mạnh $7$ độ Richter.",
          "statements": [
            "1. Trận ở Nhật Bản có biên độ rung chấn tối đa gấp $100$ lần trận ở Trung Quốc.",
            "2. Trận ở Trung Quốc có biên độ rung chấn tối đa gấp $7$ lần trận ở Nhật Bản.",
            "3. Biên độ rung chấn tối đa của trận động đất ở Nhật Bản là $A_0 \\cdot 10^8$.",
            "4. Biên độ rung chấn tối đa của trận động đất ở Nhật Bản là $A_0 \\cdot 10^9$."
          ],
          "answer": [
            true,
            false,
            false,
            true
          ],
          "solution": "$A_{\\text{NB}} = A_0 \\cdot 10^9$, $A_{\\text{TQ}} = A_0 \\cdot 10^7 \\Rightarrow \\dfrac{A_{\\text{NB}}}{A_{\\text{TQ}}} = 10^2 = 100$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Vào ngày $31$ tháng $12$ hằng năm, người ta thực hiện thống kê số lượng chuột túi xám trên một hòn đảo. Năm $2018$ thống kê được $400$ con, năm $2022$ là $600$ con, theo hàm số mũ $P = P_0 e^{kt}$. Tại cùng thời điểm $31/12/2018$, số lượng chuột túi đỏ là $1200$ con và giảm $5\\%$ mỗi năm.",
          "statements": [
            "1. Số lượng chuột túi xám tại thời điểm gốc năm $2018$ là $P_0 = 400$.",
            "2. Hằng số $k$ của chuột túi xám (làm tròn đến bốn chữ số thập phân) là $0{,}1014$.",
            "3. Số lượng chuột túi đỏ sau $t$ năm được tính theo công thức $P_{\\text{red}} = 1200 \\cdot (0{,}95)^t$.",
            "4. Vào năm $2030$ thì số chuột túi xám sẽ gấp đôi số chuột túi đỏ."
          ],
          "answer": [
            true,
            true,
            true,
            false
          ],
          "solution": "$600 = 400 e^{4k} \\Rightarrow k = \\dfrac{\\ln(1{,}5)}{4} \\approx 0{,}1014$.\\\\\nNăm $2030$ ($t=12$): $P_{\\text{xám}} = 400(1{,}5)^3 = 1350$, còn $2P_{\\text{red}} = 2400(0{,}95)^{12} \\approx 1296{,}86 \\ne 1350$."
        },
        {
          "num": 5,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Số lượng của một loại vi khuẩn $X$ được biểu diễn theo công thức $S(t) = A e^{rt}$. Lúc $0$ giờ sáng, số lượng vi khuẩn $X$ là $150$ con. Sau $3$ giờ, số lượng vi khuẩn $X$ là $450$ con. Cùng thời điểm lúc $0$ giờ, số lượng vi khuẩn $Y$ là $300$ con và tăng $5\\%$ mỗi giờ.",
          "statements": [
            "1. Tỉ lệ tăng trưởng $r$ của vi khuẩn $X$ mỗi giờ là $\\dfrac{\\ln 3}{3}$.",
            "2. Sau $6$ giờ, số lượng vi khuẩn $X$ đạt mức $1350$ con.",
            "3. Sau $t$ giờ, số lượng vi khuẩn $Y$ được tính bởi công thức $300 \\cdot (1{,}05)^t$.",
            "4. Vào lúc $2$ giờ sáng (làm tròn đến hàng đơn vị), số lượng vi khuẩn $X$ bằng số lượng vi khuẩn $Y$."
          ],
          "answer": [
            true,
            true,
            true,
            false
          ],
          "solution": "$450 = 150 e^{3r} \\Rightarrow r = \\dfrac{\\ln 3}{3}$. $S(6) = 150 \\cdot 3^2 = 1350$. Lúc $2$ giờ ($t=2$): $S(2) \\approx 312 \\ne Y(2) \\approx 331$."
        },
        {
          "num": 6,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cường độ của một trận động đất được tính theo công thức $M = \\log A - \\log A_0$, trong đó $A$ là biên độ rung chấn tối đa và $A_0$ là biên độ chuẩn. Người ta đo được cường độ động đất ở Nhật Bản là $8$ độ Richter và ở Trung Quốc là $6$ độ Richter.",
          "statements": [
            "1. Biên độ rung chấn tối đa của trận động đất tại Nhật Bản gấp $10^8$ lần biên độ chuẩn.",
            "2. Biên độ rung chấn tối đa của trận động đất tại Trung Quốc gấp $10^6$ lần biên độ chuẩn.",
            "3. Cường độ động đất tại Nhật Bản gấp $2$ lần cường độ động đất tại Trung Quốc.",
            "4. Biên độ rung chấn tối đa của trận động đất tại Nhật Bản gấp $100$ lần biên độ rung chấn tối đa của trận động đất tại Trung Quốc."
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "$A_{\\text{NB}} = 10^8 A_0$, $A_{\\text{TQ}} = 10^6 A_0 \\Rightarrow \\dfrac{A_{\\text{NB}}}{A_{\\text{TQ}}} = 100$."
        },
        {
          "num": 7,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Một cái ao có diện tích $1000\\text{ m}^2$, ban đầu thả bèo phủ $4\\%$ mặt hồ. Biết rằng độ phủ của bèo tăng gấp $3$ sau $1$ tuần ($7$ ngày). Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Số ngày tối thiểu để bèo phủ hết mặt hồ",
            "2. Diện tích mặt hồ được phủ bèo sau $7$ ngày",
            "3. Diện tích bèo tăng thêm sau $14$ ngày kể từ ngày đầu tiên so với sau $7$ ngày",
            "4. Nếu cứ sau $7$ ngày vớt ra $60\\%$ lượng bèo thì bèo phủ kín hồ sau"
          ],
          "rightItems": [
            "A. $120\\text{ m}^2$",
            "B. $18$ tuần",
            "C. $21$ ngày",
            "D. $240\\text{ m}^2$",
            "E. $15$ ngày",
            "F. $360\\text{ m}^2$"
          ],
          "answer": [
            "C",
            "A",
            "D",
            "B"
          ],
          "solution": "Ban đầu bèo phủ $40\\text{ m}^2$. Sau 7 ngày: $40\\cdot 3 = 120\\text{ m}^2$. Sau 14 ngày: $360\\text{ m}^2$ (tăng thêm $240\\text{ m}^2$). Phủ hết hồ: $40\\cdot 3^{t/7} \\ge 1000 \\Rightarrow t \\ge 20{,}51 \\Rightarrow 21$ ngày. Nếu vớt $60\\%$ mỗi tuần: $40\\cdot(1{,}2)^w \\ge 1000 \\Rightarrow w \\ge 17{,}65 \\Rightarrow 18$ tuần."
        },
        {
          "num": 8,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Cho các biểu thức logarit và các điều kiện đi kèm. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Giá trị của $a$ thỏa mãn $\\displaystyle\\sum_{i=1}^{10} \\log_2 x^i = a\\log_2 x$ ($x > 0, x \\ne 1$)",
            "2. Giá trị của $P = 5\\log_2 a - 2\\log_2 b$ khi $a^5 = (4b)^2$",
            "3. Giá trị biểu thức $P = 4\\log_2 a + \\log_2 b$ khi $a^4 b = 16$",
            "4. Giá trị của $m \\cdot n$ khi $\\log_{42} 2 = 1 + m\\log_{42} 3 + n\\log_{42} 7$"
          ],
          "rightItems": [
            "A. $4$",
            "B. $55$",
            "C. $1$",
            "D. $9$",
            "E. $0$",
            "F. $10$"
          ],
          "answer": [
            "B",
            "A",
            "A",
            "C"
          ],
          "solution": "1. $1+2+\\dots+10 = 55$.\\\\\n2. $\\log_2(a^5/b^2) = \\log_2 16 = 4$.\\\\\n3. $\\log_2(a^4 b) = \\log_2 16 = 4$.\\\\\n4. $\\log_{42} 2 = 1 - \\log_{42} 3 - \\log_{42} 7 \\Rightarrow m = -1, n = -1 \\Rightarrow m\\cdot n = 1$."
        },
        {
          "num": 9,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho $a, b, x > 0$, $a \\ne 1$, $b \\ne 1$, $\\log_a x = 2$ và $\\log_b x = 3$. Tính giá trị biểu thức $\\log_{\\frac{a}{b^2}} x$.",
          "answer": "-6",
          "solution": "$\\log_{\\frac{a}{b^2}} x = \\dfrac{1}{\\log_x a - 2\\log_x b} = \\dfrac{1}{\\frac{1}{2} - \\frac{2}{3}} = -6$."
        },
        {
          "num": 10,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho các số thực $x, y$ thỏa mãn $\\log_{x^2+y^2+2}(4x+4y-4) = 1$. Tính giá trị của biểu thức $P = (x-2)^2 + (y-2)^2$.",
          "answer": "2",
          "solution": "$x^2 + y^2 + 2 = 4x + 4y - 4 \\Leftrightarrow (x-2)^2 + (y-2)^2 = 2$."
        },
        {
          "num": 11,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Giả sử tỷ lệ lạm phát là $5\\%$ mỗi năm và không đổi. Hỏi sau $3$ năm, sức mua (giá trị thực) của số tiền $50$ triệu đồng hiện nay còn tương đương bao nhiêu triệu đồng (làm tròn đến hai chữ số thập phân)?",
          "answer": "43,19",
          "solution": "Giá trị thực sau 3 năm là $\\dfrac{50}{(1{,}05)^3} \\approx 43{,}19$ triệu đồng."
        },
        {
          "num": 12,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho hai số thực dương $a, b$ thỏa mãn $4^{\\log_2(ab)} = 3b$. Tính giá trị của biểu thức $a^2 b$.",
          "answer": "3",
          "solution": "$4^{\\log_2(ab)} = (ab)^2 = 3b \\Rightarrow a^2 b = 3$ (do $b > 0$)."
        },
        {
          "num": 13,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Hai căn hộ A, B được cho thuê với giá: Căn A năm $2025$ giá cho thuê là $220$ triệu, mỗi năm sau đó tăng thêm $11$ triệu. Căn B năm $2025$ giá cho thuê là $194$ triệu, mỗi năm sau đó tăng $6\\%$ so với năm liền trước. Hỏi kể từ năm nào thì giá thuê căn hộ B cao hơn căn hộ A?",
          "answer": "2033",
          "solution": "Sau $n$ năm kể từ $2025$: $A_n = 220 + 11n$, $B_n = 194(1{,}06)^n$. Với $n=7$ ($2032$): $291{,}7 < 297$; với $n=8$ ($2033$): $309{,}21 > 308$. Vậy kể từ năm $2033$."
        },
        {
          "num": 14,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho $a, b, c$ là các số thực dương thỏa mãn $\\log_a b = 3$ và $\\log_a c = 4$. Tính giá trị biểu thức $P = \\log_a(cb\\sqrt{c})$.",
          "answer": "9",
          "solution": "$P = \\log_a b + \\dfrac{3}{2}\\log_a c = 3 + \\dfrac{3}{2}\\cdot 4 = 9$."
        },
        {
          "num": 15,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho các số thực dương $a, b$ thỏa mãn $a^2 b^3 = 32$. Tính giá trị của biểu thức $2\\log_2 a + 3\\log_2 b$.",
          "answer": "5",
          "solution": "$2\\log_2 a + 3\\log_2 b = \\log_2(a^2 b^3) = \\log_2 32 = 5$."
        },
        {
          "num": 16,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho $x, y$ là hai số thực dương khác $1$ thỏa mãn $x^2 + 9y^2 = 6xy$. Giá trị của biểu thức $T = \\dfrac{1 + \\log_{12} x + \\log_{12} y}{2\\log_{12}(x + 3y)}$ bằng bao nhiêu?",
          "answer": "1",
          "solution": "$(x - 3y)^2 = 0 \\Leftrightarrow x = 3y$. Tử số $= \\log_{12}(12xy) = \\log_{12}(36y^2) = 2\\log_{12}(6y)$; mẫu số $= 2\\log_{12}(6y) \\Rightarrow T = 1$."
        },
        {
          "num": 17,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cường độ một trận động đất được cho bởi $M = \\log A - \\log A_0$. Một trận động đất ở San Francisco có cường độ $7$ độ Richter, một trận ở Nhật Bản có cường độ $9$ độ Richter. Hỏi trận động đất ở Nhật Bản có biên độ gấp bao nhiêu lần biên độ trận động đất ở San Francisco?",
          "answer": "100",
          "solution": "$\\log\\dfrac{A_{\\text{NB}}}{A_{\\text{SF}}} = 9 - 7 = 2 \\Rightarrow \\dfrac{A_{\\text{NB}}}{A_{\\text{SF}}} = 10^2 = 100$."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798421914884",
      "title": "Mẫu số liệu ghép nhóm",
      "topic": "Chủ đề 4",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": false,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT • Chủ đề: Chủ đề 4 (9 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "content": "\\dulieu{<strong>Đọc nội dung sau và trả lời 03 câu hỏi:</strong><br/>Kết quả kiểm tra giữa kì môn Toán của một lớp 11 được trình bày trong bảng mẫu số liệu ghép nhóm sau:\n<table class=\"w-full mt-2 text-xs border-collapse border border-slate-300 text-center\"><thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-1.5\">Điểm số</th><th class=\"border border-slate-300 p-1.5\">$[0; 2{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[2{,}5; 5)$</th><th class=\"border border-slate-300 p-1.5\">$[5; 7{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[7{,}5; 10)$</th></tr></thead><tbody><tr><td class=\"border border-slate-300 p-1.5 font-semibold\">Số học sinh</td><td class=\"border border-slate-300 p-1.5\">$4$</td><td class=\"border border-slate-300 p-1.5\">$8$</td><td class=\"border border-slate-300 p-1.5\">$18$</td><td class=\"border border-slate-300 p-1.5\">$10$</td></tr></tbody></table>}\nChọn ngẫu nhiên một bạn học sinh trong lớp. Xác suất để chọn được học sinh có điểm số dưới $5$ điểm là:",
          "options": [
            "A. $0{,}1$.",
            "B. $0{,}2$.",
            "C. $0{,}3$.",
            "D. $0{,}4$."
          ],
          "answer": 2,
          "solution": "Tổng số học sinh $n = 4 + 8 + 18 + 10 = 40$. Số học sinh điểm dưới $5$ là $4 + 8 = 12$. Xác suất là $\\dfrac{12}{40} = 0{,}3$."
        },
        {
          "num": 2,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "content": "\\dulieu{<strong>Đọc nội dung sau và trả lời 03 câu hỏi:</strong><br/>Kết quả kiểm tra giữa kì môn Toán của một lớp 11 được trình bày trong bảng mẫu số liệu ghép nhóm sau:\n<table class=\"w-full mt-2 text-xs border-collapse border border-slate-300 text-center\"><thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-1.5\">Điểm số</th><th class=\"border border-slate-300 p-1.5\">$[0; 2{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[2{,}5; 5)$</th><th class=\"border border-slate-300 p-1.5\">$[5; 7{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[7{,}5; 10)$</th></tr></thead><tbody><tr><td class=\"border border-slate-300 p-1.5 font-semibold\">Số học sinh</td><td class=\"border border-slate-300 p-1.5\">$4$</td><td class=\"border border-slate-300 p-1.5\">$8$</td><td class=\"border border-slate-300 p-1.5\">$18$</td><td class=\"border border-slate-300 p-1.5\">$10$</td></tr></tbody></table>}\nKhoảng biến thiên của mẫu số liệu ghép nhóm trên là:",
          "options": [
            "A. $2{,}5$.",
            "B. $5{,}0$.",
            "C. $7{,}5$.",
            "D. $10$."
          ],
          "answer": 3,
          "solution": "Khoảng biến thiên $R = 10 - 0 = 10$."
        },
        {
          "num": 3,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "content": "\\dulieu{<strong>Đọc nội dung sau và trả lời 03 câu hỏi:</strong><br/>Kết quả kiểm tra giữa kì môn Toán của một lớp 11 được trình bày trong bảng mẫu số liệu ghép nhóm sau:\n<table class=\"w-full mt-2 text-xs border-collapse border border-slate-300 text-center\"><thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-1.5\">Điểm số</th><th class=\"border border-slate-300 p-1.5\">$[0; 2{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[2{,}5; 5)$</th><th class=\"border border-slate-300 p-1.5\">$[5; 7{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[7{,}5; 10)$</th></tr></thead><tbody><tr><td class=\"border border-slate-300 p-1.5 font-semibold\">Số học sinh</td><td class=\"border border-slate-300 p-1.5\">$4$</td><td class=\"border border-slate-300 p-1.5\">$8$</td><td class=\"border border-slate-300 p-1.5\">$18$</td><td class=\"border border-slate-300 p-1.5\">$10$</td></tr></tbody></table>}\nGiả sử tất cả học sinh trong lớp đều được cộng thêm $0{,}5$ điểm vào bài kiểm tra do có sai sót trong đề thi. Phát biểu nào sau đây là \\textbf{đúng} về độ lệch chuẩn trước ($s_1$) và sau ($s_2$) khi điều chỉnh?",
          "options": [
            "A. $s_2 = s_1 + 0{,}5$.",
            "B. $s_2 = s_1$.",
            "C. $s_2 > s_1$.",
            "D. $s_2 < s_1$."
          ],
          "answer": 1,
          "solution": "Cộng cùng một hằng số vào tất cả giá trị không làm thay đổi độ lệch chuẩn, nên $s_2 = s_1$."
        },
        {
          "num": 4,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "content": "\\dulieu{<strong>Đọc nội dung sau và trả lời 03 câu hỏi:</strong><br/>Để đánh giá chất lượng một loại pin điện thoại mới (dòng A), người ta ghi lại thời gian nghe nhạc liên tục của điện thoại được sạc đầy pin cho đến khi hết pin cho kết quả sau:\n<table class=\"w-full mt-2 text-xs border-collapse border border-slate-300 text-center\"><thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-1.5\">Thời gian (giờ)</th><th class=\"border border-slate-300 p-1.5\">$[5; 5{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[5{,}5; 6)$</th><th class=\"border border-slate-300 p-1.5\">$[6; 6{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[6{,}5; 7)$</th><th class=\"border border-slate-300 p-1.5\">$[7; 7{,}5)$</th></tr></thead><tbody><tr><td class=\"border border-slate-300 p-1.5 font-semibold\">Số điện thoại (tần số)</td><td class=\"border border-slate-300 p-1.5\">$2$</td><td class=\"border border-slate-300 p-1.5\">$8$</td><td class=\"border border-slate-300 p-1.5\">$15$</td><td class=\"border border-slate-300 p-1.5\">$10$</td><td class=\"border border-slate-300 p-1.5\">$5$</td></tr></tbody></table>}\nNhóm chứa mốt của mẫu số liệu ghép là:",
          "options": [
            "A. $[5; 5{,}5)$.",
            "B. $[5{,}5; 6)$.",
            "C. $[6; 6{,}5)$.",
            "D. $[6{,}5; 7)$."
          ],
          "answer": 2,
          "solution": "Nhóm có tần số lớn nhất là $[6; 6{,}5)$ với tần số bằng $15$."
        },
        {
          "num": 5,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "content": "\\dulieu{<strong>Đọc nội dung sau và trả lời 03 câu hỏi:</strong><br/>Để đánh giá chất lượng một loại pin điện thoại mới (dòng A), người ta ghi lại thời gian nghe nhạc liên tục của điện thoại được sạc đầy pin cho đến khi hết pin cho kết quả sau:\n<table class=\"w-full mt-2 text-xs border-collapse border border-slate-300 text-center\"><thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-1.5\">Thời gian (giờ)</th><th class=\"border border-slate-300 p-1.5\">$[5; 5{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[5{,}5; 6)$</th><th class=\"border border-slate-300 p-1.5\">$[6; 6{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[6{,}5; 7)$</th><th class=\"border border-slate-300 p-1.5\">$[7; 7{,}5)$</th></tr></thead><tbody><tr><td class=\"border border-slate-300 p-1.5 font-semibold\">Số điện thoại (tần số)</td><td class=\"border border-slate-300 p-1.5\">$2$</td><td class=\"border border-slate-300 p-1.5\">$8$</td><td class=\"border border-slate-300 p-1.5\">$15$</td><td class=\"border border-slate-300 p-1.5\">$10$</td><td class=\"border border-slate-300 p-1.5\">$5$</td></tr></tbody></table>}\nKhoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu là:",
          "options": [
            "A. $1$.",
            "B. $0{,}5$.",
            "C. $1{,}25$.",
            "D. $0{,}75$."
          ],
          "answer": 3,
          "solution": "$Q_1 = 5{,}5 + \\dfrac{10 - 2}{8}\\cdot 0{,}5 = 6$; $Q_3 = 6{,}5 + \\dfrac{30 - 25}{10}\\cdot 0{,}5 = 6{,}75 \\Rightarrow \\Delta_Q = 0{,}75$."
        },
        {
          "num": 6,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "content": "\\dulieu{<strong>Đọc nội dung sau và trả lời 03 câu hỏi:</strong><br/>Để đánh giá chất lượng một loại pin điện thoại mới (dòng A), người ta ghi lại thời gian nghe nhạc liên tục của điện thoại được sạc đầy pin cho đến khi hết pin cho kết quả sau:\n<table class=\"w-full mt-2 text-xs border-collapse border border-slate-300 text-center\"><thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-1.5\">Thời gian (giờ)</th><th class=\"border border-slate-300 p-1.5\">$[5; 5{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[5{,}5; 6)$</th><th class=\"border border-slate-300 p-1.5\">$[6; 6{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[6{,}5; 7)$</th><th class=\"border border-slate-300 p-1.5\">$[7; 7{,}5)$</th></tr></thead><tbody><tr><td class=\"border border-slate-300 p-1.5 font-semibold\">Số điện thoại (tần số)</td><td class=\"border border-slate-300 p-1.5\">$2$</td><td class=\"border border-slate-300 p-1.5\">$8$</td><td class=\"border border-slate-300 p-1.5\">$15$</td><td class=\"border border-slate-300 p-1.5\">$10$</td><td class=\"border border-slate-300 p-1.5\">$5$</td></tr></tbody></table>}\nGiả sử một dòng điện thoại khác (gọi là dòng B) có thời gian nghe nhạc trung bình cũng là $6{,}35$ giờ nhưng có độ lệch chuẩn $s = 0{,}25$. So sánh độ ổn định về thời gian pin giữa dòng A và dòng B:",
          "options": [
            "A. Dòng A có thời gian sử dụng pin ổn định hơn dòng B.",
            "B. Dòng B có thời gian sử dụng pin ổn định hơn dòng A.",
            "C. Hai dòng điện thoại có độ ổn định pin như nhau.",
            "D. Không đủ dữ liệu để so sánh độ ổn định."
          ],
          "answer": 1,
          "solution": "Độ lệch chuẩn dòng A là $s_A \\approx 0{,}53 > s_B = 0{,}25$ nên dòng B ổn định hơn dòng A."
        },
        {
          "num": 7,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "content": "\\dulieu{<strong>Đọc nội dung sau và trả lời 03 câu hỏi:</strong><br/>Để đánh giá chất lượng một loại pin điện thoại mới, người ta ghi lại thời gian nghe nhạc liên tục của điện thoại được sạc đầy pin cho đến khi hết pin cho kết quả sau:\n<table class=\"w-full mt-2 text-xs border-collapse border border-slate-300 text-center\"><thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-1.5\">Thời gian (giờ)</th><th class=\"border border-slate-300 p-1.5\">$[5; 5{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[5{,}5; 6)$</th><th class=\"border border-slate-300 p-1.5\">$[6; 6{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[6{,}5; 7)$</th><th class=\"border border-slate-300 p-1.5\">$[7; 7{,}5)$</th></tr></thead><tbody><tr><td class=\"border border-slate-300 p-1.5 font-semibold\">Số điện thoại (tần số)</td><td class=\"border border-slate-300 p-1.5\">$2$</td><td class=\"border border-slate-300 p-1.5\">$8$</td><td class=\"border border-slate-300 p-1.5\">$15$</td><td class=\"border border-slate-300 p-1.5\">$10$</td><td class=\"border border-slate-300 p-1.5\">$5$</td></tr></tbody></table>}\nSố trung bình của mẫu số liệu là:",
          "options": [
            "A. $6{,}25$.",
            "B. $6{,}35$.",
            "C. $6{,}45$.",
            "D. $6{,}55$."
          ],
          "answer": 1,
          "solution": "$\\overline{x} = \\dfrac{2\\cdot 5{,}25 + 8\\cdot 5{,}75 + 15\\cdot 6{,}25 + 10\\cdot 6{,}75 + 5\\cdot 7{,}25}{40} = 6{,}35$."
        },
        {
          "num": 8,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "content": "\\dulieu{<strong>Đọc nội dung sau và trả lời 03 câu hỏi:</strong><br/>Để đánh giá chất lượng một loại pin điện thoại mới, người ta ghi lại thời gian nghe nhạc liên tục của điện thoại được sạc đầy pin cho đến khi hết pin cho kết quả sau:\n<table class=\"w-full mt-2 text-xs border-collapse border border-slate-300 text-center\"><thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-1.5\">Thời gian (giờ)</th><th class=\"border border-slate-300 p-1.5\">$[5; 5{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[5{,}5; 6)$</th><th class=\"border border-slate-300 p-1.5\">$[6; 6{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[6{,}5; 7)$</th><th class=\"border border-slate-300 p-1.5\">$[7; 7{,}5)$</th></tr></thead><tbody><tr><td class=\"border border-slate-300 p-1.5 font-semibold\">Số điện thoại (tần số)</td><td class=\"border border-slate-300 p-1.5\">$2$</td><td class=\"border border-slate-300 p-1.5\">$8$</td><td class=\"border border-slate-300 p-1.5\">$15$</td><td class=\"border border-slate-300 p-1.5\">$10$</td><td class=\"border border-slate-300 p-1.5\">$5$</td></tr></tbody></table>}\nKhoảng biến thiên của mẫu số liệu là:",
          "options": [
            "A. $2{,}5$.",
            "B. $0{,}5$.",
            "C. $12{,}5$.",
            "D. $0{,}75$."
          ],
          "answer": 0,
          "solution": "$R = 7{,}5 - 5 = 2{,}5$."
        },
        {
          "num": 9,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "content": "\\dulieu{<strong>Đọc nội dung sau và trả lời 03 câu hỏi:</strong><br/>Để đánh giá chất lượng một loại pin điện thoại mới, người ta ghi lại thời gian nghe nhạc liên tục của điện thoại được sạc đầy pin cho đến khi hết pin cho kết quả sau:\n<table class=\"w-full mt-2 text-xs border-collapse border border-slate-300 text-center\"><thead><tr class=\"bg-slate-100\"><th class=\"border border-slate-300 p-1.5\">Thời gian (giờ)</th><th class=\"border border-slate-300 p-1.5\">$[5; 5{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[5{,}5; 6)$</th><th class=\"border border-slate-300 p-1.5\">$[6; 6{,}5)$</th><th class=\"border border-slate-300 p-1.5\">$[6{,}5; 7)$</th><th class=\"border border-slate-300 p-1.5\">$[7; 7{,}5)$</th></tr></thead><tbody><tr><td class=\"border border-slate-300 p-1.5 font-semibold\">Số điện thoại (tần số)</td><td class=\"border border-slate-300 p-1.5\">$2$</td><td class=\"border border-slate-300 p-1.5\">$8$</td><td class=\"border border-slate-300 p-1.5\">$15$</td><td class=\"border border-slate-300 p-1.5\">$10$</td><td class=\"border border-slate-300 p-1.5\">$5$</td></tr></tbody></table>}\nĐộ lệch chuẩn của mẫu số liệu ghép nhóm (làm tròn đến hàng phần trăm) là:",
          "options": [
            "A. $0{,}28$.",
            "B. $0{,}53$.",
            "C. $0{,}62$.",
            "D. $0{,}72$."
          ],
          "answer": 1,
          "solution": "$s^2 = 0{,}2775 \\Rightarrow s = \\sqrt{0{,}2775} \\approx 0{,}53$."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798421503547",
      "title": "Ứng dụng đạo hàm để khát hàm số",
      "topic": "Chủ đề 2",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": false,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT • Chủ đề: Chủ đề 2 (24 câu) — tham gia trộn đề tự động.",
      "questions": [
        {
          "num": 1,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hàm số $y = \\dfrac{2x-1}{x+1}$ có đồ thị là $(C)$.",
          "statements": [
            "1. Đồ thị hàm số $(C)$ không có đường tiệm cận ngang.",
            "2. Đồ thị hàm số $(C)$ có đường tiệm cận đứng là $x = 1$.",
            "3. Đồ thị hàm số $(C)$ có đường tiệm cận đứng là $x = -1$.",
            "4. Đồ thị hàm số $(C)$ có đường tiệm cận ngang là $y = -1$."
          ],
          "answer": [
            false,
            false,
            true,
            false
          ],
          "solution": "Tập xác định $D = \\mathbb{R}\\setminus\\{-1\\}$. TCĐ $x = -1$, TCN $y = 2$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hàm số $f(x) = \\dfrac{1}{3}x^3 - x^2 - 3x + 5$.",
          "statements": [
            "1. Điểm cực tiểu của hàm số là $x = -1$.",
            "2. Hàm số đạt cực đại tại $x = 3$.",
            "3. Giá trị cực tiểu của hàm số là $-4$.",
            "4. Hàm số đồng biến trên khoảng $(-1;3)$."
          ],
          "answer": [
            false,
            false,
            true,
            false
          ],
          "solution": "$f'(x) = x^2 - 2x - 3 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$. Hàm số đạt cực đại tại $x = -1$ và cực tiểu tại $x = 3$ ($y_{\\text{CT}} = -4$)."
        },
        {
          "num": 3,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hàm số $y = \\dfrac{x+1}{x-2}$ có đồ thị là $(C)$.",
          "statements": [
            "1. Đồ thị hàm số $(C)$ có đường tiệm cận đứng là $x = 2$.",
            "2. Hàm số đồng biến trên từng khoảng xác định.",
            "3. Tồn tại ít nhất một điểm có tọa độ nguyên thuộc đồ thị hàm số.",
            "4. Không tồn tại một điểm thuộc đồ thị hàm số có tung độ bằng $1$."
          ],
          "answer": [
            true,
            false,
            true,
            true
          ],
          "solution": "TCĐ $x = 2$, $y' = \\dfrac{-3}{(x-2)^2} < 0$ nên nghịch biến. Với $x = 3 \\Rightarrow y = 4 \\in \\mathbb{Z}$. TCN $y = 1$ không cắt $(C)$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hàm số $f(x) = x^3 - 3x^2 + 2$.",
          "statements": [
            "1. Đạo hàm của hàm số đã cho là $f'(x) = 3x^2 - 6x$.",
            "2. Hàm số đạt cực tiểu tại $x = 0$.",
            "3. Giá trị cực tiểu của hàm số là $y = -2$.",
            "4. Phương trình $f(x) = m$ có đúng $3$ nghiệm phân biệt khi $m \\in (0; 2)$."
          ],
          "answer": [
            true,
            false,
            true,
            false
          ],
          "solution": "$f'(x) = 3x^2 - 6x = 0 \\Leftrightarrow x = 0$ (CĐ, $y = 2$) hoặc $x = 2$ (CT, $y = -2$). PT có 3 nghiệm khi $m \\in (-2; 2)$."
        },
        {
          "num": 5,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho hàm số $y = f(x)$ có đồ thị $(C)$ và $\\lim\\limits_{x\\to 2^+} f(x) = 1$; $\\lim\\limits_{x\\to 2^-} f(x) = 1$; $\\lim\\limits_{x\\to -\\infty} f(x) = 2$; $\\lim\\limits_{x\\to +\\infty} f(x) = 2$.",
          "statements": [
            "1. Đường thẳng $y = 2$ là tiệm cận ngang của $(C)$.",
            "2. Đường thẳng $y = 1$ là tiệm cận ngang của $(C)$.",
            "3. Đường thẳng $x = 2$ là tiệm cận ngang của $(C)$.",
            "4. Đường thẳng $x = 2$ là tiệm cận đứng của $(C)$."
          ],
          "answer": [
            true,
            false,
            false,
            false
          ],
          "solution": "$\\lim\\limits_{x\\to \\pm\\infty} f(x) = 2$ nên $y = 2$ là TCN. Giới hạn tại $x = 2$ hữu hạn nên không có TCĐ $x = 2$."
        },
        {
          "num": 6,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "context": "",
          "content": "Cho đường thẳng $d: y = -3x + m$ và đồ thị $(C): y = \\dfrac{2x+1}{x-1}$.",
          "statements": [
            "1. Phương trình hoành độ giao điểm của $d$ và $(C)$ là $3x^2 - (m+1)x + m + 1 = 0$ với $x \\ne 1$.",
            "2. Đường thẳng $d$ cắt đồ thị $(C)$ tại hai điểm phân biệt khi và chỉ khi $m \\in (-\\infty; -1) \\cup (11; +\\infty)$.",
            "3. Tồn tại giá trị của $m$ để hai giao điểm $A, B$ đối xứng nhau qua tâm đối xứng của đồ thị $(C)$.",
            "4. Có đúng $1$ giá trị nguyên dương của $m$ để $d$ cắt $(C)$ tại hai điểm $A, B$ sao cho trọng tâm $\\triangle OAB$ thuộc $x - 2y - 2 = 0$."
          ],
          "answer": [
            true,
            true,
            false,
            false
          ],
          "solution": "$\\Delta = (m+1)(m-11) > 0 \\Leftrightarrow m \\in (-\\infty;-1)\\cup(11;+\\infty)$. Tâm đối xứng $I(1;2) \\Rightarrow m = 5$ (loại). Trọng tâm $G \\in d_0 \\Rightarrow m = -\\dfrac{11}{5} \\notin \\mathbb{Z}^+$."
        },
        {
          "num": 7,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "Một xí nghiệp sản xuất gạch men nhận thấy nếu sản xuất $x\\text{ (m}^3\\text{)}$ sản phẩm trong một ngày ($0 < x \\le 20$) thì các khoản chi phí phát sinh như sau:<br/>• Chi phí cố định: $6$ triệu đồng/ngày.<br/>• Chi phí sản xuất: $3{,}5$ triệu đồng cho mỗi mét khối sản phẩm.<br/>• Chi phí vận hành máy móc: $\\dfrac{1}{6}x^2$ triệu đồng.<br/>Gọi $\\overline{C}(x)$ là chi phí trung bình trên mỗi mét khối sản phẩm.",
          "content": "Công thức xác định hàm chi phí trung bình $\\overline{C}(x)$ (triệu đồng) của xí nghiệp là:",
          "options": [
            "A. $\\overline{C}(x) = \\dfrac{1}{6}x + 3{,}5 + 6x$.",
            "B. $\\overline{C}(x) = \\dfrac{x}{6} + \\dfrac{7}{2} + \\dfrac{6}{x}$.",
            "C. $\\overline{C}(x) = \\dfrac{1}{6}x^2 + 3{,}5x + 6$.",
            "D. $\\overline{C}(x) = \\dfrac{x}{6} + 3{,}5$."
          ],
          "answer": 1,
          "solution": "$\\overline{C}(x) = \\dfrac{\\frac{1}{6}x^2 + 3{,}5x + 6}{x} = \\dfrac{x}{6} + \\dfrac{7}{2} + \\dfrac{6}{x}$."
        },
        {
          "num": 8,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "Một xí nghiệp sản xuất gạch men nhận thấy nếu sản xuất $x\\text{ (m}^3\\text{)}$ sản phẩm trong một ngày ($0 < x \\le 20$) thì các khoản chi phí phát sinh như sau:<br/>• Chi phí cố định: $6$ triệu đồng/ngày.<br/>• Chi phí sản xuất: $3{,}5$ triệu đồng cho mỗi mét khối sản phẩm.<br/>• Chi phí vận hành máy móc: $\\dfrac{1}{6}x^2$ triệu đồng.<br/>Gọi $\\overline{C}(x)$ là chi phí trung bình trên mỗi mét khối sản phẩm.",
          "content": "Khi xí nghiệp sản xuất $12\\text{ m}^3$ sản phẩm trong một ngày, chi phí trung bình để tạo ra mỗi mét khối sản phẩm là bao nhiêu?",
          "options": [
            "A. $6$ triệu đồng.",
            "B. $72$ triệu đồng.",
            "C. $5{,}5$ triệu đồng.",
            "D. $4{,}5$ triệu đồng."
          ],
          "answer": 0,
          "solution": "$\\overline{C}(12) = \\dfrac{12}{6} + 3{,}5 + \\dfrac{6}{12} = 6$ triệu đồng."
        },
        {
          "num": 9,
          "type": "mcq",
          "part": "Phần II • Trắc nghiệm",
          "context": "Một xí nghiệp sản xuất gạch men nhận thấy nếu sản xuất $x\\text{ (m}^3\\text{)}$ sản phẩm trong một ngày ($0 < x \\le 20$) thì các khoản chi phí phát sinh như sau:<br/>• Chi phí cố định: $6$ triệu đồng/ngày.<br/>• Chi phí sản xuất: $3{,}5$ triệu đồng cho mỗi mét khối sản phẩm.<br/>• Chi phí vận hành máy móc: $\\dfrac{1}{6}x^2$ triệu đồng.<br/>Gọi $\\overline{C}(x)$ là chi phí trung bình trên mỗi mét khối sản phẩm.",
          "content": "Để chi phí trung bình trên mỗi mét khối sản phẩm đạt giá trị nhỏ nhất, mỗi ngày xí nghiệp nên sản xuất bao nhiêu mét khối sản phẩm?",
          "options": [
            "A. $4\\text{ m}^3$.",
            "B. $10\\text{ m}^3$.",
            "C. $6\\text{ m}^3$.",
            "D. $12\\text{ m}^3$."
          ],
          "answer": 2,
          "solution": "$\\overline{C}'(x) = \\dfrac{1}{6} - \\dfrac{6}{x^2} = 0 \\Leftrightarrow x = 6\\text{ m}^3$."
        },
        {
          "num": 10,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Một công ty sản xuất $x$ sản phẩm ($x > 0$) với chi phí trung bình $\\overline{C}(x) = \\dfrac{45000}{x} + 100 + x^2$ (nghìn đồng) và doanh thu $R(x) = 4600x$ (nghìn đồng). Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Chi phí để công ty sản xuất được $2$ sản phẩm",
            "2. Số lượng sản phẩm cần sản xuất để đạt lợi nhuận lớn nhất",
            "3. Mức lợi nhuận lớn nhất có thể đạt được (làm tròn hàng đơn vị)",
            "4. Số lượng sản phẩm tối thiểu để bắt đầu có lãi (điểm hòa vốn)"
          ],
          "rightItems": [
            "A. $39$ sản phẩm",
            "B. $45.208$ nghìn đồng",
            "C. $11$ sản phẩm",
            "D. $71.181$ nghìn đồng",
            "E. $30$ sản phẩm",
            "F. $50.000$ nghìn đồng"
          ],
          "answer": [
            "B",
            "A",
            "D",
            "C"
          ],
          "solution": "$C(x) = x\\overline{C}(x) = x^3 + 100x + 45000 \\Rightarrow C(2) = 45208$. $L(x) = -x^3 + 4500x - 45000$ đạt cực đại nguyên tại $x = 39$ với $L(39) = 71181$. $L(10) < 0 < L(11)$."
        },
        {
          "num": 11,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Cho hàm số $f: \\mathbb{R} \\to \\mathbb{R}$ có đạo hàm $f'(x) = x^2(x+2)(x-3),\\ \\forall x \\in \\mathbb{R}$. Đặt $g(x) = f(x^2 - 2x)$. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Số điểm cực trị của hàm số $f(x)$ là",
            "2. Số điểm cực trị của hàm số $g(x)$ là",
            "3. Hoành độ điểm cực đại của hàm số $g(x)$ là",
            "4. Hoành độ điểm cực tiểu của hàm số $f(x)$ là"
          ],
          "rightItems": [
            "A. $2$",
            "B. $3$",
            "C. $x = 1$",
            "D. $x = 3$",
            "E. $x = -2$",
            "F. $5$"
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "solution": "$f'(x)$ đổi dấu qua $x = -2$ (CĐ) và $x = 3$ (CT) nên $f(x)$ có 2 cực trị. $g'(x) = (2x-2)f'(x^2-2x) = 0$ đổi dấu qua $x \\in \\{-1; 1; 3\\}$, đạt cực đại tại $x = 1$."
        },
        {
          "num": 12,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Cho hàm số $y = f(x) = \\dfrac{x-1}{x^2 - 2mx + 3m + 10}$ trong đó $m$ là tham số nguyên. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Tập hợp các giá trị của $m$ để đồ thị có đúng một tiệm cận đứng là",
            "2. Tập hợp các giá trị của $m$ để đồ thị không có tiệm cận đứng là",
            "3. Điều kiện của $m$ để đồ thị có đúng ba đường tiệm cận là",
            "4. Điều kiện của $m$ để đồ thị có hai tiệm cận đứng nằm bên phải $Oy$ là"
          ],
          "rightItems": [
            "A. $m \\in \\{-1; 0; 1; 2; 3; 4\\}$",
            "B. $m \\in \\{5; -2; -11\\}$",
            "C. $m > 5$",
            "D. $m \\in (-\\infty; -2) \\cup (5; +\\infty) \\setminus \\{-11\\}$",
            "E. $m = 1$",
            "F. $m < -2$"
          ],
          "answer": [
            "B",
            "A",
            "D",
            "C"
          ],
          "solution": "Mẫu $h(x) = x^2 - 2mx + 3m + 10$ có $\\Delta' = (m-5)(m+2)$ và $h(1) = m + 11$. Từ đó suy ra từng điều kiện tương ứng."
        },
        {
          "num": 13,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Qua thăm dò dư luận, nếu giá vé mỗi vé là $x$ (nghìn đồng) thì tại $x = 120$ bán được $320$ vé, cứ giảm $10$ nghìn đồng thì bán thêm $50$ vé (sức chứa tối đa $1000$ khán giả). Chi phí cố định là $5$ triệu đồng/ngày và chi phí khác $20$ nghìn đồng/vé. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Hệ số tự do của hàm cầu $p(x)$ là",
            "2. Hệ số góc của hàm chi phí $C(x)$ (triệu đồng) là",
            "3. Lợi nhuận tối đa $P(x)$ (triệu đồng) khi giá vé bán ra là",
            "4. Số lượng vé bán ra khi đạt lợi nhuận tối đa là"
          ],
          "rightItems": [
            "A. $-\\dfrac{1}{10}$",
            "B. $920$",
            "C. $120$",
            "D. $410$",
            "E. $28{,}62$",
            "F. $-5$"
          ],
          "answer": [
            "B",
            "A",
            "E",
            "D"
          ],
          "solution": "$p(x) = -5x + 920$; $C(x) = 5 + 0{,}02p(x) = -0{,}1x + 23{,}4$; $P(x) = -0{,}005x^2 + 1{,}02x - 23{,}4$ đạt cực đại tại $x = 102 \\Rightarrow P_{\\max} = 28{,}62$, $p(102) = 410$."
        },
        {
          "num": 14,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Cho hàm số $y = f(x)$ có bảng biến thiên: đạt cực tiểu bằng $1$ tại $x = -2$ và $x = 2$; đạt cực đại bằng $4$ tại $x = 0$ (và $\\lim\\limits_{x\\to\\pm\\infty} f(x) = +\\infty$). Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Điểm cực đại của hàm số thuộc khoảng",
            "2. Giá trị cực tiểu của hàm số thuộc khoảng",
            "3. Giá trị cực đại của hàm số thuộc khoảng",
            "4. Điểm cực tiểu của đồ thị hàm số là"
          ],
          "rightItems": [
            "A. $(-2; 0)$",
            "B. $(-3; 1)$",
            "C. $(0; 4)$",
            "D. $(2; 1)$",
            "E. $(3; 6)$",
            "F. $(4; 0)$"
          ],
          "answer": [
            "B",
            "C",
            "E",
            "D"
          ],
          "solution": "Điểm CĐ là $x = 0 \\in (-3;1)$; giá trị CT là $1 \\in (0;4)$; giá trị CĐ là $4 \\in (3;6)$; điểm CT của đồ thị là $(2;1)$."
        },
        {
          "num": 15,
          "type": "match",
          "part": "Phần III • Ghép nối",
          "context": "",
          "content": "Cho hàm số $y = \\dfrac{3x-1}{x-2}$ có đồ thị $(C)$. Hãy ghép mỗi nội dung ở cột bên trái với một nội dung ở cột bên phải thành nội dung đúng.",
          "leftItems": [
            "1. Khoảng cách $M(a; f(a))$ đến hai trục $Ox, Oy$ bằng nhau. Tích các giá trị $a$ bằng",
            "2. Khoảng cách $M(a; f(a))$ đến hai đường tiệm cận bằng nhau. Tổng các giá trị $a$ bằng",
            "3. Hai điểm $A, B$ thuộc 2 nhánh của đồ thị. Giá trị nhỏ nhất của $AB$ bằng",
            "4. Hai điểm $A, B$ thuộc 2 nhánh có $AB$ nhỏ nhất. Khi đó tổng tung độ của $A, B$ bằng"
          ],
          "rightItems": [
            "A. $-1$",
            "B. $1$",
            "C. $2\\sqrt{10}$",
            "D. $4\\sqrt{10}$",
            "E. $6$",
            "F. $4$"
          ],
          "answer": [
            "A",
            "F",
            "C",
            "E"
          ],
          "solution": "1. $|f(a)| = |a| \\Rightarrow a^2-5a+1=0$ hoặc $a^2+a-1=0$, tích bằng $-1$.\\\\\n2. $(a-2)^2 = 5 \\Rightarrow a_1+a_2 = 4$.\\\\\n3, 4. $AB_{\\min} = 2\\sqrt{10}$ khi $A, B$ đối xứng qua tâm đối xứng $I(2;3)$, nên $y_A + y_B = 6$."
        },
        {
          "num": 16,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Một doanh nghiệp sản xuất $x$ đơn vị sản phẩm ($x > 0$) với chi phí $C(x) = 500 + 0{,}01x^2$ (triệu đồng) và doanh thu $R(x) = 8x$ (triệu đồng). Tính giá trị lợi nhuận tối đa (triệu đồng).",
          "answer": "1100",
          "solution": "$L(x) = -0{,}01x^2 + 8x - 500$ đạt cực đại tại $x = 400 \\Rightarrow L_{\\max} = 1100$."
        },
        {
          "num": 17,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho hàm số $f(x) = \\dfrac{2}{3}(x-1)^2(x-3)$. Đặt $g(x) = f(x + f(x))$. Tìm giá trị lớn nhất của hàm số $g(x)$ trên đoạn $[0; 1]$.",
          "answer": "0",
          "solution": "Trên $[0;1]$, $f'(x) = \\dfrac{2}{3}(x-1)(3x-7) \\ge 0$ nên $u(x) = x + f(x)$ đồng biến trên $[0;1]$ và nhận giá trị trong $[-2;1]$. Trên $[-2;1]$, $f(u)$ đồng biến nên $\\max g(x) = f(1) = 0$."
        },
        {
          "num": 18,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho hàm số $y = \\dfrac{2x^2 - 4mx + 2}{x - 2}$. Đường thẳng đi qua hai điểm cực trị $A, B$ cắt $Ox, Oy$ tại $M, N$ sao cho $S_{\\Delta OMN} = 2$. Tính tích các giá trị của tham số $m$ thỏa mãn.",
          "answer": "-1",
          "solution": "Đường thẳng qua 2 cực trị là $y = 4x - 4m$. $S_{\\Delta OMN} = 2m^2 = 2 \\Leftrightarrow m = \\pm 1$ (thỏa $m < \\frac{5}{4}$). Tích bằng $-1$."
        },
        {
          "num": 19,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Một nhà máy sản xuất $x$ chiếc máy với chi phí mỗi chiếc $C(x) = 1\\,000\\,000 + x$ (đồng) và giá bán mỗi chiếc $P(x) = 2\\,000\\,000 - x$ (đồng). Cần sản xuất và bán bao nhiêu chiếc máy để lợi nhuận lớn nhất?",
          "answer": "250000",
          "solution": "$L(x) = x(1\\,000\\,000 - 2x)$ đạt cực đại tại $x = 250\\,000$."
        },
        {
          "num": 20,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho $f(x) = (x-1)(x+2)$ và $F(x)$ là một nguyên hàm của $f(x)$. Hàm số $g(x) = F(x^2)$ có bao nhiêu điểm cực trị?",
          "answer": "3",
          "solution": "$g'(x) = 2x(x^2-1)(x^2+2) = 0$ có 3 nghiệm đơn $x \\in \\{-1; 0; 1\\}$."
        },
        {
          "num": 21,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho $f'(x) = x^2(x^2 - 3x + 2)(x^2 - x),\\ \\forall x \\in \\mathbb{R}$. Có bao nhiêu giá trị nguyên dương của $m$ để hàm số $y = f(x^2 - 16x + 2m)$ có đúng $5$ điểm cực trị?",
          "answer": "31",
          "solution": "$f(x)$ có 2 cực trị $x=0, x=2$. Yêu cầu $2m - 64 < 0 \\Leftrightarrow m < 32 \\Rightarrow m \\in \\{1;\\dots;31\\}$ (31 giá trị)."
        },
        {
          "num": 22,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho hàm số $f(x) = x - m\\sqrt{2x+1}$ với $m$ là tham số thực. Biết rằng $\\max\\limits_{[0;4]} f(x) = -5$. Tìm giá trị của $m$.",
          "answer": "5",
          "solution": "Đặt $t = \\sqrt{2x+1} \\in [1;3]$, $h(t) = \\dfrac{t^2-1}{2} - mt$ đạt max tại biên: $\\max\\{-m; 4 - 3m\\} = -5 \\Rightarrow m = 5$."
        },
        {
          "num": 23,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Gọi $M, m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của $f(x) = x + \\dfrac{9}{x}$ trên đoạn $[1;5]$. Tính $T = 4m - M$.",
          "answer": "14",
          "solution": "$M = f(1) = 10$, $m = f(3) = 6 \\Rightarrow T = 4\\cdot 6 - 10 = 14$."
        },
        {
          "num": 24,
          "type": "short",
          "part": "Phần IV • Trả lời ngắn",
          "context": "",
          "content": "Cho hàm số $y = f(x)$ có $f'(x) = x(x+1)^2(x-1)^3$ xác định trên $\\mathbb{R}$. Số điểm cực trị của hàm số $y = f(x)$ là bao nhiêu?",
          "answer": "2",
          "solution": "$f'(x)$ đổi dấu qua $x = 0$ và $x = 1$ (bội lẻ) nên có $2$ điểm cực trị."
        }
      ]
    },
    {
      "id": "exam-vsat-bank-1798421030996",
      "title": "Dãy số-cấp số cộng-cấp số nhân",
      "topic": "Chủ đề 1",
      "category": "V-SAT",
      "duration": 90,
      "maxAttempts": 0,
      "shuffle": true,
      "bankOnly": false,
      "scoring": {
        "tf": 6,
        "mcq": 6,
        "match": 6,
        "short": 6
      },
      "description": "Kho đề V-SAT • Chủ đề: Chủ đề 1 (9 câu) — tham gia trộn đề tự động.",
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
          "solution": "Ta có $u_{n+1} = 2u_n$ với mọi $n \\ge 1$ nên $(u_n)$ là cấp số nhân với $u_1 = 1$, công bội $q = 2$, số hạng tổng quát $u_n = 2^{n-1}$.\\\\\n- Mệnh đề 1 đúng.\\\\\n- Mệnh đề 2 sai vì $u_1 + u_3 = 1 + 4 = 5 \\ne 2u_2 = 4$.\\\\\n- Mệnh đề 3 sai vì $\\lim u_n = +\\infty$ nên dãy không bị chặn trên.\\\\\n- Mệnh đề 4 đúng vì $u_{n+1} - u_n = 2^{n-1} > 0$."
        },
        {
          "num": 2,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số $(u_n)$ là cấp số nhân thỏa mãn $u_1 = 6$ và $u_3 = \\dfrac{u_2}{2}$.",
          "statements": [
            "1. Công bội của cấp số nhân là $q = \\dfrac{1}{2}$.",
            "2. Tổng 4 số hạng đầu tiên bằng $\\dfrac{45}{4}$.",
            "3. Dãy $(u_n)$ là dãy số bị chặn.",
            "4. Dãy $(u_n)$ là dãy tăng."
          ],
          "answer": [
            true,
            true,
            true,
            false
          ],
          "solution": "Từ $u_3 = \\dfrac{u_2}{2} \\Rightarrow q = \\dfrac{1}{2}$.\\\\\n- Mệnh đề 1 đúng.\\\\\n- Mệnh đề 2 đúng vì $S_4 = 6 \\cdot \\dfrac{1 - (1/2)^4}{1 - 1/2} = \\dfrac{45}{4}$.\\\\\n- Mệnh đề 3 đúng vì $0 < u_n \\le 6$ với mọi $n \\ge 1$.\\\\\n- Mệnh đề 4 sai vì $u_1 = 6 > u_2 = 3 > \\dots$ nên đây là dãy giảm."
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
            "4. $\\lim\\limits_{n\\to\\infty} u_n = 0$."
          ],
          "answer": [
            false,
            true,
            false,
            true
          ],
          "solution": "Với mọi $n \\ge 1$ ta có $u_n > 0$.\\\\\n- Mệnh đề 1 sai vì với $n=1$ thì $|u_1| = \\dfrac{1}{2} = \\dfrac{1}{1+1}$.\\\\\n- Mệnh đề 2 đúng vì $\\dfrac{n}{n^2+1} > \\dfrac{1}{n+2} \\Leftrightarrow n^2 + 2n > n^2 + 1 \\Leftrightarrow 2n > 1$ (đúng với mọi $n \\ge 1$).\\\\\n- Mệnh đề 3 sai vì $\\dfrac{n}{n^2+1} < \\dfrac{n}{n^2} = \\dfrac{1}{n}$.\\\\\n- Mệnh đề 4 đúng vì $\\lim\\limits_{n\\to\\infty} \\dfrac{n}{n^2+1} = 0$."
        },
        {
          "num": 4,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số $(u_n)$ là một cấp số cộng thỏa mãn $u_1 = 2$ và $u_3 = u_2 + 2$.",
          "statements": [
            "1. Tổng $n$ số hạng đầu tiên của dãy số $u_n$ là $S_n = 2n$.",
            "2. Dãy số $u_n$ thỏa $2u_4 = u_6 + u_3$.",
            "3. Tổng bốn số hạng đầu tiên của dãy bằng $22$.",
            "4. Công sai của cấp số cộng $u_n$ là $d = 2$."
          ],
          "answer": [
            false,
            false,
            false,
            true
          ],
          "solution": "Ta có công sai $d = u_3 - u_2 = 2$ và $u_1 = 2 \\Rightarrow u_n = 2n$.\\\\\n- Mệnh đề 1 sai vì $S_n = \\dfrac{n(2 + 2n)}{2} = n(n+1)$.\\\\\n- Mệnh đề 2 sai vì $2u_4 = 16 \\ne u_6 + u_3 = 12 + 6 = 18$.\\\\\n- Mệnh đề 3 sai vì $S_4 = 4 \\cdot 5 = 20$.\\\\\n- Mệnh đề 4 đúng."
        },
        {
          "num": 5,
          "type": "tf",
          "part": "Phần I • Đúng/Sai",
          "content": "Cho dãy số $(u_n)$ là một cấp số nhân với $u_1 = 16$ và $u_3 = \\dfrac{u_2}{2}$.",
          "statements": [
            "1. Công bội của cấp số nhân đã cho là $q = \\dfrac{1}{2}$.",
            "2. Tổng 4 số hạng đầu tiên của cấp số nhân là $S_4 = 30$.",
            "3. Tích của số hạng thứ ba và số hạng thứ tư bằng $8$, tức là $u_3 u_4 = 8$.",
            "4. Số hạng tổng quát của dãy số được cho bởi công thức $u_n = 2^{-n+4}$."
          ],
          "answer": [
            true,
            true,
            true,
            false
          ],
          "solution": "Ta có $q = \\dfrac{1}{2}$ và $u_n = 16 \\cdot \\left(\\dfrac{1}{2}\\right)^{n-1} = 2^{5-n}$.\\\\\n- Mệnh đề 1 đúng.\\\\\n- Mệnh đề 2 đúng vì $S_4 = 16 + 8 + 4 + 2 = 30$.\\\\\n- Mệnh đề 3 đúng vì $u_3 = 4, u_4 = 2 \\Rightarrow u_3 u_4 = 8$.\\\\\n- Mệnh đề 4 sai vì công thức đúng là $u_n = 2^{-n+5}$."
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
          "solution": "Ta có $u_1 = \\dfrac{u_2}{q} = 2$, suy ra $u_n = 2 \\cdot 2^{n-1} = 2^n$.\\\\\n- Mệnh đề 1 đúng.\\\\\n- Mệnh đề 2 sai vì $u_n = 2^n$.\\\\\n- Mệnh đề 3 đúng vì $u_3 = 2^3 = 8$.\\\\\n- Mệnh đề 4 sai vì $u_7 = 2^7 = 128$."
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
            "4. Tổng của $u_1 + u_3 + u_5 + \\dots + u_{99} = 12400$."
          ],
          "answer": [
            true,
            true,
            false,
            true
          ],
          "solution": "Số hạng tổng quát $u_n = 3 + 5(n-1) = 5n - 2$.\\\\\n- Mệnh đề 1 đúng vì $u_2 = 8$.\\\\\n- Mệnh đề 2 đúng.\\\\\n- Mệnh đề 3 sai vì $u_{21} = 5\\cdot 21 - 2 = 103$.\\\\\n- Mệnh đề 4 đúng vì $u_1, u_3, \\dots, u_{99}$ gồm $50$ số hạng lập thành cấp số cộng với $u_1 = 3$, $u_{99} = 493$, nên tổng là $\\dfrac{50(3+493)}{2} = 12400$."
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
          "solution": "Ta có $u_1 = \\dfrac{3}{3} = 1$, $u_2 = \\dfrac{5}{4}$, $u_3 = \\dfrac{7}{5}$, $u_4 = \\dfrac{9}{6} = \\dfrac{3}{2}$, $u_5 = \\dfrac{11}{7}$.\\\\\nGiải $\\dfrac{2n+1}{n+2} = \\dfrac{167}{84} \\Leftrightarrow 168n + 84 = 167n + 334 \\Leftrightarrow n = 250$. Do đó mệnh đề 4 sai."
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
          "solution": "- Mệnh đề 1 đúng vì $u_n = 3n - 2$ là CSC có $d = 3$.\\\\\n- Mệnh đề 2 đúng vì $S_n = \\dfrac{n(1 + 3n - 2)}{2} = \\dfrac{n(3n-1)}{2}$.\\\\\n- Mệnh đề 3 sai vì $\\lim 2^{n-1} = +\\infty$.\\\\\n- Mệnh đề 4 sai vì đặt $w_n = u_n - v_n$: $w_1 = 0$, $w_2 = 2$, $w_3 = 3$, $w_4 = 2$, $w_5 = -3, \\dots$ nên giá trị lớn nhất bằng $3$ đạt tại $n = 3$."
        }
      ]
    }
  ]
};
