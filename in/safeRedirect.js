// safeRedirect.js
function SetSafeA(whiteDomList, safeLink = 'https://link.tbmiao.dpdns.org?target=') {
  const aArr = document.getElementsByTagName('a');
  Array.from(aArr).forEach(item => {
    item.addEventListener('click', function(event) {
      let target = item.getAttribute('href');
      if (/^\//.test(target)) {
        // 相对本站链接，不做处理
        return true;
      }
      const isSafe = whiteDomList.some(item => target.includes(item));
      if (!isSafe) {
        event.preventDefault(); // 阻止默认行为
        window.open(`${safeLink}${encodeURIComponent(target)}`, '_blank');
      }
    });
  });
}