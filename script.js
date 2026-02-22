function markComplete() {
    localStorage.setItem("courseProgress", 50);
    alert("Course Marked as Completed!");
}

window.onload = function() {
    let progress = localStorage.getItem("courseProgress");

    if (progress) {
        let bar = document.getElementById("progress-fill");
        let text = document.getElementById("progress-text");

        if (bar) {
            bar.style.width = progress + "%";
        }

        if (text) {
            text.innerText = progress + "% Completed";
        }
    }
}