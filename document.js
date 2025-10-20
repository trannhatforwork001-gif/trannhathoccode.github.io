document.addEventListener('DOMContentLoaded', () => {
    const initialScreen = document.getElementById('initial-screen');
    const messageScreen = document.getElementById('message-screen');
    const finalScreen = document.getElementById('final-screen');
    const initialImage = document.querySelector('.initial-image');
    const bouquetImage = document.querySelector('.bouquet-image');
    const messageBox = document.getElementById('message-box');
    const finalWish = document.getElementById('final-wish');
    const nextStepPrompt = document.getElementById('next-step-prompt');

    // Bước 1: Chuyển từ màn hình ban đầu sang màn hình lời chúc
    initialImage.addEventListener('click', () => {
        initialScreen.classList.remove('active');
        messageScreen.classList.add('active');
    });

    // Bước 2: Hiển thị lời chúc chi tiết
    bouquetImage.addEventListener('click', () => {
        // Ẩn hộp tin nhắn và hiển thị lời chúc cuối
        messageBox.classList.add('fade-out');
        nextStepPrompt.style.display = 'none'; // Ẩn lời nhắc "Chạm vào hoa"
        finalWish.classList.remove('hidden');

        // Sau 1 giây, chuyển sang màn hình cuối (mô phỏng chuyển trang)
        setTimeout(() => {
            // Hiển thị lại hộp tin nhắn cho lần xem sau (tùy chọn)
            messageBox.classList.remove('fade-out'); 
            
            // Chuyển sang màn hình cuối
            messageScreen.classList.remove('active');
            finalScreen.classList.add('active');
        }, 5000); // 5 giây để người dùng đọc lời chúc cuối
    });

    // Bước 3: Quay về đầu (mô phỏng tải lại trang hoặc chuyển về trang chủ)
    // finalScreen.addEventListener('click', () => {
    // window.location.href = 'index.html'; // Tải lại trang
    // });
});