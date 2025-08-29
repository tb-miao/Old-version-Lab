function login() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const messageElement = document.getElementById('message');

    if (username === '' || password === '') {
        messageElement.textContent = '不能留空哦喵！';
        messageElement.style.color = 'red';
        return;
    }

    if (username === 'tbnya' && password === 'tbnya@tbmiao.dpdns.org_2011') {
        messageElement.textContent = '登录成功喵！';
        messageElement.style.color = 'green';
        window.location.href = 'dashboard.html';
    } else {
        messageElement.textContent = '用户名或密码错误喵！';
        messageElement.style.color = 'red';
    }
}
function closeWebNotice() {
    document.querySelector('.web_notice').remove();
};
document.addEventListener('contextmenu', function(event) {

    event.preventDefault();


});
// 禁止右键菜单
document.oncontextmenu = function(){ return false; };


        // 页面加载完成后尝试播放音频
        window.addEventListener('load', function() {
            const audio = document.getElementById('background-music');
            audio.muted = false; // 取消静音
            audio.play().catch(error => {
                console.error('自动播放失败: ', error);
                // 在用户交互后再次尝试播放
                document.addEventListener('click', function firstInteraction() {
                    audio.play().catch(console.error);
                    document.removeEventListener('click', firstInteraction);
                });
            });
        });

        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                login();
            }
        }

        const backgroundImages = [
            './assets/images/ba01.jpg',
            './assets/images/ba03.jpg',
            './assets/images/ba08.jpg',
        ];
        let currentImageIndex = 0;

        function changeBackgroundImage() {
            document.body.style.backgroundImage = `url('${backgroundImages[currentImageIndex]}')`;
            currentImageIndex = (currentImageIndex + 1) % backgroundImages.length;
        }


        setInterval(changeBackgroundImage, 5000);
        changeBackgroundImage();
