(function() {
    // 加载样式文件
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/scripts/extensions/wechat-integration/style.css';
    document.head.appendChild(link);

    console.log('WeChat Integration: 插件脚本已执行');
    
    function init() {
        console.log('WeChat Integration: init() 被调用');
        const btn = document.createElement('button');
        btn.textContent = '📱 微信';
        btn.className = 'wechat-btn';
        btn.style.position = 'fixed';
        btn.style.bottom = '80px';
        btn.style.right = '20px';
        btn.style.zIndex = '9999';
        btn.style.padding = '8px 16px';
        btn.style.background = '#4CAF50';
        btn.style.color = 'white';
        btn.style.border = 'none';
        btn.style.borderRadius = '4px';
        btn.style.cursor = 'pointer';
        btn.onclick = function() {
            alert('微信网关状态：请确保 server.js 正在运行');
        };
        document.body.appendChild(btn);
        console.log('WeChat Integration: 按钮已添加到页面');
    }
    
    if (document.readyState === 'complete') {
        init();
    } else {
        window.addEventListener('load', init);
    }
})();