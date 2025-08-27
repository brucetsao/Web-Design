document.addEventListener("DOMContentLoaded", function () {
    const menuItems = [
        { name: "工作一", sub: [
            { text: "數學", file: "./pages/work1_math.html" },
            { text: "國文", file: "./pages/work1_chinese.html" },
            { text: "英文", file: "./pages/work1_english.html" }
        ]},
        { name: "工作二", sub: [
            { text: "數學", file: "./pages/work2_math.html" },
            { text: "國文", file: "./pages/work2_chinese.html" },
            { text: "英文", file: "./pages/work2_english.html" }
        ]},
        { name: "工作三", sub: [
            { text: "數學", file: "./pages/work3_math.html" },
            { text: "國文", file: "./pages/work3_chinese.html" },
            { text: "英文", file: "./pages/work3_english.html" }
        ]}
    ];

    const nav = document.getElementById("menu");
    const ul = document.createElement("ul");

    menuItems.forEach(main => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#";
        a.textContent = main.name;
        li.appendChild(a);

        const subUl = document.createElement("ul");
        main.sub.forEach(sub => {
            const subLi = document.createElement("li");
            const subA = document.createElement("a");
            subA.href = "#";
            subA.textContent = sub.text;
            subA.addEventListener("click", () => loadPage(sub.file));
            subLi.appendChild(subA);
            subUl.appendChild(subLi);
        });

        li.appendChild(subUl);
        ul.appendChild(li);
    });

    nav.appendChild(ul);
});

// 載入子頁面到 main 區域
function loadPage(file) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.querySelector("main").innerHTML = data;
        })
        .catch(err => {
            document.querySelector("main").innerHTML = "<p>Failed to load page.</p>";
        });
}
