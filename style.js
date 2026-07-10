document.querySelectorAll(".dl-btn").forEach(btn => {
    btn.addEventListener("click", function (e) {
        e.preventDefault();

        const file = this.dataset.file;

        const a = document.createElement("a");
        a.href = `${file}`;
        a.download = file;

        document.body.appendChild(a);
        a.click();
        a.remove();
    });
});