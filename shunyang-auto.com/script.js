// 允許在桌面端快速複製電話號碼
document.addEventListener('DOMContentLoaded', () => {
  const telLink = document.querySelector('a[href^="tel:"]');
  if (!telLink) return;
  telLink.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    const number = telLink.getAttribute('href').replace('tel:', '');
    navigator.clipboard?.writeText(number).then(() => {
      // 輕量提示（不侵入）
      console.log('已複製電話：', number);
    });
  });
});
