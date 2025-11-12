// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initScrollAnimations();
    initCodeCopy();
    initLayerCards();
    initSmoothScroll();
});

// 导航栏滚动效果
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;

        // 添加滚动阴影效果
        if (currentScrollY > 0) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }

        // 隐藏/显示导航栏
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
    });
}

// 滚动动画效果
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 观察需要动画的元素
    const animatedElements = document.querySelectorAll(
        '.layer-card, .feature-card, .flow-step, .code-example'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    // 特殊观察三层加密卡片
    const layerCards = document.querySelectorAll('.layer-card');
    layerCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.2}s`;
    });
}

// 代码复制功能
function initCodeCopy() {
    const copyBtn = document.querySelector('.copy-btn');
    const codeContent = document.querySelector('.code-content code');

    if (copyBtn && codeContent) {
        copyBtn.addEventListener('click', function() {
            const text = codeContent.textContent;

            navigator.clipboard.writeText(text).then(function() {
                // 复制成功反馈
                const originalText = copyBtn.textContent;
                copyBtn.textContent = '已复制!';
                copyBtn.style.background = 'rgba(16, 185, 129, 0.2)';
                copyBtn.style.borderColor = '#10b981';
                copyBtn.style.color = '#10b981';

                setTimeout(function() {
                    copyBtn.textContent = originalText;
                    copyBtn.style.background = 'none';
                    copyBtn.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    copyBtn.style.color = 'white';
                }, 2000);
            }).catch(function(err) {
                console.error('复制失败:', err);
            });
        });
    }
}

// 加密层卡片交互效果
function initLayerCards() {
    const layerCards = document.querySelectorAll('.layer-card');

    layerCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // 添加光波效果
            const ripple = document.createElement('div');
            ripple.className = 'ripple-effect';
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                background: rgba(0, 102, 255, 0.1);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });

        // 点击效果
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-12px) scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'translateY(-8px)';
            }, 200);
        });
    });
}

// 平滑滚动
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 加密可视化动画
function initEncryptionVisualization() {
    const layers = document.querySelectorAll('.layer');

    function animateLayers() {
        layers.forEach((layer, index) => {
            setTimeout(() => {
                layer.style.transform = 'translateX(20px) scale(1.05)';
                layer.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';

                setTimeout(() => {
                    layer.style.transform = 'translateX(0) scale(1)';
                    layer.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
                }, 400);
            }, index * 200);
        });
    }

    // 定期运行动画
    setInterval(animateLayers, 5000);

    // 鼠标悬停时立即触发动画
    const encryptionVisual = document.querySelector('.encryption-visual');
    if (encryptionVisual) {
        encryptionVisual.addEventListener('mouseenter', animateLayers);
    }
}

// 流程图步骤动画
function initFlowAnimation() {
    const flowSteps = document.querySelectorAll('.flow-step');
    const flowArrows = document.querySelectorAll('.flow-arrow');

    function animateFlow() {
        flowSteps.forEach((step, index) => {
            setTimeout(() => {
                step.style.transform = 'scale(1.1)';
                step.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';

                setTimeout(() => {
                    step.style.transform = 'scale(1)';
                    step.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
                }, 300);
            }, index * 400);
        });

        // 箭头动画
        flowArrows.forEach((arrow, index) => {
            setTimeout(() => {
                arrow.style.transform = 'scale(1.3)';
                arrow.style.opacity = '1';

                setTimeout(() => {
                    arrow.style.transform = 'scale(1)';
                }, 200);
            }, index * 400 + 200);
        });
    }

    // 每8秒运行动画一次
    setInterval(animateFlow, 8000);

    // 滚动到流程图时触发动画
    const flowDiagram = document.querySelector('.flow-diagram');
    if (flowDiagram) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateFlow();
                }
            });
        }, { threshold: 0.5 });

        observer.observe(flowDiagram);
    }
}

// 特性卡片悬停效果增强
function initFeatureCards() {
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.feature-icon');
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.feature-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// 页面加载动画
function initPageLoadAnimation() {
    // Hero区域动画
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');

    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(50px)';

        setTimeout(() => {
            heroContent.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 300);
    }

    if (heroVisual) {
        heroVisual.style.opacity = '0';
        heroVisual.style.transform = 'translateX(50px)';

        setTimeout(() => {
            heroVisual.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            heroVisual.style.opacity = '1';
            heroVisual.style.transform = 'translateX(0)';
        }, 600);
    }
}

// 添加CSS动画关键帧
function addCustomStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            0% {
                width: 0;
                height: 0;
                opacity: 1;
            }
            100% {
                width: 400px;
                height: 400px;
                opacity: 0;
            }
        }

        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
            }
        }

        .pulse-animation {
            animation: pulse 2s infinite;
        }

        .flow-arrow {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// 初始化所有功能
function initializeAll() {
    initEncryptionVisualization();
    initFlowAnimation();
    initFeatureCards();
    initPageLoadAnimation();
    addCustomStyles();
}

// 页面加载完成后初始化所有功能
window.addEventListener('load', initializeAll);