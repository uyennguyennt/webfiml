window.onload = function() {
    const canvas = document.getElementById("drawCanvas");
    const ctx = canvas.getContext("2d");

    let drawing = false;
    let colorPicker = document.getElementById("color");
    let sizePicker = document.getElementById("size");

    // Khôi phục bản vẽ từ localStorage nếu có
    const savedImage = localStorage.getItem("canvasDrawing");
    if (savedImage) {
        const img = new Image();
        img.onload = function() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
        img.src = savedImage;
    }

    canvas.addEventListener("mousedown", () => drawing = true);
    canvas.addEventListener("mouseup", () => {
        drawing = false;
        ctx.beginPath();
        saveCanvasToStorage();
    });
    canvas.addEventListener("mouseout", () => {
        drawing = false;
        ctx.beginPath();
        saveCanvasToStorage();
    });
    canvas.addEventListener("mousemove", draw);

    function draw(e) {
        if (!drawing) return;

        ctx.lineWidth = sizePicker.value;
        ctx.lineCap = "round";
        ctx.strokeStyle = colorPicker.value;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
    }

    // Drag and drop ảnh vào canvas
    canvas.addEventListener("dragover", function(e) {
        e.preventDefault();
        canvas.style.border = "2px dashed #e50914";
    });
    canvas.addEventListener("dragleave", function(e) {
        e.preventDefault();
        canvas.style.border = "1px solid #aaa";
    });
    canvas.addEventListener("drop", function(e) {
        e.preventDefault();
        canvas.style.border = "1px solid #aaa";
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type.startsWith("image/")) {
            const img = new Image();
            img.onload = function() {
                // Vẽ ảnh vừa thả vào, căn giữa canvas
                let scale = Math.min(canvas.width / img.width, canvas.height / img.height, 1);
                let w = img.width * scale;
                let h = img.height * scale;
                let x = (canvas.width - w) / 2;
                let y = (canvas.height - h) / 2;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, x, y, w, h);
                saveCanvasToStorage();
            }
            img.src = URL.createObjectURL(files[0]);
        }
    });

    // Xoá canvas
    window.clearCanvas = function() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath();
        saveCanvasToStorage();
    }

    // Lưu canvas (tải về máy)
    window.saveCanvas = function() {
        const image = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = image;
        link.download = "latmat_ve_nhanvat.png";
        link.click();
    }

    // Lưu canvas vào localStorage
    function saveCanvasToStorage() {
        try {
            const dataURL = canvas.toDataURL("image/png");
            localStorage.setItem("canvasDrawing", dataURL);
        } catch (e) {
            // Có thể vượt quá quota nếu ảnh quá lớn
        }
    }
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Ngăn gửi form thật
    document.getElementById("successMessage").style.display = "block";
    this.reset(); // Xoá nội dung form
});