/**
 * Portfolio Navigation Generator
 */
document.addEventListener('DOMContentLoaded', function () {
    const thankYouContainer = document.getElementById('thank-you-container');
    const projectContainer = document.getElementById('portfolio-nav-container');

    if (!projectContainer && !thankYouContainer) return;

    const projects = [
        {
            title: "Voice Navigator",
            link: "https://cicg02.github.io/myProject/Portfolio/VoiceNavigator.html",
            description: "RAG 기반 생성형 AI와 3D Digital Twin을 결합한 지능형 음성 가이드 솔루션",
            type: "personal",
            typeName: "Personal Project"
        },
        {
            title: "AR Guidance",
            link: "https://cicg02.github.io/myProject/Portfolio/ARGuidance.html",
            description: "중장비 점검 및 트러블슈팅을 위한 3 OS 지원 AR 가이드",
            type: "company",
            typeName: "Professional Project"
        },
        {
            title: "MR Guidance",
            link: "https://cicg02.github.io/myProject/Portfolio/MRGuidance.html",
            description: "Mixed Reality 기술을 활용한 중장비 고장 부위 및 조치 방법 안내 가이드",
            type: "company",
            typeName: "Professional Project"
        },
        {
            title: "Screen Golf",
            link: "https://cicg02.github.io/myProject/Portfolio/ScreenGolf.html",
            description: "기존 Direct X 기반 스크린 골프 시뮬레이터를 Unity로 리메이크",
            type: "company",
            typeName: "Professional Project"
        },
        {
            title: "Golf Store Manager",
            link: "https://cicg02.github.io/myProject/Portfolio/GolfStoreManager.html",
            description: "TCP/IP 기반 타석 배정 및 매장 통합 관리 프로그램",
            type: "company",
            typeName: "Professional Project"
        },
        {
            title: "VR Multiscreen Controller",
            link: "https://cicg02.github.io/myProject/Portfolio/VrMultiscreenController.html",
            description: "다수의 HMD 동시 제어를 위한 통합 시스템",
            type: "company",
            typeName: "Professional Project"
        }
    ];

    const currentFile = window.location.pathname.split('/').pop();

    if (thankYouContainer) {
        let thankYouHtml = `
            <div class="thank-you-section">
                <h1 class="thank-you-text">감사합니다.</h1>
            </div>
        `;
        thankYouContainer.innerHTML = thankYouHtml;
    }

    if (projectContainer) {
        let html = `
            <div class="portfolio-navigation">
                <h2 class="mb-4">Project Index</h2>
                <ul class="portfolio-list">
        `;

        projects.forEach(project => {
            const projectFile = project.link.split('/').pop();
            const isActive = currentFile === projectFile ? 'active' : '';
            const typeClass = project.type === 'personal' ? 'type-personal' : 'type-company';
            html += `
                <li class="portfolio-item ${isActive}" style="position: relative; text-align: left;">
                    <span class="portfolio-type ${typeClass}">${project.typeName}</span>
                    <a href="${project.link}" class="portfolio-link">${project.title}</a>
                    <p class="portfolio-desc">${project.description}</p>
                </li>
            `;
        });

        html += `
                </ul>
            </div>
        `;

        projectContainer.innerHTML = html;
    }
});