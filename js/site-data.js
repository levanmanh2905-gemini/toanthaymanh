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
